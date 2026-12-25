await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Cg=Object.defineProperty;var Ig=(i,e)=>{for(var t in e)Cg(i,t,{get:e[t],enumerable:!0})};var ip=0,ah=1,sp=2;var Ho=1,rp=2,zr=3,hs=0,gn=1,Mi=2,Vi=0,kr=1,Vo=2,lh=3,ch=4,Hr=5;var Hs=100,op=101,ap=102,lp=103,cp=104,up=200,Vs=201,hp=202,dp=203,uh=204,Go=205,fp=206,pp=207,mp=208,gp=209,xp=210,_p=211,vp=212,yp=213,bp=214,gl=0,xl=1,_l=2,Ar=3,vl=4,yl=5,bl=6,Ml=7,hh=0,Mp=1,Sp=2,Si=0,dh=1,fh=2,ph=3,mh=4,gh=5,xh=6,_h=7;var vh=300,Gi=301,ds=302,Wo=303,qo=304,Hi=1e3,pi=1001,Sl=1002,ft=1003,Xl=1004;var yh=1005;var Lt=1006,wp=1007;var jn=1008;var An=1009,bh=1010,Mh=1011,Vr=1012,Yl=1013,Rn=1014,Qt=1015,qt=1016,Zl=1017,$l=1018,Gs=1020,Sh=35902,wh=35899,Eh=1021,Th=1022,Qn=1023,gi=1026,wi=1027,Ws=1028,Jl=1029,Ei=1030,Kl=1031;var jl=1033,Xo=33776,Yo=33777,Zo=33778,$o=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37488,ac=37489,Jo=37490,lc=37491,cc=37808,uc=37809,hc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,yc=37819,bc=37820,Mc=37821,Sc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,Ko=36285,Rc=36286;var Eo=2300,wl=2301,fl=2302,Qu=2303,eh=2400,th=2401,nh=2402;var Ep=3200;var Ah=0,Tp=1,Cn="",En="srgb",Ds="srgb-linear",To="linear",dt="srgb";var pl=7680;var Ap=519,Rp=512,Cp=513,Ip=514,Rh=515,Pp=516,Lp=517,Ch=518,Ih=519,Ph=35044;var Lh=35040;var Dh="300 es",Un=2e3,Ao=2001;function Pg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lg.Float16Array=Float16Array);function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){let i=Rr("canvas");return i.style.display="block",i}var Af={},Cr=null;function Ro(...i){let e="THREE."+i.shift();Cr?Cr("log",e,...i):console.log(e,...i)}function Np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Np(i);let e="THREE."+i.shift();if(Cr)Cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Np(i);let e="THREE."+i.shift();if(Cr)Cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in Af||(Af[e]=!0,ze(...i))}function Up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fp={[gl]:gl,[_l]:bl,[vl]:vl,[Ar]:yl,[xl]:xl,[bl]:_l,[Ml]:Ml,[yl]:Ar},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Iu=Math.PI/180,El=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Ng(i,e){return(i%e+e)%e}function Pu(i,e,t){return(1-t)*i+t*e}function Cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(h!==v||l!==d||c!==f||u!==x){let m=l*d+c*f+u*x+h*v;m<0&&(d=-d,f=-f,x=-x,v=-v,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);g=Math.sin(g*b)/T,a=Math.sin(a*b)/T,l=l*g+d*a,c=c*g+f*a,u=u*g+x*a,h=h*g+v*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+x*a,h=h*g+v*a;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*f-c*d,e[t+1]=l*x+u*d+c*h-a*f,e[t+2]=c*x+u*f+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lu.copy(this).projectOnVector(e),this.sub(Lu)}reflect(e){return this.sub(Lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lu=new B,Rf=new mn,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],v=s[0],m=s[3],g=s[6],b=s[1],T=s[4],_=s[7],E=s[2],M=s[5],p=s[8];return r[0]=o*v+a*b+l*E,r[3]=o*m+a*T+l*M,r[6]=o*g+a*_+l*p,r[1]=c*v+u*b+h*E,r[4]=c*m+u*T+h*M,r[7]=c*g+u*_+h*p,r[2]=d*v+f*b+x*E,r[5]=d*m+f*T+x*M,r[8]=d*g+f*_+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,x=t*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Du=new Ue,Cf=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:To,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var et=Ug();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Rr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fg=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nu(s[o].image)):r.push(Nu(s[o]))}else r=Nu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Og=0,Uu=new B,an=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=Lt,o=jn,a=Qn,l=An,c=i.DEFAULT_ANISOTROPY,u=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=qs(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=vh;an.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],x=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(f+1)/2,E=(g+1)/2,M=(u+d)/4,p=(h+v)/4,y=(x+m)/4;return T>_&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=p/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(h-v)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,x,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,x,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d+v*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,x=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=x*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+x,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,zg)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ts.crossVectors(n,Sn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ts.crossVectors(n,Sn)),ts.normalize(),ka.crossVectors(Sn,ts),s[0]=ts.x,s[4]=ka.x,s[8]=Sn.x,s[1]=ts.y,s[5]=ka.y,s[9]=Sn.y,s[2]=ts.z,s[6]=ka.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],v=n[6],m=n[10],g=n[14],b=n[3],T=n[7],_=n[11],E=n[15],M=s[0],p=s[4],y=s[8],C=s[12],R=s[1],U=s[5],O=s[9],A=s[13],L=s[2],P=s[6],N=s[10],F=s[14],G=s[3],z=s[7],H=s[11],Z=s[15];return r[0]=o*M+a*R+l*L+c*G,r[4]=o*p+a*U+l*P+c*z,r[8]=o*y+a*O+l*N+c*H,r[12]=o*C+a*A+l*F+c*Z,r[1]=u*M+h*R+d*L+f*G,r[5]=u*p+h*U+d*P+f*z,r[9]=u*y+h*O+d*N+f*H,r[13]=u*C+h*A+d*F+f*Z,r[2]=x*M+v*R+m*L+g*G,r[6]=x*p+v*U+m*P+g*z,r[10]=x*y+v*O+m*N+g*H,r[14]=x*C+v*A+m*F+g*Z,r[3]=b*M+T*R+_*L+E*G,r[7]=b*p+T*U+_*P+E*z,r[11]=b*y+T*O+_*N+E*H,r[15]=b*C+T*A+_*F+E*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],v=e[7],m=e[11],g=e[15],b=l*f-c*d,T=a*f-c*h,_=a*d-l*h,E=o*f-c*u,M=o*d-l*u,p=o*h-a*u;return t*(v*b-m*T+g*_)-n*(x*b-m*E+g*M)+s*(x*T-v*E+g*p)-r*(x*_-v*M+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],g=e[15],b=t*a-n*o,T=t*l-s*o,_=t*c-r*o,E=n*l-s*a,M=n*c-r*a,p=s*c-r*l,y=u*v-h*x,C=u*m-d*x,R=u*g-f*x,U=h*m-d*v,O=h*g-f*v,A=d*g-f*m,L=b*A-T*O+_*U+E*R-M*C+p*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return e[0]=(a*A-l*O+c*U)*P,e[1]=(s*O-n*A-r*U)*P,e[2]=(v*p-m*M+g*E)*P,e[3]=(d*M-h*p-f*E)*P,e[4]=(l*R-o*A-c*C)*P,e[5]=(t*A-s*R+r*C)*P,e[6]=(m*_-x*p-g*T)*P,e[7]=(u*p-d*_+f*T)*P,e[8]=(o*O-a*R+c*y)*P,e[9]=(n*R-t*O-r*y)*P,e[10]=(x*M-v*_+g*b)*P,e[11]=(h*_-u*M-f*b)*P,e[12]=(a*C-o*U-l*y)*P,e[13]=(t*U-n*C+s*y)*P,e[14]=(v*T-x*E-m*b)*P,e[15]=(u*E-h*T+d*b)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,x=r*h,v=o*u,m=o*h,g=a*h,b=l*c,T=l*u,_=l*h,E=n.x,M=n.y,p=n.z;return s[0]=(1-(v+g))*E,s[1]=(f+_)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+g))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(x+T)*p,s[9]=(m-b)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,u=1/a,h=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===Un)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ao)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Un,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===Un)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ao)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new B,Gn=new ot,Bg=new B(0,0,0),zg=new B(1,1,1),ts=new B,ka=new B,Sn=new B,Pf=new ot,Lf=new mn,_i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,Df=new B,pr=new mn,Ui=new ot,Ha=new B,bo=new B,Hg=new B,Vg=new mn,Nf=new B(1,0,0),Uf=new B(0,1,0),Ff=new B(0,0,1),Of={type:"added"},Gg={type:"removed"},mr={type:"childadded",child:null},Fu={type:"childremoved",child:null},Ou=!0,Bu=!0,$n=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new _i,n=new mn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ue}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ou,this.matrixWorldAutoUpdate=Bu,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Nf,e)}rotateY(e){return this.rotateOnAxis(Uf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nf,e)}translateY(e){return this.translateOnAxis(Uf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(bo,Ha,this.up):Ui.lookAt(Ha,bo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ui),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Of),mr.child=e,this.dispatchEvent(mr),mr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),Fu.child=e,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Of),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu=e}};$n.DEFAULT_UP=new B(0,1,0);var Zn=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Ng(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zu(o,r,e+1/3),this.g=zu(o,r,e),this.b=zu(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return et.workingToColorSpace(on.copy(this),e),Math.round(tt(on.r*255,0,255))*65536+Math.round(tt(on.g*255,0,255))*256+Math.round(tt(on.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=En){et.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Rs),Wn.s===0&&(Wn.h=Rs.h),Rs.s===0&&(Rs.h=Wn.h);let n=Pu(Wn.h,Rs.h,t),s=Pu(Wn.s,Rs.s,t),r=Pu(Wn.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ze;Ze.NAMES=zp;var ln=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new B,Fi=new B,ku=new B,Oi=new B,gr=new B,xr=new B,Bf=new B,Hu=new B,Vu=new B,Gu=new B,Wu=new at,qu=new at,Xu=new at,Io=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),Fi.subVectors(n,t),ku.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(Fi),l=qn.dot(ku),c=Fi.dot(Fi),u=Fi.dot(ku),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wu.setScalar(0),qu.setScalar(0),Xu.setScalar(0),Wu.fromBufferAttribute(e,t),qu.fromBufferAttribute(e,n),Xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Xu,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),Fi.subVectors(e,t),qn.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),qn.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Hu.subVectors(e,n);let l=gr.dot(Hu),c=xr.dot(Hu);if(l<=0&&c<=0)return t.copy(n);Vu.subVectors(e,s);let u=gr.dot(Vu),h=xr.dot(Vu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);Gu.subVectors(e,r);let f=gr.dot(Gu),x=xr.dot(Gu);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(xr,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return Bf.subVectors(r,s),a=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(Bf,a);let g=1/(m+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rs=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),Ga.subVectors(this.max,Mo),_r.subVectors(e.a,Mo),vr.subVectors(e.b,Mo),yr.subVectors(e.c,Mo),!Yu(qg,_r,vr,yr,Ga)))return!1;ns.subVectors(vr,_r),is.subVectors(yr,vr),Cs.subVectors(_r,yr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Cs.z,Cs.y,ns.z,0,-ns.x,is.z,0,-is.x,Cs.z,0,-Cs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Cs.y,Cs.x,0];return Yu(t,_r,vr,yr,Ga)?(Wa.crossVectors(ns,is),t=[Wa.x,Wa.y,Wa.z],Yu(t,_r,vr,yr,Ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,Va=new rs,_r=new B,vr=new B,yr=new B,ns=new B,is=new B,Cs=new B,Mo=new B,Ga=new B,Wa=new B,Is=new B,qg=[1,0,0,0,1,0,0,0,1];function Yu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var kt=new B,qa=new De,Xg=0,Pt=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.array)}};var Ns=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=new rs,So=new B,Zu=new B,Fs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Zu)),this.expandByPoint(So.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zg=0,Nn=new ot,$u=new $n,br=new B,wn=new rs,wo=new rs,di=new B,Xa=new B,Ya=new B,Wt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?Us:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,wn.min),Ya.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xa.addVectors(wn.min,wo.min),Ya.addVectors(wn.max,wo.max),wn.expandByPoint(Xa),wn.expandByPoint(Ya)):(wn.expandByPoint(wo.min),wn.expandByPoint(wo.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)di.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),di.add(br)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new B,l[C]=new B;let u=new B,h=new B,d=new B,f=new De,x=new De,v=new De,m=new B,g=new B;function b(C,R,U){c[C]=c[R]=c[U]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),h.sub(u),d.sub(u),x.sub(f),v.sub(f);let O=1/(x.x*v.y-v.x*x.y);isFinite(O)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(O),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(O),a[C].add(m),a[R].add(m),a[U].add(m),l[C].add(g),l[R].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){let U=T[C],O=U.start,A=U.count;for(let L=O,P=Math.min(e.count,O+A);L<P;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new B,E=new B,M=new B,p=new B;function y(C){M.fromBufferAttribute(s,C),p.copy(M);let R=a[C];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),E.crossVectors(p,R);let O=E.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,O)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[x++]=c[f++]}return new Pt(d,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new B,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Op(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.data.array)}},Ju=new B,$g=new B,Jg=new Ue,Yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ju.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jg.getNormalMatrix(e),s=this.coplanarPoint(Ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kg=0,os=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=kr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=Go,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new B,Ku=new B,Za=new B,$a=new B,Nr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ku.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(Ku);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Za),a=$a.dot(this.direction),l=-$a.dot(Za),c=$a.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ku).addScaledVector(Za,d),f}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,b=n.y-o.y,T=n.z-o.z,_=Math.abs(l),E=Math.abs(c),M=Math.abs(u),p,y,C,R,U,O,A,L,P,N,F,G;if(_>=E&&_>=M?(C=l,O=h,P=x,G=g,l>=0?(p=c,y=u,R=d,U=f,A=v,L=m,N=b,F=T):(p=u,y=c,R=f,U=d,A=m,L=v,N=T,F=b)):E>=M?(C=c,O=d,P=v,G=b,c>=0?(p=u,y=l,R=f,U=h,A=m,L=x,N=T,F=g):(p=l,y=u,R=h,U=f,A=x,L=m,N=g,F=T)):(C=u,O=f,P=m,G=T,u>=0?(p=l,y=c,R=h,U=d,A=x,L=v,N=g,F=b):(p=c,y=l,R=d,U=h,A=v,L=x,N=b,F=g)),C===0)return null;let z=p/C,H=y/C,Z=1/C,Q=R-z*O,_e=U-H*O,W=A-z*P,te=L-H*P,oe=N-z*G,de=F-H*G,ae=oe*te-de*W,Me=Q*de-_e*oe,Ge=W*_e-te*Q;if(s){if(ae<0||Me<0||Ge<0)return null}else if((ae<0||Me<0||Ge<0)&&(ae>0||Me>0||Ge>0))return null;let Ie=ae+Me+Ge;if(Ie===0)return null;let qe=Z*(ae*O+Me*P+Ge*G);return(Ie>0?qe<0:qe>0)?null:this.at(qe/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kf=new ot,Ps=new Nr,Ja=new Fs,Hf=new B,Ka=new B,ja=new B,Qa=new B,Vf=new B,Gf=new B,Wf=new B,el=new De,tl=new De,nl=new De,ju=new at,il=new at,qf=new B,sl=new B,Mt=class extends $n{constructor(e=new Wt,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){il.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(ju.fromBufferAttribute(o[c],t),a?il.addScaledVector(ju,h):il.addScaledVector(ju.sub(n),h))}n.add(il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Ja.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ja,Hf)===null||Ps.origin.distanceToSquared(Hf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,E=T;_<E;_+=3){let M=a.getX(_),p=a.getX(_+1),y=a.getX(_+2);s=rl(this,g,e,n,c,u,h,M,p,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let b=a.getX(m),T=a.getX(m+1),_=a.getX(m+2);s=rl(this,o,e,n,c,u,h,b,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,E=T;_<E;_+=3){let M=_,p=_+1,y=_+2;s=rl(this,g,e,n,c,u,h,M,p,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let b=m,T=m+1,_=m+2;s=rl(this,o,e,n,c,u,h,b,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jg(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===hs,a),l===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",c,Qa);let u=jg(i,e,t,n,Ka,ja,Qa,qf);if(u){let h=new B;Io.getBarycoord(qf,Ka,ja,Qa,h),s&&(i.getVertexAttribute("uv",a,el),i.getVertexAttribute("uv",l,tl),i.getVertexAttribute("uv",c,nl),u.uv=new De().addScaledVector(el,h.x).addScaledVector(tl,h.y).addScaledVector(nl,h.z)),r&&(i.getVertexAttribute("uv1",a,el),i.getVertexAttribute("uv1",l,tl),i.getVertexAttribute("uv1",c,nl),u.uv1=new De().addScaledVector(el,h.x).addScaledVector(tl,h.y).addScaledVector(nl,h.z)),o&&(i.getVertexAttribute("normal",a,Vf),i.getVertexAttribute("normal",l,Gf),i.getVertexAttribute("normal",c,Wf),u.normal=new B().addScaledVector(Vf,h.x).addScaledVector(Gf,h.y).addScaledVector(Wf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Io.getNormal(Ka,ja,Qa,d.normal),u.face=d,u.barycoord=h}return u}var vi=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ft,u=ft,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ls=new Fs,Qg=new De(.5,.5),ol=new B,Bs=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],v=r[9],m=r[10],g=r[11],b=r[12],T=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-x,E-b).normalize(),s[1].setComponents(c+o,f+u,g+x,E+b).normalize(),s[2].setComponents(c+a,f+h,g+v,E+T).normalize(),s[3].setComponents(c-a,f-h,g-v,E-T).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,E-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-_).normalize(),t===Un)s[5].setComponents(c+l,f+d,g+m,E+_).normalize();else if(t===Ao)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Qg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xf=new ot,Cl=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Xf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Il=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yf=new ot,ih=new Nr,al=new Fs,ll=new B,Po=class extends $n{constructor(e=new Wt,t=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Yf.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Yf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,v=f;x<v;x++){let m=c.getX(x);ll.fromBufferAttribute(h,m),Zf(ll,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,v=f;x<v;x++)ll.fromBufferAttribute(h,x),Zf(ll,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,e,t,n,s,r,o){let a=ih.distanceSqToPoint(i);if(a<t){let l=new B;ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends an{constructor(e=[],t=Gi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends an{constructor(e,t,n=Rn,s,r,o,a=ft,l=ft,c,u=gi,h=1){if(u!==gi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends Jn{constructor(e,t=Rn,n=Gi,s,r,o=ft,a=ft,l,c=gi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fr=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function x(v,m,g,b,T,_,E,M,p,y,C){let R=_/p,U=E/y,O=_/2,A=E/2,L=M/2,P=p+1,N=y+1,F=0,G=0,z=new B;for(let H=0;H<N;H++){let Z=H*U-A;for(let Q=0;Q<P;Q++){let _e=Q*R-O;z[v]=_e*b,z[m]=Z*T,z[g]=L,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[g]=M>0?1:-1,u.push(z.x,z.y,z.z),h.push(Q/p),h.push(1-H/y),F+=1}}for(let H=0;H<y;H++)for(let Z=0;Z<p;Z++){let Q=d+Z+P*H,_e=d+Z+P*(H+1),W=d+(Z+1)+P*(H+1),te=d+(Z+1)+P*H;l.push(Q,_e,te),l.push(_e,W,te),G+=6}a.addGroup(f,G,C),f+=G,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pl=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new B,_=new B,E=new B;for(let M=0;M<t.length;M+=3)f(t[M+0],T),f(t[M+1],_),f(t[M+2],E),l(T,_,E,b)}function l(b,T,_,E){let M=E+1,p=[];for(let y=0;y<=M;y++){p[y]=[];let C=b.clone().lerp(_,y/M),R=T.clone().lerp(_,y/M),U=M-y;for(let O=0;O<=U;O++)O===0&&y===M?p[y][O]=C:p[y][O]=C.clone().lerp(R,O/U)}for(let y=0;y<M;y++)for(let C=0;C<2*(M-y)-1;C++){let R=Math.floor(C/2);C%2===0?(d(p[y][R+1]),d(p[y+1][R]),d(p[y][R])):(d(p[y][R+1]),d(p[y+1][R+1]),d(p[y+1][R]))}}function c(b){let T=new B;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(b),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){let b=new B;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let _=m(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;o.push(_,1-E)}x(),h()}function h(){for(let b=0;b<o.length;b+=6){let T=o[b+0],_=o[b+2],E=o[b+4],M=Math.max(T,_,E),p=Math.min(T,_,E);M>.9&&p<.1&&(T<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,T){let _=b*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function x(){let b=new B,T=new B,_=new B,E=new B,M=new De,p=new De,y=new De;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),E.copy(b).add(T).add(_).divideScalar(3);let U=m(E);v(M,R+0,b,U),v(p,R+2,T,U),v(y,R+4,_,U)}}function v(b,T,_,E){E<0&&b.x===1&&(o[T]=b.x-1),_.x===0&&_.z===0&&(o[T]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Uo=class i extends Pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],x=[],v=[],m=[];for(let g=0;g<u;g++){let b=g*d-o;for(let T=0;T<c;T++){let _=T*h-r;x.push(_,-b,0),v.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let T=b+c*g,_=b+c*(g+1),E=b+1+c*(g+1),M=b+1+c*g;f.push(T,_,M),f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,d=new B,f=[],x=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],T=g/n,_=o+T*a,E=e*Math.cos(_),M=Math.sqrt(e*e-E*E),p=0;g===0&&o===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let C=y/t,R=s+C*r;h.x=-M*Math.cos(R),h.y=E,h.z=M*Math.sin(R),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(C+p,1-T),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=u[g][b+1],_=u[g][b],E=u[g+1][b],M=u[g+1][b+1];(g!==0||o>0)&&f.push(T,_,M),(g!==n-1||l<Math.PI)&&f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($f(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($f(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function $f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var jo={clone:Xs,merge:cn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Dl=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=e,a=2*t-n;break;case nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*n-t;break;case nh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,g=-d*m+2*d*v-d*x,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,T=(-1-f)*m+(1.5+f)*v+.5*x,_=f*m-f*v;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+b*o[c+E]+T*o[l+E]+_*o[h+E];return r}},Fl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ol=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],g=f*d+x*2,b=h[g],T=h[g+1],_=e*d+x*2,E=u[_],M=u[_+1],p=sx(n,t,b,E,s);r[x]=kp(p,v,T,M,m)}return r}};function kp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ix(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function sx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=kp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ix(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cl(e.settings)&&(n.settings={inTangents:Mr(e.settings.inTangents,Array),outTangents:Mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cl(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cl(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=wl;var ls=class extends Tn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Eo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="color";var kl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="number";var Hl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Tn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Eo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="vector";var ml={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Gl,Or=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=new WeakMap,Wl=class extends Or{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ml.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Sr.get(o);h===void 0&&(h=[],Sr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Rr("img");function l(){u(),t&&t(this);let h=Sr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ml.remove(`image:${e}`);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ml.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ks=class extends Or{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new Wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ul=new B,hl=new mn,fi=new B,Bo=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,hl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,hl,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ul,hl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,hl,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new B,Qf=new De,ep=new De,jt=class extends Bo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Iu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Qf,ep),t.subVectors(ep,Qf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Iu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bi=class extends Bo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var us=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},zo=class extends Os{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var wr=-90,Er=1,Br=class extends $n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(wr,Er,e,t);s.layers=this.layers,this.add(s);let r=new jt(wr,Er,e,t);r.layers=this.layers,this.add(r);let o=new jt(wr,Er,e,t);o.layers=this.layers,this.add(o);let a=new jt(wr,Er,e,t);a.layers=this.layers,this.add(a);let l=new jt(wr,Er,e,t);l.layers=this.layers,this.add(l);let c=new jt(wr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ql=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",rx=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",ox="[^"+Uh.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Fh),lx=/(WCOD+)?/.source.replace("WCOD",ox),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),hx=new RegExp("^"+ax+lx+cx+ux+"$"),dx=["material","materials","bones","map"],dl=["__proto__","constructor","prototype"],sh=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(dl.includes(n)||dl.includes(t.objectIndex)||dl.includes(s)||dl.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=sh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);var tp=new ot,ko=class{constructor(e,t,n=0,s=1/0){this.ray=new Nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort(np),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rh(e[s],this,n,t);return n.sort(np),n}};function np(i,e){return i.distance-e.distance}function rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],e,t,!0)}}var oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Oh(i,e,t,n){let s=fx(n);switch(t){case Eh:return i*e;case Ws:return i*e/s.components*s.byteLength;case Jl:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case Th:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case Jo:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(i){switch(i){case An:case bh:return{byteLength:1,components:1};case Vr:case Mh:case qt:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Rn:case Yl:case Qt:return{byteLength:4,components:1};case Sh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vx(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let v=d[f],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,x_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,__=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Av=`#define DISTANCE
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
}`,Rv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,kv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hv=`#define PHONG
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
}`,Vv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qv=`#define TOON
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
}`,Xv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Yv=`uniform float size;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Kv=`uniform float rotation;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:yx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:zx,color_pars_fragment:kx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:qx,displacementmap_vertex:Xx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:$x,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:e_,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:a_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:u_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:x_,lights_fragment_begin:__,lights_fragment_maps:v_,lights_fragment_end:y_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:D_,morphnormal_vertex:N_,morphtarget_pars_vertex:U_,morphtarget_vertex:F_,normal_fragment_begin:O_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:k_,normal_vertex:H_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:Z_,premultiplied_alpha_fragment:$_,project_vertex:J_,dithering_fragment:K_,dithering_pars_fragment:j_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:nv,shadowmap_vertex:iv,shadowmask_pars_fragment:sv,skinbase_vertex:rv,skinning_pars_vertex:ov,skinning_vertex:av,skinnormal_vertex:lv,specularmap_fragment:cv,specularmap_pars_fragment:uv,tonemapping_fragment:hv,tonemapping_pars_fragment:dv,transmission_fragment:fv,transmission_pars_fragment:pv,uv_pars_fragment:mv,uv_pars_vertex:gv,uv_vertex:xv,worldpos_vertex:_v,background_vert:vv,background_frag:yv,backgroundCube_vert:bv,backgroundCube_frag:Mv,cube_vert:Sv,cube_frag:wv,depth_vert:Ev,depth_frag:Tv,distance_vert:Av,distance_frag:Rv,equirect_vert:Cv,equirect_frag:Iv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Nv,meshlambert_vert:Uv,meshlambert_frag:Fv,meshmatcap_vert:Ov,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:kv,meshphong_vert:Hv,meshphong_frag:Vv,meshphysical_vert:Gv,meshphysical_frag:Wv,meshtoon_vert:qv,meshtoon_frag:Xv,points_vert:Yv,points_frag:Zv,shadow_vert:$v,shadow_frag:Jv,sprite_vert:Kv,sprite_frag:jv},ta=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Lt),new Br(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Mt(new Fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(i,e,t){return new ta(i,{minFilter:jn,generateMipmaps:e,type:qt,colorSpace:Ds,depthBuffer:t})}function Wr(i,e,t){return new it({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:gn,blending:Vi,depthTest:!1,depthWrite:!1})}function Vp(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gp(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qv=256,Wp=256,ey=512,kh=class{constructor(e){this._cubeMapGenerator=new Dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Cc(6/r),16),Qv),a=Math.min(2*o,Wp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Nc(o,!1,!1),n.texture.minFilter=Lt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ty());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cc(s),Wp),ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ty(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Ai={basic:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:cn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:cn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:cn([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:cn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:cn([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:cn([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:cn([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:cn([be.lights,be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ai.physical={uniforms:cn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Pc={r:0,b:0,g:0},ny=new ot,um=new Ue;um.set(-1,0,0,0,1,0,0,0,1);function iy(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let p=M.mapping;(p===Gi||p===ds||p===Wo||p===qo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,p=f.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(E,p));let y=E.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new kh(i)),p.renderTarget=x.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(E){let M=!1,p=v(E);p===null?T(o,a):p&&p.isColor&&(T(p,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,M){let p=v(M);p&&p.isCubeTexture?(c===void 0&&(c=new Mt(new Fr(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:Xs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(um),c.material.toneMapped=et.getTransfer(p.colorSpace)!==dt,(u!==p||h!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Mt(new Kn(2,2),new it({name:"BackgroundMaterial",uniforms:Xs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=et.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,M){E.getRGB(Pc,Nh(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:b,dispose:_}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(U,O,A,L,P){let N=!1,F=h(U,L,A,O);r!==F&&(r=F,c(r.object)),N=f(U,L,A,P),N&&x(U,L,A,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(U,O,A,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,O,A,L){let P=L.wireframe===!0,N=n[O.id];N===void 0&&(N={},n[O.id]=N);let F=U.isInstancedMesh===!0?U.id:0,G=N[F];G===void 0&&(G={},N[F]=G);let z=G[A.id];z===void 0&&(z={},G[A.id]=z);let H=z[P];return H===void 0&&(H=d(l()),z[P]=H),H}function d(U){let O=[],A=[],L=[];for(let P=0;P<t;P++)O[P]=0,A[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:A,attributeDivisors:L,object:U,attributes:{},index:null}}function f(U,O,A,L){let P=r.attributes,N=O.attributes,F=0,G=A.getAttributes();for(let z in G)if(G[z].location>=0){let Z=P[z],Q=N[z];if(Q===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function x(U,O,A,L){let P={},N=O.attributes,F=0,G=A.getAttributes();for(let z in G)if(G[z].location>=0){let Z=N[z];Z===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),P[z]=Q,F++}r.attributes=P,r.attributesNum=F,r.index=L}function v(){let U=r.newAttributes;for(let O=0,A=U.length;O<A;O++)U[O]=0}function m(U){g(U,0)}function g(U,O){let A=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;A[U]=1,L[U]===0&&(i.enableVertexAttribArray(U),L[U]=1),P[U]!==O&&(i.vertexAttribDivisor(U,O),P[U]=O)}function b(){let U=r.newAttributes,O=r.enabledAttributes;for(let A=0,L=O.length;A<L;A++)O[A]!==U[A]&&(i.disableVertexAttribArray(A),O[A]=0)}function T(U,O,A,L,P,N,F){F===!0?i.vertexAttribIPointer(U,O,A,P,N):i.vertexAttribPointer(U,O,A,L,P,N)}function _(U,O,A,L){v();let P=L.attributes,N=A.getAttributes(),F=O.defaultAttributeValues;for(let G in N){let z=N[G];if(z.location>=0){let H=P[G];if(H===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let Z=H.normalized,Q=H.itemSize,_e=e.get(H);if(_e===void 0)continue;let W=_e.buffer,te=_e.type,oe=_e.bytesPerElement,de=te===i.INT||te===i.UNSIGNED_INT||H.gpuType===Yl;if(H.isInterleavedBufferAttribute){let ae=H.data,Me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ge=H.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ie=0;Ie<z.locationSize;Ie++)g(z.location+Ie,ae.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)m(z.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ie=0;Ie<z.locationSize;Ie++)T(z.location+Ie,Q/z.locationSize,te,Z,Me*oe,(Ge+Q/z.locationSize*Ie)*oe,de)}else{if(H.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae,H.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ae=0;ae<z.locationSize;ae++)T(z.location+ae,Q/z.locationSize,te,Z,Q*oe,Q/z.locationSize*ae*oe,de)}}else if(F!==void 0){let Z=F[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(z.location,Z);break;case 3:i.vertexAttrib3fv(z.location,Z);break;case 4:i.vertexAttrib4fv(z.location,Z);break;default:i.vertexAttrib1fv(z.location,Z)}}}}b()}function E(){C();for(let U in n){let O=n[U];for(let A in O){let L=O[A];for(let P in L){let N=L[P];for(let F in N)u(N[F].object),delete N[F];delete L[P]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let A in O){let L=O[A];for(let P in L){let N=L[P];for(let F in N)u(N[F].object),delete N[F];delete L[P]}}delete n[U.id]}function p(U){for(let O in n){let A=n[O];for(let L in A){let P=A[L];if(P[U.id]===void 0)continue;let N=P[U.id];for(let F in N)u(N[F].object),delete N[F];delete P[U.id]}}}function y(U){for(let O in n){let A=n[O],L=U.isInstancedMesh===!0?U.id:0,P=A[L];if(P!==void 0){for(let N in P){let F=P[N];for(let G in F)u(F[G].object),delete F[G];delete P[N]}delete A[L],Object.keys(A).length===0&&delete n[O]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function ry(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Qn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==An&&p!==Qt&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:_,maxSamples:E,samples:M}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,T=b*4,_=g.clippingState||null;l.value=_,_=u(x,d,T,f);for(let E=0;E!==T;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let g=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,_=f;T!==v;++T,_+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var qp=256,ly=3,cy=20,hm=256,dm=16,uy=3,hy=new B,dy=new Ze,Uc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(dy));let m=new Br(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qp,Cc(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===ds?this._setSize(e.image.length===0?qp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nc(e,!1,!1),n=Math.log2(e)-ly;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fy(),this._integrationMaterial=py());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-uy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(hm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=my());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function fy(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function py(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function my(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wo||f===qo)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new ta(x.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Wo||f===qo,v=f===Gi||f===ds;if(x||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Uc(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Uc(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Wo?d.mapping=Gi:f===qo&&(d.mapping=ds),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function _y(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(x){let v=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,T=m.count>=65535?Us:Ns,_=new T(Math.ceil(b/3)*6,1),E=_.array;if(v!==null){let p=v.array;g=v.version;for(let y=0,C=0;y<b;y+=3){let R=p[y+0],U=p[y+1],O=p[y+2];E[C++]=R,E[C++]=U,E[C++]=U,E[C++]=O,E[C++]=O,E[C++]=R}}else{g=m.version;for(let p=0,y=0;p<b;p+=3){let C=p+0,R=p+1,U=p+2;E[y++]=C,E[y++]=R,E[y++]=R,E[y++]=U,E[y++]=U,E[y++]=C}}_.version=g;let M=r.get(x);M&&e.remove(M),r.set(x,_)}function d(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function vy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function by(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let _=a.attributes.position.count*T,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*E*4*h),p=new Co(M,_,E,h);p.type=Qt,p.needsUpdate=!0;let y=T*4;for(let R=0;R<h;R++){let U=m[R],O=g[R],A=b[R],L=_*E*4*R;for(let P=0;P<U.count;P++){let N=P*y;f===!0&&(s.fromBufferAttribute(U,P),M[L+N+0]=s.x,M[L+N+1]=s.y,M[L+N+2]=s.z,M[L+N+3]=0),x===!0&&(s.fromBufferAttribute(O,P),M[L+N+4]=s.x,M[L+N+5]=s.y,M[L+N+6]=s.z,M[L+N+7]=0),v===!0&&(s.fromBufferAttribute(A,P),M[L+N+8]=s.x,M[L+N+9]=s.y,M[L+N+10]=s.z,M[L+N+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:p,size:new De(_,E)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function My(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Sy={[dh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[gh]:"CUSTOM_TONE_MAPPING"};function wy(i,e,t,n,s,r){let o=new Rt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Wt;u.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let h=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(u,h),f=new bi(-1,1,1,-1,0,1),x=null,v=null,m=!1,g,b=null,T=[],_=!1,E=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),l!==null&&l.setSize(M,p);for(let y=0;y<T.length;y++){let C=T[y];C.setSize&&C.setSize(M,p)}},this.setEffects=function(M){T=M,_=T.length>0&&T[0].isRenderPass===!0;let p=o.width,y=o.height;T.length>0&&a===null&&(a=new Rt(p,y,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Rt(p,y,{type:qt,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Jn(p,y),r===!0&&(c.format=wi,c.type=Gs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(p,y),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===Si&&T.length===0)return!1;if(b=p,p!==null){let y=p.width,C=p.height;(o.width!==y||o.height!==C)&&this.setSize(y,C)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let p=performance.now(),y=(p-E)/1e3;E=p;let C=o,R=a;for(let U=0;U<T.length;U++){let O=T[U];O.enabled!==!1&&(O.render(M,R,C,y),O.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,h.defines={},et.getTransfer(x)===dt&&(h.defines.SRGB_TRANSFER="");let U=Sy[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(b),M.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var fm=new an,pm=new Jn(1,1),mm=new Do(1),gm=new Co,xm=new Rl,_m=new Lo,Xp=[],Yp=[],Zp=new Float32Array(16),$p=new Float32Array(9),Jp=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=Yp[e];t===void 0&&(t=new Int32Array(e),Yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Jp.set(n),i.uniformMatrix2fv(this.addr,!1,Jp),Yt(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;$p.set(n),i.uniformMatrix3fv(this.addr,!1,$p),Yt(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Zp.set(n),i.uniformMatrix4fv(this.addr,!1,Zp),Yt(t,n)}}function Ly(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(pm):r=fm,t.setTexture2D(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xm,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(mm):r=_m,t.setTextureCube(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gm,s)}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(i,e){i.uniform1fv(this.addr,e)}function Xy(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yy(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zy(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function $y(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jy(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ky(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function eb(i,e){i.uniform3iv(this.addr,e)}function tb(i,e){i.uniform4iv(this.addr,e)}function nb(i,e){i.uniform1uiv(this.addr,e)}function ib(i,e){i.uniform2uiv(this.addr,e)}function sb(i,e){i.uniform3uiv(this.addr,e)}function rb(i,e){i.uniform4uiv(this.addr,e)}function ob(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc(pm):o=fm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ab(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xm,r[o])}function lb(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(mm):o=_m;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cb(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gm,r[o])}function ub(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}var Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Kp(i,e){i.seq.push(e),i.map[e.id]=e}function hb(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kp(t,c===void 0?new Hh(a,i,e):new Vh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Gh(a),Kp(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);hb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var db=37297,fb=0;function pb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qp=new Ue;function mb(i){et._getMatrix(Qp,et.workingColorSpace,i);let e=`mat3( ${Qp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case To:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pb(i.getShaderSource(e),a)}else return r}function gb(i,e){let t=mb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xb={[dh]:"Linear",[fh]:"Reinhard",[ph]:"Cineon",[mh]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[gh]:"Custom"};function _b(i,e){let t=xb[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new B;function vb(){et.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function bb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function tm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(Sb,wb)}function wb(i,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var Eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(i){return i.replace(Eb,Tb)}function Tb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ab={[Ho]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Rb(i){return Ab[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cb={[ds]:"ENVMAP_MODE_REFRACTION"};function Ib(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[hh]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function Lb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[i.combine]||"ENVMAP_BLENDING_NONE"}function Db(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ib(t),h=Lb(t),d=yb(t),f=bb(r),x=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(v=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Si?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,gb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=Wh(o),o=tm(o,t),o=nm(o,t),a=Wh(a),a=tm(a,t),a=nm(a,t),o=im(o),a=im(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+o,T=g+m+a,_=jp(s,s.VERTEX_SHADER,b),E=jp(s,s.FRAGMENT_SHADER,T);s.attachShader(x,_),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(_)||"",A=s.getShaderInfoLog(E)||"",L=U.trim(),P=O.trim(),N=A.trim(),F=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,E);else{let z=em(s,_,"vertex"),H=em(s,E,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+z+`
`+H)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(P===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:P,prefix:v},fragmentShader:{log:N,prefix:m}})}s.deleteShader(_),s.deleteShader(E),p=new Gr(s,x),y=Mb(s,x)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,db)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}var Nb=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Ub(i){return i===Ei||i===Jo||i===Ko}function Fb(i,e,t,n,s,r){let o=new Pr,a=new qh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,y,C,R,U,O){let A=R.fog,L=U.geometry,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=e.get(p.envMap||P,N),G=d[p.type],z=n.precision;p.precision!==null&&(z=n.getMaxPrecision(p.precision),z!==p.precision&&ze("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=H!==void 0?H.length:0,Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let _e,W,te,oe;if(G){let ye=Ai[G];_e=ye.vertexShader,W=ye.fragmentShader}else{_e=p.vertexShader,W=p.fragmentShader;let ye=a.getVertexShaderStage(p),Xe=a.getFragmentShaderStage(p);a.update(p,ye,Xe),te=ye.id,oe=Xe.id}let de=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Me=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,Ie=!!p.map,qe=!!p.matcap,nt=!!F,Ve=nt&&F.isPMREMTexture===!0,Bt=!!p.aoMap,vt=!!p.lightMap,Ht=!!p.bumpMap&&p.wireframe===!1,Et=!!p.normalMap,kn=!!p.displacementMap,Kt=!!p.emissiveMap,Mn=!!p.metalnessMap,Pn=!!p.roughnessMap,Ln=p.anisotropy>0,V=p.clearcoat>0,Dn=p.diffuseRoughness>0,Tt=p.dispersion>0,At=p.retroreflectivity>0,fe=p.iridescence>0,Vt=p.sheen>0,Fe=p.transmission>0,He=Ln&&!!p.anisotropyMap,I=V&&!!p.clearcoatMap,S=V&&!!p.clearcoatNormalMap,q=V&&!!p.clearcoatRoughnessMap,ie=Dn&&!!p.diffuseRoughnessMap,ee=fe&&!!p.iridescenceMap,ue=fe&&!!p.iridescenceThicknessMap,pe=Vt&&!!p.sheenColorMap,K=Vt&&!!p.sheenRoughnessMap,j=!!p.specularMap,he=!!p.specularColorMap,Ee=!!p.specularIntensityMap,D=Fe&&!!p.transmissionMap,J=Fe&&!!p.thicknessMap,se=!!p.gradientMap,le=!!p.alphaMap,xe=p.alphaTest>0,ve=!!p.alphaHash,Oe=!!p.extensions,re=Si;p.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(re=i.toneMapping);let We=Ve?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ce={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:_e,fragmentShader:W,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:oe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:Me,instancingColor:Me&&U.instanceColor!==null,instancingMorph:Me&&U.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ie,matcap:qe,envMap:nt,envMapMode:nt&&F.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?We.length-1:null,envMapSize:Ve?We[0].width:null,aoMap:Bt,lightMap:vt,bumpMap:Ht,normalMap:Et,displacementMap:kn,emissiveMap:Kt,normalMapObjectSpace:Et&&p.normalMapType===Tp,normalMapTangentSpace:Et&&p.normalMapType===Ah,packedNormalMap:Et&&p.normalMapType===Ah&&Ub(p.normalMap.format),metalnessMap:Mn,roughnessMap:Pn,anisotropy:Ln,anisotropyMap:He,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Dn,diffuseRoughnessMap:ie,dispersion:Tt,retroreflection:At,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:Vt,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:j,specularColorMap:he,specularIntensityMap:Ee,transmission:Fe,transmissionMap:D,thicknessMap:J,gradientMap:se,opaque:p.transparent===!1&&p.blending===kr&&p.alphaToCoverage===!1,alphaMap:le,alphaTest:xe,alphaHash:ve,combine:p.combine,mapUv:Ie&&f(p.map.channel),aoMapUv:Bt&&f(p.aoMap.channel),lightMapUv:vt&&f(p.lightMap.channel),bumpMapUv:Ht&&f(p.bumpMap.channel),normalMapUv:Et&&f(p.normalMap.channel),displacementMapUv:kn&&f(p.displacementMap.channel),emissiveMapUv:Kt&&f(p.emissiveMap.channel),metalnessMapUv:Mn&&f(p.metalnessMap.channel),roughnessMapUv:Pn&&f(p.roughnessMap.channel),anisotropyMapUv:He&&f(p.anisotropyMap.channel),clearcoatMapUv:I&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:j&&f(p.specularMap.channel),specularColorMapUv:he&&f(p.specularColorMap.channel),specularIntensityMapUv:Ee&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:J&&f(p.thicknessMap.channel),alphaMapUv:le&&f(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Ln),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Ie||le),fog:!!A,useFog:p.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ie&&p.map.isVideoTexture===!0&&et.getTransfer(p.map.colorSpace)===dt,decodeVideoTextureEmissive:Kt&&p.emissiveMap.isVideoTexture===!0&&et.getTransfer(p.emissiveMap.colorSpace)===dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Mi,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Oe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&p.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)y.push(C),y.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(m(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function m(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let y=d[p.type],C;if(y){let R=Ai[y];C=jo.clone(R.uniforms)}else C=p.uniforms;return C}function T(p,y){let C=u.get(y);return C!==void 0?++C.usedTimes:(C=new Db(i,y,p,s),c.push(C),u.set(y,C)),C}function _(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){a.remove(p)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:T,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:M}}function Ob(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function om(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,v,m,g){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=o(d),b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,f,x,v,m,g,b){b.reversedDepth===!0&&(m=-m);let T=a(d,f,x,v,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(d,f,x,v,m,g){let b=a(d,f,x,v,m,g);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,f){t.length>1&&t.sort(d||Bb),n.length>1&&n.sort(f||rm),s.length>1&&s.sort(f||rm)}function h(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function zb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new om,i.set(n,[o])):s>=r.length?(o=new om,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vb=0;function Gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wb(i){let e=new kb,t=Hb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ot,o=new ot;function a(c){let u=0,h=0,d=0,f=0,x=0,v=0,m=0,g=0,b=0,T=0,_=0,E=0,M=0,p=0,y=0,C=0;c.sort(Gb);for(let U=0,O=c.length;U<O;U++){let A=c[U],L=A.color,P=A.intensity,N=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ei?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=L.r*P,h+=L.g*P,d+=L.b*P;else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=F;let Z=z.getViewportCount();for(let Q=0;Q<Z;Q++)n.sunShadowMatrix[v+Q]=z.getMatrix(Q),n.sunShadowCascade[v+Q]=z._cascadeData[Q];v+=Z,x++}n.sun[f]=G,f++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=A.shadow.matrix,E++}n.directional[m]=G,m++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(L).multiplyScalar(P),G.distance=N,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[b]=G;let z=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,z.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[b]=z.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=F,p++}b++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(L).multiplyScalar(P),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=G,T++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let z=A.shadow,H=t.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(P),G.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[_]=G,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==T||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=T,n.point.length=g,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=T,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=y,n.version=Vb++)}function l(c,u){let h=0,d=0,f=0,x=0,v=0,m=0,g=u.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let _=c[b];if(_.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(_.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function am(i){let e=new Wb(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new am(i),e.set(s,[a])):r>=o.length?(a=new am(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$b=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],lm=new ot,Qo=new B,zh=new B;function Jb(i,e,t){let n=new Bs,s=new De,r=new De,o=new at,a=new Dl,l=new Nl,c={},u=t.maxTextureSize,h={[hs]:gn,[gn]:hs,[Mi]:Mi},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Xb,fragmentShader:Yb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Wt;x.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Mt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let g=this.type;this.render=function(M,p,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===rp&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let A=g!==this.type;A&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=M.length;L<P;L++){let N=M[L],F=N.shadow;if(F===void 0){ze("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===zr){if(N.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Rt(s.x,s.y,{format:Ei,type:qt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Jn(s.x,s.y,Qt),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ft,F.map.depthTexture.magFilter=ft}else N.isPointLight?(F.map=new ta(s.x),F.map.depthTexture=new Do(s.x,Rn)):(F.map=new Rt(s.x,s.y),F.map.depthTexture=new Jn(s.x,s.y,Rn)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=gi,this.type===Ho?(F.map.depthTexture.compareFunction=z?Ch:Rh,F.map.depthTexture.minFilter=Lt,F.map.depthTexture.magFilter=Lt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ft,F.map.depthTexture.magFilter=ft);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let H=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,y);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let Q=0;Q<H;Q++){let _e=F.getCamera(Q);if(N.isPointLight){let W=F.camera,te=F.matrix,oe=N.distance||W.far;oe!==W.far&&(W.far=oe,W.updateProjectionMatrix()),Qo.setFromMatrixPosition(N.matrixWorld),W.position.copy(Qo),zh.copy(W.position),zh.add(Zb[Q]),W.up.copy($b[Q]),W.lookAt(zh),W.updateMatrixWorld(),te.makeTranslation(-Qo.x,-Qo.y,-Qo.z),lm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(lm,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(F.map),i.clear());let W=F.getViewport(Q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o)}n=F.getFrustum(Q),_(p,y,_e,N,Z,this.type)}F.isPointLightShadow!==!0&&this.type===zr&&b(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,U)};function b(M,p){let y=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rt(s.x,s.y,{format:Ei,type:qt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,y,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,y,f,v,null)}function T(M,p,y,C){let R=null,U=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,A=p.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let P=L[A];P===void 0&&(P=R.clone(),L[A]=P,p.addEventListener("dispose",E)),R=P}if(R.visible=p.visible,R.wireframe=p.wireframe,C===zr?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:h[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=y}return R}function _(M,p,y,C,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let L=e.update(M),P=M.material;if(Array.isArray(P)){let N=L.groups;for(let F=0,G=N.length;F<G;F++){let z=N[F],H=P[z.materialIndex];if(H&&H.visible){let Z=T(M,H,C,U);M.onBeforeShadow(i,M,p,y,L,Z,z),i.renderBufferDirect(y,null,L,Z,M,z),M.onAfterShadow(i,M,p,y,L,Z,z)}}}else if(P.visible){let N=T(M,P,C,U);M.onBeforeShadow(i,M,p,y,L,N,null),i.renderBufferDirect(y,null,L,N,M,null),M.onAfterShadow(i,M,p,y,L,N,null)}}let A=M.children;for(let L=0,P=A.length;L<P;L++)_(A[L],p,y,C,R,U)}function E(M){M.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Kb(i,e){function t(){let D=!1,J=new at,se=null,le=new at(0,0,0,0);return{setMask:function(xe){se!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ve,Oe,re,We){We===!0&&(xe*=re,ve*=re,Oe*=re),J.set(xe,ve,Oe,re),le.equals(J)===!1&&(i.clearColor(xe,ve,Oe,re),le.copy(J))},reset:function(){D=!1,se=null,le.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,se=null,le=null,xe=null;return{setReversed:function(ve){if(J!==ve){let Oe=e.get("EXT_clip_control");ve?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),J=ve;let re=xe;xe=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(ve){ve?ae(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!D&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(J&&(ve=Fp[ve]),le!==ve){switch(ve){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ve}},setLocked:function(ve){D=ve},setClear:function(ve){xe!==ve&&(xe=ve,J&&(ve=1-ve),i.clearDepth(ve))},reset:function(){D=!1,se=null,le=null,xe=null,J=!1}}}function s(){let D=!1,J=null,se=null,le=null,xe=null,ve=null,Oe=null,re=null,We=null;return{setTest:function(Ce){D||(Ce?ae(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!D&&(i.stencilMask(Ce),J=Ce)},setFunc:function(Ce,ye,Xe){(se!==Ce||le!==ye||xe!==Xe)&&(i.stencilFunc(Ce,ye,Xe),se=Ce,le=ye,xe=Xe)},setOp:function(Ce,ye,Xe){(ve!==Ce||Oe!==ye||re!==Xe)&&(i.stencilOp(Ce,ye,Xe),ve=Ce,Oe=ye,re=Xe)},setLocked:function(Ce){D=Ce},setClear:function(Ce){We!==Ce&&(i.clearStencil(Ce),We=Ce)},reset:function(){D=!1,J=null,se=null,le=null,xe=null,ve=null,Oe=null,re=null,We=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,b=null,T=null,_=null,E=null,M=null,p=null,y=new Ze(0,0,0),C=0,R=!1,U=null,O=null,A=null,L=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=G>=2);let H=null,Z={},Q=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),W=new at().fromArray(Q),te=new at().fromArray(_e);function oe(D,J,se,le){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(D,ve),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<se;Oe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(J+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let de={};de[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ar),Et(!1),kn(ah),ae(i.CULL_FACE),vt(Vi);function ae(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Me(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ge(D,J){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[D]===J?!1:(i.bindFramebuffer(D,J),d[D]=J,!0)}function Ie(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function qe(D,J){let se=x,le=!1;if(D){se=f.get(J),se===void 0&&(se=[],f.set(J,se));let xe=D.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Oe=xe.length;ve<Oe;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=xe.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function nt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Ve={[Hs]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};Ve[lp]=i.MIN,Ve[cp]=i.MAX;let Bt={[up]:i.ZERO,[Vs]:i.ONE,[hp]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[mp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[gp]:i.ONE_MINUS_DST_COLOR,[pp]:i.ONE_MINUS_DST_ALPHA,[_p]:i.CONSTANT_COLOR,[vp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(D,J,se,le,xe,ve,Oe,re,We,Ce){if(D===Vi){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),D!==Hr){if(D!==g||Ce!==R){if((b!==Hs||E!==Hs)&&(i.blendEquation(i.FUNC_ADD),b=Hs,E=Hs),Ce)switch(D){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",D);break}else switch(D){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",D);break}T=null,_=null,M=null,p=null,y.set(0,0,0),C=0,g=D,R=Ce}return}xe=xe||J,ve=ve||se,Oe=Oe||le,(J!==b||xe!==E)&&(i.blendEquationSeparate(Ve[J],Ve[xe]),b=J,E=xe),(se!==T||le!==_||ve!==M||Oe!==p)&&(i.blendFuncSeparate(Bt[se],Bt[le],Bt[ve],Bt[Oe]),T=se,_=le,M=ve,p=Oe),(re.equals(y)===!1||We!==C)&&(i.blendColor(re.r,re.g,re.b,We),y.copy(re),C=We),g=D,R=!1}function Ht(D,J){D.side===Mi?Me(i.CULL_FACE):ae(i.CULL_FACE);let se=D.side===gn;J&&(se=!se),Et(se),D.blending===kr&&D.transparent===!1?vt(Vi):vt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let le=D.stencilWrite;a.setTest(le),le&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Mn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function kn(D){D!==ip?(ae(i.CULL_FACE),D!==O&&(D===ah?i.cullFace(i.BACK):D===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),O=D}function Kt(D){D!==A&&(F&&i.lineWidth(D),A=D)}function Mn(D,J,se){D?(ae(i.POLYGON_OFFSET_FILL),(L!==J||P!==se)&&(L=J,P=se,o.getReversed()&&(J=-J,se=-se),i.polygonOffset(J,se))):Me(i.POLYGON_OFFSET_FILL)}function Pn(D){D?ae(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Ln(D){D===void 0&&(D=i.TEXTURE0+N-1),H!==D&&(i.activeTexture(D),H=D)}function V(D,J,se){se===void 0&&(H===null?se=i.TEXTURE0+N-1:se=H);let le=Z[se];le===void 0&&(le={type:void 0,texture:void 0},Z[se]=le),(le.type!==D||le.texture!==J)&&(H!==se&&(i.activeTexture(se),H=se),i.bindTexture(D,J||de[D]),le.type=D,le.texture=J)}function Dn(){let D=Z[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function fe(){try{i.texSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ee(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function ue(D,J){h[D]!==J&&(i.pixelStorei(D,J),h[D]=J)}function pe(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function K(D){te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function j(D,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let le=se.get(D);le===void 0&&(le=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,le,le),se.set(D,le))}function he(D,J,se){let xe=c.get(J).get(D);l[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),l[xe]=se)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,Z={},d={},l={},f=new WeakMap,x=[],v=null,m=!1,g=null,b=null,T=null,_=null,E=null,M=null,p=null,y=new Ze(0,0,0),C=0,R=!1,U=null,O=null,A=null,L=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Me,bindFramebuffer:Ge,getBoundFramebuffer:Ie,drawBuffers:qe,useProgram:nt,setBlending:vt,setMaterial:Ht,setFlipSided:Et,setCullFace:kn,setLineWidth:Kt,setPolygonOffset:Mn,setScissorTest:Pn,activeTexture:Ln,bindTexture:V,unbindTexture:Dn,compressedTexImage2D:Tt,compressedTexImage3D:At,texImage2D:q,texImage3D:ie,pixelStorei:ue,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:he,texStorage2D:I,texStorage3D:S,texSubImage2D:fe,texSubImage3D:Vt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:He,scissor:pe,viewport:K,reset:Ee}}function jb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):Rr("canvas")}function b(I,S,q){let ie=1,ee=He(I);if((ee.width>q||ee.height>q)&&(ie=q/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(ie*ee.width),pe=Math.floor(ie*ee.height);d===void 0&&(d=g(ue,pe));let K=S?g(ue,pe):d;return K.width=ue,K.height=pe,K.getContext("2d").drawImage(I,0,0,ue,pe),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+pe+")."),K}else return"data"in I&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function T(I){return I.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,q,ie,ee,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(q===i.FLOAT&&(K=i.R32F),q===i.HALF_FLOAT&&(K=i.R16F),q===i.UNSIGNED_BYTE&&(K=i.R8),q===i.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),q===i.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.R8UI),q===i.UNSIGNED_SHORT&&(K=i.R16UI),q===i.UNSIGNED_INT&&(K=i.R32UI),q===i.BYTE&&(K=i.R8I),q===i.SHORT&&(K=i.R16I),q===i.INT&&(K=i.R32I)),S===i.RG&&(q===i.FLOAT&&(K=i.RG32F),q===i.HALF_FLOAT&&(K=i.RG16F),q===i.UNSIGNED_BYTE&&(K=i.RG8),q===i.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),q===i.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RG8UI),q===i.UNSIGNED_SHORT&&(K=i.RG16UI),q===i.UNSIGNED_INT&&(K=i.RG32UI),q===i.BYTE&&(K=i.RG8I),q===i.SHORT&&(K=i.RG16I),q===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGB8UI),q===i.UNSIGNED_SHORT&&(K=i.RGB16UI),q===i.UNSIGNED_INT&&(K=i.RGB32UI),q===i.BYTE&&(K=i.RGB8I),q===i.SHORT&&(K=i.RGB16I),q===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),q===i.UNSIGNED_INT&&(K=i.RGBA32UI),q===i.BYTE&&(K=i.RGBA8I),q===i.SHORT&&(K=i.RGBA16I),q===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),q===i.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let j=ue?To:et.getTransfer(ee);q===i.FLOAT&&(K=i.RGBA32F),q===i.HALF_FLOAT&&(K=i.RGBA16F),q===i.UNSIGNED_BYTE&&(K=j===dt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),q===i.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(I,S){let q;return I?S===null||S===Rn||S===Gs?q=i.DEPTH24_STENCIL8:S===Qt?q=i.DEPTH32F_STENCIL8:S===Vr&&(q=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rn||S===Gs?q=i.DEPTH_COMPONENT24:S===Qt?q=i.DEPTH_COMPONENT32F:S===Vr&&(q=i.DEPTH_COMPONENT16),q}function y(I,S){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==ft&&I.minFilter!==Lt?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=new WeakRef(I);n.get(I).__ref=S,x.add(S),v.register(I,S,S)}function R(I){let S=n.get(I).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function U(I){A(I.target)}function O(I){L(I.target)}function A(I){I.removeEventListener("dispose",U),R(I),N(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function L(I){I.removeEventListener("dispose",O),R(I),G(I)}function P(){for(let I of x){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):A(S))}x.clear(),h.clear()}function N(I){let S=n.get(I);if(S.__webglInit===void 0)return;let q=I.source,ie=f.get(q);if(ie){let ee=ie[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(I),Object.keys(ie).length===0&&f.delete(q)}n.remove(I)}function F(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let q=I.source,ie=f.get(q);delete ie[S.__cacheKey],o.memory.textures--}function G(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&A(q),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ue=0;ue<S.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=I.textures;for(let ee=0,ue=ie.length;ee<ue;ee++){let pe=n.get(ie[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(ie[ee])}n.remove(I)}let z=0;function H(){z=0}function Z(){return z}function Q(I){z=I}function _e(){let I=z;return I>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function W(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function te(I,S){let q=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let ie=I.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,I,S);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function oe(I,S){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,S);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function de(I,S){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,S);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function ae(I,S){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Ht(q,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let Me={[Hi]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},Ge={[ft]:i.NEAREST,[Xl]:i.NEAREST_MIPMAP_NEAREST,[yh]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[wp]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Rp]:i.NEVER,[Ih]:i.ALWAYS,[Cp]:i.LESS,[Rh]:i.LEQUAL,[Ip]:i.EQUAL,[Ch]:i.GEQUAL,[Pp]:i.GREATER,[Lp]:i.NOTEQUAL};function qe(I,S){let q=S.magFilter,ie=S.minFilter;if(S.type===Qt&&S.format!==gi&&S.format!==wi&&e.has("OES_texture_float_linear")===!1&&((q!==ft||ie!==ft&&ie!==Xl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=ft,ie=ie!==ft&&ie!==Lt&&S.mipmaps.length>0?Xl:ft),i.texParameteri(I,i.TEXTURE_WRAP_S,Me[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Me[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Me[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ge[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ge[ie]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ft||S.minFilter!==yh&&S.minFilter!==jn||S.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function nt(I,S){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",U),C(S));let ie=S.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let ue=W(S);if(ue!==I.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ee[ue].usedTimes++;let pe=ee[I.__cacheKey];pe!==void 0&&(ee[I.__cacheKey].usedTimes--,pe.usedTimes===0&&F(S)),I.__cacheKey=ue,I.__webglTexture=ee[ue].texture}return q}function Ve(I,S,q){return Math.floor(Math.floor(I/q)/S)}function Bt(I,S,q,ie){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ie,S.data);else{ue.sort((Ee,D)=>Ee.start-D.start);let pe=0;for(let Ee=1;Ee<ue.length;Ee++){let D=ue[pe],J=ue[Ee],se=D.start+D.count,le=Ve(J.start,S.width,4),xe=Ve(D.start,S.width,4);J.start<=se+1&&le===xe&&Ve(J.start+J.count-1,S.width,4)===le?D.count=Math.max(D.count,J.start+J.count-D.start):(++pe,ue[pe]=J)}ue.length=pe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ee=0,D=ue.length;Ee<D;Ee++){let J=ue[Ee],se=Math.floor(J.start/4),le=Math.ceil(J.count/4),xe=se%S.width,ve=Math.floor(se/S.width),Oe=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,Oe,re,q,ie,S.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function vt(I,S,q){let ie=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=i.TEXTURE_3D);let ee=nt(I,S),ue=S.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+q);let pe=n.get(ue);if(ue.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let re=et.getPrimaries(et.workingColorSpace),We=S.colorSpace===Cn?null:et.getPrimaries(S.colorSpace),Ce=S.colorSpace===Cn||re===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=b(S.image,!1,s.maxTextureSize);j=Fe(S,j);let he=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),D=M(S.internalFormat,he,Ee,S.normalized,S.colorSpace,S.isVideoTexture);qe(ie,S);let J,se=S.mipmaps,le=S.isVideoTexture!==!0,xe=pe.__version===void 0||ee===!0,ve=ue.dataReady,Oe=y(S,j);if(S.isDepthTexture)D=p(S.format===wi,S.type),xe&&(le?t.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,he,Ee,null));else if(S.isDataTexture)if(se.length>0){le&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,D,se[0].width,se[0].height);for(let re=0,We=se.length;re<We;re++)J=se[re],le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,Ee,J.data):t.texImage2D(i.TEXTURE_2D,re,D,J.width,J.height,0,he,Ee,J.data);S.generateMipmaps=!1}else le?(xe&&t.texStorage2D(i.TEXTURE_2D,Oe,D,j.width,j.height),ve&&Bt(S,j,he,Ee)):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,he,Ee,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,D,se[0].width,se[0].height,j.depth);for(let re=0,We=se.length;re<We;re++)if(J=se[re],S.format!==Qn)if(he!==null)if(le){if(ve)if(S.layerUpdates.size>0){let Ce=Oh(J.width,J.height,S.format,S.type);for(let ye of S.layerUpdates){let Xe=J.data.subarray(ye*Ce/J.data.BYTES_PER_ELEMENT,(ye+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ye,J.width,J.height,1,he,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,he,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,D,J.width,J.height,j.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,he,Ee,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,D,J.width,J.height,j.depth,0,he,Ee,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,D,se[0].width,se[0].height);for(let re=0,We=se.length;re<We;re++)J=se[re],S.format!==Qn?he!==null?le?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(i.TEXTURE_2D,re,D,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,Ee,J.data):t.texImage2D(i.TEXTURE_2D,re,D,J.width,J.height,0,he,Ee,J.data)}else if(S.isDataArrayTexture)if(le){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,D,j.width,j.height,j.depth),ve)if(S.layerUpdates.size>0){let re=Oh(j.width,j.height,S.format,S.type);for(let We of S.layerUpdates){let Ce=j.data.subarray(We*re/j.data.BYTES_PER_ELEMENT,(We+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,j.width,j.height,1,he,Ee,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,Ee,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,he,Ee,j.data);else if(S.isData3DTexture)le?(xe&&t.texStorage3D(i.TEXTURE_3D,Oe,D,j.width,j.height,j.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,Ee,j.data)):t.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,he,Ee,j.data);else if(S.isFramebufferTexture){if(xe)if(le)t.texStorage2D(i.TEXTURE_2D,Oe,D,j.width,j.height);else{let re=j.width,We=j.height;for(let Ce=0;Ce<Oe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,D,re,We,0,he,Ee,null),re>>=1,We>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==re){re.appendChild(j),h.add(S),re.onpaint=Xe=>{let zt=Xe.changedElements;for(let Hn of h)zt.includes(Hn.image)&&(Hn.needsUpdate=!0)},re.requestPaint();return}let We;try{We=re.getElementImageDefaultSize(j)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;re.requestPaint();return}let Ce=Math.ceil(We.width),ye=Math.ceil(We.height);if(Ce===0||ye===0)return;(xe||I.__width!==Ce||I.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ce,I.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ce,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&xe){let re=He(se[0]);t.texStorage2D(i.TEXTURE_2D,Oe,D,re.width,re.height)}for(let re=0,We=se.length;re<We;re++)J=se[re],le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,Ee,J):t.texImage2D(i.TEXTURE_2D,re,D,he,Ee,J);S.generateMipmaps=!1}else if(le){if(xe){let re=He(j);t.texStorage2D(i.TEXTURE_2D,Oe,D,re.width,re.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ee,j)}else t.texImage2D(i.TEXTURE_2D,0,D,he,Ee,j);T(S)&&S.mipmapsAutoUpdate===!0&&_(ie),pe.__version=ue.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ht(I,S,q){if(S.image.length!==6)return;let ie=nt(I,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let ue=n.get(ee);if(ee.version!==ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let pe=et.getPrimaries(et.workingColorSpace),K=S.colorSpace===Cn?null:et.getPrimaries(S.colorSpace),j=S.colorSpace===Cn||pe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=S.isCompressedTexture||S.image[0].isCompressedTexture,Ee=S.image[0]&&S.image[0].isDataTexture,D=[];for(let ye=0;ye<6;ye++)!he&&!Ee?D[ye]=b(S.image[ye],!0,s.maxCubemapSize):D[ye]=Ee?S.image[ye].image:S.image[ye],D[ye]=Fe(S,D[ye]);let J=D[0],se=r.convert(S.format,S.colorSpace),le=r.convert(S.type),xe=M(S.internalFormat,se,le,S.normalized,S.colorSpace),ve=S.isVideoTexture!==!0,Oe=ue.__version===void 0||ie===!0,re=ee.dataReady,We=y(S,J);qe(i.TEXTURE_CUBE_MAP,S);let Ce;if(S.isDepthTexture){if(xe=p(S.format===wi,S.type),Oe)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,J.width,J.height,0,se,le,null)}else if(he){ve&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,xe,J.width,J.height);for(let ye=0;ye<6;ye++){Ce=D[ye].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let zt=Ce[Xe];S.format!==Qn?se!==null?ve?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,zt.width,zt.height,se,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,xe,zt.width,zt.height,0,zt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,zt.width,zt.height,se,le,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,xe,zt.width,zt.height,0,se,le,zt.data)}}}else{if(Ce=S.mipmaps,ve&&Oe){Ce.length>0&&We++;let ye=He(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,D[ye].width,D[ye].height,se,le,D[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,D[ye].width,D[ye].height,0,se,le,D[ye].data);for(let Xe=0;Xe<Ce.length;Xe++){let Hn=Ce[Xe].image[ye].image;ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,Hn.width,Hn.height,se,le,Hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,xe,Hn.width,Hn.height,0,se,le,Hn.data)}}else{ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,le,D[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,se,le,D[ye]);for(let Xe=0;Xe<Ce.length;Xe++){let zt=Ce[Xe];ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,se,le,zt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,xe,se,le,zt.image[ye])}}}T(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Et(I,S,q,ie,ee,ue){let pe=r.convert(q.format,q.colorSpace),K=r.convert(q.type),j=M(q.internalFormat,pe,K,q.normalized,q.colorSpace),he=n.get(S),Ee=n.get(q);if(Ee.__renderTarget=S,!he.__hasExternalTextures){let D=Math.max(1,S.width>>ue),J=Math.max(1,S.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,j,D,J,S.depth,0,pe,K,null):t.texImage2D(ee,ue,j,D,J,0,pe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,Ee.__webglTexture,0,At(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,Ee.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(I,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let ie=S.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ue=p(S.stencilBuffer,ee),pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(S),ue,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(S),ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{let ie=S.textures;for(let ee=0;ee<ie.length;ee++){let ue=ie[ee],pe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),j=M(ue.internalFormat,pe,K,ue.normalized,ue.colorSpace);fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(S),j,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(I,S,q){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(S.depthTexture);ee.__renderTarget=S;let ue=ie?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||ue.width!==S.width||ue.height!==S.height)&&(ue.width=S.width,ue.height=S.height,S.depthTexture.needsUpdate=!0),ie?ae(S.depthTexture,0):te(S.depthTexture,0);let pe=ee.__webglTexture,K=At(S),j=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,he=S.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===gi)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,pe,0);else if(S.depthTexture.format===wi)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(I){let S=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ie}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)Kt(S.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Kt(S.__webglFramebuffer[0],I,0):Kt(S.__webglFramebuffer,I,0);else if(q){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=i.createRenderbuffer(),kn(S.__webglDepthbuffer[ie],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),kn(S.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(I,S,q){let ie=n.get(I);S!==void 0&&Et(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Mn(I)}function Ln(I){let S=I.texture,q=n.get(I),ie=n.get(S);I.addEventListener("dispose",O),C(I);let ee=I.textures,ue=I.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=S.version,o.memory.textures++),ue){q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){q.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)q.__webglFramebuffer[K][j]=i.createFramebuffer()}else q.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)q.__webglFramebuffer[K]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(pe)for(let K=0,j=ee.length;K<j;K++){let he=n.get(ee[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];q.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[K]);let he=r.convert(j.format,j.colorSpace),Ee=r.convert(j.type),D=M(j.internalFormat,he,Ee,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),J=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,q.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),kn(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),qe(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Et(q.__webglFramebuffer[K][j],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Et(q.__webglFramebuffer[K],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,j=ee.length;K<j;K++){let he=ee[K],Ee=n.get(he),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ee.__webglTexture),qe(D,he),Et(q.__webglFramebuffer,I,he,i.COLOR_ATTACHMENT0+K,D,0),T(he)&&_(D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),qe(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)Et(q.__webglFramebuffer[j],I,S,i.COLOR_ATTACHMENT0,K,j);else Et(q.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,K,0);T(S)?_(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Mn(I)}function V(I){let S=I.textures;for(let q=0,ie=S.length;q<ie;q++){let ee=S[q];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let ue=E(I),pe=n.get(ee).__webglTexture;t.bindTexture(ue,pe),_(ue),t.unbindTexture()}}}let Dn=[];function Tt(I){if(I.samples>0){if(fe(I)===!1){let S=I.textures,q=I.width,ie=I.height,ee=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),K=S.length>1;if(K)for(let he=0;he<S.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<S.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let Ee=n.get(S[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,ee,i.NEAREST),l===!0&&(Dn.length=0,Dn.push(i.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Dn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<S.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let Ee=n.get(S[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function fe(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Fe(I,S){let q=I.colorSpace,ie=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Ds&&q!==Cn&&(et.getTransfer(q)===dt?(ie!==Qn||ee!==An)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",q)),S}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=Q,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=de,this.setTextureCube=ae,this.rebindTextures=Pn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=fe,this.dispose=P}function Qb(i,e){function t(n,s=Cn){let r,o=et.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===qt)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Th)return i.RGB;if(n===Qn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===Zo||n===$o)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===Jo||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===bc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===wc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Ko||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new Yh,g={},b=t.getContextAttributes(),T=null,_=null,E=[],M=[],p=new De,y=null,C=null,R=new jt;R.viewport=new at;let U=new jt;U.viewport=new at;let O=[R,U],A=new ql,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=E[W];return te===void 0&&(te=new Lr,E[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=E[W];return te===void 0&&(te=new Lr,E[W]=te),te.getGripSpace()},this.getHand=function(W){let te=E[W];return te===void 0&&(te=new Lr,E[W]=te),te.getHandSpace()};function N(W){let te=M.indexOf(W.inputSource);if(te===-1)return;let oe=E[te];oe!==void 0&&(oe.update(W.inputSource,W.frame,c||o),oe.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let W=0;W<E.length;W++){let te=M[W];te!==null&&(M[W]=null,E[W].disconnect(te))}L=null,P=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,_=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,de=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=b.stencil?wi:gi,de=b.stencil?Gs:Rn);let Me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Rt(d.textureWidth,d.textureHeight,{format:Qn,type:An,depthTexture:new Jn(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Rt(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let te=0;te<W.removed.length;te++){let oe=W.removed[te],de=M.indexOf(oe);de>=0&&(M[de]=null,E[de].disconnect(oe))}for(let te=0;te<W.added.length;te++){let oe=W.added[te],de=M.indexOf(oe);if(de===-1){for(let Me=0;Me<E.length;Me++)if(Me>=M.length){M.push(oe),de=Me;break}else if(M[Me]===null){M[Me]=oe,de=Me;break}if(de===-1)break}let ae=E[de];ae&&ae.connect(oe)}}function z(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,oe=W.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),A.near=U.near=R.near=te,A.far=U.far=R.far=oe,(L!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,P=A.far),A.layers.mask=W.layers.mask|6,R.layers.mask=A.layers.mask&-5,U.layers.mask=A.layers.mask&-3;let de=W.parent,ae=A.cameras;z(A,de);for(let Me=0;Me<ae.length;Me++)z(ae[Me],de);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),H(W,A,de)};function H(W,te,oe){oe===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(oe.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=El*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(W){return g[W]};let Z=null;function Q(W,te){if(u=te.getViewerPose(c||o),x=te,u!==null){let oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let de=!1;oe.length!==A.cameras.length&&(A.cameras.length=0,de=!0);for(let Ie=0;Ie<oe.length;Ie++){let qe=oe[Ie],nt=null;if(f!==null)nt=f.getViewport(qe);else{let Bt=h.getViewSubImage(d,qe);nt=Bt.viewport,Ie===0&&(e.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(_))}let Ve=O[Ie];Ve===void 0&&(Ve=new jt,Ve.layers.enable(Ie),Ve.viewport=new at,O[Ie]=Ve),Ve.matrix.fromArray(qe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(qe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(nt.x,nt.y,nt.width,nt.height),Ie===0&&(A.matrix.copy(Ve.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),de===!0&&A.cameras.push(Ve)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ie=h.getDepthInformation(oe[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ie=0;Ie<oe.length;Ie++){let qe=oe[Ie].camera;if(qe){let nt=g[qe];nt||(nt=new No,g[qe]=nt);let Ve=h.getCameraImage(qe);nt.sourceTexture=Ve}}}}for(let oe=0;oe<E.length;oe++){let de=M[oe],ae=E[oe];de!==null&&ae!==void 0&&ae.update(de,te,c||o)}Z&&Z(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let _e=new cm;_e.setAnimationLoop(Q),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},n1=new ot,vm=new Ue;vm.set(-1,0,0,0,1,0,0,0,1);function i1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,T,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,_=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,e,t,n){let s={},r={};function o(b,T){let _=T.program;n.uniformBlockBinding(b,_,s[b.id])}function a(b,T){let _=s[b.id];_===void 0&&(x(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(b,E);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let T=i.createBuffer(),_=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],_=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,p=_.length;M<p;M++){let y=_[M];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)u(y[C],M,C,E);else u(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,T,_,E){if(d(b,T,_,E)===!0){let M=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let C=0;C<p.length;C++){let R=p[C],U=v(R,!0);h(R,b.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function h(b,T,_){typeof b=="number"||typeof b=="boolean"?T[_]=b:b.isMatrix3?(T[_]=b.elements[0],T[_+1]=b.elements[1],T[_+2]=b.elements[2],T[_+3]=0,T[_+4]=b.elements[3],T[_+5]=b.elements[4],T[_+6]=b.elements[5],T[_+7]=0,T[_+8]=b.elements[6],T[_+9]=b.elements[7],T[_+10]=b.elements[8],T[_+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-_),_):b.toArray(T,_)}function d(b,T,_,E){let M=b.value,p=T+"_"+_;if(Array.isArray(M)){E[p]===void 0&&(E[p]=[]);let y=E[p],C=!1;for(let R=0;R<M.length;R++)f(M[R],y,R)===!0&&(C=!0);return C}return f(M,E,p)}function f(b,T,_){if(T[_]===void 0)return typeof b=="number"||typeof b=="boolean"?T[_]=b:ArrayBuffer.isView(b)?T[_]=b.slice():T[_]=b.clone(),!0;{let E=T[_];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function x(b){let T=b.uniforms,_=0,E=16;for(let p=0,y=T.length;p<y;p++){let C=Array.isArray(T[p])?T[p]:[T[p]];for(let R=0,U=C.length;R<U;R++){let O=C[R],A=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(T[p])||Array.isArray(O.value),P=_;for(let F=0,G=A.length;F<G;F++){let z=A[F],H=v(z,L),Z=_%E,Q=Z%H.boundary,_e=Z+Q;_+=Q,_e!==0&&E-_e<H.storage&&(_+=E-_e),F===0&&(P=_),_+=H.storage}let N=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new N((_-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}let M=_%E;return M>0&&(_+=E-M),b.__size=_,b.__cache={},this}function v(b,T){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let T=b.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function o1(){return Ti===null&&(Ti=new vi(r1,16,16,Ei,qt),Ti.name="DFG_LUT",Ti.minFilter=Lt,Ti.magFilter=Lt,Ti.wrapS=pi,Ti.wrapT=pi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Fc=class{constructor(e={}){let{canvas:t=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=f,m=new Set([jl,Kl,Jl]),g=new Set([An,Rn,Vr,Gs,Zl,$l]),b=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,p=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,O=null,A=null,L=null,P=null;this._outputColorSpace=En;let N=0,F=0,G=null,z=-1,H=null,Z=new at,Q=new at,_e=null,W=new Ze(0),te=0,oe=t.width,de=t.height,ae=1,Me=null,Ge=null,Ie=new at(0,0,oe,de),qe=new at(0,0,oe,de),nt=!1,Ve=new Bs,Bt=new Cl,vt=!1,Ht=!1,Et=new ot,kn=new B,Kt=new at,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function Ln(){return G===null?ae:1}let V=n;function Dn(w,k){return t.getContext(w,k)}let Tt,At,fe,Vt,Fe,He,I,S,q,ie,ee,ue,pe,K,j,he,Ee,D,J,se,le,xe,ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let k="webgl2";if(V=Dn(k,w),V===null)throw Dn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(w){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ne("WebGLRenderer: "+w.message),w}function Oe(){Tt=new xy(V),Tt.init(),le=new Qb(V,Tt),At=new oy(V,Tt,e,le),fe=new Kb(V,Tt),At.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),A=V.createFramebuffer(),L=V.createFramebuffer(),P=V.createFramebuffer(),Vt=new yy(V),Fe=new Ob,He=new jb(V,Tt,fe,Fe,At,le,Vt),I=new gy(R),S=new vx(V),xe=new sy(V,S),q=new _y(V,S,Vt,xe),ie=new My(V,q,S,xe,Vt),D=new by(V,At,He),j=new ay(Fe),ee=new Fb(R,I,Tt,At,xe,j),ue=new i1(R,Fe),pe=new zb,K=new qb(Tt),Ee=new iy(R,I,fe,ie,x,l),he=new Jb(R,ie,At),ve=new s1(V,Vt,At,fe),J=new ry(V,Tt,Vt),se=new vy(V,Tt,Vt),Vt.programs=ee.programs,R.capabilities=At,R.extensions=Tt,R.properties=Fe,R.renderLists=pe,R.shadowMap=he,R.state=fe,R.info=Vt}v!==An&&(C=new wy(v,t.width,t.height,a,s,r));let re=new Zh(R,V);this.xr=re,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(w){w===void 0||w===ae||(ae=w,this.setSize(oe,de,!1))},this.getSize=function(w){return w.set(oe,de)},this.setSize=function(w,k,$=!0){if(re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=w,de=k,t.width=Math.floor(w*ae),t.height=Math.floor(k*ae),$===!0&&(t.style.width=w+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(oe*ae,de*ae).floor()},this.setDrawingBufferSize=function(w,k,$){oe=w,de=k,ae=$,t.width=Math.floor(w*$),t.height=Math.floor(k*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===An){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,k,$,X){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,k,$,X),fe.viewport(Z.copy(Ie).multiplyScalar(Ln()).round())},this.getScissor=function(w){return w.copy(qe)},this.setScissor=function(w,k,$,X){w.isVector4?qe.set(w.x,w.y,w.z,w.w):qe.set(w,k,$,X),fe.scissor(Q.copy(qe).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){fe.setScissorTest(nt=w)},this.setOpaqueSort=function(w){Me=w},this.setTransparentSort=function(w){Ge=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,$=!0){let X=0;if(w){let Y=!1;if(G!==null){let me=G.texture.format;Y=m.has(me)}if(Y){let me=G.texture.type,Te=g.has(me),ge=Ee.getClearColor(),Se=Ee.getClearAlpha(),Le=ge.r,Be=ge.g,Qe=ge.b;Te?(b[0]=Le,b[1]=Be,b[2]=Qe,b[3]=Se,V.clearBufferuiv(V.COLOR,0,b)):(T[0]=Le,T[1]=Be,T[2]=Qe,T[3]=Se,V.clearBufferiv(V.COLOR,0,T))}else X|=V.COLOR_BUFFER_BIT}k&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C!==null&&C.dispose(),Ee.dispose(),pe.dispose(),K.dispose(),He.dispose(),Fe.dispose(),I.dispose(),ie.dispose(),q.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",xf),re.removeEventListener("sessionend",_f),Es.stop()};function We(w){w.preventDefault(),Ro("WebGLRenderer: Context Lost."),U=!0}function Ce(){Ro("WebGLRenderer: Context Restored."),U=!1;let w=Vt.autoReset,k=he.enabled,$=he.autoUpdate,X=he.needsUpdate,Y=he.type;Oe(),Vt.autoReset=w,he.enabled=k,he.autoUpdate=$,he.needsUpdate=X,he.type=Y}function ye(w){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let k=w.target;k.removeEventListener("dispose",Xe),zt(k)}function zt(w){Hn(w),Fe.remove(w)}function Hn(w){let k=Fe.get(w).programs;k!==void 0&&(k.forEach(function($){ee.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,$,X,Y,me){k===null&&(k=Mn);let Te=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=Tg(w,k,$,X,Y);fe.setMaterial(X,Te);let Se=$.index,Le=1;if(X.wireframe===!0){if(Se=q.getWireframeAttribute($),Se===void 0)return;Le=2}let Be=$.drawRange,Qe=$.attributes.position,Re=Be.start*Le,$e=(Be.start+Be.count)*Le;me!==null&&(Re=Math.max(Re,me.start*Le),$e=Math.min($e,(me.start+me.count)*Le)),Se!==null?(Re=Math.max(Re,0),$e=Math.min($e,Se.count)):Qe!=null&&(Re=Math.max(Re,0),$e=Math.min($e,Qe.count));let Ft=$e-Re;if(Ft<0||Ft===1/0)return;xe.setup(Y,X,ge,$,Se);let gt,pt=J;if(Se!==null&&(gt=S.get(Se),pt=se,pt.setIndex(gt)),Y.isMesh)X.wireframe===!0?(fe.setLineWidth(X.wireframeLinewidth*Ln()),pt.setMode(V.LINES)):pt.setMode(V.TRIANGLES);else if(Y.isLine){let nn=X.linewidth;nn===void 0&&(nn=1),fe.setLineWidth(nn*Ln()),Y.isLineSegments?pt.setMode(V.LINES):Y.isLineLoop?pt.setMode(V.LINE_LOOP):pt.setMode(V.LINE_STRIP)}else Y.isPoints?pt.setMode(V.POINTS):Y.isSprite&&pt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let nn=Y._multiDrawStarts,Ae=Y._multiDrawCounts,fn=Y._multiDrawCount,ht=Se?S.get(Se).bytesPerElement:1,Ts=Fe.get(X).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)Ts.setValue(V,"_gl_DrawID",sn),pt.render(nn[sn]/ht,Ae[sn])}else if(Y.isInstancedMesh)pt.renderInstances(Re,Ft,Y.count);else if($.isInstancedBufferGeometry){let nn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,nn);pt.renderInstances(Re,Ft,Ae)}else pt.render(Re,Ft)};function gf(w,k,$,X){O!==null&&w.isNodeMaterial&&O.setObject(X,w),vt===!0&&j.setState(w,$,!1),w.transparent===!0&&w.side===Mi&&w.forceSinglePass===!1?(w.side=gn,w.needsUpdate=!0,yo(w,k,X),w.side=hs,w.needsUpdate=!0,yo(w,k,X),w.side=Mi):yo(w,k,X)}this.compile=function(w,k,$=null){$===null&&($=w),O!==null&&O.renderStart(w,k,$),M=K.get($),M.init(k),y.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==$&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ht=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Ht),vt===!0&&j.setGlobalState(this.clippingPlanes,k),O!==null&&he.render(M.state.shadowsArray,$,k);let X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];gf(ge,$,k,Y),X.add(ge)}else gf(me,$,k,Y),X.add(me)}),M=y.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(w,k,$=null){let X=this.compile(w,k,$);return new Promise(Y=>{function me(){if(X.forEach(function(Te){let Se=Fe.get(Te).currentProgram;(Se===void 0||Se.isReady())&&X.delete(Te)}),X.size===0){Y(w);return}setTimeout(me,10)}Tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ru=null;function wg(w){Ru&&Ru(w)}function xf(){Es.stop()}function _f(){Es.start()}let Es=new cm;Es.setAnimationLoop(wg),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(w){Ru=w,re.setAnimationLoop(w),w===null?Es.stop():Es.start()},re.addEventListener("sessionstart",xf),re.addEventListener("sessionend",_f),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(w,k);let $=re.enabled===!0&&re.isPresenting===!0,X=C!==null&&(G===null||$)&&C.begin(R,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,G),M=K.get(w,y.length),M.init(k),M.state.textureUnits=He.getTextureUnits(),y.push(M),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Bt.setFromArrayCamera(k):Ve.setFromProjectionMatrix(Et,Un,k.reversedDepth),Ht=this.localClippingEnabled,vt=j.init(this.clippingPlanes,Ht),E=pe.get(w,p.length),E.init(),p.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Cu(Te,k,-1/0,R.sortObjects)}Cu(w,k,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Me,Ge),Pn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Pn&&Ee.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&j.beginShadows();let Y=M.state.shadowsArray;if(he.render(Y,w,k),vt===!0&&j.endShadows(),(X&&C.hasRenderPass())===!1){let Te=E.opaque,ge=E.transmissive;if(M.setupLights(),k.isArrayCamera){let Se=k.cameras;if(ge.length>0)for(let Le=0,Be=Se.length;Le<Be;Le++){let Qe=Se[Le];yf(Te,ge,w,Qe)}Pn&&Ee.render(w);for(let Le=0,Be=Se.length;Le<Be;Le++){let Qe=Se[Le];vf(E,w,Qe,Qe.viewport)}}else ge.length>0&&yf(Te,ge,w,k),Pn&&Ee.render(w),vf(E,w,k)}G!==null&&F===0&&(He.updateMultisampleRenderTarget(G),He.updateRenderTargetMipmap(G)),X&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),xe.resetDefaultState(),z=-1,H=null,y.pop(),y.length>0?(M=y[y.length-1],He.setTextureUnits(M.state.textureUnits),vt===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,O!==null&&O.renderEnd()};function Cu(w,k,$,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Te=k.isArrayCamera?Bt:Ve;if(!w.frustumCulled||w.intersectsFrustum(Te)){X&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let ge=ie.update(w),Se=w.material;Se.visible&&E.push(w,ge,Se,$,Kt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=k.isArrayCamera?Bt:Ve;if(!w.frustumCulled||w.intersectsFrustum(Te)){let ge=ie.update(w),Se=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Kt.copy(ge.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(Se)){let Le=ge.groups;for(let Be=0,Qe=Le.length;Be<Qe;Be++){let Re=Le[Be],$e=Se[Re.materialIndex];$e&&$e.visible&&E.push(w,ge,$e,$,Kt.z,Re,k)}}else Se.visible&&E.push(w,ge,Se,$,Kt.z,null,k)}}}let me=w.children;for(let Te=0,ge=me.length;Te<ge;Te++)Cu(me[Te],k,$,X)}function vf(w,k,$,X){let{opaque:Y,transmissive:me,transparent:Te}=w;M.setupLightsView($),vt===!0&&j.setGlobalState(R.clippingPlanes,$),X&&fe.viewport(Z.copy(X)),Y.length>0&&Ba(Y,k,$),me.length>0&&Ba(me,k,$),Te.length>0&&Ba(Te,k,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function yf(w,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Re=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Rt(1,1,{generateMipmaps:!0,type:Re?qt:An,minFilter:jn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let me=M.state.transmissionRenderTarget[X.id],Te=X.viewport||Z;me.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),Se=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(W),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),Pn&&Ee.render($);let Be=R.toneMapping;R.toneMapping=Si;let Qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),vt===!0&&j.setGlobalState(R.clippingPlanes,X),Ba(w,$,X),He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,Ft=k.length;$e<Ft;$e++){let gt=k[$e],{object:pt,geometry:nn,material:Ae,group:fn}=gt;if(Ae.side===Mi&&pt.layers.test(X.layers)){let ht=Ae.side;Ae.side=gn,Ae.needsUpdate=!0,bf(pt,$,X,nn,Ae,fn),Ae.side=ht,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(me),He.updateRenderTargetMipmap(me))}R.setRenderTarget(ge,Se,Le),R.setClearColor(W,te),Qe!==void 0&&(X.viewport=Qe),R.toneMapping=Be}function Ba(w,k,$){let X=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,me=w.length;Y<me;Y++){let Te=w[Y],{object:ge,geometry:Se,group:Le}=Te,Be=Te.material;Be.allowOverride===!0&&X!==null&&(Be=X),ge.layers.test($.layers)&&bf(ge,k,$,Se,Be,Le)}}function bf(w,k,$,X,Y,me){O!==null&&Y.isNodeMaterial&&O.setObject(w,Y),w.onBeforeRender(R,k,$,X,Y,me),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,k,$,X,w,me),Y.transparent===!0&&Y.side===Mi&&Y.forceSinglePass===!1?(Y.side=gn,Y.needsUpdate=!0,R.renderBufferDirect($,k,X,Y,w,me),Y.side=hs,Y.needsUpdate=!0,R.renderBufferDirect($,k,X,Y,w,me),Y.side=Mi):R.renderBufferDirect($,k,X,Y,w,me),w.onAfterRender(R,k,$,X,Y,me)}function Mf(w){let k=0;for(let $ of w)$.texture!==null&&k++;return k}function yo(w,k,$){k.isScene!==!0&&(k=Mn);let X=Fe.get(w),Y=M.state.lights,me=M.state.shadowsArray,Te=Y.state.version,ge=ee.getParameters(w,Y.state,me,k,$,M.state.lightProbeGridArray),Se=ee.getProgramCacheKey(ge),Le=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Be=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=I.get(w.envMap||X.environment,Be),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",Xe),Le=new Map,X.programs=Le,X.programVariants=new Map);let Qe=Le.get(Se);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===Te)return wf(w,ge),Qe}else ge.uniforms=ee.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,$,ge),w.onBeforeCompile(ge,R),Qe=ee.acquireProgram(ge,Se),Le.set(Se,Qe),X.uniforms=ge.uniforms;let Re=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=j.uniform),wf(w,ge),X.needsLights=Rg(w),X.lightsStateVersion=Te,X.needsLights&&(Re.ambientLightColor.value=Y.state.ambient,Re.sunLights.value=Y.state.sun,Re.sunLightShadows.value=Y.state.sunShadow,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.sunShadowMatrix.value=Y.state.sunShadowMatrix,Re.sunShadowCascade.value=Y.state.sunShadowCascade,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Mf(M.state.lightProbeGridArray),X.currentProgram=Qe,X.uniformsList=null,Qe}function Eg(w,k,$,X,Y){let me=Fe.get(w),Te=me.currentProgram.id+","+X+","+Y,ge=me.programVariants.get(Te);return ge===void 0?(ge=yo(w,k,$),me.programVariants.set(Te,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=X,me.toneMapping=Y),ge}function Sf(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Gr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function wf(w,k){let $=Fe.get(w);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Tg(w,k,$,X,Y){k.isScene!==!0&&(k=Mn),He.resetTextureUnits();let me=k.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,ge=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:et.workingColorSpace,Se=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Le=I.get(X.envMap||Te,Se),Be=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!$.morphAttributes.position,$e=!!$.morphAttributes.normal,Ft=!!$.morphAttributes.color,gt=Si;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(gt=R.toneMapping);let pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,nn=pt!==void 0?pt.length:0,Ae=Fe.get(X),fn=M.state.lights;if(vt===!0&&(Ht===!0||w!==H)){let yt=w===H&&X.id===z;j.setState(X,w,yt)}let ht=!1,Ts=!1;X.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==fn.state.version||Y.isBatchedMesh&&Ae.batching===!1||!Y.isBatchedMesh&&Ae.batching===!0||Y.isBatchedMesh&&Ae.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ae.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ae.instancing===!1||!Y.isInstancedMesh&&Ae.instancing===!0||Y.isSkinnedMesh&&Ae.skinning===!1||!Y.isSkinnedMesh&&Ae.skinning===!0||Y.isInstancedMesh&&Ae.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ae.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ae.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ae.instancingMorph===!1&&Y.morphTexture!==null||Ae.envMap!==Le||X.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==Be||Ae.vertexTangents!==Qe||Ae.morphTargets!==Re||Ae.morphNormals!==$e||Ae.morphColors!==Ft||Ae.morphTargetsCount!==nn||Ae.numLightProbeGrids!==Mf(M.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==ge||Ae.toneMapping!==gt)&&(Ts=!0):(ht=!0,Ae.__version=X.version);let sn=Ae.currentProgram;(ht===!0||Ts===!0)&&(sn=Ts===!0?Eg(X,k,Y,ge,gt):yo(X,k,Y),O&&X.isNodeMaterial&&O.onUpdateProgram(X,sn,Ae));let za=!1,es=!1,As=!1,rt=sn.getUniforms(),$t=Ae.uniforms;if(fe.useProgram(sn.program)&&(za=!0,es=!0,As=!0),X.id!==z&&(z=X.id,es=!0),za||H!==w){fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),rt.setValue(V,"projectionMatrix",w.projectionMatrix),rt.setValue(V,"viewMatrix",w.matrixWorldInverse);let Gt=rt.map.cameraPosition;Gt!==void 0&&Gt.setValue(V,kn.setFromMatrixPosition(w.matrixWorld)),At.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&rt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),H!==w&&(H=w,es=!0,As=!0)}if(Ae.needsLights&&(fn.state.sunShadowMap.length>0&&rt.setValue(V,"sunShadowMap",fn.state.sunShadowMap,He),fn.state.directionalShadowMap.length>0&&rt.setValue(V,"directionalShadowMap",fn.state.directionalShadowMap,He),fn.state.spotShadowMap.length>0&&rt.setValue(V,"spotShadowMap",fn.state.spotShadowMap,He),fn.state.pointShadowMap.length>0&&rt.setValue(V,"pointShadowMap",fn.state.pointShadowMap,He)),Y.isSkinnedMesh){rt.setOptional(V,Y,"bindMatrix"),rt.setOptional(V,Y,"bindMatrixInverse");let yt=Y.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),rt.setValue(V,"boneTexture",yt.boneTexture,He))}Y.isBatchedMesh&&(rt.setOptional(V,Y,"batchingTexture"),rt.setValue(V,"batchingTexture",Y._matricesTexture,He),rt.setOptional(V,Y,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",Y._indirectTexture,He),rt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",Y._colorsTexture,He));let Vn=$.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&D.update(Y,$,sn),(es||Ae.receiveShadow!==Y.receiveShadow)&&(Ae.receiveShadow=Y.receiveShadow,rt.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=o1()),es){if(rt.setValue(V,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&Ag($t,As),me&&X.fog===!0&&ue.refreshFogUniforms($t,me),ue.refreshMaterialUniforms($t,X,ae,de,M.state.transmissionRenderTarget[w.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let yt=_,Gt=0;for(let hi of M.state.lightProbeGridArray)hi.texture!==null&&(yt.textures[Gt]=hi.texture,yt.min[Gt]=hi.boundingBox.min,yt.max[Gt]=hi.boundingBox.max,yt.resolution[Gt]=hi.resolution,yt.intensity[Gt]=hi.intensity,Gt++);for(let hi in yt)yt[hi].length=Gt;$t.probesSH.value=yt.textures,$t.probesMin.value=yt.min,$t.probesMax.value=yt.max,$t.probesResolution.value=yt.resolution,$t.probesIntensity.value=yt.intensity}Gr.upload(V,Sf(Ae),$t,He)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gr.upload(V,Sf(Ae),$t,He),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&rt.setValue(V,"center",Y.center),rt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),rt.setValue(V,"normalMatrix",Y.normalMatrix),rt.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let yt=X.uniformsGroups;for(let Gt=0,hi=yt.length;Gt<hi;Gt++){let Tf=yt[Gt];ve.update(Tf,sn),ve.bind(Tf,sn)}}return sn}function Ag(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Rg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,k,$){let X=Fe.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=k,Fe.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let $=Fe.get(w);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,$=0){G=w,N=k,F=$;let X=null,Y=!1,me=!1;if(w){let ge=Fe.get(w);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),Z.copy(w.viewport),Q.copy(w.scissor),_e=w.scissorTest,fe.viewport(Z),fe.scissor(Q),fe.setScissorTest(_e),z=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(ge.__hasExternalTextures)He.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(ge.__boundDepthTexture!==Be){if(Be!==null&&Fe.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Le=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[k])?X=Le[k][$]:X=Le[k],Y=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?X=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?X=Le[$]:X=Le,Z.copy(w.viewport),Q.copy(w.scissor),_e=w.scissorTest}else Z.copy(Ie).multiplyScalar(ae).round(),Q.copy(qe).multiplyScalar(ae).round(),_e=nt;if($!==0&&(X=A),fe.bindFramebuffer(V.FRAMEBUFFER,X)&&fe.drawBuffers(w,X),fe.viewport(Z),fe.scissor(Q),fe.setScissorTest(_e),Y){let ge=Fe.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge.__webglTexture,$)}else if(me){let ge=k;for(let Se=0;Se<w.textures.length;Se++){let Le=Fe.get(w.textures[Se]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Se,Le.__webglTexture,$,ge)}}else if(w!==null&&$!==0){let ge=Fe.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,$)}z=-1};function Ef(w){let k=Fe.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=At.textureFormatReadable(w.format),k.__typeReadable=At.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,$,X,Y,me,Te,ge=0){if(!(w&&w.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let Le=fe.getBoundFramebuffer(V.READ_FRAMEBUFFER);fe.bindFramebuffer(V.READ_FRAMEBUFFER,Se);try{let Be=w.textures[ge],Qe=Be.format,Re=Be.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let $e=Ef(Be);if($e.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&$>=0&&$<=w.height-Y&&V.readPixels(k,$,X,Y,le.convert(Qe),le.convert(Re),me)}finally{fe.bindFramebuffer(V.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,k,$,X,Y,me,Te,ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(k>=0&&k<=w.width-X&&$>=0&&$<=w.height-Y){let Le=fe.getBoundFramebuffer(V.READ_FRAMEBUFFER);fe.bindFramebuffer(V.READ_FRAMEBUFFER,Se);let Be=w.textures[ge],Qe=Be.format,Re=Be.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let $e=Ef(Be);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ft),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(k,$,X,Y,le.convert(Qe),le.convert(Re),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let gt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Up(V,gt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ft),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ft),V.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(w.image.width*X),me=Math.floor(w.image.height*X),Te=k!==null?k.x:0,ge=k!==null?k.y:0;He.setTexture2D(w,0),fe.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Te,ge,Y,me),fe.unbindTexture()},this.copyTextureToTexture=function(w,k,$=null,X=null,Y=0,me=0){let Te,ge,Se,Le,Be,Qe,Re,$e,Ft,gt=w.isCompressedTexture?w.mipmaps[me]:w.image;if($!==null)Te=$.max.x-$.min.x,ge=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,Be=$.min.y,Qe=$.isBox3?$.min.z:0;else{let rt=Math.pow(2,-Y);Te=Math.floor(w.width*rt),ge=Math.floor(w.height*rt),w.isDataArrayTexture?Se=gt.depth:w.isData3DTexture?Se=Math.floor(gt.depth*rt):Se=1,Le=0,Be=0,Qe=0}X!==null?(Re=X.x,$e=X.y,Ft=X.z):(Re=0,$e=0,Ft=0);let pt=le.convert(k.format),nn=le.convert(k.type),Ae;k.isData3DTexture?(He.setTexture3D(k,0),Ae=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(He.setTexture2DArray(k,0),Ae=V.TEXTURE_2D_ARRAY):(He.setTexture2D(k,0),Ae=V.TEXTURE_2D),fe.activeTexture(V.TEXTURE0),fe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),fe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),fe.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let fn=fe.getParameter(V.UNPACK_ROW_LENGTH),ht=fe.getParameter(V.UNPACK_IMAGE_HEIGHT),Ts=fe.getParameter(V.UNPACK_SKIP_PIXELS),sn=fe.getParameter(V.UNPACK_SKIP_ROWS),za=fe.getParameter(V.UNPACK_SKIP_IMAGES);fe.pixelStorei(V.UNPACK_ROW_LENGTH,gt.width),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt.height),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),fe.pixelStorei(V.UNPACK_SKIP_ROWS,Be),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,Qe);let es=w.isDataArrayTexture||w.isData3DTexture,As=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let rt=Fe.get(w),$t=Fe.get(k),Vn=Fe.get(rt.__renderTarget),yt=Fe.get($t.__renderTarget);fe.bindFramebuffer(V.READ_FRAMEBUFFER,Vn.__webglFramebuffer),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<Se;Gt++)es&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,Y,Qe+Gt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,me,Ft+Gt)),V.blitFramebuffer(Le,Be,Le+Te,Be+ge,Re,$e,Re+Te,$e+ge,V.DEPTH_BUFFER_BIT,V.NEAREST);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Fe.has(w)){let rt=Fe.get(w),$t=Fe.get(k);fe.bindFramebuffer(V.READ_FRAMEBUFFER,L),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let Vn=0;Vn<Se;Vn++)es?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.__webglTexture,Y,Qe+Vn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rt.__webglTexture,Y),As?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,$t.__webglTexture,me,Ft+Vn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,$t.__webglTexture,me),Y!==0?V.blitFramebuffer(Le,Be,Le+Te,Be+ge,Re,$e,Re+Te,$e+ge,V.COLOR_BUFFER_BIT,V.NEAREST):As?V.copyTexSubImage3D(Ae,me,Re,$e,Ft+Vn,Le,Be,Te,ge):V.copyTexSubImage2D(Ae,me,Re,$e,Le,Be,Te,ge);fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else As?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Ae,me,Re,$e,Ft,Te,ge,Se,pt,nn,gt.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ae,me,Re,$e,Ft,gt.width,gt.height,Se,pt,gt.data):V.texSubImage3D(Ae,me,Re,$e,Ft,Te,ge,Se,pt,nn,gt):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,me,Re,$e,Te,ge,pt,nn,gt.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,me,Re,$e,gt.width,gt.height,pt,gt.data):V.texSubImage2D(V.TEXTURE_2D,me,Re,$e,Te,ge,pt,nn,gt);fe.pixelStorei(V.UNPACK_ROW_LENGTH,fn),fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ht),fe.pixelStorei(V.UNPACK_SKIP_PIXELS,Ts),fe.pixelStorei(V.UNPACK_SKIP_ROWS,sn),fe.pixelStorei(V.UNPACK_SKIP_IMAGES,za),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ae),fe.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),fe.unbindTexture()},this.resetState=function(){N=0,F=0,G=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Dt=matchMedia("(prefers-reduced-motion: reduce)").matches,mt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ke=(i,e,t)=>i+(e-i)*t,je=i=>(i=mt(i))*i*(3-2*i),en=i=>(i=mt(i))*i*i*(i*(i*6-15)+10),Xr=i=>1-(1-mt(i))**3,ym=(i,e=1.5)=>1+(e+1)*(mt(i)-1)**3+e*(mt(i)-1)**2,na=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),$h=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function a1(){$h>=3||(location.replace(`#gently-${$h+1}`),location.reload())}function bm({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**$h),o=[],a=!1,l,c=[],u=0,h,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(b,T=()=>{}){return new Promise(_=>o.push({t:0,seconds:b,fn:T,done:_}))},wait:b=>d.during(b),until(b,T=1/0){return new Promise(_=>o.push({t:0,seconds:T,test:b,done:_}))},async run(b,T=1/30){for(let _=0;_<b;_+=T){v(T);for(let E=0;E<4;E++)await null}e(T)},sharpen(b=2){a=!0,r=b,f()},async start(b){f(),addEventListener("resize",f),addEventListener("webglcontextlost",a1,{capture:!0});for(let T of["pointerdown","pointermove","keydown","wheel"])addEventListener(T,_=>(T!=="pointermove"||_.buttons||_.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});b&&await x(b),requestAnimationFrame(g)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,t({W:d.W,H:d.H,ratio:r})}async function x(b){let{render:T,debug:_}=b;_.checkShaderErrors=!1,b.render=(M,p)=>b.compile(M,p);try{e(0)}finally{b.render=T,b.setRenderTarget(null)}let E=performance.now()+6e3;for(;performance.now()<E&&!b.info.programs.every(M=>M.isReady());)await new Promise(M=>setTimeout(M,30))}function v(b){d.time+=b,d.idle+=b;let T=o;o=[];for(let _ of T){if(_.t+=b,_.test){let E=!!_.test();E||_.t>=_.seconds?_.done(E):o.push(_);continue}_.fn(_.seconds>0?mt(_.t/_.seconds):1,_.t),_.t>=_.seconds?_.done():o.push(_)}i(b,d.time)}function m(b){if(a||b>.4||(u+=b,c.push(b)<30&&(c.length<9||u<.8)))return;let T=c.sort((_,E)=>_-E)[c.length>>1];c=[],u=0,h&&T>h.usual*.9?(h.isAgain||r<=s?(r=h.ratio,a=!0):(h.isAgain=!0,r=Math.max(s,r*.65)),f()):T>.026&&r>s?(h={ratio:r,usual:T},r=Math.max(s,r*mt(Math.sqrt(.018/T),.5,.85)),f()):h=void 0}function g(b){let T=l===void 0?0:(b-l)/1e3;l=b,T>0&&m(T);let _=Math.ceil(Math.min(.4,T)/.05)||1;for(let E=0;E<_;E++)v(Math.min(.4,T)/_);e(Math.min(.05,T)),requestAnimationFrame(g)}return d}var Yr=Object.assign(document.createElement("div"),{id:"together-night"}),zc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Yr,zc);var Ri=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Jh=document.querySelector("#together-wait");function Mm(){let i=Jh;Jh=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Wi={...Ri(),light:0,turn:0};function qi(i){Wi={...Wi,...i},zc.style.transform=`translate(${Wi.x}px, ${Wi.y}px) rotate(${Wi.turn}rad) scale(${Math.max(1e-4,Wi.size/86)})`,zc.style.opacity=Wi.light,zc.style.visibility=Wi.light>.003?"visible":"hidden",Jh&&Wi.light>.97&&Mm()}qi({});var Sm=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Ke(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Ke(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function wm(i,{to:e=Ri,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>qi({...Ri(),light:a,turn:0,size:Ri().size*Ke(.86,1,en(a))})),await i.during(t,a=>qi({...Ri(),light:1,size:Ri().size*(1+Math.sin(a*Math.PI)*(Dt?0:.05))})),await i.during(Dt?.9:n,a=>{let l=en(a);qi({...Sm(Ri(),o(),Dt?a<.5?0:1:l,s),light:Dt?Math.abs(a*2-1):1,turn:Dt?0:l*Math.PI*.5}),Yr.style.opacity=1-en(mt((a-.25)/.75))}),Yr.style.opacity=0,r||await i.during(.5,a=>qi({...o(),light:1-a}))}async function Em(i,{from:e=Ri,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>qi({...s,light:en(r),turn:0})),await i.during(Dt?1:t,r=>{let o=en(r);qi({...Sm(s,Ri(),Dt?r<.5?0:1:o,n),light:Dt?Math.abs(r*2-1):1,turn:Dt?0:o*Math.PI*.5}),Yr.style.opacity=en(mt(r/.8))}),qi({...Ri(),light:1,turn:0}),Yr.style.opacity=1}function Tm(){Mm(),Yr.style.opacity=0,qi({light:0})}function Am(i,e,t,n){let s=new Map,r,o=0,a=(h,d)=>{let f=`voice/${h}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let x=await fetch(f);if(!x.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await x.arrayBuffer())})().catch(x=>console.warn(x.message))),s.get(f)},l=()=>{r?.stop(),r=void 0};async function c(h){let d=++o;l();let f=await a(t.language,h);if(d!==o||!f||!e.isAwake)return;let{audio:x,out:v,gain:m}=e.inside;r=new AudioBufferSourceNode(x,{buffer:f}),r.connect(m(.55,v)),r.start(),e.duck(f.duration)}let u=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(u),document.getElementById("together-line").classList.add("told"),{ready:(...h)=>h.forEach(d=>{a(t.language,d)}),async tell(h,{at:d,rest:f=.25,fill:x,isShown:v=!0}={}){let m=n[t.language]?.[h];if(!m)throw new Error(`Nobody has spoken the line ${h}`);c(h),await(v?t.say(h,{seconds:m+f,at:d,fill:x}):i.wait(m+f))},steps(h,d){u.hidden=!1,u.replaceChildren(...h.map((f,x)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(f)});return x+1===d?v.setAttribute("aria-current","step"):x+1<d&&(v.className="done"),v})),requestAnimationFrame(()=>u.classList.add("shown"))},noSteps(){u.classList.remove("shown")},stop(){o++,l(),e.duck()}}}var Rm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Ys=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function Cm(i,e,t,n=()=>{}){let s=Ys("p","together-line");s.setAttribute("aria-live","polite");let r=Ys("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Rm.en,...t.en},l,c=0,u=!0,h=()=>{r.setAttribute("aria-label",u?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(u))},d=setInterval(()=>{!e.isAwake&&u&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,e.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),u=e.toggle(),h()};function f(v){let[m]=v.map(g=>g.slice(0,2).toLowerCase()).filter(g=>t[g]);o=m??"en",a={...Rm[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](x.fill):a[l]),h(),n(o,a)}let x={fill:{},get language(){return o},of:v=>a[v],async say(v,{seconds:m,at:g="low",fill:b={}}={}){let T=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),T!==c))return;if(!(v in a))throw new Error(`No line is called ${v}`);l=v,x.fill=b;let _=typeof a[v]=="function"?a[v](b):a[v];s.dataset.at=g,s.textContent=_,s.classList.add("shown");let E=m??Math.max(3.2,1.6+_.length*.062);E!==1/0&&(await i.wait(E),T===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:v,again:m=()=>location.reload()}={}){x.hush(),e.rest?.(),await Em(i,{from:v});let g=Ys("div","together-end"),b=Ys("button","together-ask",{type:"button",textContent:a.truth}),T=Ys("button","together-again",{type:"button",textContent:a.again,hidden:!0}),_=Ys("dialog","together-truth"),E=Ys("button","together-back",{type:"button",textContent:a.back}),M=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});_.append(M,...a.truth_.map(y=>Object.assign(document.createElement("p"),{textContent:y})),E),_.setAttribute("aria-label",a.truth),g.append(b,T),document.body.append(g,_),requestAnimationFrame(()=>g.classList.add("shown"));let p=!0;b.onclick=()=>{p=!1,_.showModal(),M.focus({preventScroll:!0}),_.scrollTop=0},E.onclick=()=>_.close(),_.oncancel=y=>y.stopPropagation(),_.addEventListener("keydown",y=>y.key==="Escape"&&(y.preventDefault(),_.close())),_.onclose=()=>p=!0,T.onclick=m,await i.wait(6.5),await i.until(()=>p),x.isOver=!0,globalThis.ascent?.finished().catch(y=>console.warn(y.message)),T.hidden=!1}};for(let v of Object.values(t))v.truth_??=v.truth,delete v.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),x}var Lm=new Float64Array(1),Im=new Int32Array(Lm.buffer);function Dm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let M of n){let p=M.itemSize;for(let y=0;y<r;y++)for(let C=0;C<p;C++){let R=Math.trunc(M.getComponent(y,C)*l+c)+0;u[y*s+h+C]=R===R?R:.5}h+=p}let d=1;for(;d<r*2;)d<<=1;let f=d-1,x=new Uint32Array(d).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),b=0;for(let M=0;M<o;M++){let p=t?t.getX(M):M,y=v[p];if(y===4294967295){let C=p*s,R=-2128831035;for(let O=0;O<s;O++)Lm[0]=u[C+O],R^=Im[0]^Im[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let U=R&f;for(;;){let O=x[U];if(O===4294967295){m[b]=p,y=b++,x[U]=p;break}let A=O*s,L=!0;for(let P=0;P<s;P++)if(u[A+P]!==u[C+P]){L=!1;break}if(L){y=v[O];break}U=U+1&f}v[p]=y}g[M]=y}let T=m.subarray(0,b),_=new Map,E=i.clone();for(let M in i.attributes)E.setAttribute(M,Pm(i.attributes[M],T,_));for(let M in i.morphAttributes)E.morphAttributes[M]=i.morphAttributes[M].map(p=>Pm(p,T,_));return E.setIndex(b>65535?new Us(g.buffer,1):new Ns(g,1)),E}function Pm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function xn(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Nm(i){let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i),o=new Float32Array(i).fill(1),a=new Uint8Array(i).fill(99),l=new Uint8Array(i),c=new Uint8Array(i),u=new Int32Array(4096*40),h=new Int32Array(i),d=xn(5);for(let _=0;_<i;_++){r[_]=.4+.16*d();let E=[0,1,2,3].map(()=>d()-.5),M=Math.hypot(...E)||1;E.forEach((p,y)=>s[_*4+y]=p/M)}let f=[],x=new Int32Array(65536),v=(_,E,M)=>{let p=Math.min(63,Math.max(0,Math.floor(_/1.16+32))),y=Math.min(39,Math.max(0,Math.floor((E- -2)/1.16))),C=Math.min(63,Math.max(0,Math.floor(M/1.16+64/2)));return p+64*(y+40*C)};function m(){u.fill(-1);for(let _=0;_<i;_++){if(!l[_])continue;let E=v(e[_*3],e[_*3+1],e[_*3+2]);h[_]=u[E],u[E]=_}}let g=new Int32Array(i);function b(){let _=0;for(let E=0;E<f.length;E++){let M=f[E],p=M*3,y=e[p],C=e[p+1],R=e[p+2],U=r[M]+.3,O=Math.floor(y/1.16+64/2),A=Math.floor((C- -2)/1.16),L=Math.floor(R/1.16+64/2),[P,N,F,G,z,H]=[Math.max(0,O-1),Math.min(63,O+1),Math.max(0,A-1),Math.min(39,A+1),Math.max(0,L-1),Math.min(63,L+1)];for(let Z=z;Z<=H;Z++)for(let Q=F;Q<=G;Q++)for(let _e=P;_e<=N;_e++)for(let W=u[_e+64*(Q+40*Z)];W>=0;W=h[W]){if(W===M||c[W]||W<M&&a[W]<14)continue;let te=y-e[W*3],oe=C-e[W*3+1],de=R-e[W*3+2],ae=U+r[W];if(!(te*te+oe*oe+de*de>=ae*ae)){if(_===x.length){let Me=new Int32Array(_*2);Me.set(x),x=Me}x[_++]=W}}g[E]=_}}let T={at:e,turn:s,size:r,open:o,still:a,isIn:l,isHeld:c,count:i,hand:{x:0,y:0,z:0,r:0},knocks:0,energy:0,changed:[],get moving(){return f.length},put(_,E,M,p,y=0,C=0,R=0){l[_]=1,e[_*3]=E,e[_*3+1]=M,e[_*3+2]=p,n[_*3]=y,n[_*3+1]=C,n[_*3+2]=R,a[_]=0},lay(_,E,M,p){T.put(_,E,M,p),a[_]=99},wake(_){l[_]&&!c[_]&&(a[_]=Math.min(a[_],4))},top(_,E,M=.9){let p=-1,y=(_*_+E*E)/(2*56.25);for(let C=0;C<i;C++){if(!l[C]||c[C])continue;Math.hypot(e[C*3]-_,e[C*3+2]-E)<M&&e[C*3+1]+r[C]>y&&(y=e[C*3+1]+r[C],p=C)}return{grain:p,y}},openUp(_){for(let E of _){let[M,p,y]=[e[E*3],e[E*3+1],e[E*3+2]],C=0,[R,U,O]=[Math.floor(M/1.16+64/2),Math.floor((p- -2)/1.16),Math.floor(y/1.16+64/2)];for(let A=O-1;A<=O+1;A++)for(let L=U;L<=U+1;L++)for(let P=R-1;P<=R+1;P++)if(!(P<0||L<0||A<0||P>=64||L>=40||A>=64))for(let N=u[P+64*(L+40*A)];N>=0;N=h[N]){if(N===E)continue;let F=e[N*3]-M,G=e[N*3+1]-p,z=e[N*3+2]-y,H=F*F+G*G+z*z;if(G<=0||H>=2.89)continue;let Z=Math.sqrt(H);C+=G/Z*(1.7-Z)}o[E]=1/(1+C*.85)}},step(_){let E=T.hand;if(T.knocks=T.energy=0,m(),E.r>0)for(let y=0;y<i;y++)l[y]&&a[y]>4&&Math.hypot(e[y*3]-E.x,e[y*3+1]-E.y,e[y*3+2]-E.z)<E.r+.6&&T.wake(y);f=[];for(let y=0;y<i;y++)l[y]&&!c[y]&&a[y]<14&&f.push(y);if(T.changed=f,!f.length)return;let M=2,p=_/M;for(let y=0;y<M;y++){y&&m();for(let C of f){let R=C*3;n[R+1]-=150*p;for(let U=0;U<3;U++)t[R+U]=e[R+U],e[R+U]+=n[R+U]*p}b();for(let C=0;C<3;C++)for(let R=0,U=0;R<f.length;R++){let O=f[R],A=O*3,L=r[O];for(;U<g[R];U++){let G=x[U],z=a[G]<14,H=G*3,Z=e[A]-e[H],Q=e[A+1]-e[H+1],_e=e[A+2]-e[H+2],W=Z*Z+Q*Q+_e*_e,te=L+r[G];if(W>=te*te||W<1e-9)continue;let oe=Math.sqrt(W),de=te-oe,ae=Z/oe,Me=Q/oe,Ge=_e/oe,Ie=z?.5:1,qe=e[A]-t[A],nt=e[A+1]-t[A+1],Ve=e[A+2]-t[A+2];z&&(qe-=e[H]-t[H],nt-=e[H+1]-t[H+1],Ve-=e[H+2]-t[H+2]);let Bt=qe*ae+nt*Me+Ve*Ge;qe-=Bt*ae,nt-=Bt*Me,Ve-=Bt*Ge;let vt=Math.sqrt(qe*qe+nt*nt+Ve*Ve),Ht=vt>1e-6?Math.min(1,.16*de/vt):0;e[A]+=(ae*de-qe*Ht)*Ie,e[A+1]+=(Me*de-nt*Ht)*Ie,e[A+2]+=(Ge*de-Ve*Ht)*Ie,z?(e[H]-=(ae*de-qe*Ht)*.5,e[H+1]-=(Me*de-nt*Ht)*.5,e[H+2]-=(Ge*de-Ve*Ht)*.5):de>.09&&(a[G]=6),C===0&&de>.05&&T.knocks++}let P=e[A],N=e[A+2],F=(P*P+N*N)/(2*56.25)+L*.93;if(e[A+1]<F){let G=F-e[A+1],z=Math.hypot(P/56.25,1,N/56.25),H=e[A]-t[A],Z=e[A+2]-t[A+2],Q=Math.hypot(H,Z),_e=Q>1e-6?Math.min(1,.75*G/Q):0;e[A]+=-P/56.25/z*G-H*_e,e[A+1]+=G,e[A+2]+=-N/56.25/z*G-Z*_e}if(E.r>0){let G=e[A]-E.x,z=e[A+1]-E.y,H=e[A+2]-E.z,Z=Math.hypot(G,z,H),Q=E.r+L;if(Z<Q&&Z>1e-4){let _e=Math.min(.5,Q-Z)/Z;e[A]+=G*_e,e[A+1]+=Math.abs(z)*_e*.8,e[A+2]+=H*_e}}}for(let C of f){let R=C*3,U=r[C],O=0;for(let N=0;N<3;N++){let F=(e[R+N]-t[R+N])/p*.992;n[R+N]=Math.max(-60,Math.min(60,F)),O+=n[R+N]**2}O=Math.sqrt(O),T.energy+=Math.min(20,O),O<1?(y&&a[C]++,n[R]*=.8,n[R+2]*=.8):a[C]=0;let[A,L]=[n[R],n[R+2]],P=Math.hypot(A,L);if(P>.6){let N=Math.min(.5,P*p*.55/U)/2,F=Math.sin(N),G=Math.cos(N),[z,H]=[L/P*F,-A/P*F],Z=C*4,[Q,_e,W,te]=[s[Z],s[Z+1],s[Z+2],s[Z+3]];s[Z]=G*Q+z*te-H*_e,s[Z+1]=G*_e+H*Q-z*W,s[Z+2]=G*W+H*te+z*_e,s[Z+3]=G*te-z*Q-H*W}}}T.openUp(f)}};return T}var kc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l1=new bi(-1,1,1,-1,0,1),Kh=class extends Wt{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},c1=new Kh,Hc=class{constructor(e){this._mesh=new Mt(c1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Um={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Zr=class i extends kc{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rt(r,o,{type:qt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Rt(r,o,{type:qt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Rt(r,o,{type:qt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Um;this.highPassUniforms=jo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new De(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=jo.clone(Vc.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:Vc.vertexShader,fragmentShader:Vc.fragmentShader,premultipliedAlpha:!0,blending:Vo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new Ur,this._fsQuad=new Hc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new it({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new it({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Zr.BlurDirectionX=new De(1,0);Zr.BlurDirectionY=new De(0,1);var u1=document.querySelector("#picture"),St=new Fc({canvas:u1,powerPreference:"high-performance",antialias:!1});St.outputColorSpace=Ds;St.setClearColor(0,1);St.autoClear=!1;var Nt=Math.min(innerWidth,innerHeight)<600,lt=new jt(34,1,.01,100),jh=new B(-.8,.36,-.48).normalize(),h1=(()=>{let e=xn(12),t=new Uint8Array(256*256*4);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.52){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[f,x]=[d/256*l,h/256*l],[v,m]=[Math.floor(f),Math.floor(x)],[g,b]=[f-v,x-m].map(_=>_*_*(3-2*_)),T=(_,E)=>u[E%l*l+_%l];r[h*256+d]+=c*((T(v,m)*(1-g)+T(v+1,m)*g)*(1-b)+(T(v,m+1)*(1-g)+T(v+1,m+1)*g)*b)}}let[o,a]=[9,-9];for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let n=new vi(t,256,256);return n.wrapS=n.wrapT=Hi,n.magFilter=Lt,n.minFilter=jn,n.generateMipmaps=!0,n.needsUpdate=!0,n})(),d1=new ks,ia=i=>{let e=d1.load(i);return e.wrapS=e.wrapT=Hi,e.colorSpace=Cn,e.anisotropy=8,{value:e}},_n={time:{value:0},noise:{value:h1},dunes:ia("dunes.webp"),ripples:ia("ripples.webp"),grains:ia("grains.webp"),sun:{value:jh},high:{value:800}},ti=`
uniform float time, high;
uniform sampler2D noise, dunes, ripples, grains;
uniform vec3 sun;
float n2(vec2 p){ return texture(noise, p).r; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
const vec3 LIGHT = vec3(1., .885, .70);
`,ra=new Mt(new Kn(2,2));ra.frustumCulled=!1;var Fm=new bi(-1,1,1,-1,0,1),fs="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",aa=i=>new Rt(4,4,{type:qt,...i}),Gc=aa({samples:Nt?2:4,depthTexture:new Jn(4,4,Rn)}),Om=aa(),$r=aa({depthBuffer:!1}),Wc=aa({depthBuffer:!1}),oa=[0,1].map(()=>aa({depthBuffer:!1,minFilter:ft,magFilter:ft}));function Ci(i,e,t=!0){ra.material=i,St.setRenderTarget(e),t&&St.clear(),St.render(ra,Fm)}function Qh(i){ra.material=i,St.render(ra,Fm)}var Jt={picture:{value:Gc.texture},depth:{value:Gc.depthTexture},time:_n.time,near:{value:.1},far:{value:100},sharp:{value:1},open:{value:0},rush:{value:0},middle:{value:new De(.5,.58)},shape:{value:1}},Jr=(i,e,t={})=>new it({depthTest:!1,depthWrite:!1,blending:Vi,uniforms:i,defines:t,vertexShader:fs,fragmentShader:e}),ed=.034,sa={value:16},f1=Jr(Jt,`varying vec2 uv_;
uniform sampler2D picture; uniform float rush, time; uniform vec2 middle;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.);
  vec3 sum = vec3(0.); float all = 0.;
  vec2 v = uv_ - middle;
  for (int i = 0; i < 18; i++) {
    float t = (float(i) + j) / 18.;
    float w = 1. - t * .75;
    vec3 c = texture2D(picture, middle + v * (1. - rush * t)).rgb;
    sum += min(c, vec3(6.)) * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`),p1=Jr(Jt,`varying vec2 uv_;
uniform sampler2D picture, depth; uniform float near, far, sharp, open;
void main(){
  float z = texture2D(depth, uv_).r * 2. - 1.;
  float d = 2. * near * far / (far + near - z * (far - near));
  gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(9.)), clamp(abs(1. - sharp / d) * open, 0., ${ed}));
}`),m1=Jr(Jt,"varying vec2 uv_; uniform sampler2D picture; void main(){ gl_FragColor = vec4(texture2D(picture, uv_).rgb, 1.); }"),g1=Jr({from:{value:Wc.texture},block:sa},`uniform sampler2D from; uniform int block;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy) * block, end = min(at + block, textureSize(from, 0));
  float m = 0.;
  for (int y = at.y; y < end.y; y++) for (int x = at.x; x < end.x; x++) m = max(m, texelFetch(from, ivec2(x, y), 0).a);
  gl_FragColor = vec4(m);
}`),x1=Jr({from:{value:oa[0].texture}},`uniform sampler2D from;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy), end = textureSize(from, 0) - 1;
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m = max(m, texelFetch(from, clamp(at + ivec2(x, y), ivec2(0), end), 0).r);
  gl_FragColor = vec4(m);
}`),_1=Jr({from:{value:Wc.texture},most:{value:oa[1].texture},block:sa,shape:Jt.shape,time:_n.time},`varying vec2 uv_;
uniform sampler2D from, most; uniform int block; uniform float shape, time;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec4 c = texture2D(from, uv_);
  float reach = texelFetch(most, ivec2(gl_FragCoord.xy) / block, 0).r + .0022;
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.) * 6.283;
  vec3 sum = c.rgb; float all = 1.;
  vec2 way = vec2(cos(j), sin(j));
  const mat2 on = mat2(-.737369, .675490, -.675490, -.737369); // a golden angle further
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)) * ${ed};
    if (r > reach) break;
    vec4 s = texture2D(from, uv_ + way * vec2(r / shape, r));
    // What lies in front spills over, what lies behind does not.
    float w = smoothstep(r - .0022, r + .0022, max(s.a, min(c.a, s.a + .004)));
    sum += s.rgb * w; all += w;
    way = on * way;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`,{TAPS:Nt?32:64}),Bm=new Zr(new De(256,256),.4,.62,.85),Zs={picture:{value:$r.texture},time:_n.time,light:{value:1},shape:Jt.shape},v1=new it({depthTest:!1,depthWrite:!1,uniforms:Zs,vertexShader:fs,fragmentShader:`varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
  c *= 1. - smoothstep(.12, .8, r) * .6;
  c = film(c * light * 1.1);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02 * (1. - c.g * .6), 1.);
}`});function td({W:i,H:e,ratio:t}){St.setPixelRatio(t),St.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Gc.setSize(n,s),Om.setSize(n,s),$r.setSize(n,s),Wc.setSize(n,s),sa.value=Math.ceil(ed*s)+1;for(let o of oa)o.setSize(Math.ceil(n/sa.value),Math.ceil(s/sa.value));Bm.setSize(n,s),_n.high.value=s,Jt.shape.value=i/e,lt.aspect=i/e;let r=Math.tan(34*Math.PI/360);lt.fov=Math.atan(i<e?r/Math.max(.62,i/e):r)*360/Math.PI,lt.setViewOffset(i,e,0,e*.08,i,e),Jt.middle.value.set(.5,.58)}var y1=new B(.156,.515,-.843);function $s(i,e,t,n=0,s=0){lt.up.set(Math.sin(n),Math.cos(n),0).lerp(y1,s),lt.near=t*.02,lt.far=t*400,lt.position.copy(e).addScaledVector(i,t),lt.lookAt(e),lt.updateProjectionMatrix(),lt.updateMatrixWorld()}function zm(i=!0){let e=i?Gc:Om;Jt.picture.value=e.texture,St.setRenderTarget(e),St.clear()}function Kr(i,e=!0){e&&St.clearDepth(),St.render(i,lt)}function km(i){Jt.rush.value>.004?Ci(f1,$r):Jt.open.value>5e-4?(Ci(p1,Wc),Ci(g1,oa[0]),Ci(x1,oa[1]),Ci(_1,$r)):Ci(m1,$r),Bm.render(St,null,$r,i,!1),Ci(v1,null)}var Vm=16,Gm=[3,8,21].map(i=>{let e=xn(i),t=Array.from({length:Vm},()=>new at(...new B(e()-.5,e()-.5,e()-.5).normalize().toArray(),.62+e()*.25)),n=new Map;return{cuts:t,shape:r=>{if(n.has(r))return n.get(r);let o=new Uo(1,r);o.deleteAttribute("normal"),o.deleteAttribute("uv");let{index:a,attributes:{position:l}}=Dm(o,1e-5),c=new B;for(let u=0;u<l.count;u++){c.fromBufferAttribute(l,u);let h=1;for(let d of t){let f=c.x*d.x+c.y*d.y+c.z*d.z;f>0&&(h=Math.min(h,d.w/f))}c.multiplyScalar(h*1.12),l.setXYZ(u,c.x,c.y,c.z)}return n.set(r,{index:a,places:l}),n.get(r)}}}),Wm="vec3 spin(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }",qm=`
attribute vec3 at; attribute vec4 turn; attribute vec4 about; attribute float glow, dye;
varying vec3 place, stone, eyed; varying vec4 mine, turned, dyed; varying float lit;
${Wm}
void main(){
  // about: size, seed, how open to the sky, how flat
  vec3 form = vec3(1., mix(1., .72, about.w), mix(1.12, .92, about.w));
  vec3 own = position * form * about.x;
  vec3 p = at + spin(turn, own);
  place = p; stone = position; mine = about; lit = glow; turned = turn;
  dyed = mod(floor(dye / vec4(1., 16., 256., 4096.)), 16.) / 15.;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  eyed = v.xyz;
  gl_Position = projectionMatrix * v;
}`,Fn={..._n,shadow:{value:null},shadowFrom:{value:new ot},hasShadow:{value:0},key:{value:1},fill_:{value:1},flame:{value:new at(0,0,0,0)},eye:{value:new B}},id=`
uniform sampler2D shadow; uniform mat4 shadowFrom; uniform float hasShadow;
float shaded(vec3 p, float soft){
  if (hasShadow < .5) return 1.;
  vec4 s = shadowFrom * vec4(p, 1.); vec3 q = s.xyz * .5 + .5;
  if (q.z > 1. || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.;
  float a = hash(gl_FragCoord.xy) * 6.283, sum = 0.;
  for (int i = 0; i < 6; i++) {
    float r = sqrt((float(i) + .5) / 6.) * soft; float t = a + float(i) * 2.4;
    float d = texture(shadow, q.xy + vec2(cos(t), sin(t)) * r).r;
    sum += smoothstep(.0, .008, q.z - d - .003);
  }
  return 1. - sum / 6.;
}`,b1=`
${ti}
${id}
uniform float key, fill_; uniform vec4 flame; uniform vec3 eye;
varying vec3 place, stone, eyed; varying vec4 mine, turned, dyed; varying float lit;
${Wm}
uniform vec4 cuts[CUTS];
// A dark room with one low, hard lamp and a long, dim window behind.
vec3 room(vec3 d){
  float a = max(dot(d, sun), 0.);
  vec3 c = LIGHT * (pow(a, 90.) * 16. + pow(a, 9.) * 1.1);
  c += vec3(.42, .55, .85) * smoothstep(.55, .95, d.x) * .10;
  c += vec3(.10, .11, .14) * (.3 + .7 * max(d.y, 0.)) * .5;
  return c;
}
void main(){
  vec3 v = normalize(eye - place);
  // On which of its planes is this place? Asked for every pixel, so the edges are sharp however close one comes.
  vec3 round_ = normalize(stone); float most = 0., second = 0.; vec3 flat_ = round_, other = round_;
  for (int i = 0; i < CUTS; i++) { float k = dot(round_, cuts[i].xyz) / cuts[i].w; if (k > most) { second = most; other = flat_; most = k; flat_ = cuts[i].xyz; } else if (k > second) { second = k; other = cuts[i].xyz; } }
  if (most < 1.) { second = most; other = flat_; most = 1.; flat_ = round_; }
  flat_ = normalize(mix(flat_, flat_ + other, .5 * smoothstep(.035, 0., most - second)));
  vec3 face = spin(turned, flat_);
  if (dot(face, v) < 0.) face = normalize(face - 1.05 * v * dot(face, v));
  float seed = mine.y;
  // Worn a little: not every place on a plane looks the same way.
  vec2 rub = vec2(n2(stone.xy * .31 + seed * 7.), n2(stone.yz * .33 + seed * 3.)) - .5;
  vec3 n = normalize(face + (vec3(rub, rub.x - rub.y)) * .34);
  float facing = max(dot(n, v), 0.);
  float fresnel = .045 + .955 * pow(1. - facing, 5.);
  float s = shaded(place + face * .12, .006) ;
  float open = mine.z;
  // Clear, honey, amber, milk and a few dark ones.
  vec3 tint = vec3(1., .93, .80); float milk = .16;
  if (seed > .46) { tint = vec3(1., .80, .50); milk = .22; }
  if (seed > .70) { tint = vec3(.98, .62, .28); milk = .2; }
  if (seed > .82) { tint = vec3(1., .96, .90); milk = .7; }
  if (seed > .95) { tint = vec3(.42, .20, .15); milk = .25; }
  tint = mix(tint, dyed.rgb * 1.5, dyed.a); milk = mix(milk, .9, dyed.a);
  float direct = max(dot(n, sun), 0.) * s;
  float through = pow(max(dot(-v, sun) * .5 + .5, 0.), 3.) * (.25 + .75 * s);
  vec3 c = tint * LIGHT * key * (direct * (.22 + milk * 1.2) + through * .42 * open);
  c += tint * vec3(.10, .115, .15) * fill_ * .22 * open * (.5 + .5 * n.y);
  // In, bent, against the back of the stone, out again.
  vec3 in_ = refract(-v, n, .66);
  vec3 back = normalize(-stone + (vec3(hash(seed * 91.), hash(seed * 47.), hash(seed * 13.)) - .5) * 1.3);
  vec3 out_ = refract(in_, back, 1.5);
  if (dot(out_, out_) < .01) out_ = reflect(in_, back);
  float sees = .25 + .75 * s;
  c += room(out_) * tint * tint * key * sees * (1. - fresnel) * (1. - milk) * (.35 + .65 * open);
  c += room(reflect(-v, n)) * fresnel * key * sees * (.3 + .7 * open);
  // Another grain that shines, close by.
  if (flame.w > .001) {
    vec3 to = flame.xyz - place; float d = dot(to, to);
    vec3 l = to / sqrt(d + .01);
    c += vec3(1., .54, .22) * flame.w * (max(dot(n, l), 0.) * .9 + .22 + pow(max(dot(-v, l) * .5 + .5, 0.), 4.) * .6) * tint / (1.0 + d * .55) * (.4 + .6 * open);
  }
  // A dyed grain keeps its colour in the shade too, so that a picture made of them can be read.
  c = mix(c, dyed.rgb * (.30 + .55 * facing) * key + c * .35, dyed.a * .8);
  if (lit > .001) {
    float core = pow(facing, 1.6);
    vec3 inner = vec3(1., .50, .15) * (.55 + 1.3 * core) + vec3(1., .78, .46) * pow(max(dot(normalize(in_), normalize(-stone)), 0.), 7.) * 4.2 + room(out_) * vec3(.9, .5, .2) * .5;
    c = c * (1. - lit * .5) + inner * lit * max(key, .85) * 1.25 * (.9 + .1 * sin(time * 2.1 + seed * 9.));
  }
  gl_FragColor = vec4(c, 1.);
}`,M1={CUTS:Vm},S1=Gm.map(({cuts:i})=>new it({defines:M1,uniforms:{...Fn,cuts:{value:i}},vertexShader:qm,fragmentShader:b1})),qc=13,Xc=64,Yc=i=>Math.round(Math.min(1,Math.max(0,i))*15),$c=(i,e,t,n)=>Yc(i)+Yc(e)*16+Yc(t)*256+Yc(n)*4096,w1=[3.5,14,45,1/0];function Qr(i,{finest:e=Nt?2:3,isShading:t=!1}={}){let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*4),o=new Float32Array(i),a=new Float32Array(i),l=xn(i);for(let M=0;M<i;M++)r.set([.5,l(),1,l()],M*4),s[M*4+3]=1;let c=Array.from({length:e+1},(M,p)=>p),u=M=>{let p=new Zn,y=M.map(C=>Gm.map(({shape:R},U)=>{let{index:O,places:A}=R(C),L=new us;L.setIndex(O),L.setAttribute("position",A);let P=new zo(new Float32Array((Math.floor(i*(U+1)/3)-Math.floor(i*U/3))*qc),qc);P.setUsage(Lh);for(let[F,G,z]of[["at",3,0],["turn",4,3],["about",4,7],["glow",1,11],["dye",1,12]])L.setAttribute(F,new Dr(P,G,z));L.instanceCount=0;let N=new Mt(L,S1[U]);return N.frustumCulled=!1,p.add(N),{geometry:L,data:P,count:0}}));return{group:p,parts:y}},h=u(c),[d,f]=[Math.floor(i/3),Math.floor(i*2/3)],x=(M,p)=>{let y=M.count++*qc,C=M.data.array;C[y]=n[p*3],C[y+1]=n[p*3+1],C[y+2]=n[p*3+2];let R=p*4;C[y+3]=s[R],C[y+4]=s[R+1],C[y+5]=s[R+2],C[y+6]=s[R+3],C[y+7]=r[R],C[y+8]=r[R+1],C[y+9]=r[R+2],C[y+10]=r[R+3],C[y+11]=o[p],C[y+12]=a[p]},v=M=>{for(let p of M.flat())p.geometry.instanceCount=p.count,p.count&&(p.data.clearUpdateRanges(),p.data.addUpdateRange(0,p.count*qc),p.data.needsUpdate=!0)},m=M=>{for(let p of M.flat())p.count=0},g=new Int32Array(i),b=new Uint8Array(i),T=new Float32Array(i),_=new Int32Array(Xc),E=t?u([1]):void 0;return{group:h.group,at:n,turn:s,about:r,glow:o,dye:a,count:i,sort(M,p){let y=M.matrixWorldInverse.elements,C=M.projectionMatrix.elements,[R,U]=[Math.hypot(C[0],1),Math.hypot(C[5],1)],[O,A]=[1/0,0];for(let P=0;P<i;P++){let N=n[P*3],F=n[P*3+1],G=n[P*3+2],z=r[P*4]*1.3;if(T[P]=-1,F<-900||z<=0)continue;let H=-(y[2]*N+y[6]*F+y[10]*G+y[14]);if(H<M.near-z)continue;let Z=C[0]*(y[0]*N+y[4]*F+y[8]*G+y[12])-C[8]*H,Q=C[5]*(y[1]*N+y[5]*F+y[9]*G+y[13])-C[9]*H;if(Math.abs(Z)>H+z*R||Math.abs(Q)>H+z*U)continue;T[P]=Math.max(0,H),H<O&&(O=H),H>A&&(A=H);let _e=z*C[5]*p*.5/Math.max(H,.001),W=0;for(;W<c.length-1&&_e>w1[W];)W++;b[P]=W}_.fill(-1);let L=(Xc-.01)/Math.max(1e-6,A-O);for(let P=i-1;P>=0;P--){if(T[P]<0)continue;let N=Math.max(0,Math.min(Xc-1,Math.floor((T[P]-O)*L)));g[P]=_[N],_[N]=P}m(h.parts);for(let P=0;P<Xc;P++)for(let N=_[P];N>=0;N=g[N])x(h.parts[b[N]][N<d?0:N<f?1:2],N);v(h.parts)},shade(){m(E.parts);for(let M=0;M<i;M++)n[M*3+1]>-900&&x(E.parts[0][M<d?0:M<f?1:2],M);return v(E.parts),E.group}}}var Zc=27,jr=new bi(-Zc,Zc,Zc,-Zc,1,101);jr.position.copy(jh).multiplyScalar(50);jr.lookAt(0,2,0);var Hm=new Rt(Nt?1024:2048,Nt?1024:2048,{type:Qt,format:Ws,minFilter:ft,magFilter:ft}),E1=new it({vertexShader:qm,fragmentShader:"void main(){ gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }"}),nd=new ln;nd.overrideMaterial=E1;function Xm(i){let e=i.shade();e.parent||nd.add(e),jr.updateMatrixWorld(),Fn.shadowFrom.value.multiplyMatrices(jr.projectionMatrix,jr.matrixWorldInverse),Fn.shadow.value=null,St.setRenderTarget(Hm),St.setClearColor(16777215,1),St.clear(),St.render(nd,jr),St.setClearColor(0,1),Fn.shadow.value=Hm.texture,Fn.hasShadow.value=1}var eo=1024,T1=i=>(i+.7)/1.6*eo,A1=i=>(1-(i+.3)/2.5)*eo;function Ym(){let i=Object.assign(document.createElement("canvas"),{width:eo,height:eo}),e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,eo,eo),e.fillStyle="#fff",e.globalCompositeOperation="lighter";let t=([a,l,c,u],h,d)=>{for(let[x,v]of[[h*2.6,.022],[h*1.3,.05],[h*.6,.1]])for(let m=0;m<=160;m++){let g=m/160,b=1-g,[T,_]=[0,1].map(M=>a[M]*b**3+3*l[M]*b*b*g+3*c[M]*b*g*g+u[M]*g**3),E=Math.sin(Math.PI*g)**.6;e.globalAlpha=Math.min(1,d*v*E),e.beginPath(),e.ellipse(T1(T),A1(_),x*(.45+.55*E),x*.64*(.45+.55*E),0,0,7),e.fill()}};t([[.31,.72],[.04,.71],[-.07,.38],[.06,.08]],6,1),t([[.3,.7],[.12,.64],[-.1,.61],[-.31,.38]],5,.85),t([[-.46,.6],[-.22,.56],[-.02,.66],[.06,.81]],5,.9),t([[-.03,.16],[-.07,.3],[-.03,.5],[-.05,.7]],4,.3),t([[-.24,0],[-.1,-.045],[.08,-.045],[.24,.02]],5,.7),t([[-.2,-.05],[-.07,-.09],[.08,-.09],[.2,-.045]],4,.4),t([[.34,.68],[.37,.61],[.42,.56],[.49,.53]],4,.5),t([[.52,.91],[.56,.86],[.61,.82],[.67,.8]],4,.6);let n=[[[.21,.98,.1],[.19,1.33,.085],[.17,1.575,.075]],[[0,1,.1],[-.06,1.38,.088],[-.09,1.64,.078]],[[-.21,.93,.095],[-.3,1.26,.082],[-.37,1.51,.072]],[[-.41,.82,.085],[-.47,1.07,.07],[-.53,1.26,.062]]],s=[[.21,.89],[0,.92],[-.19,.84],[-.38,.74]],r=[.06,.02,-.12,-.2];n.forEach((a,l)=>a.forEach(([c,u,h],d)=>{let[f,x,v]=[s[l][0]+(c-s[l][0])*1.17,s[l][1]+(u-s[l][1])*1.17,h*.86];for(let[m,g]of d===1?[[.012,.55],[-.016,.32]]:[[0,.5]]){let b=r[l]*v;t([[f-v,x+m-b],[f-v*.4,x+m-.016],[f+v*.4,x+m-.016],[f+v,x+m+b]],4,g)}}));let o=new zs(i);return o.anisotropy=8,o}async function Zm(i,e,t=12){let n=await(await fetch(i)).arrayBuffer(),[s,r]=new Uint32Array(n,0,2),o=new Os(new Uint8Array(n,8,s*t),t),[a,l]=[new Int16Array(n,8,s*t/2),new Int8Array(n,8,s*t)],[c,u]=[new Float32Array(s*3),new Float32Array(s*3)];for(let f=0;f<s;f++)for(let x=0;x<3;x++)c[f*3+x]=a[f*t/2+x]/e,u[f*3+x]=l[f*t+6+x]/127;let h=new Wt;h.setAttribute("position",new Pt(c,3)),h.setAttribute("normal",new Pt(u,3));let d=new Uint8Array(s*4);for(let f=0;f<s;f++)for(let x=0;x<3;x++)d[f*4+x]=o.array[f*t+9+x];if(h.setAttribute("light",new Pt(d,4,!0)),t>12){let f=new Float32Array(s*2);for(let x=0;x<s;x++)for(let v=0;v<2;v++)f[x*2+v]=a[x*t/2+6+v]/1e4;h.setAttribute("lie",new Pt(f,2)),h.setAttribute("arm",new Pt(Float32Array.from({length:s},(x,v)=>c[v*3+2]),1))}return h.setIndex(new Pt(new Uint16Array(n.slice(8+s*t,8+s*t+r*2)),1)),h}var sd=[-41.5,-12.6,10];function R1(i){let e=i.clone(),{position:t,normal:n,lie:s,arm:r}=e.attributes;for(let a=0;a<t.count;a++)t.setXYZ(a,sd[0]+t.getX(a),sd[1]-t.getY(a),sd[2]+t.getZ(a)),n.setY(a,-n.getY(a)),r.setX(a,r.getX(a)+9),s.setXY(a,5,-3);let o=e.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return e}var to={...Fn,there:{value:0},warm:{value:new at(0,.4,0,0)},isPerson:{value:0},palm:{value:null}},$m=i=>new it({uniforms:Object.assign({...to},{isPerson:{value:i}}),vertexShader:`attribute vec4 light; attribute vec2 lie; attribute float arm; varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){ place = position; n_ = normal; baked = light; along = arm; lies = vec2((lie.x + .7) / 1.6, (lie.y + .3) / 2.5); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`${ti}
${id}
uniform float key, fill_, there, isPerson; uniform vec4 warm; uniform vec3 eye; uniform sampler2D palm;
varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){
  if (isPerson < .5 && along > 18.) discard; // the rest of the arm is in the sleeve
  vec3 v = normalize(eye * .08 - place);
  vec3 n = normalize(n_);
  vec3 base; float rough = 1., soft = 0.;
  if (isPerson < .5) {
    // Skin: an even, warm colour, folds that are only a little deeper in it, and pores that one feels more than sees.
    vec2 p = place.xz, e = vec2(1.6 / 1024., 2.5 / 1024.) * 1.5 / vec2(1.6, 2.5);
    float inner = smoothstep(-.05, .45, n.y) * smoothstep(-.32, -.12, lies.y * 2.5 - .3);
    float fold = texture(palm, lies).r * inner;
    vec2 g = vec2(texture(palm, lies + vec2(e.x, 0.)).r - texture(palm, lies - vec2(e.x, 0.)).r, texture(palm, lies - vec2(0., e.y)).r - texture(palm, lies + vec2(0., e.y)).r) * inner * .55;
    g += vec2(n2(p * .8) - n2(p * .8 + vec2(.006, 0.)), n2(p * .8) - n2(p * .8 + vec2(0., .006))) * .35;
    n = normalize(n + vec3(g.x, 0., g.y));
    float blush = n2(p * .025 + .2);
    base = mix(vec3(.68, .44, .30), vec3(.76, .51, .36), blush);
    base = mix(base, vec3(.78, .44, .34), .45 * smoothstep(1.55, 1.95, lies.y * 2.5 - .3)); // the tips are a little redder
    base *= mix(vec3(1.), vec3(.90, .79, .73), fold);
    soft = 1.;
  } else {
    float kind = baked.z * 255. / 40.;
    base = kind < .5 ? vec3(.062, .070, .092) : kind < 1.5 ? vec3(.36, .27, .17) : kind < 2.5 ? vec3(.36, .14, .075) : kind < 3.5 ? vec3(.62, .37, .26) : vec3(.10, .07, .05);
    float weave = n2(place.xy * .9) * .5 + n2(place.zy * 1.1) * .5;
    base *= .62 + .76 * weave;
  }
  float sunny = baked.x * (isPerson < .5 ? mix(shaded(place / .08, .01), 1., step(.001, warm.w)) : 1.);
  float open = baked.y * baked.y * .85 + .15 * baked.y;
  float facing = dot(n, sun);
  float wrap = soft * .22;
  float direct = max((facing + wrap) / (1. + wrap), 0.);
  vec3 red = mix(vec3(1.), vec3(1.25, .80, .62), soft * smoothstep(.45, .0, facing));
  vec3 c = base * LIGHT * red * direct * sunny * key * .86;
  c += base * mix(vec3(.10, .115, .155), vec3(.155, .118, .108), soft) * fill_ * open * (.5 + .5 * n.y) * 1.5;
  c += base * vec3(.42, .27, .15) * open * max(-n.y * .6 + .25, 0.) * .5 * key * step(.5, isPerson); // the sand gives light back
  vec3 h = normalize(sun + v);
  float edge = pow(1. - max(dot(n, v), 0.), 4.);
  c += LIGHT * pow(max(dot(n, h), 0.), 26.) * sunny * .22 * key * soft;
  c += LIGHT * edge * smoothstep(-.2, .8, facing) * baked.x * .55 * key;
  if (warm.w > .001) {
    vec3 to = warm.xyz - place; float d = dot(to, to); vec3 l = to / sqrt(d);
    float w = max((dot(n, l) + .35) / 1.35, 0.);
    c += base * vec3(1., .56, .24) * warm.w * w / (.30 + d * .62) * (.35 + .65 * open) * 1.05;
    c += vec3(1., .20, .05) * warm.w * soft * .10 / (.6 + d * .4) * (1. - w * .6);
  }
  gl_FragColor = vec4(c * there, 1.);
}`}),rd=new ln,ps=new Zn,Jm=Promise.all([Zm("hand.bin",1e3,16),Zm("person.bin",300),fetch("shadow.bin").then(i=>i.arrayBuffer())]).then(([i,e,t])=>{let n=$m(0);ps.add(new Mt(i,n),new Mt(R1(i),n));let s=new Mt(e,$m(1));ps.add(s),ps.one=s,rd.add(ps),to.palm.value=Ym();let r=new vi(new Uint8Array(t),256,256,Ei);return r.minFilter=r.magFilter=Lt,r.needsUpdate=!0,r});var Rd={};Ig(Rd,{card:()=>ri,crumble:()=>Td,fall:()=>Ad,paint:()=>xa,put:()=>Ed});var ni={scene:new ln,things:[],add(i){return ni.things.push(i),ni.scene.add(i.grains.group),i}};var od=6371e3,I1=.3,no=new ks().load("earth.webp");no.wrapS=Hi;no.generateMipmaps=!1;no.minFilter=Lt;var ad=`
uniform sampler2D earth;
vec4 land(vec3 e){ return textureLod(earth, vec2(atan(e.y, e.x) / 6.2831853 + .5, .5 + asin(clamp(e.z, -1., 1.)) / 3.14159265), 0.); }
/** Metres to the coast, inland is positive. */
float coastal(float red){ float k = red * 2. - 1.; return sign(k) * k * k * 1.2e6; }`;var yn={..._n,eye:{value:new B},back:{value:new ot},turned:{value:new Ue},there:{value:1},key:{value:1},dry:{value:0},person:{value:null},alone:{value:1},lamps:{value:1},valleys:ia("valleys.webp"),earth:{value:no},small:{value:.001}},Km=new it({depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:Hr,blendSrc:Vs,blendDst:Go,uniforms:yn,vertexShader:fs,fragmentShader:`precision highp float;
varying vec2 uv_;
${ti}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned;
uniform float there, key, dry, alone, small, lamps; uniform sampler2D person, valleys;
${ad}
const float R = ${od.toExponential()};
const mat3 HOME_ = mat3(vec3(-0.56614, 0.80943, 0.15593), vec3(0.74596, 0.42258, 0.51476), vec3(0.35077, 0.40774, -0.84304));
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/** Slope and light of one kind of sand. wide: how many metres one picture covers. */
void add(sampler2D kind, vec2 p, float wide, float turn, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide + off;
  // Two pieces of the same picture take turns, so that the eye finds no repetition.
  vec2 far = q * .37 + .21;
  float k = smoothstep(.40, .60, n2(q * .23 + off));
  vec3 a = texture(kind, q).rgb, b = texture(kind, q * .83 + .47).rgb;
  vec3 c = mix(a, b, k);
  slope += (c.rg * 2. - 1.) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Long dunes: the same sand, drawn out by a wind that does not turn. */
void draw_(sampler2D kind, vec2 p, float wide, float turn, float long_, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide; q.y /= long_;
  vec3 a = texture(kind, q + off).rgb, b = texture(kind, q * .71 + off.yx).rgb;
  vec3 c = mix(a, b, smoothstep(.40, .60, n2(q * .31 + off)));
  slope += ((c.rg * 2. - 1.) * vec2(1., 1. / long_)) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Noise that stays smooth however close one looks. */
float soft(vec2 p){
  vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
/** Noise that has the same strength at every size: rows of it, only as fine as the pixel allows. */
float fractal(vec2 p, float from, float to, float pixel){
  float sum = 0., all = 0., wide = to;
  for (int i = 0; i < 11; i++) {
    if (wide < from) break;
    float w = smoothstep(pixel * 1.5, pixel * 8., wide);
    if (w <= 0.) break;
    vec2 q = p / wide;
    sum += (soft(q * 3. + float(i) * 7.317) - soft(vec2(float(i) * 7.317))) * w * wide; // nothing at the place where the hand is
    wide *= .37;
  }
  return sum;
}
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  // The ball, cut so that nothing is lost although it is a billion times as large as what we see of it.
  float b = dot(d, eye) + d.y * R;
  float c0 = dot(eye.xz, eye.xz) + eye.y * eye.y + 2. * eye.y * R;
  float cut = b * b - c0;
  float height = c0 / (R + sqrt(R * R + c0));
  if (b > 0. || cut < 0.) {
    // Past the edge: only a breath of air, lit from the side.
    float miss = b > 0. ? 1e9 : sqrt(max(dot(eye, eye) + 2. * eye.y * R + R * R - b * b, 0.)) - R;
    vec3 edge = normalize(eye + vec3(0., R, 0.) - d * b);
    float glow = b > 0. ? 0. : exp(-max(miss, 0.) / (R * .012)) * smoothstep(-.25, .6, dot(edge, sun));
    glow *= smoothstep(2e4, 3e6, height);
    // From down here the far sky keeps a trace of light where the sun is.
    float low = exp(-max(d.y, 0.) * 9.) * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 3.) * (1. - smoothstep(1e3, 2e5, height));
    gl_FragColor = vec4(((mix(vec3(1., .80, .52) * .42, vec3(.22, .50, 1.3) * 1.15, 1. - dry)) * glow + vec3(1., .70, .40) * low * .30) * key, 0.) * there;
    return;
  }
  float far = c0 / (-b + sqrt(cut));
  vec3 p = eye + d * far;
  vec3 n = normalize(vec3(p.x, p.y + R, p.z));
  float across = length(p.xz);
  vec2 arc = across > 1e3 ? p.xz * (R * atan(across, R + p.y) / across) : p.xz;
  float graze = max(dot(n, -d), .0);
  float pixel = far * small / max(graze, .06);

  // ---- the shape of the sand, from the grain to seas of dunes
  vec2 slope = vec2(0.); float light = 1.;
  float calm = 1. - .75 * smoothstep(9., 0., abs(arc.y + 19. - arc.x * .06)) * step(arc.y, 0.); // the wet edge is smooth
    float away = length(arc);
  #define GONE(from, to) (1. - smoothstep(from, to, pixel))
  float patch_ = smoothstep(.25, .7, soft(arc * .4 + .3));
  float flat_ = smoothstep(5., 60., length(arc - vec2(1., 3.))); // it is flat where somebody sits
  add(grains, arc, .052, 0., vec2(.13, .71), 1.1, GONE(.00025, .0011) * .9, slope, light);
  add(ripples, arc + vec2(.3, 0.) * n2(arc * .07), 2.6, -.12, vec2(.4, .1), .60, GONE(.007, .055) * (.35 + .5 * patch_) * calm, slope, light);
  add(dunes, arc, 15., .34, vec2(.91, .23), .34, GONE(.05, .30) * smoothstep(3., 13., away) * .75 * calm, slope, light);
  add(dunes, arc, 62., -.10, vec2(.11, .52), .40, GONE(.12, .9) * flat_ * .8 * calm, slope, light);
  add(dunes, arc, 330., -.42, vec2(.31, .18), .70, GONE(1.1, 6.) * flat_ * (.3 + .7 * smoothstep(-34., 60., arc.y)), slope, light);
  draw_(dunes, arc, 3100., .62, 4.5, vec2(.71, .28), .85, GONE(7., 45.) * smoothstep(150., 1200., away) * .8, slope, light);
  add(valleys, arc, 34000., .9, vec2(.62, .37), .85, GONE(40., 260.) * smoothstep(1500., 12000., away) * .9, slope, light);
  add(valleys, arc, 2.7e5, 2.3, vec2(.17, .83), .70, GONE(340., 2400.) * smoothstep(2e4, 1.1e5, away) * .8, slope, light);
  add(valleys, arc, 2.2e6, .4, vec2(.83, .55), .42, GONE(4000., 26000.) * .45 * smoothstep(1e5, 6e5, away), slope, light);
  // The steps of the one who came here.
  if (pixel < .05) {
    vec2 q = arc - vec2(-.17, .55);
    float way = q.y; // from behind, out of the dunes
    float line = q.x - .9 * sin(way * .21) - .012 * way * way * .3;
    float step_ = .66, id = floor(way / step_);
    float side = mod(id, 2.) * 2. - 1.;
    vec2 f = vec2(line - side * .10, (fract(way / step_) - .5) * step_);
    f = rot(-side * .16) * f;
    float shoe = length(f * vec2(1. / .055, 1. / .14)) ;
    float on = smoothstep(.55, .9, way) * smoothstep(60., 40., way) * alone * (1. - smoothstep(.012, .05, pixel));
    float dip = smoothstep(1.35, .75, shoe) * on;
    vec2 push = normalize(f * vec2(330., 51.) + 1e-4) * smoothstep(.45, .95, shoe) * smoothstep(1.5, 1.05, shoe) * on;
    slope += push * .75;
    light *= 1. - .62 * smoothstep(1.15, .7, length((f - vec2(-.018, -.012)) * vec2(1. / .055, 1. / .14))) * on;
    slope *= 1. - .4 * dip;
  }
  // ---- the sea
  float shore = arc.y + 19. - arc.x * .06; // below nothing is water
  float bay = fractal(arc, 3., 2.6e5, pixel);
  vec3 e_ = HOME_ * n;
  vec4 map = land(e_);
  float inland = mix(shore + bay * .42, coastal(map.r) + bay * .16, smoothstep(2e4, 1.6e5, away));
  float edge = max(pixel * 1.2, .35);
  float swash = sin(time * .55 + arc.x * .021) * 1.1 + n2(arc * .04 + time * .01) * 2.4;
  float sea = smoothstep(edge, -edge, inland + swash * (1. - smoothstep(4., 60., pixel)));
  // The seas dry out from the dark side on.
  float front = n2(arc * 1.6e-7 + .13) * .8 + n2(arc * 6.1e-7) * .2;
  float isDry = smoothstep(front - .16, front + .16, dry * 1.4 - .2);
  sea *= 1. - isDry;
  float swell = 0.;
  if (sea > .001) {
    // Waves are laid on like dunes, of three sizes that follow the eye.
    vec2 e = vec2(0.); float k = 1.;
    add(ripples, arc + vec2(time * .7, time * .25), 46., .5, vec2(.2), .5, GONE(.12, .9), e, k);
    add(ripples, arc + vec2(time * 1.6, 0.), 520., .15, vec2(.5), .5, GONE(1.4, 9.), e, k);
    add(ripples, arc, 7000., .65, vec2(.8), .42, GONE(18., 130.), e, k);
    add(ripples, arc, 1.1e5, .3, vec2(.1), .34, GONE(300., 2000.), e, k);
    add(ripples, arc, 1.9e6, .5, vec2(.6), .26, GONE(5e3, 4e4), e, k);
    vec3 m = normalize(n - normalize(vec3(n.y, -n.x, 0.)) * e.x - vec3(0., 0., 1.) * e.y);
    swell = pow(max(dot(m, sun), 0.), 2.2) * k;
  }

  vec3 up = n;
  vec3 east = normalize(vec3(n.y, -n.x, 0.)), south = cross(east, n);
  vec3 s = normalize(up - east * slope.x - south * slope.y);
  float day = smoothstep(-.02, .30, dot(n, sun));
  float direct = max(dot(s, sun), 0.) * light * smoothstep(-.06, .12, dot(n, sun));
  // Dark minerals and pale ones lie in bands.
  float bands = fractal(arc + 31., 2., 6e6, pixel) / max(pixel * 600., 1.);
  float tone = clamp(.5 + bands * 1.4, 0., 1.);
  vec3 sand = mix(vec3(.60, .47, .33), vec3(1., .90, .74), .35 + .65 * tone);
  // From far away the planet has dark and pale countries, and long veils of dust.
  float land_ = smoothstep(6e4, 2e6, height);
  float blue = 1. - dry; // the air and the clouds go with the sea
  if (land_ > 0.) {
    float country = soft(arc / 2.3e6 + 3.3) * .5 + soft(arc / 8.1e5 + 1.7) * .3 + soft(arc / 2.4e5) * .2;
    vec3 desert = mix(vec3(.62, .43, .25), vec3(1., .80, .54), smoothstep(.25, .75, country));
    vec3 wood = mix(vec3(.055, .105, .035), vec3(.20, .23, .085), smoothstep(.3, .7, country));
    float grows = smoothstep(.18, .62, map.g + (country - .5) * .34);
    vec3 alive_ = mix(mix(desert, wood, grows), vec3(1.05, 1.08, 1.12), smoothstep(.35, .6, map.b + (country - .5) * .3));
    // When all of it is sand, one still sees where the seas have been.
    vec3 bare = mix(vec3(1., .80, .53), vec3(1., .92, .74), country) * mix(.42, 1., smoothstep(-2.2e5, 2e4, coastal(map.r))) * (.72 + .5 * country);
    sand = mix(sand, mix(bare, alive_, 1. - isDry), land_);
  }
  float grit = 1.;
  if (pixel < .004) grit = mix(1., .72 + .56 * hash(floor(arc / .0009)), GONE(.00025, .0011) * .5);
  float wet = smoothstep(7., 0., inland + swash) * (1. - smoothstep(2., 30., pixel)) * (1. - isDry);
  sand *= 1. - .55 * wet;
  vec3 c = sand * grit * (LIGHT * direct * mix(direct, 1., .45) * mix(3.9, 2.3, land_) + vec3(.075, .088, .125) * (.35 + .65 * s.y) * (.25 + .75 * light) * (.05 + .8 * day));
  // Single grains flash.
  float flash = 0.;
  if (pixel < .02) { vec2 cell = floor(arc / max(pixel * 1.6, .0011)); flash = step(.9985, hash(cell + floor(dot(d, vec3(7., 3., 5.)) * 9.))) * light * (1. - smoothstep(.006, .02, pixel)); }
  c += LIGHT * flash * 1.7;
  vec3 h = normalize(sun - d);
  c += LIGHT * wet * pow(max(dot(normalize(up + vec3(slope.x, 0., slope.y) * .02), h), 0.), 90.) * 1.6;
  if (alone > .5 && pixel < .2) {
    vec2 q = (arc + 1.5) / 5.;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 his = texture(person, q).rg;
      c *= mix(1., his.r, .93) * mix(.35, 1., his.g);
    }
  }
  if (sea > .001) {
    float t = time * .5;
    vec2 w = (vec2(n2(arc * .021 + t * .011), n2(arc * .023 - t * .013 + .4)) - .5) * .16 * (1. - smoothstep(6., 60., pixel));
    w += (vec2(n2(arc * .16 + t * .05), n2(arc * .17 - t * .06 + .7)) - .5) * .22 * (1. - smoothstep(.4, 3., pixel));
    w += (vec2(n2(arc * .0011 + t * .0007), n2(arc * .0013 + .2)) - .5) * .10 * (1. - smoothstep(200., 1500., pixel));
    vec3 m = normalize(n + east * w.x + south * w.y);
    float glitter = pow(max(dot(m, h), 0.), mix(420., 60., smoothstep(.5, 400., pixel)));
    float mirror = .02 + .98 * pow(1. - max(dot(m, -d), 0.), 5.);
    float shelf = smoothstep(-60. - pixel * 14., 0., inland);
    vec3 water = mix(vec3(.003, .018, .044), vec3(.024, .085, .095), shelf * .7) * (.3 + .7 * day);
    water += (LIGHT * .15 * swell + vec3(.03, .10, .17) * swell) * day * (.35 + .9 * soft(arc / max(pixel * 170., 60.)));
    water += LIGHT * glitter * 2.4 * day + vec3(.10, .085, .07) * mirror * day;
    // The surf: a few lines that come in one behind the other.
    float roll = 0.;
    float q = -inland - swash;
    for (int i = 0; i < 4; i++) {
      float line = float(i) * 9. + 2.5 - fract(t * .16) * 9.;
      if (line < 0.) line = 0.;
      float ragged = (n2(vec2(arc.x * .045, float(i) * .3 + t * .012)) - .5) * 7.;
      roll += smoothstep(1.7, .0, abs(q - line - ragged)) * exp(-line * .045) * (.35 + .9 * n2(arc * .31 + float(i)));
    }
    float lace = smoothstep(.45, .75, n2(arc * .12 + t * .01)) * smoothstep(14., 0., q) * .5;
    float white = clamp(roll + lace, 0., 1.) * (1. - smoothstep(2., 26., pixel));
    white += smoothstep(-pixel * 2.2, 0., inland) * smoothstep(1.5, 26., pixel) * .55 * (1. - smoothstep(900., 6000., pixel));
    water = mix(water, vec3(.92, .88, .80) * (.10 + 1.1 * max(dot(n, sun), 0.) * day), clamp(white, 0., .9));
    if (land_ > 0.) {
      vec3 open_ = mix(vec3(.005, .026, .080), vec3(.012, .095, .160), smoothstep(-1.3e5, 0., coastal(map.r)));
      open_ = open_ * (LIGHT * .35 + .65) * day * (2.0 + .9 * swell) + LIGHT * glitter * .3 * day;
      open_ = mix(open_, vec3(1.9, 2., 2.15) * max(dot(n, sun), 0.), smoothstep(.45, .7, map.b));
      water = mix(water, open_, land_);
    }
    c = mix(c, water, sea);
  }
  if (lamps > .001 && pixel > .5 && pixel < 400.) {
    // Two villages with a dark gorge between them.
    for (int i = 0; i < 2; i++) {
      vec2 mid = i == 0 ? vec2(-420., 640.) : vec2(-1010., 1010.);
      vec2 q = (arc - mid) / 210.;
      float in_ = exp(-dot(q, q) * 2.);
      if (in_ < .02) continue;
      float cell = max(26., pixel * 2.);
      vec2 id = floor(arc / cell); vec2 f = fract(arc / cell) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .5;
      float lampLit = step(1. - in_ * .75, hash(id + 3.));
      c += vec3(1., .55, .18) * lampLit * exp(-dot(f, f) * 26. * min(1., cell / 26.)) * 5. * lamps * (1. - smoothstep(60., 400., pixel));
      c += vec3(1., .5, .16) * in_ * .16 * lamps;
    }
  }
  c = c * key * mix(.40, .30, smoothstep(1e6, 1e7, height));
  // Clouds in long bands, turned by the ball under them.
  float over = smoothstep(4e5, 3.5e6, height) * smoothstep(.02, .5, blue);
  if (over > 0.) {
    vec3 w = pow(abs(e_), vec3(4.)); w /= w.x + w.y + w.z;
    vec2 a = e_.yz * vec2(1., 1.5), b_ = e_.xz * vec2(1., 1.5), g = e_.xy;
    #define THREE_(k, o) (n2(a * k + o) * w.x + n2(b_ * k + o) * w.y + n2(g * k + o) * w.z)
    float bend = THREE_(.22, .3), twist = THREE_(.41, .8);
    a += vec2(bend, twist) * .5 - .4; b_ += vec2(bend, twist) * .5 - .4; g += vec2(bend, twist) * .5 - .4;
    float cloud = THREE_(.37, .1 + time * .0006) * .50 + THREE_(.93, .5) * .27 + THREE_(2.3, .2) * .15 + THREE_(5.9, .7) * .08;
    cloud += .10 * exp(-pow(e_.z / .10, 2.)) + .09 * smoothstep(.55, .8, abs(e_.z)) - .11 * exp(-pow((abs(e_.z) - .40) / .13, 2.));
    float white_ = smoothstep(.495, .68, cloud) * over;
    vec3 lit_ = LIGHT * vec3(.92, 1., 1.12) * day * (.35 + .65 * max(dot(n, sun), 0.)) * (.75 + .5 * smoothstep(.55, .8, cloud));
    c = mix(c, lit_ * .62 * key, white_ * .93);
  }
  // The rim of the ball: long light and air, blue as long as there is water.
  float air = pow(1. - graze, 3.) * smoothstep(2e4, 3e6, height);
  float lit = smoothstep(-.25, .45, dot(n, sun));
  c += mix(vec3(1., .78, .50) * .10, vec3(.24, .52, 1.25) * .62, blue) * air * lit * key;
  c += vec3(.03, .075, .19) * .30 * blue * smoothstep(2e5, 4e6, height) * lit * key;
  // From down here the far beach goes into haze.
  float haze = (1. - exp(-far / mix(2600., 60000., smoothstep(10., 3000., height)))) * (1. - smoothstep(6e3, 9e4, height));
  c = mix(c, vec3(.12, .115, .115) * key * (.35 + .9 * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 2.)), haze * .8);
  gl_FragColor = vec4(c, 1.) * there;
}`});function jm(i){yn.eye.value.copy(lt.position),yn.eye.value.y+=I1,yn.back.value.copy(lt.projectionMatrixInverse),yn.turned.value.setFromMatrix4(lt.matrixWorld),yn.small.value=2*Math.tan(lt.fov*Math.PI/360)/i}var cd={transparent:!0,depthTest:!1,depthWrite:!1,blending:Hr,blendSrc:Vs,blendDst:Vs},ld=new Rt(Nt?1024:2048,Nt?1024:2048,{type:qt,depthBuffer:!1,generateMipmaps:!0,minFilter:jn}),P1=new it({depthTest:!1,depthWrite:!1,uniforms:_n,vertexShader:fs,fragmentShader:`varying vec2 uv_;
${ti}
float cloud(vec2 p){ return n2(p) * .5 + n2(p * 2.13 + .3) * .27 + n2(p * 4.7 + .7) * .15 + n2(p * 9.7 + .1) * .08; }
void main(){
  vec2 cell = floor(uv_ * 2.); float kind = cell.x + cell.y * 2.;
  vec2 p = (fract(uv_ * 2.) * 2. - 1.) * 1.02;
  float r = length(p), a = atan(p.y, p.x);
  vec2 q = p + kind * 3.7;
  vec2 bend = (vec2(cloud(q * .35), cloud(q * .35 + 5.)) - .5) * .30;
  p += bend * smoothstep(.1, .8, r) * .55; float R = length(p); a = atan(p.y, p.x);
  float arms = kind < .5 ? 2. : kind < 1.5 ? 4. : kind < 2.5 ? 2. : 3.;
  float wind = kind < .5 ? 5.2 : kind < 1.5 ? 6.6 : kind < 2.5 ? 4.0 : 8.5;
  float phase = arms * a - wind * log(R + .035);
  if (kind > 1.5 && kind < 2.5) phase = mix(arms * a, phase, smoothstep(.20, .34, R));
  float fine = cloud(q * .8), rough = n2(q * 1.9 + .2) * .55 + n2(q * 4.3) * .45;
  float wave = .5 + .5 * cos(phase + (fine - .5) * 2.6);
  float arm = pow(wave, 2.4), inner = smoothstep(.05, .20, R), rim = smoothstep(1., .52, r);
  float disc = exp(-R * 3.7);
  // Between two arms there are bridges and feathers.
  float feather = pow(.5 + .5 * cos(phase * 2.5 + R * 40. + rough * 9.), 3.) * .35;
  float gas = arm * (.35 + 1.5 * pow(rough, 2.)) + feather * .3 * wave;
  vec3 c = vec3(1., .72, .42) * (exp(-R * 7.5) * 1.5 + disc * .42 * (.6 + .5 * fine));
  if (kind > 1.5 && kind < 2.5) { float bar = exp(-pow(abs(p.y * cos(.9) - p.x * sin(.9)) * 13., 1.5)) * exp(-pow(abs(p.x * cos(.9) + p.y * sin(.9)) * 3.6, 4.)); c += vec3(1., .74, .45) * bar * .9; }
  c += vec3(.40, .62, 1.10) * gas * inner * disc * 2.6;
  c += vec3(.62, .78, 1.15) * gas * gas * inner * exp(-R * 2.2) * .8;
  // Clouds in which stars are born glow pink, young clusters are blue points.
  float knots = smoothstep(.70, .92, n2(q * 5.1 + .33)) * smoothstep(.3, .75, arm);
  c += vec3(1.25, .30, .46) * knots * inner * exp(-R * 1.7) * 1.5;
  float dots = pow(n2(q * 11. + .6), 9.) * arm; c += vec3(.75, .9, 1.4) * dots * inner * 5. * exp(-R * 1.2);
  float lane = pow(.5 + .5 * cos(phase + 1.15 + (fine - .5) * 3.4), 5.) * (.25 + 1.3 * pow(cloud(q * 1.7 + 2.), 1.5));
  float veins = pow(1. - abs(n2(q * 2.7 + bend) * 2. - 1.), 6.) * .45 * wave;
  float dust = (lane * 1.9 + veins) * smoothstep(.04, .16, R) * exp(-R * 1.5) * 1.6;
  gl_FragColor = vec4(c * rim * rim, dust * rim);
}`}),n0=`
uniform sampler2D maps;
vec4 above(vec2 p, float kind, float blur){
  vec2 cell = vec2(mod(kind, 2.), floor(kind / 2.));
  vec2 q = clamp(p / 1.02 * .5 + .5, .004, .996);
  return length(p) > 1. ? vec4(0.) : textureLod(maps, (q + cell) * .5, blur);
}
vec3 through(vec3 o, vec3 d, float kind, float blur, int layers, float j, float old){
  vec3 c = vec3(0.); float clear = 1.;
  float dy = abs(d.y) < .03 ? (d.y < 0. ? -.03 : .03) : d.y;
  float side = dy < 0. ? 1. : -1.;
  float steep = min(1. / abs(dy), 7.) * smoothstep(.0, .09, abs(d.y));
  // The old stars around the middle: a ball of light, half of it behind the dust.
  float t0 = -dot(o, d); vec3 mid = o + d * max(t0, 0.); mid.y *= 1.5;
  float ball = length(mid);
  vec3 bulge = vec3(1., .74, .45) * (exp(-ball * 17.) * 1.9 + exp(-ball * 6.) * .13) * (t0 > 0. ? 1. : exp(t0 * 6.));
  if (old > .5) return vec3(1., .75, .48) * (exp(-ball * 9.) * 1.4 + exp(-ball * 3.3) * .16) * smoothstep(1., .5, length(mid));
  for (int i = 0; i < layers; i++) {
    float h = 1. - 2. * (float(i) + j) / float(layers);
    float level = side * h * abs(h) * .040;
    float t = (level - o.y) / dy;
    if (t < 0.) continue;
    vec3 p = o + d * t;
    vec4 m = above(p.xz, kind, blur + abs(h) * 3.);
    float r = length(p.xz);
    float part = (abs(h) + .06) * 2. / float(layers);
    float thin = exp(-abs(level) / .009), thick = exp(-abs(level) / .024);
    c += clear * m.rgb * (thin * .75 + thick * .45) * part * steep * .85;
    clear *= exp(-m.a * exp(-abs(level) / .006) * part * steep * 1.7);
    if (i == layers / 2) c += clear * bulge * .55;
  }
  return c + bulge * .45 * clear;
}`,i0={..._n,maps:{value:ld.texture}};var ud=new mn().setFromEuler(new _i(.36,.5,-.3)),hd=new B(.23,.001,.12).applyQuaternion(ud),Js={...i0,eye:{value:new B},back:{value:new ot},turned:{value:new Ue},there:{value:1}},s0=new it({...cd,uniforms:Js,vertexShader:fs,fragmentShader:`varying vec2 uv_;
${ti}${n0}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float there;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  float b = dot(eye, d); if (dot(eye, eye) - b * b > 1.05 || (b > 0. && dot(eye, eye) > 1.05)) discard;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(through(eye, d, 0., 0., ${Nt?10:18}, j, 0.) * there * .62, 0.);
}`}),[Qm,L1]=[ud.clone().invert(),new B];function r0(){Js.eye.value.copy(L1.copy(lt.position).applyQuaternion(Qm).multiplyScalar(2)),Js.back.value.copy(lt.projectionMatrixInverse),Js.turned.value.setFromMatrix4(new ot().makeRotationFromQuaternion(Qm).multiply(lt.matrixWorld))}var D1=`
attribute vec4 tone; varying vec4 tone_; varying float big;
uniform float high, shine, grow, gain;
void main(){
  vec4 v = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * v;
  float far = length(v.xyz);
  float px = tone.a * grow * high / far;
  big = clamp(px, 1.35, 6.);
  gl_PointSize = big * 2.;
  tone_ = vec4(tone.rgb * min(1., px * px / 1.8) * min(1., 10. / px) * shine * gain, 1.);
}`,N1=`varying vec4 tone_; varying float big;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  float a = exp(-r * 3.4) * (1. - r); gl_FragColor = vec4(tone_.rgb * a, 0.); }`,la=8;function o0(i,e,{shine:t=1,grow:n=1,isBehind:s=!1}={}){let[r,o]=[new Float32Array(i*3),new Float32Array(i*4)];{let[u,h]=[new Float32Array(i*3),new Float32Array(i*4)];for(let v=0;v<i;v++)e(v,u,h);let d=0;for(let v of u)d=Math.max(d,Math.abs(v));let f=v=>Math.min(511,Math.floor(v/d*256+256));Float64Array.from({length:i},(v,m)=>{let[g,b,T]=[f(u[m*3]),f(u[m*3+1]),f(u[m*3+2])],_=m%la;for(let E=8;E>=0;E--)_=_*8+(g>>E&1)*4+(b>>E&1)*2+(T>>E&1);return _*2**18+m}).sort().forEach((v,m)=>{let g=v%262144;r.set(u.subarray(g*3,g*3+3),m*3),o.set(h.subarray(g*4,g*4+4),m*4)})}let a=new Wt;a.setAttribute("position",new Pt(r,3)),a.setAttribute("tone",new Pt(o,4));let l={..._n,shine:{value:t},grow:{value:n},gain:{value:1}},c=new Po(a,new it({...cd,depthTest:s,uniforms:l,vertexShader:D1,fragmentShader:N1}));return c.frustumCulled=!1,{points:c,uniforms:l,spread(u){let h=Math.max(1,Math.min(la,Math.ceil(la*u*7/i)));a.setDrawRange(0,Math.ceil(i*h/la)),l.gain.value=la/h}}}var wt=xn(77),ii=()=>Math.sqrt(-2*Math.log(1-wt()))*Math.cos(6.28318*wt()),Jc=(i=new B)=>i.set(ii(),ii(),ii()).normalize(),On=new B,dd=o0(Nt?5e3:9e3,(i,e,t)=>{let n=10**(8.6+5.4*wt());Jc(On).multiplyScalar(n).toArray(e,i*3);let s=wt();t.set([1,.93-s*.28,.84-s*.5,n*.0016*(.5+2.2*wt()**6)],i*4)},{isBehind:!0}),Kc=new ln;Kc.add(dd.points);var e0=Math.PI/180,t0=[[8.42,26,-60,1.75,-.55,.42],[9.45,18,-59,1.6,.8,.36],[10.25,17,-63,.7,-1.7,.34]].map(([i,e,t,n,s,r])=>{let o=10**i,[a,l]=[e*e0,t*e0],c=new B(Math.sin(l)*Math.cos(a),Math.sin(a),Math.cos(l)*Math.cos(a)),u=new B(Math.cos(l),0,-Math.sin(l)),h=new B().crossVectors(c,u),d=c.multiplyScalar(o).addScaledVector(u,n*o*r).addScaledVector(h,s*o*r);return new at(d.x,d.y,d.z,o*r)}),ca=Nt?110:170,ua,fd={..._n,key:{value:1},earth:{value:no}};{let i=new us().copy(new Fo(1,64,44)),[e,t]=[new Float32Array(ca*4),new Float32Array(ca*4)];for(let n=0;n<ca;n++){let s=10**(8.05+4.2*(n+wt())/ca);Jc(On),On.y*=.7,On.normalize(),On.multiplyScalar(s).toArray(e,n*4),e[n*4+3]=s*(.022+.13*wt()**3.2),t.set([wt(),wt(),wt(),wt()],n*4),n<t0.length&&t0[n].toArray(e,n*4)}i.setAttribute("at",new yi(e,4)),i.setAttribute("about",new yi(t,4)),i.instanceCount=ca,ua=new Mt(i,new it({uniforms:fd,transparent:!0,vertexShader:`attribute vec4 at, about; varying vec3 n_, way; varying vec4 mine;
void main(){ n_ = position; mine = about; vec3 p = at.xyz + position * at.w; way = p - cameraPosition; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 n_, way; varying vec4 mine;
${ti}
uniform float key;
${ad}
void main(){
  vec3 n = normalize(n_), d = normalize(way);
  float t = mine.x * 6.28; mat2 m = mat2(cos(t), sin(t), -sin(t), cos(t));
  vec3 q = n; q.yz = m * q.yz;
  // The pictures are laid on from three sides, so that no pole shows.
  vec3 w = pow(abs(q), vec3(5.)); w /= w.x + w.y + w.z;
  float wide = .55 + mine.y * .9; vec2 off = mine.zw * 3.;
  vec3 east = normalize(vec3(n.y + .001, -n.x, 0.)), south = cross(east, n);
  vec2 slope = vec2(0.); float dark = 0.;
  #define LAY(at_, k) { vec3 a = texture(dunes, (at_) * wide + off).rgb, b = texture(dunes, (at_) * wide * 3.3 + off + .3).rgb, e = texture(ripples, (at_) * wide * 5. + off).rgb;     slope += k * ((a.rg * 2. - 1.) * .24 + (b.rg * 2. - 1.) * .34 + (e.rg * 2. - 1.) * .22); dark += k * a.b * b.b; }
  LAY(q.zy, w.x) LAY(q.xz, w.y) LAY(q.xy, w.z)
  // What comes by close has small dunes too, and single grains that flash.
  float near_ = smoothstep(3., .6, length(way) / length(cameraPosition));
  if (near_ > .01) {
    vec2 at_ = w.x > .5 ? q.zy : w.y > .5 ? q.xz : q.xy;
    vec3 g = texture(ripples, at_ * wide * 17. + off).rgb, h = texture(dunes, at_ * wide * 11. + off).rgb, j = texture(grains, at_ * wide * 60.).rgb;
    slope += near_ * ((g.rg * 2. - 1.) * .5 + (h.rg * 2. - 1.) * .5 + (j.rg * 2. - 1.) * .55); dark = mix(dark, dark * h.b, near_ * .7);
  }
  vec3 s = normalize(n - east * slope.x - south * slope.y);
  float facing = dot(n, sun);
  float light = max(dot(s, sun), 0.) * smoothstep(-.05, .15, facing) * mix(1., dark, .5);
  vec3 sand = mix(mix(vec3(1., .84, .60), vec3(1., .70, .40), mine.z), vec3(1., .93, .84), step(.72, mine.w));
  sand *= .62 + .7 * n2(q.xz * .4 + q.y * .3 + off);
  // Each is an Earth full of sand: one still sees where its seas have been.
  float sea = coastal(land(q).r) + (n2(q.xy * 1.7 + q.z) - .5) * 1.8e5;
  sand *= mix(.30, 1.05, smoothstep(-2.0e5, 3e4, sea));
  vec3 c = sand * LIGHT * light * 1.05 + vec3(.0015, .002, .0035);
  c += vec3(1., .78, .5) * pow(1. - max(dot(n, -d), 0.), 4.) * smoothstep(-.2, .5, facing) * .5;
  gl_FragColor = vec4(c, key);
}`})),ua.frustumCulled=!1,Kc.add(ua)}var U1=Nt?45e3:13e4,ha,pd=new ln;function a0(){Ci(P1,ld);let i=256,e=new Rt(i,i,{type:Qt,depthBuffer:!1});Ci(new it({uniforms:{maps:{value:ld.texture}},vertexShader:fs,fragmentShader:"varying vec2 uv_; uniform sampler2D maps; void main(){ gl_FragColor = texture2D(maps, uv_ * .5); }"}),e);let t=new Float32Array(i*i*4);St.readRenderTargetPixels(e,0,0,i,i,t),e.dispose();let n=new Float32Array(i*i),s=0;for(let r=0;r<n.length;r++)n[r]=s+=(t[r*4+2]*1.1+t[r*4]*.5)*Math.max(.15,1-t[r*4+3]*.6);ha=o0(U1,(r,o,a)=>{let l=wt()*s,[c,u]=[0,n.length-1];for(;c<u;){let b=c+u>>1;n[b]<l?c=b+1:u=b}let[h,d]=[(c%i+wt())/i,(Math.floor(c/i)+wt())/i],[f,x,v]=[t[c*4],t[c*4+1],t[c*4+2]],m=Math.max(f,x,v,.001);On.set((h*2-1)*.51,ii()*.0065,(d*2-1)*.51),On.applyQuaternion(ud).toArray(o,r*3);let g=.35+.65*wt();a.set([g*(.55+.5*f/m),g*(.5+.45*x/m),g*(.36+.65*v/m),9e-4*(.5+1.6*wt()**8)],r*4)}),pd.add(ha.points)}var io=Nt?2200:4200,md={...i0,shine:{value:1},eyeAt:{value:new B}},gd=new ln;{let i=new us().copy(new Kn(2,2)),[e,t,n]=[new Float32Array(io*4),new Float32Array(io*4),new Float32Array(io*4)],s=new mn,r=Array.from({length:260},(a,l)=>{let c=10**(.55+2.75*(l+wt())/260);return{mid:Jc().multiplyScalar(c),far:c}});for(let a=0;a<io;a++){let l=r[Math.floor(a/io*r.length)];wt()<.34?Jc(On).multiplyScalar(l.far*(.7+.8*wt())):On.set(ii(),ii(),ii()).multiplyScalar(l.far*.13).add(l.mid);let u=On.length();u<4.6&&On.multiplyScalar((4.6+wt())/u),On.toArray(e,a*4);let h=(.32+.75*wt()**1.7)*Math.max(1,u/9)**.62;e[a*4+3]=h,s.set(ii(),ii(),ii(),ii()).normalize().toArray(t,a*4);let d=wt()<.2?1:0;n.set([Math.floor(wt()*4),d,wt(),.55+.75*wt()**2],a*4)}i.setAttribute("at",new yi(e,4)),i.setAttribute("turn",new yi(t,4)),i.setAttribute("about",new yi(n,4)),i.instanceCount=io;let o=new Mt(i,new it({...cd,uniforms:md,vertexShader:`attribute vec4 at, turn, about; varying vec3 from, to; varying vec4 mine; varying float px;
uniform float high;
vec3 unspin(vec4 q, vec3 v){ q.xyz = -q.xyz; return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float r = at.w * .5;
  vec3 z = normalize(cameraPosition - at.xyz), x = normalize(cross(vec3(.03, 1., .02), z)), y = cross(z, x);
  float far = length(cameraPosition - at.xyz);
  px = r * high * 1.6 / far;
  float grow = max(1., 1.6 / px); // never smaller than a point
  vec3 p = at.xyz + (x * position.x + y * position.y) * r * 1.04 * grow;
  from = unspin(turn, (cameraPosition - at.xyz) / r); to = unspin(turn, (p - at.xyz) / r);
  mine = vec4(about.xyz, about.w / (grow * grow));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (far < r * 1.3) gl_Position = vec4(2., 2., 2., 1.);
}`,fragmentShader:`varying vec3 from, to; varying vec4 mine; varying float px;
${ti}${n0}
uniform float shine;
void main(){
  vec3 d = normalize(to - from);
  float blur = clamp(log2(${Nt?"512.":"1024."} / max(px * 2., 1.)), 0., 7.);
  vec3 c = through(from + d * max(dot(-from, d) - 1.2, 0.), d, mine.x, blur, px > 60. ? 9 : px > 14. ? 5 : 3, .5, mine.y);
  float grey = dot(c, vec3(.4, .4, .2));
  c = mix(vec3(grey), c, 1.35);
  c *= mix(vec3(1.), mix(vec3(1.25, .74, .46), vec3(.72, .92, 1.35), step(.5, mine.z)), .42);
  gl_FragColor = vec4(max(c, 0.) * mine.w * shine * .95, 0.);
}`}));o.frustumCulled=!1,gd.add(o)}var so=8e-4,tn=Nt?3e3:4600,ct=Nm(tn),Je=Qr(tn,{isShading:!0}),l0=new ln;l0.add(Je.group);var ce={q:-1.35,speed:0,turn:0,tip:0,key:1,palm:0,open:.02,day:1,dry:0,lamp:0,sharp:0,aim:new B(0,3,0)},Ks=[[-2.7,34,14,0],[-1.35,27,14,0],[-.45,56,6,0],[.45,58,-10,2],[1.15,38,-22,0],[2.3,30,-30,0],[3.4,38,-36,0],[4.7,50,-40,-3],[6.2,58,-54,-4],[7.3,57,-66,0],[8,34,-62,0],[9,18,-58,-8],[11,16,-66,-6],[12.2,20,-76,0],[13.25,46,-88,6],[14.6,26,-100,8]];function F1(i){let e=1;for(;e<Ks.length-1&&Ks[e][0]<i;)e++;let[t,n]=[Ks[e-1],Ks[e]],s=Ks[Math.max(0,e-2)],r=Ks[Math.min(Ks.length-1,e+1)],o=n[0]-t[0],a=mt((i-t[0])/o);return[1,2,3].map(l=>{let c=(n[l]-t[l])/o,u=s===t?c:(n[l]-s[l])/(n[0]-s[0]),h=r===n?c:(r[l]-t[l])/(r[0]-t[0]);return(2*a**3-3*a*a+1)*t[l]+(a**3-2*a*a+a)*o*u+(3*a*a-2*a**3)*n[l]+(a**3-a*a)*o*h})}var js=new B,jc=Math.PI/180;function c0(i){let[e,t,n]=F1(i),[s,r]=[(e+ce.tip)*jc,(t+ce.turn)*jc];return js.set(Math.sin(r)*Math.cos(s),Math.sin(s),Math.cos(r)*Math.cos(s)),n*jc}var vd=!1,Qs=()=>vd=!1,gs=new jt,Qc=new ko,si=new B,ms={right:new B,up:new B,back:new B,turn:gs.quaternion,unit:1,high:1},O1=new B;function da(){let i=c0(ce.q);$s(js,O1.copy(ce.aim).multiplyScalar(1-je((ce.q+1.2)/1.2)),10**ce.q/so,i),gs.copy(lt,!1),gs.matrixWorldInverse.copy(lt.matrixWorldInverse),gs.matrixWorld.extractBasis(ms.right,ms.up,ms.back),ms.high=10**ce.q/so*Math.tan(gs.fov*jc/2)*2,ms.unit=ms.high/innerHeight}var Ii=()=>ms;function ro(i,e,t=new B,n=1){Qc.setFromCamera(si.set(i/innerWidth*2-1,1-e/innerHeight*2,0),gs);let{origin:s,direction:r}=Qc.ray;return t.copy(s).addScaledVector(r,n*10**ce.q/so/-r.dot(ms.back))}function u0(i,e){Qc.setFromCamera(new De(i/innerWidth*2-1,1-e/innerHeight*2),gs);let{origin:t,direction:n}=Qc.ray,s;for(let r=11;r>=0;r-=.5){let o=(r-t.y)/n.y;if(o<0)return;if(si.copy(n).multiplyScalar(o).add(t),s={x:si.x,z:si.z},Math.hypot(si.x,si.z)<26&&ct.top(si.x,si.z,.8).y>=r)return s}return s}function oo(i){return si.copy(i).project(gs),{x:(si.x+1)*.5*innerWidth,y:(1-si.y)*.5*innerHeight}}var B1=(i,e,t)=>i/e*lt.projectionMatrix.elements[5]*.5*t,JT=new B,xd=new B,_d=new B;function yd(i,{W:e,H:t,ratio:n}){let{q:s}=ce,r=t*n,o=10**s,a=c0(s);s<1.6&&!vd&&(Xm(Je),vd=!0),xd.set(0,-od*je((s-6.7)/.6),0);let l=je((s-5.4)/1.5)*(1-je((s-7.7)/1.1))*.92;zm(s<3.4||s>5.4&&s<12.5),Jt.open.value=0;let c=10**(s-13.1);if(s>12.2&&($s(js,_d.copy(hd).multiplyScalar(1-en((s-11.9)/1.3)),c,a),md.shine.value=je((s-12.3)/.9)*Ke(1,.62,je((s-13.3)/.8)),Kr(gd)),s>10.6&&($s(js,_d.copy(hd).multiplyScalar(1-en((s-11.9)/1.3)),c,a),Js.there.value=.12*je((s-10.9)/1.1)+.88*je((s-11.9)/1.2),r0(),Qh(s0),ha.uniforms.shine.value=Js.there.value*1.1,ha.spread(Math.PI*.5*B1(.51,c,r)**2),Kr(pd)),s>5.4&&s<13.3){$s(js,xd,o,a,l);let u=1-je((s-11.8)/1.3);dd.uniforms.shine.value=u*je((s-5.6)/1.6)*.95,fd.key.value=(1-je((s-11.5)/1))*je((s-7.6)/.6),ua.visible=s<12.5,Kr(Kc)}if(s>-1.2&&s<9.8&&($s(js,xd,o,a,l),jm(r),yn.key.value=ce.day,yn.there.value=je((s+1.15)/.75),yn.dry.value=ce.dry,yn.alone.value=1,yn.lamps.value=1,Qh(Km)),s<3.4){ps.scale.setScalar(.01/so),$s(js,_d.copy(ce.aim).multiplyScalar(1-je((s+1.2)/1.2)),o/so,a),lt.near=Math.min(lt.near,3),lt.updateProjectionMatrix(),to.there.value=ce.palm,to.eye.value.copy(lt.position),to.warm.value.set(.024,.55,.016,ce.lamp),Fn.eye.value.copy(lt.position),Fn.key.value=ce.key,ps.one&&(ps.one.visible=s>-1),Je.group.visible=h0.visible=s<1.25,s<1.25&&Je.sort(lt,r);let u=!0;if(s<0){for(let{grains:h,isShown:d}of ni.things)h.group.visible=d,d&&h.sort(lt,r);Kr(ni.scene),u=!1}Kr(ce.palm>.001?bd:l0,u),Jt.open.value=ce.open*(1-je((s+.9)/.9)),Jt.sharp.value=o/so,Jt.open.value*=ce.sharp?.7:ce.lamp?.45:1,Jt.near.value=lt.near,Jt.far.value=lt.far}Jt.rush.value=mt(1-10**(-Math.abs(ce.speed)/55),0,.5),Zs.shape.value=e/t,km(i)}var bd=new ln;bd.add(rd);var h0=Je.group.clone(!0);bd.add(h0);var[Pi,Xi]=[1e3,1120],d0=Object.assign(document.createElement("canvas"),{width:Pi,height:Xi}),ke=d0.getContext("2d",{willReadFrequently:!0}),iu=new zs(d0);iu.colorSpace=Cn;iu.anisotropy=8;var ga=new Image;ga.crossOrigin="anonymous";ga.src="profile.webp";await Promise.all([ga.decode(),document.fonts.load("600 40px Fraunces"),document.fonts.load("400 40px Fraunces")]);var z1=i=>i<100?4:i<285?2:i<540?0:i<672?1:i<912?2:3;function k1(i,e,t,n,s){ke.beginPath(),ke.roundRect(i,e,t,n,s)}function Md(i,e,t,n,s,r){ke.save(),k1(i,e,t,n,r),ke.clip(),ke.drawImage(ga,...s,i,e,t,n),ke.restore()}function xa(i,e=ri.state){ri.state=e,ke.textAlign="left",ke.textBaseline="alphabetic";let t=ke.createLinearGradient(0,0,Pi*.3,Xi);t.addColorStop(0,"#fbf7ee"),t.addColorStop(1,"#e6e1d8"),ke.fillStyle=t,ke.fillRect(0,0,Pi,Xi),ke.drawImage(ga,0,0,1e3,274,0,96,1e3,274),ke.fillStyle=e==="locked"?"#a32b1c":e==="owned"?"#e6b45a":"#2a3350",ke.fillRect(0,0,Pi,100),ke.fillStyle=ke.strokeStyle=e==="owned"?"#231a08":"#f4efe4",ke.lineWidth=7;for(let[n,s]of[58,84].entries())ke.beginPath(),ke.arc(s,50,19,0,7),n?ke.stroke():ke.fill();ke.font="600 44px Fraunces",ke.fillText(i[e==="locked"?"barLocked":e==="owned"?"barOwned":"bar"],130,65),ke.fillStyle="#f6f1e7",ke.beginPath(),ke.arc(165,400,128,0,7),ke.fill(),Md(50,285,230,230,[0,280,240,240],115),ke.fillStyle="#1b2233",ke.font="600 80px Fraunces",ke.fillText("Nora Lind",318,460),ke.font="400 40px Fraunces",ke.fillStyle="#5b6478",ke.fillText(i.trade,320,516);for(let n=6;n>=0;n--)ke.fillStyle="#f6f1e7",ke.beginPath(),ke.arc(100+n*74,606,53,0,7),ke.fill(),Md(53+n*74,559,94,94,[250+n*100,290,96,96],47);ke.fillStyle="#1b2233",ke.font="600 42px Fraunces",ke.fillText(i.contacts,632,620);for(let n=0;n<3;n++)Md(45+n*306,688,298,212,[n*300,530,290,210],14);ke.font="400 43px Fraunces",i.post.forEach((n,s)=>ke.fillText(n,48,974+s*56)),ke.fillStyle="#8a8f9c",ke.font="400 34px Fraunces",ke.fillText(i.ago,48,1088),iu.needsUpdate=!0}var[er,fa,Sd]=[50,56,12],wd=new Uint8Array(er*fa).fill(255),lo=new vi(wd,er,fa,Ws);lo.minFilter=lo.magFilter=Lt;lo.unpackAlignment=1;lo.needsUpdate=!0;var nu=new it({uniforms:{face:{value:iu},when:{value:lo},now:{value:-1},grey:{value:0},light:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 uv_; uniform sampler2D face, when; uniform float now, grey, light;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  // Corners like a card.
  vec2 p = abs(uv_ - .5) * vec2(${Pi}., ${Xi}.) - vec2(${Pi/2-34}., ${Xi/2-34}.);
  if (length(max(p, 0.)) > 34.) discard;
  vec2 cell = floor(uv_ * vec2(240., 269.));
  float left_ = texture(when, vec2(uv_.x, 1. - uv_.y)).r * ${Sd}. + (hash(cell) - .5) * .34 - now;
  if (left_ < 0.) discard;
  vec3 c = pow(texture(face, uv_).rgb, vec3(2.2)) * .68;
  // The light comes from the left, as it does on the sand.
  c *= 1.08 - .30 * uv_.x - .14 * (1. - uv_.y);
  c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(.80, .84, .95), grey * (1. - smoothstep(.90, .912, uv_.y)) * .8);
  c += vec3(1., .55, .2) * smoothstep(.22, 0., left_) * .8;
  gl_FragColor = vec4(c * light, 1.);
}`}),xs=new Mt(new Kn(1,1),nu);xs.visible=!1;xs.frustumCulled=!1;ni.scene.add(xs);var ri={state:"",plane:xs,light:nu.uniforms.light,grey:nu.uniforms.grey,time:-1,landed:0,isFalling:!1},tr={w:1,h:1},[eu,pa,tu,ma]=[0,0,0,0].map(()=>new B);function Ed(i,e,t){tr.h=t,tr.w=t*Pi/Xi,ma.copy(i),xs.position.copy(i),xs.quaternion.copy(e),xs.scale.set(tr.w,tr.h,1),new ot().makeRotationFromQuaternion(e).extractBasis(eu,pa,tu)}var H1=46,un=new Float32Array(tn*9),ao=new Float32Array(tn*3);function Td(i){let e=xn(17);for(let o=0;o<fa;o++)for(let a=0;a<er;a++){let l=z1((o+.5)/fa*Xi),c=.5+.5*Math.sin(a*.5+o*.9)*Math.cos(o*.6-a*.23);wd[o*er+a]=Math.round(255*(i[l]+.85*(a/er)+.4*c)/Sd)}lo.needsUpdate=!0;let{data:t}=ke.getImageData(0,0,Pi,Xi),n=[];for(let o=0;o<tn;o++){let[a,l]=[(.5+o*.7548777)%1,(.5+o*.5698403)%1],c=wd[Math.floor(l*fa)*er+Math.floor(a*er)]/255*Sd;un.set([a,l,c,c+.28+.5*e()**2,0,e()*1.6,e()-.5,e()-.5,e()-.5],o*9);let u=(Math.floor(l*Xi)*Pi+Math.floor(a*Pi))*4,h=(t[u]*.3+t[u+1]*.55+t[u+2]*.15)/255,d=[0,1,2].map(f=>Ke(t[u+f]/255,h,l<.09?0:.35)**2.2);Je.dye[o]=$c(...d.map(f=>f**(1/1.4)),1),n.push(o)}n.sort((o,a)=>un[o*9+3]-un[a*9+3]);let s=[...n.keys()].sort((o,a)=>ct.at[o*3+1]-ct.at[a*3+1]+(ct.open[o]-ct.open[a])*.01),r=0;return n.forEach((o,a)=>{let l=s[a];for(let u=0;u<3;u++)ao[o*3+u]=ct.at[l*3+u];Je.about[o*4]=0,Je.about[o*4+2]=ct.open[l];let c=ma.y+pa.y*(.5-un[o*9+1])*tr.h;un[o*9+4]=Math.sqrt(2*Math.max(1,c-ao[o*3+1])/H1),r=Math.max(r,un[o*9+3]+un[o*9+4])}),f0=Float32Array.from(Je.dye),ri.isFalling=!0,r}var f0;function V1(){for(let i=0;i<tn;i++)ct.lay(i,...ao.subarray(i*3,i*3+3)),ct.open[i]=Je.about[i*4+2]}function Ad(i){ri.time+=i,nu.uniforms.now.value=ri.time;let e=ri.time;ri.landed=0;let t=0;for(let n=0;n<tn;n++){let s=n*9,r=un[s],o=un[s+1],a=un[s+2],l=un[s+3],c=un[s+4],u=un[s+6],h=un[s+7],d=un[s+8],f=mt((e-a)*7),x=mt((e-l)/c);x<1?t++:x===1&&e-i<l+c&&ri.landed++;let v=(r-.5)*tr.w,m=(.5-o)*tr.h,g=.5+un[s+5]+Math.sin(x*Math.PI)*5*(h+.7),b=je(x);Je.at[n*3]=Ke(ma.x+eu.x*v+pa.x*m+tu.x*g,ao[n*3],b),Je.at[n*3+1]=Ke(ma.y+eu.y*v+pa.y*m+tu.y*g,ao[n*3+1],x*x),Je.at[n*3+2]=Ke(ma.z+eu.z*v+pa.z*m+tu.z*g,ao[n*3+2],b),Je.about[n*4]=ct.size[n]*f;let T=Math.round(15*(1-je((e-l)/(c*1.15))));Je.dye[n]=f0[n]%4096+T*4096;let _=n*4,E=(1-x)*5,M=u*E,p=h*E,y=d*E,C=Math.hypot(ct.turn[_]+M,ct.turn[_+1]+p,ct.turn[_+2]+y,ct.turn[_+3])||1;Je.turn[_]=(ct.turn[_]+M)/C,Je.turn[_+1]=(ct.turn[_+1]+p)/C,Je.turn[_+2]=(ct.turn[_+2]+y)/C,Je.turn[_+3]=ct.turn[_+3]/C}Qs(),ri.flying=t,!(t||e<1)&&(ri.isFalling=!1,xs.visible=!1,V1())}var nr=17,Cd=25,co=Nt?330:470,_s=Nt?5:9;async function Id(i,e,t=4){await document.fonts.load("600 200px 'Plex Mono'",i);let s=Object.assign(document.createElement("canvas"),{width:200,height:300}).getContext("2d",{willReadFrequently:!0}),r=xn(t);return new Map([...new Set(i)].map(o=>{if(s.fillStyle="#000",s.fillRect(0,0,200,300),s.fillStyle=s.strokeStyle="#fff",s.font="600 262px 'Plex Mono'",s.textAlign="center",s.lineWidth=7,o==="\u2026")for(let u of[36,100,164])s.beginPath(),s.arc(u,200,17,0,7),s.fill();else s.fillText(o,100,223),s.strokeText(o,100,223);let{data:a}=s.getImageData(0,0,200,300),l=(u,h)=>a[(Math.floor(h)*200+Math.floor(u))*4]>128,c=[];for(let u=8.6;c.length<e&&u>3;u*=.94)for(let h=0;h<9e3&&c.length<e;h++){let[d,f]=[r()*199,r()*299];l(d,f)&&c.every(([x,v])=>(x-d)**2+(v-f)**2>u*u)&&c.push([d,f])}for(;c.length<e;)c.push(c[Math.floor(r()*c.length)]);return[o,new Float32Array(c.flatMap(([u,h])=>[(u-100)/260*1.1,(130-h)/260*1.1,r()-.5]))]}))}var p0;async function G1(i){xt.figures=i,p0??=await Id("0123456789",co)}var _a=Qr(co*_s),xt=ni.add({grains:_a,figures:"",at:-3,fallen:0,isShown:!1,prepare:G1}),vs=Float32Array.from({length:co*_s*4},xn(8));for(let i=0;i<co*_s;i++)new mn(vs[i*4]-.5,vs[i*4+1]-.5,vs[i*4+2]-.5,vs[i*4+3]-.5).normalize().toArray(_a.turn,i*4),_a.about[i*4]=.56+.2*vs[i*4+1],_a.about[i*4+2]=1;function m0({right:i,up:e,back:t},n,s,r){let{at:o,glow:a}=_a,l=Math.round(xt.at)-(_s>>1);for(let c=0;c<_s;c++){let u=l+((c-l)%_s+_s)%_s,h=(u-xt.at)*nr,d=u>=0&&u<xt.figures.length,f=d&&p0.get(xt.figures[u]),x=1-mt(Math.abs(u-xt.at)*.9);for(let v=0;v<co;v++){let m=c*co+v,g=vs[m*4],b=vs[m*4+1],T=vs[m*4+2];if(!d){o[m*3+1]=-9999;continue}let _=h+f[v*3]*Cd,E=f[v*3+1]*Cd,M=f[v*3+2]*2.4,p=s+nr*.25,y=Xr(mt((p-_-g*nr*.55)/(nr*.85))),C=je((-_-p+nr*.95-b*nr*.5)/(nr*.7)),R=1-y;_+=-R*(_-0)*.35*g+C*(g-.5)*6,E+=-R*R*(34+20*g)-C*C*(30+34*T),M+=R*(b-.5)*16+C*(T-.5)*9;let U=Math.max(0,xt.fallen-.5*g-(E+Cd)*.011);E-=46*U*U,_+=(b-.5)*14*U,M+=(T-.5)*14*U;let O=Math.sin(r*.9+g*40+_*.12)*.12;E+=O,o[m*3]=n.x+i.x*_+e.x*E+t.x*M,o[m*3+1]=n.y+i.y*_+e.y*E+t.y*M,o[m*3+2]=n.z+i.z*_+e.z*E+t.z*M,a[m]=x*.42*(.4+.6*T)*(xt.fallen?0:1)}}}function va(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Li(i,e=""){if(!Number.isSafeInteger(i)||i<0){let t=e&&`"${e}" `;throw new Error(`${t}expected integer >= 0, got ${i}`)}}function ut(i,e,t=""){let n=va(i),s=i?.length,r=e!==void 0;if(!n||r&&s!==e){let o=t&&`"${t}" `,a=r?` of length ${e}`:"",l=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return i}function su(i){if(typeof i!="function"||typeof i.create!="function")throw new Error("Hash must wrapped by utils.createHasher");Li(i.outputLen),Li(i.blockLen)}function uo(i,e=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(e&&i.finished)throw new Error("Hash#digest() has already been called")}function x0(i,e){ut(i,void 0,"digestInto() output");let t=e.outputLen;if(i.length<t)throw new Error('"digestInto() output" expected to be of length >='+t)}function ir(...i){for(let e=0;e<i.length;e++)i[e].fill(0)}function ru(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function oi(i,e){return i<<32-e|i>>>e}var _0=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",W1=Array.from({length:256},(i,e)=>e.toString(16).padStart(2,"0"));function Zi(i){if(ut(i),_0)return i.toHex();let e="";for(let t=0;t<i.length;t++)e+=W1[i[t]];return e}var Yi={_0:48,_9:57,A:65,F:70,a:97,f:102};function g0(i){if(i>=Yi._0&&i<=Yi._9)return i-Yi._0;if(i>=Yi.A&&i<=Yi.F)return i-(Yi.A-10);if(i>=Yi.a&&i<=Yi.f)return i-(Yi.a-10)}function sr(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(_0)return Uint8Array.fromHex(i);let e=i.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(t);for(let s=0,r=0;s<t;s++,r+=2){let o=g0(i.charCodeAt(r)),a=g0(i.charCodeAt(r+1));if(o===void 0||a===void 0){let l=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+l+'" at index '+r)}n[s]=o*16+a}return n}function hn(...i){let e=0;for(let n=0;n<i.length;n++){let s=i[n];ut(s),e+=s.length}let t=new Uint8Array(e);for(let n=0,s=0;n<i.length;n++){let r=i[n];t.set(r,s),s+=r.length}return t}function v0(i,e={}){let t=(s,r)=>i(r).update(s).digest(),n=i(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=s=>i(s),Object.assign(t,e),Object.freeze(t)}function rr(i=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(i))}var y0=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function b0(i,e,t){return i&e^~i&t}function M0(i,e,t){return i&e^i&t^e&t}var ou=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,s){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(e),this.view=ru(this.buffer)}update(e){uo(this),ut(e);let{view:t,buffer:n,blockLen:s}=this,r=e.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=ru(e);for(;s<=r-o;o+=s)this.process(l,o);continue}n.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){uo(this),x0(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;t[o++]=128,ir(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let h=o;h<s;h++)t[h]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=ru(e),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:t,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=r,e.length=s,e.pos=a,s%t&&e.buffer.set(n),e}clone(){return this._cloneInto()}},$i=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var q1=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ys=new Uint32Array(64),Pd=class extends ou{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:n,D:s,E:r,F:o,G:a,H:l}=this;return[e,t,n,s,r,o,a,l]}set(e,t,n,s,r,o,a,l){this.A=e|0,this.B=t|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(e,t){for(let h=0;h<16;h++,t+=4)ys[h]=e.getUint32(t,!1);for(let h=16;h<64;h++){let d=ys[h-15],f=ys[h-2],x=oi(d,7)^oi(d,18)^d>>>3,v=oi(f,17)^oi(f,19)^f>>>10;ys[h]=v+ys[h-7]+x+ys[h-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=oi(a,6)^oi(a,11)^oi(a,25),f=u+d+b0(a,l,c)+q1[h]+ys[h]|0,v=(oi(n,2)^oi(n,13)^oi(n,22))+M0(n,s,r)|0;u=c,c=l,l=a,a=o+f|0,o=r,r=s,s=n,n=f+v|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(n,s,r,o,a,l,c,u)}roundClean(){ir(ys)}destroy(){this.set(0,0,0,0,0,0,0,0),ir(this.buffer)}},Ld=class extends Pd{A=$i[0]|0;B=$i[1]|0;C=$i[2]|0;D=$i[3]|0;E=$i[4]|0;F=$i[5]|0;G=$i[6]|0;H=$i[7]|0;constructor(){super(32)}};var ho=v0(()=>new Ld,y0(1));var Nd=BigInt(0),Dd=BigInt(1);function ya(i,e=""){if(typeof i!="boolean"){let t=e&&`"${e}" `;throw new Error(t+"expected boolean, got type="+typeof i)}return i}function S0(i){if(typeof i=="bigint"){if(!au(i))throw new Error("positive bigint expected, got "+i)}else Li(i);return i}function ba(i){let e=S0(i).toString(16);return e.length&1?"0"+e:e}function w0(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?Nd:BigInt("0x"+i)}function bs(i){return w0(Zi(i))}function Ud(i){return w0(Zi(X1(ut(i)).reverse()))}function lu(i,e){Li(e),i=S0(i);let t=sr(i.toString(16).padStart(e*2,"0"));if(t.length!==e)throw new Error("number too large");return t}function Fd(i,e){return lu(i,e).reverse()}function X1(i){return Uint8Array.from(i)}function E0(i){return Uint8Array.from(i,(e,t)=>{let n=e.charCodeAt(0);if(e.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[t]}" with code ${n} at position ${t}`);return n})}var au=i=>typeof i=="bigint"&&Nd<=i;function Y1(i,e,t){return au(i)&&au(e)&&au(t)&&e<=i&&i<t}function T0(i,e,t,n){if(!Y1(e,t,n))throw new Error("expected valid "+i+": "+t+" <= n < "+n+", got "+e)}function Od(i){let e;for(e=0;i>Nd;i>>=Dd,e+=1);return e}var Ma=i=>(Dd<<BigInt(i))-Dd;function A0(i,e,t){if(Li(i,"hashLen"),Li(e,"qByteLen"),typeof t!="function")throw new Error("hmacFn must be a function");let n=m=>new Uint8Array(m),s=Uint8Array.of(),r=Uint8Array.of(0),o=Uint8Array.of(1),a=1e3,l=n(i),c=n(i),u=0,h=()=>{l.fill(1),c.fill(0),u=0},d=(...m)=>t(c,hn(l,...m)),f=(m=s)=>{c=d(r,m),l=d(),m.length!==0&&(c=d(o,m),l=d())},x=()=>{if(u++>=a)throw new Error("drbg: tried max amount of iterations");let m=0,g=[];for(;m<e;){l=d();let b=l.slice();g.push(b),m+=l.length}return hn(...g)};return(m,g)=>{h(),f(m);let b;for(;!(b=g(x()));)f();return h(),b}}function Sa(i,e={},t={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let l=i[r];if(a&&l===void 0)return;let c=typeof l;if(c!==o||l===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${c}`)}let s=(r,o)=>Object.entries(r).forEach(([a,l])=>n(a,l,o));s(e,!1),s(t,!0)}function Bd(i){let e=new WeakMap;return(t,...n)=>{let s=e.get(t);if(s!==void 0)return s;let r=i(t,...n);return e.set(t,r),r}}var vn=BigInt(0),dn=BigInt(1),or=BigInt(2),I0=BigInt(3),P0=BigInt(4),L0=BigInt(5),Z1=BigInt(7),D0=BigInt(8),$1=BigInt(9),N0=BigInt(16);function ai(i,e){let t=i%e;return t>=vn?t:e+t}function In(i,e,t){let n=i;for(;e-- >vn;)n*=n,n%=t;return n}function R0(i,e){if(i===vn)throw new Error("invert: expected non-zero number");if(e<=vn)throw new Error("invert: expected positive modulus, got "+e);let t=ai(i,e),n=e,s=vn,r=dn,o=dn,a=vn;for(;t!==vn;){let c=n/t,u=n%t,h=s-o*c,d=r-a*c;n=t,t=u,s=o,r=a,o=h,a=d}if(n!==dn)throw new Error("invert: does not exist");return ai(s,e)}function kd(i,e,t){if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function U0(i,e){let t=(i.ORDER+dn)/P0,n=i.pow(e,t);return kd(i,n,e),n}function J1(i,e){let t=(i.ORDER-L0)/D0,n=i.mul(e,or),s=i.pow(n,t),r=i.mul(e,s),o=i.mul(i.mul(r,or),s),a=i.mul(r,i.sub(o,i.ONE));return kd(i,a,e),a}function K1(i){let e=fo(i),t=F0(i),n=t(e,e.neg(e.ONE)),s=t(e,n),r=t(e,e.neg(n)),o=(i+Z1)/N0;return(a,l)=>{let c=a.pow(l,o),u=a.mul(c,n),h=a.mul(c,s),d=a.mul(c,r),f=a.eql(a.sqr(u),l),x=a.eql(a.sqr(h),l);c=a.cmov(c,u,f),u=a.cmov(d,h,x);let v=a.eql(a.sqr(u),l),m=a.cmov(c,u,v);return kd(a,m,l),m}}function F0(i){if(i<I0)throw new Error("sqrt is not defined for small field");let e=i-dn,t=0;for(;e%or===vn;)e/=or,t++;let n=or,s=fo(i);for(;C0(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return U0;let r=s.pow(n,e),o=(e+dn)/or;return function(l,c){if(l.is0(c))return c;if(C0(l,c)!==1)throw new Error("Cannot find square root");let u=t,h=l.mul(l.ONE,r),d=l.pow(c,e),f=l.pow(c,o);for(;!l.eql(d,l.ONE);){if(l.is0(d))return l.ZERO;let x=1,v=l.sqr(d);for(;!l.eql(v,l.ONE);)if(x++,v=l.sqr(v),x===u)throw new Error("Cannot find square root");let m=dn<<BigInt(u-x-1),g=l.pow(h,m);u=x,h=l.sqr(g),d=l.mul(d,h),f=l.mul(f,g)}return f}}function j1(i){return i%P0===I0?U0:i%D0===L0?J1:i%N0===$1?K1(i):F0(i)}var Q1=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Hd(i){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},t=Q1.reduce((n,s)=>(n[s]="function",n),e);return Sa(i,t),i}function eM(i,e,t){if(t<vn)throw new Error("invalid exponent, negatives unsupported");if(t===vn)return i.ONE;if(t===dn)return e;let n=i.ONE,s=e;for(;t>vn;)t&dn&&(n=i.mul(n,s)),s=i.sqr(s),t>>=dn;return n}function cu(i,e,t=!1){let n=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,a,l)=>i.is0(a)?o:(n[l]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return e.reduceRight((o,a,l)=>i.is0(a)?o:(n[l]=i.mul(o,n[l]),i.mul(o,a)),r),n}function C0(i,e){let t=(i.ORDER-dn)/or,n=i.pow(e,t),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function tM(i,e){e!==void 0&&Li(e);let t=e!==void 0?e:i.toString(2).length,n=Math.ceil(t/8);return{nBitLength:t,nByteLength:n}}var zd=class{ORDER;BITS;BYTES;isLE;ZERO=vn;ONE=dn;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=vn)throw new Error("invalid field: expected ORDER > 0, got "+e);let n;this.isLE=!1,t!=null&&typeof t=="object"&&(typeof t.BITS=="number"&&(n=t.BITS),typeof t.sqrt=="function"&&(this.sqrt=t.sqrt),typeof t.isLE=="boolean"&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes=="boolean"&&(this._mod=t.modFromBytes));let{nBitLength:s,nByteLength:r}=tM(e,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return ai(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return vn<=e&&e<this.ORDER}is0(e){return e===vn}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&dn)===dn}neg(e){return ai(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return ai(e*e,this.ORDER)}add(e,t){return ai(e+t,this.ORDER)}sub(e,t){return ai(e-t,this.ORDER)}mul(e,t){return ai(e*t,this.ORDER)}pow(e,t){return eM(this,e,t)}div(e,t){return ai(e*R0(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return R0(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=j1(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?Fd(e,this.BYTES):lu(e,this.BYTES)}fromBytes(e,t=!1){ut(e);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(e.length)||e.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let c=new Uint8Array(s);c.set(e,r?0:c.length-e.length),e=c}if(e.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+e.length);let l=r?Ud(e):bs(e);if(a&&(l=ai(l,o)),!t&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return cu(this,e)}cmov(e,t,n){return n?t:e}};function fo(i,e={}){return new zd(i,e)}function O0(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let e=i.toString(2).length;return Math.ceil(e/8)}function Vd(i){let e=O0(i);return e+Math.ceil(e/2)}function uu(i,e,t=!1){ut(i);let n=i.length,s=O0(e),r=Vd(e);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=t?Ud(i):bs(i),a=ai(o,e-dn)+dn;return t?Fd(a,s):lu(a,s)}var po=BigInt(0),ar=BigInt(1);function wa(i,e){let t=e.negate();return i?t:e}function Xd(i,e){let t=cu(i.Fp,e.map(n=>n.Z));return e.map((n,s)=>i.fromAffine(n.toAffine(t[s])))}function H0(i,e){if(!Number.isSafeInteger(i)||i<=0||i>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+i)}function Gd(i,e){H0(i,e);let t=Math.ceil(e/i)+1,n=2**(i-1),s=2**i,r=Ma(i),o=BigInt(i);return{windows:t,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function B0(i,e,t){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=t,a=Number(i&s),l=i>>o;a>n&&(a-=r,l+=ar);let c=e*n,u=c+Math.abs(a)-1,h=a===0,d=a<0,f=e%2!==0;return{nextN:l,offset:u,isZero:h,isNeg:d,isNegF:f,offsetF:c}}var Wd=new WeakMap,V0=new WeakMap;function qd(i){return V0.get(i)||1}function z0(i){if(i!==po)throw new Error("invalid wNAF")}var hu=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,n=this.ZERO){let s=e;for(;t>po;)t&ar&&(n=n.add(s)),s=s.double(),t>>=ar;return n}precomputeWindow(e,t){let{windows:n,windowSize:s}=Gd(t,this.bits),r=[],o=e,a=o;for(let l=0;l<n;l++){a=o,r.push(a);for(let c=1;c<s;c++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(e,t,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=Gd(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:l,offset:c,isZero:u,isNeg:h,isNegF:d,offsetF:f}=B0(n,a,o);n=l,u?r=r.add(wa(d,t[f])):s=s.add(wa(h,t[c]))}return z0(n),{p:s,f:r}}wNAFUnsafe(e,t,n,s=this.ZERO){let r=Gd(e,this.bits);for(let o=0;o<r.windows&&n!==po;o++){let{nextN:a,offset:l,isZero:c,isNeg:u}=B0(n,o,r);if(n=a,!c){let h=t[l];s=s.add(u?h.negate():h)}}return z0(n),s}getPrecomputes(e,t,n){let s=Wd.get(t);return s||(s=this.precomputeWindow(t,e),e!==1&&(typeof n=="function"&&(s=n(s)),Wd.set(t,s))),s}cached(e,t,n){let s=qd(e);return this.wNAF(s,this.getPrecomputes(s,e,n),t)}unsafe(e,t,n,s){let r=qd(e);return r===1?this._unsafeLadder(e,t,s):this.wNAFUnsafe(r,this.getPrecomputes(r,e,n),t,s)}createCache(e,t){H0(t,this.bits),V0.set(e,t),Wd.delete(e)}hasCache(e){return qd(e)!==1}};function G0(i,e,t,n){let s=e,r=i.ZERO,o=i.ZERO;for(;t>po||n>po;)t&ar&&(r=r.add(s)),n&ar&&(o=o.add(s)),s=s.double(),t>>=ar,n>>=ar;return{p1:r,p2:o}}function k0(i,e,t){if(e){if(e.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Hd(e),e}else return fo(i,{isLE:t})}function W0(i,e,t={},n){if(n===void 0&&(n=i==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${i} CURVE object`);for(let l of["p","n","h"]){let c=e[l];if(!(typeof c=="bigint"&&c>po))throw new Error(`CURVE.${l} must be positive bigint`)}let s=k0(e.p,t.Fp,n),r=k0(e.n,t.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let l of a)if(!s.isValid(e[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:s,Fn:r}}function du(i,e){return function(n){let s=i(n);return{secretKey:s,publicKey:e(s)}}}var fu=class{oHash;iHash;blockLen;outputLen;finished=!1;destroyed=!1;constructor(e,t){if(su(e),ut(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,s=new Uint8Array(n);s.set(t.length>n?e.create().update(t).digest():t);for(let r=0;r<s.length;r++)s[r]^=54;this.iHash.update(s),this.oHash=e.create();for(let r=0;r<s.length;r++)s[r]^=106;this.oHash.update(s),ir(s)}update(e){return uo(this),this.iHash.update(e),this}digestInto(e){uo(this),ut(e,this.outputLen,"output"),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){let e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:t,iHash:n,finished:s,destroyed:r,blockLen:o,outputLen:a}=this;return e=e,e.finished=s,e.destroyed=r,e.blockLen=o,e.outputLen=a,e.oHash=t._cloneInto(e.oHash),e.iHash=n._cloneInto(e.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Yd=(i,e,t)=>new fu(i,e).update(t).digest();Yd.create=(i,e)=>new fu(i,e);var q0=(i,e)=>(i+(i>=0?e:-e)/X0)/e;function nM(i,e,t){let[[n,s],[r,o]]=e,a=q0(o*i,t),l=q0(-s*i,t),c=i-a*n-l*r,u=-a*s-l*o,h=c<Ji,d=u<Ji;h&&(c=-c),d&&(u=-u);let f=Ma(Math.ceil(Od(t)/2))+mo;if(c<Ji||c>=f||u<Ji||u>=f)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:h,k1:c,k2neg:d,k2:u}}function $d(i){if(!["compact","recovered","der"].includes(i))throw new Error('Signature format must be "compact", "recovered", or "der"');return i}function Zd(i,e){let t={};for(let n of Object.keys(e))t[n]=i[n]===void 0?e[n]:i[n];return ya(t.lowS,"lowS"),ya(t.prehash,"prehash"),t.format!==void 0&&$d(t.format),t}var Jd=class extends Error{constructor(e=""){super(e)}},Ms={Err:Jd,_tlv:{encode:(i,e)=>{let{Err:t}=Ms;if(i<0||i>256)throw new t("tlv.encode: wrong tag");if(e.length&1)throw new t("tlv.encode: unpadded data");let n=e.length/2,s=ba(n);if(s.length/2&128)throw new t("tlv.encode: long form length too big");let r=n>127?ba(s.length/2|128):"";return ba(i)+r+s+e},decode(i,e){let{Err:t}=Ms,n=0;if(i<0||i>256)throw new t("tlv.encode: wrong tag");if(e.length<2||e[n++]!==i)throw new t("tlv.decode: wrong tlv");let s=e[n++],r=!!(s&128),o=0;if(!r)o=s;else{let l=s&127;if(!l)throw new t("tlv.decode(long): indefinite length not supported");if(l>4)throw new t("tlv.decode(long): byte length is too big");let c=e.subarray(n,n+l);if(c.length!==l)throw new t("tlv.decode: length bytes not complete");if(c[0]===0)throw new t("tlv.decode(long): zero leftmost byte");for(let u of c)o=o<<8|u;if(n+=l,o<128)throw new t("tlv.decode(long): not minimal encoding")}let a=e.subarray(n,n+o);if(a.length!==o)throw new t("tlv.decode: wrong value length");return{v:a,l:e.subarray(n+o)}}},_int:{encode(i){let{Err:e}=Ms;if(i<Ji)throw new e("integer: negative integers are not allowed");let t=ba(i);if(Number.parseInt(t[0],16)&8&&(t="00"+t),t.length&1)throw new e("unexpected DER parsing assertion: unpadded hex");return t},decode(i){let{Err:e}=Ms;if(i[0]&128)throw new e("invalid signature integer: negative");if(i[0]===0&&!(i[1]&128))throw new e("invalid signature integer: unnecessary leading zero");return bs(i)}},toSig(i){let{Err:e,_int:t,_tlv:n}=Ms,s=ut(i,void 0,"signature"),{v:r,l:o}=n.decode(48,s);if(o.length)throw new e("invalid signature: left bytes after parsing");let{v:a,l}=n.decode(2,r),{v:c,l:u}=n.decode(2,l);if(u.length)throw new e("invalid signature: left bytes after parsing");return{r:t.decode(a),s:t.decode(c)}},hexFromSig(i){let{_tlv:e,_int:t}=Ms,n=e.encode(2,t.encode(i.r)),s=e.encode(2,t.encode(i.s)),r=n+s;return e.encode(48,r)}},Ji=BigInt(0),mo=BigInt(1),X0=BigInt(2),pu=BigInt(3),iM=BigInt(4);function Y0(i,e={}){let t=W0("weierstrass",i,e),{Fp:n,Fn:s}=t,r=t.CURVE,{h:o,n:a}=r;Sa(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:l}=e;if(l&&(!n.is0(r.a)||typeof l.beta!="bigint"||!Array.isArray(l.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let c=$0(n,s);function u(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function h(O,A,L){let{x:P,y:N}=A.toAffine(),F=n.toBytes(P);if(ya(L,"isCompressed"),L){u();let G=!n.isOdd(N);return hn(Z0(G),F)}else return hn(Uint8Array.of(4),F,n.toBytes(N))}function d(O){ut(O,void 0,"Point");let{publicKey:A,publicKeyUncompressed:L}=c,P=O.length,N=O[0],F=O.subarray(1);if(P===A&&(N===2||N===3)){let G=n.fromBytes(F);if(!n.isValid(G))throw new Error("bad point: is not on curve, wrong x");let z=v(G),H;try{H=n.sqrt(z)}catch(_e){let W=_e instanceof Error?": "+_e.message:"";throw new Error("bad point: is not on curve, sqrt error"+W)}u();let Z=n.isOdd(H);return(N&1)===1!==Z&&(H=n.neg(H)),{x:G,y:H}}else if(P===L&&N===4){let G=n.BYTES,z=n.fromBytes(F.subarray(0,G)),H=n.fromBytes(F.subarray(G,G*2));if(!m(z,H))throw new Error("bad point: is not on curve");return{x:z,y:H}}else throw new Error(`bad point: got length ${P}, expected compressed=${A} or uncompressed=${L}`)}let f=e.toBytes||h,x=e.fromBytes||d;function v(O){let A=n.sqr(O),L=n.mul(A,O);return n.add(n.add(L,n.mul(O,r.a)),r.b)}function m(O,A){let L=n.sqr(A),P=v(O);return n.eql(L,P)}if(!m(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let g=n.mul(n.pow(r.a,pu),iM),b=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(g,b)))throw new Error("bad curve params: a or b");function T(O,A,L=!1){if(!n.isValid(A)||L&&n.is0(A))throw new Error(`bad point coordinate ${O}`);return A}function _(O){if(!(O instanceof C))throw new Error("Weierstrass Point expected")}function E(O){if(!l||!l.basises)throw new Error("no endo");return nM(O,l.basises,s.ORDER)}let M=Bd((O,A)=>{let{X:L,Y:P,Z:N}=O;if(n.eql(N,n.ONE))return{x:L,y:P};let F=O.is0();A==null&&(A=F?n.ONE:n.inv(N));let G=n.mul(L,A),z=n.mul(P,A),H=n.mul(N,A);if(F)return{x:n.ZERO,y:n.ZERO};if(!n.eql(H,n.ONE))throw new Error("invZ was invalid");return{x:G,y:z}}),p=Bd(O=>{if(O.is0()){if(e.allowInfinityPoint&&!n.is0(O.Y))return;throw new Error("bad point: ZERO")}let{x:A,y:L}=O.toAffine();if(!n.isValid(A)||!n.isValid(L))throw new Error("bad point: x or y not field elements");if(!m(A,L))throw new Error("bad point: equation left != right");if(!O.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function y(O,A,L,P,N){return L=new C(n.mul(L.X,O),L.Y,L.Z),A=wa(P,A),L=wa(N,L),A.add(L)}class C{static BASE=new C(r.Gx,r.Gy,n.ONE);static ZERO=new C(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(A,L,P){this.X=T("x",A),this.Y=T("y",L,!0),this.Z=T("z",P),Object.freeze(this)}static CURVE(){return r}static fromAffine(A){let{x:L,y:P}=A||{};if(!A||!n.isValid(L)||!n.isValid(P))throw new Error("invalid affine point");if(A instanceof C)throw new Error("projective point not allowed");return n.is0(L)&&n.is0(P)?C.ZERO:new C(L,P,n.ONE)}static fromBytes(A){let L=C.fromAffine(x(ut(A,void 0,"point")));return L.assertValidity(),L}static fromHex(A){return C.fromBytes(sr(A))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(A=8,L=!0){return U.createCache(this,A),L||this.multiply(pu),this}assertValidity(){p(this)}hasEvenY(){let{y:A}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(A)}equals(A){_(A);let{X:L,Y:P,Z:N}=this,{X:F,Y:G,Z:z}=A,H=n.eql(n.mul(L,z),n.mul(F,N)),Z=n.eql(n.mul(P,z),n.mul(G,N));return H&&Z}negate(){return new C(this.X,n.neg(this.Y),this.Z)}double(){let{a:A,b:L}=r,P=n.mul(L,pu),{X:N,Y:F,Z:G}=this,z=n.ZERO,H=n.ZERO,Z=n.ZERO,Q=n.mul(N,N),_e=n.mul(F,F),W=n.mul(G,G),te=n.mul(N,F);return te=n.add(te,te),Z=n.mul(N,G),Z=n.add(Z,Z),z=n.mul(A,Z),H=n.mul(P,W),H=n.add(z,H),z=n.sub(_e,H),H=n.add(_e,H),H=n.mul(z,H),z=n.mul(te,z),Z=n.mul(P,Z),W=n.mul(A,W),te=n.sub(Q,W),te=n.mul(A,te),te=n.add(te,Z),Z=n.add(Q,Q),Q=n.add(Z,Q),Q=n.add(Q,W),Q=n.mul(Q,te),H=n.add(H,Q),W=n.mul(F,G),W=n.add(W,W),Q=n.mul(W,te),z=n.sub(z,Q),Z=n.mul(W,_e),Z=n.add(Z,Z),Z=n.add(Z,Z),new C(z,H,Z)}add(A){_(A);let{X:L,Y:P,Z:N}=this,{X:F,Y:G,Z:z}=A,H=n.ZERO,Z=n.ZERO,Q=n.ZERO,_e=r.a,W=n.mul(r.b,pu),te=n.mul(L,F),oe=n.mul(P,G),de=n.mul(N,z),ae=n.add(L,P),Me=n.add(F,G);ae=n.mul(ae,Me),Me=n.add(te,oe),ae=n.sub(ae,Me),Me=n.add(L,N);let Ge=n.add(F,z);return Me=n.mul(Me,Ge),Ge=n.add(te,de),Me=n.sub(Me,Ge),Ge=n.add(P,N),H=n.add(G,z),Ge=n.mul(Ge,H),H=n.add(oe,de),Ge=n.sub(Ge,H),Q=n.mul(_e,Me),H=n.mul(W,de),Q=n.add(H,Q),H=n.sub(oe,Q),Q=n.add(oe,Q),Z=n.mul(H,Q),oe=n.add(te,te),oe=n.add(oe,te),de=n.mul(_e,de),Me=n.mul(W,Me),oe=n.add(oe,de),de=n.sub(te,de),de=n.mul(_e,de),Me=n.add(Me,de),te=n.mul(oe,Me),Z=n.add(Z,te),te=n.mul(Ge,Me),H=n.mul(ae,H),H=n.sub(H,te),te=n.mul(ae,oe),Q=n.mul(Ge,Q),Q=n.add(Q,te),new C(H,Z,Q)}subtract(A){return this.add(A.negate())}is0(){return this.equals(C.ZERO)}multiply(A){let{endo:L}=e;if(!s.isValidNot0(A))throw new Error("invalid scalar: out of range");let P,N,F=G=>U.cached(this,G,z=>Xd(C,z));if(L){let{k1neg:G,k1:z,k2neg:H,k2:Z}=E(A),{p:Q,f:_e}=F(z),{p:W,f:te}=F(Z);N=_e.add(te),P=y(L.beta,Q,W,G,H)}else{let{p:G,f:z}=F(A);P=G,N=z}return Xd(C,[P,N])[0]}multiplyUnsafe(A){let{endo:L}=e,P=this;if(!s.isValid(A))throw new Error("invalid scalar: out of range");if(A===Ji||P.is0())return C.ZERO;if(A===mo)return P;if(U.hasCache(this))return this.multiply(A);if(L){let{k1neg:N,k1:F,k2neg:G,k2:z}=E(A),{p1:H,p2:Z}=G0(C,P,F,z);return y(L.beta,H,Z,N,G)}else return U.unsafe(P,A)}toAffine(A){return M(this,A)}isTorsionFree(){let{isTorsionFree:A}=e;return o===mo?!0:A?A(C,this):U.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:A}=e;return o===mo?this:A?A(C,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(A=!0){return ya(A,"isCompressed"),this.assertValidity(),f(C,this,A)}toHex(A=!0){return Zi(this.toBytes(A))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let R=s.BITS,U=new hu(C,e.endo?Math.ceil(R/2):R);return C.BASE.precompute(8),C}function Z0(i){return Uint8Array.of(i?2:3)}function $0(i,e){return{secretKey:e.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}function sM(i,e={}){let{Fn:t}=i,n=e.randomBytes||rr,s=Object.assign($0(i.Fp,t),{seed:Vd(t.ORDER)});function r(f){try{let x=t.fromBytes(f);return t.isValidNot0(x)}catch{return!1}}function o(f,x){let{publicKey:v,publicKeyUncompressed:m}=s;try{let g=f.length;return x===!0&&g!==v||x===!1&&g!==m?!1:!!i.fromBytes(f)}catch{return!1}}function a(f=n(s.seed)){return uu(ut(f,s.seed,"seed"),t.ORDER)}function l(f,x=!0){return i.BASE.multiply(t.fromBytes(f)).toBytes(x)}function c(f){let{secretKey:x,publicKey:v,publicKeyUncompressed:m}=s;if(!va(f)||"_lengths"in t&&t._lengths||x===v)return;let g=ut(f,void 0,"key").length;return g===v||g===m}function u(f,x,v=!0){if(c(f)===!0)throw new Error("first arg must be private key");if(c(x)===!1)throw new Error("second arg must be public key");let m=t.fromBytes(f);return i.fromBytes(x).multiply(m).toBytes(v)}let h={isValidSecretKey:r,isValidPublicKey:o,randomSecretKey:a},d=du(a,l);return Object.freeze({getPublicKey:l,getSharedSecret:u,keygen:d,Point:i,utils:h,lengths:s})}function J0(i,e,t={}){su(e),Sa(t,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"}),t=Object.assign({},t);let n=t.randomBytes||rr,s=t.hmac||((L,P)=>Yd(e,L,P)),{Fp:r,Fn:o}=i,{ORDER:a,BITS:l}=o,{keygen:c,getPublicKey:u,getSharedSecret:h,utils:d,lengths:f}=sM(i,t),x={prehash:!0,lowS:typeof t.lowS=="boolean"?t.lowS:!0,format:"compact",extraEntropy:!1},v=a*X0<r.ORDER;function m(L){let P=a>>mo;return L>P}function g(L,P){if(!o.isValidNot0(P))throw new Error(`invalid signature ${L}: out of range 1..Point.Fn.ORDER`);return P}function b(){if(v)throw new Error('"recovered" sig type is not supported for cofactor >2 curves')}function T(L,P){$d(P);let N=f.signature,F=P==="compact"?N:P==="recovered"?N+1:void 0;return ut(L,F)}class _{r;s;recovery;constructor(P,N,F){if(this.r=g("r",P),this.s=g("s",N),F!=null){if(b(),![0,1,2,3].includes(F))throw new Error("invalid recovery id");this.recovery=F}Object.freeze(this)}static fromBytes(P,N=x.format){T(P,N);let F;if(N==="der"){let{r:Z,s:Q}=Ms.toSig(ut(P));return new _(Z,Q)}N==="recovered"&&(F=P[0],N="compact",P=P.subarray(1));let G=f.signature/2,z=P.subarray(0,G),H=P.subarray(G,G*2);return new _(o.fromBytes(z),o.fromBytes(H),F)}static fromHex(P,N){return this.fromBytes(sr(P),N)}assertRecovery(){let{recovery:P}=this;if(P==null)throw new Error("invalid recovery id: must be present");return P}addRecoveryBit(P){return new _(this.r,this.s,P)}recoverPublicKey(P){let{r:N,s:F}=this,G=this.assertRecovery(),z=G===2||G===3?N+a:N;if(!r.isValid(z))throw new Error("invalid recovery id: sig.r+curve.n != R.x");let H=r.toBytes(z),Z=i.fromBytes(hn(Z0((G&1)===0),H)),Q=o.inv(z),_e=M(ut(P,void 0,"msgHash")),W=o.create(-_e*Q),te=o.create(F*Q),oe=i.BASE.multiplyUnsafe(W).add(Z.multiplyUnsafe(te));if(oe.is0())throw new Error("invalid recovery: point at infinify");return oe.assertValidity(),oe}hasHighS(){return m(this.s)}toBytes(P=x.format){if($d(P),P==="der")return sr(Ms.hexFromSig(this));let{r:N,s:F}=this,G=o.toBytes(N),z=o.toBytes(F);return P==="recovered"?(b(),hn(Uint8Array.of(this.assertRecovery()),G,z)):hn(G,z)}toHex(P){return Zi(this.toBytes(P))}}let E=t.bits2int||function(P){if(P.length>8192)throw new Error("input is too large");let N=bs(P),F=P.length*8-l;return F>0?N>>BigInt(F):N},M=t.bits2int_modN||function(P){return o.create(E(P))},p=Ma(l);function y(L){return T0("num < 2^"+l,L,Ji,p),o.toBytes(L)}function C(L,P){return ut(L,void 0,"message"),P?ut(e(L),void 0,"prehashed message"):L}function R(L,P,N){let{lowS:F,prehash:G,extraEntropy:z}=Zd(N,x);L=C(L,G);let H=M(L),Z=o.fromBytes(P);if(!o.isValidNot0(Z))throw new Error("invalid private key");let Q=[y(Z),y(H)];if(z!=null&&z!==!1){let oe=z===!0?n(f.secretKey):z;Q.push(ut(oe,void 0,"extraEntropy"))}let _e=hn(...Q),W=H;function te(oe){let de=E(oe);if(!o.isValidNot0(de))return;let ae=o.inv(de),Me=i.BASE.multiply(de).toAffine(),Ge=o.create(Me.x);if(Ge===Ji)return;let Ie=o.create(ae*o.create(W+Ge*Z));if(Ie===Ji)return;let qe=(Me.x===Ge?0:2)|Number(Me.y&mo),nt=Ie;return F&&m(Ie)&&(nt=o.neg(Ie),qe^=1),new _(Ge,nt,v?void 0:qe)}return{seed:_e,k2sig:te}}function U(L,P,N={}){let{seed:F,k2sig:G}=R(L,P,N);return A0(e.outputLen,o.BYTES,s)(F,G).toBytes(N.format)}function O(L,P,N,F={}){let{lowS:G,prehash:z,format:H}=Zd(F,x);if(N=ut(N,void 0,"publicKey"),P=C(P,z),!va(L)){let Z=L instanceof _?", use sig.toBytes()":"";throw new Error("verify expects Uint8Array signature"+Z)}T(L,H);try{let Z=_.fromBytes(L,H),Q=i.fromBytes(N);if(G&&Z.hasHighS())return!1;let{r:_e,s:W}=Z,te=M(P),oe=o.inv(W),de=o.create(te*oe),ae=o.create(_e*oe),Me=i.BASE.multiplyUnsafe(de).add(Q.multiplyUnsafe(ae));return Me.is0()?!1:o.create(Me.x)===_e}catch{return!1}}function A(L,P,N={}){let{prehash:F}=Zd(N,x);return P=C(P,F),_.fromBytes(L,"recovered").recoverPublicKey(P).toBytes()}return Object.freeze({keygen:c,getPublicKey:u,getSharedSecret:h,utils:d,lengths:f,Point:i,sign:U,verify:O,recoverPublicKey:A,Signature:_,hash:e})}var xu={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},rM={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},oM=BigInt(0),Kd=BigInt(2);function aM(i){let e=xu.p,t=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),l=BigInt(88),c=i*i*i%e,u=c*c*i%e,h=In(u,t,e)*u%e,d=In(h,t,e)*u%e,f=In(d,Kd,e)*c%e,x=In(f,s,e)*f%e,v=In(x,r,e)*x%e,m=In(v,a,e)*v%e,g=In(m,l,e)*m%e,b=In(g,a,e)*v%e,T=In(b,t,e)*u%e,_=In(T,o,e)*x%e,E=In(_,n,e)*c%e,M=In(E,Kd,e);if(!mu.eql(mu.sqr(M),i))throw new Error("Cannot find square root");return M}var mu=fo(xu.p,{sqrt:aM}),lr=Y0(xu,{Fp:mu,endo:rM}),Q0=J0(lr,ho),K0={};function gu(i,...e){let t=K0[i];if(t===void 0){let n=ho(E0(i));t=hn(n,n),K0[i]=t}return ho(hn(t,...e))}var Qd=i=>i.toBytes(!0).slice(1),ef=i=>i%Kd===oM;function jd(i){let{Fn:e,BASE:t}=lr,n=e.fromBytes(i),s=t.multiply(n);return{scalar:ef(s.y)?n:e.neg(n),bytes:Qd(s)}}function eg(i){let e=mu;if(!e.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let t=e.create(i*i),n=e.create(t*i+BigInt(7)),s=e.sqrt(n);ef(s)||(s=e.neg(s));let r=lr.fromAffine({x:i,y:s});return r.assertValidity(),r}var Ea=bs;function tg(...i){return lr.Fn.create(Ea(gu("BIP0340/challenge",...i)))}function j0(i){return jd(i).bytes}function lM(i,e,t=rr(32)){let{Fn:n}=lr,s=ut(i,void 0,"message"),{bytes:r,scalar:o}=jd(e),a=ut(t,32,"auxRand"),l=n.toBytes(o^Ea(gu("BIP0340/aux",a))),c=gu("BIP0340/nonce",l,r,s),{bytes:u,scalar:h}=jd(c),d=tg(u,r,s),f=new Uint8Array(64);if(f.set(u,0),f.set(n.toBytes(n.create(h+d*o)),32),!ng(f,s,r))throw new Error("sign: Invalid signature produced");return f}function ng(i,e,t){let{Fp:n,Fn:s,BASE:r}=lr,o=ut(i,64,"signature"),a=ut(e,void 0,"message"),l=ut(t,32,"publicKey");try{let c=eg(Ea(l)),u=Ea(o.subarray(0,32));if(!n.isValidNot0(u))return!1;let h=Ea(o.subarray(32,64));if(!s.isValidNot0(h))return!1;let d=tg(s.toBytes(u),Qd(c),a),f=r.multiplyUnsafe(h).add(c.multiplyUnsafe(s.neg(d))),{x,y:v}=f.toAffine();return!(f.is0()||!ef(v)||x!==u)}catch{return!1}}var ig=(()=>{let t=(n=rr(48))=>uu(n,xu.n);return{keygen:du(t,j0),getPublicKey:j0,sign:lM,verify:ng,Point:lr,utils:{randomSecretKey:t,taggedHash:gu,lift_x:eg,pointToBytes:Qd},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();function sg(...i){let e=new Uint8Array(new Float64Array([...i,performance.now()]).buffer),t;do t=ho(hn(crypto.getRandomValues(new Uint8Array(32)),e));while(!Q0.utils.isValidSecretKey(t));return{figures:BigInt(`0x${Zi(t)}`).toString(),name:hM(ig.getPublicKey(t))}}var cM="qpzry9x8gf2tvdw0s3jn54khce6mua7l";function uM(i){let e=1;for(let t of i){let n=e>>>25;e=(e&33554431)<<5^t,[996825010,642813549,513874426,1027748829,705979059].forEach((s,r)=>n>>r&1&&(e^=s))}return e}function hM(i){let e=[],[t,n]=[0,0];for(let o of i)for(t=t<<8|o,n+=8;n>=5;t&=(1<<n)-1)e.push(t>>(n-=5)&31);n&&e.push(t<<5-n&31);let s=[..."npub"].map(o=>o.charCodeAt(0)),r=uM([...s.map(o=>o>>5),0,...s.map(o=>o&31),...e,0,0,0,0,0,0])^1;return`npub1${[...e,...[25,20,15,10,5,0].map(o=>r>>o&31)].map(o=>cM[o]).join("")}`}var Ta=[];function Aa({box:i,lines:e}){i.replaceChildren(...e().map((t,n)=>Object.assign(document.createElement(n?"small":"b"),{textContent:t})))}function Di(i,e,t=""){let n=Object.assign(document.createElement("p"),{className:`tag ${t}`});document.body.append(n);let s={box:n,put:i,lines:e};return Ta.push(s),Aa(s),tf(),requestAnimationFrame(()=>requestAnimationFrame(()=>s.isGone||n.classList.add("shown"))),s}function Ss(i){!i||i.isGone||(i.isGone=!0,i.box.classList.remove("shown"),setTimeout(()=>(i.box.remove(),Ta.splice(Ta.indexOf(i),1)),700))}function tf(){for(let{box:i,put:e}of Ta){let{x:t,y:n}=e(),s=i.offsetWidth/2+12;i.style.transform=`translate(${mt(t,s,Math.max(s,innerWidth-s))}px, ${n}px) translate(-50%, -50%)`}}var rg=()=>Ta.forEach(Aa);var vu=[62,69,71,66],rf=[67,69,64,62],Da=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],dM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Ki=i=>440*2**((i-69)/12),fM=1.8,[sf,pM]=[1.15,.72],we,Ca,ag,yu,Pa,La,cr,Ia=!1,lg=[],Bn={chord:"alone",loud:0,open:500},nf=new Map,_t=(i,e)=>{let t=new GainNode(we,{gain:i});return e&&t.connect(e),t};function mM(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(we,{curve:e});return t.connect(i),_t(.5,t)}function gM(){we=new AudioContext({latencyHint:"interactive"}),Ca=_t(Ia?0:1,mM(we.destination));let i=new DynamicsCompressorNode(we,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(Ca),ag=_t(fM,i),yu=_t(sf,Ca);let e=new DynamicsCompressorNode(we,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(yu),Pa=_t(1,e);let t=Math.floor(we.sampleRate*4.6),n=we.createBuffer(2,t,we.sampleRate);cr=we.createBuffer(1,we.sampleRate*3,we.sampleRate);let s=cr.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let l=n.getChannelData(a),c=0;for(let u=0;u<t;u++){let h=u/we.sampleRate;h<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-h*1.5)),l[u]=c*Math.exp(-h*1.35)*(1-u/t))}}let r=new ConvolverNode(we,{buffer:n});La=_t(1,r),r.connect(_t(.9,e));for(let a=0;a<7;a++){let l=_t(0,Pa);l.connect(_t(.6,La));let c=new BiquadFilterNode(we,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let u=[-6,5].map((h,d)=>{let f=new OscillatorNode(we,{type:d?"triangle":"sawtooth",frequency:110,detune:h});return f.connect(_t(d?.9:.42,c)),f.start(),f});lg.push({loud:l,filter:c,tones:u})}let o=new AudioBufferSourceNode(we,{buffer:cr,loop:!0});o.connect(new BiquadFilterNode(we,{type:"lowpass",frequency:650,Q:.2})).connect(_t(.14,Ca)),o.start(),_u(.05)}function _u(i){if(!we)return;let e=Array.isArray(Bn.chord)?Bn.chord:dM[Bn.chord];lg.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:Bn.loud*.055/(1+n*.28),we.currentTime,i),t.filter.frequency.setTargetAtTime(Bn.open,we.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(Ki(s),we.currentTime,.35)})}function xM(i,e){let t=`${i}:${e}`;if(nf.has(t))return nf.get(t);let n=we.sampleRate,s=Math.round(n/Ki(i)),r=we.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return nf.set(t,r),r}var og={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},_M={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},vM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Ra(i,e,t,n){let s=_t(e),r=new StereoPannerNode(we,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Pa),r.connect(_t(n,La)),s}var Pe={wake(){we||gM(),we.state!=="running"&&!document.hidden&&we.resume()},get isAwake(){return!!we&&we.state==="running"},get inside(){return we?{audio:we,out:ag,dry:Pa,hall:La,noise:cr,gain:_t}:void 0},toggle(){return Ia=!Ia,Ca?.gain.setTargetAtTime(Ia?0:1,we.currentTime,.08),!Ia},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){Bn={chord:i,loud:e,open:t},_u(n)},duck(i=0){if(!yu)return;let{gain:e}=yu;e.cancelAndHoldAtTime?.(we.currentTime)??e.cancelScheduledValues(we.currentTime),i>0&&e.setTargetAtTime(sf*pM,we.currentTime,.3),e.setTargetAtTime(sf,we.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){Bn={...Bn,loud:Bn.loud*.45},_u(i)},rest(){Bn={...Bn,loud:Bn.loud*.35},_u(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!we||we.state!=="running")return;let l=we.currentTime+s;if(i in og){let{partials:c,attack:u}=og[i],h=Ra(l,t,n,o);for(let[d,f,x]of c){let v=Ki(e)*d;if(v>15e3)continue;let m=new OscillatorNode(we,{frequency:v}),g=_t(0,h),b=x*Math.min(1.4,(440/Ki(e))**.35);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(f,l+u),g.gain.exponentialRampToValueAtTime(1e-4,l+u+b),m.connect(g),m.start(l),m.stop(l+u+b+.05)}}else if(i==="pluck"||i==="paper"){let c=Ra(l,t*1.5,n,o),u=new AudioBufferSourceNode(we,{buffer:xM(e,i==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=i==="voice",{waves:u,cut:h,attack:d,shake:f,air:x}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:_M[i],v=Ra(l,t*(c?1.4:1),n,o),m=_t(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+d),m.gain.setValueAtTime(1,l+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let g=new BiquadFilterNode(we,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[T,_,E]of vM[a])g.connect(new BiquadFilterNode(we,{type:"bandpass",frequency:T,Q:E})).connect(_t(_,m));else g.connect(m);m.connect(v);let b=l+r+1.4;for(let[T,_,E]of u){let M=new OscillatorNode(we,{type:T,frequency:Ki(e)*_});if(M.connect(_t(E,g)),f){let p=new OscillatorNode(we,{frequency:f}),y=_t(0,M.detune);y.gain.setValueAtTime(0,l),y.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),p.connect(y),p.start(l),p.stop(b)}M.start(l),M.stop(b)}if(x){let T=new AudioBufferSourceNode(we,{buffer:cr,loop:!0});T.connect(new BiquadFilterNode(we,{type:"bandpass",frequency:Ki(e)*2,Q:4})).connect(_t(x,m)),T.start(l),T.stop(b)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...vu,...rf]:vu,c=l.map((u,h)=>h*e+(h>=4?e*.5:0));return l.forEach((u,h)=>Pe.note(i,u+s,{loud:t,pan:o,wet:a,late:r+c[h],long:h%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!we||we.state!=="running")return;let u=we.currentTime+r,h=_t(0,Ra(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(n,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+t);let d=new BiquadFilterNode(we,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(e,u+a+t);let f=new AudioBufferSourceNode(we,{buffer:cr,loop:!0});f.connect(d).connect(h),f.start(u,Math.random()*2),f.stop(u+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!we||we.state!=="running")return;let s=we.currentTime+n,r=_t(0,Ra(s,Dt?e*.5:e,0,.3)),o=new OscillatorNode(we,{frequency:Ki(i)*2.4});o.frequency.setValueAtTime(Ki(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(Ki(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!we)return;let u=new StereoPannerNode(we,{pan:o});u.connect(Pa),u.connect(_t(r,La));let h=_t(0,u),d=new BiquadFilterNode(we,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(we,{buffer:cr,loop:!0});if(f.connect(d).connect(h),f.start(0,Math.random()*2),s){let x=new OscillatorNode(we,{frequency:s}),v=_t(1,u);h.disconnect(),h.connect(v),x.connect(_t(.45,v.gain)),x.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,we.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,we.currentTime,h),l.side.pan.setTargetAtTime(a.pan,we.currentTime,h))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Pe.wake(),{capture:!0});Pe.wake();document.addEventListener("visibilitychange",()=>we&&void(document.hidden?we.suspend():we.resume()));var cg=Pe.bed({frequency:5200,q:.7,type:"bandpass",wet:.1}),ug=Pe.bed({frequency:300,q:.6,wet:.5}),hg=Pe.bed({frequency:90,q:.9,wet:.2}),yM=Pe.bed({frequency:620,q:.4,breath:.11,wet:.4}),bu=0,li={sand(i,e,t,n=0){for(cg.set({loud:Math.min(.1,e*5e-5),frequency:3800+Math.min(3200,e),pan:n},.06),bu=Math.min(3,bu+Math.min(26,i*.35)*t);bu>1;){bu--;let s=Da[11+Math.floor(Math.random()*10)]+12;Pe.note("grain",s,{loud:.025+Math.random()*.055,pan:n+(Math.random()-.5)*.7,wet:.35,late:Math.random()*.05})}},spark(i,e=.12,t=0){Pe.note("grain",Da[Math.min(Da.length-1,8+Math.round(i*12))],{loud:e,pan:t,wet:.8})},fall(i,e){let t=Math.abs(i);ug.set({loud:Math.min(.3,t*.035),frequency:180+Math.min(4200,t*420)},.12),hg.set({loud:Math.min(.4,t*.05),frequency:60+Math.min(120,t*14)},.2),yM.set({loud:.09*Math.max(0,1-Math.abs(e-1.6)/1.5)},.4)},step(i,e){let n=Da[5+[0,2,4,7,5,4,8,6][(i%8+8)%8]+Math.floor(i/8)%2*3],s=Math.min(.15,.05+Math.abs(e)*.02);Pe.note("grain",n,{loud:s,pan:Math.sin(i*1.7)*.6,wet:1}),i%4===0&&Pe.note("deep",n-12,{loud:s*.9,wet:.5})},theme(i=.78){[...vu,...rf].forEach((e,t)=>{let n=t*i+(t>3?i*.6:0),s=t%4===3?26:15;for(let r=0;r<s;r++){let o=r/s;Pe.note("grain",e+12,{late:n+i*(t%4===3?1.7:.92)*(1-(1-o)**1.7)*.9,loud:.15*Math.sin(Math.PI*Math.min(1,.15+o))**.8,pan:(r%2?1:-1)*.35*(1-o),wet:1})}Pe.note("grain",e,{late:n,loud:.26,wet:.9}),Pe.note("glass",e,{late:n,loud:.05,wet:1})})},quiet(){for(let i of[cg,ug,hg])i.set({loud:0},.08)}};var Su=Nt?170:300,go=14,wu=Su*go,Ct=ni.add({grains:Qr(wu,{finest:1}),isShown:!1,time:0,back:-1,gone:0,landed:0}),{at:Mu,turn:bM,about:dg,glow:MM,dye:SM}=Ct.grains,fg=xn(23),of=Float32Array.from({length:wu*4},fg);for(let i=0;i<wu;i++){let e=[0,1,2,3].map(()=>fg()-.5),t=Math.hypot(...e);bM.set(e.map(n=>n/t),i*4),dg[i*4+2]=1}var pg,af,Eu=4.6;async function mg(i){af=`${i.slice(0,9)}\u2026${i.slice(-4)}`,pg=await Id(af,Su,6),Object.assign(Ct,{time:0,back:-1,gone:0,isShown:!0})}function gg({right:i,up:e,back:t},n,s,r,o){let a=r/go,l=a/.62;Ct.landed=0,Ct.time+=o,Ct.back>=0&&(Ct.back+=o);let c=(s.y-n.y)/e.y;for(let u=0;u<wu;u++){let h=Math.floor(u/Su),d=u%Su*3,f=pg.get(af[h]),x=of[u*4],v=of[u*4+1],m=of[u*4+2],g=(h-(go-1)/2)*a+f[d]*l,b=f[d+1]*l,T=f[d+2]*.8,_=h/go*(Eu-1.6)+(.5+f[d+1])*.7+x*.35,E=mt((Ct.time-_)/.95);if(E<=0){Mu[u*3+1]=-9999;continue}E>=1&&Ct.time-o<_+.95&&Ct.landed++;let M=Ke((v-.5)*.7,g,E**2.4),p=Ke(-c,b,E*E*.75+E*.25),y=Ke(1,T,E),C=mt((Ct.back-h/go*.5-m*.45)/1.5);if(C>0&&C<1){let U=4*C*(1-C)*(.25+.75*x);p=Ke(p,-c,U*.5),M=Ke(M,0,U*.3),y+=U*3*(v-.5)}if(Ct.gone>0){let U=Math.max(0,Ct.gone*1.6-x*.4-h/go*.3);p-=U*U*60,M+=(v-.5)*9*U}Mu[u*3]=s.x+i.x*M+e.x*p+t.x*y,Mu[u*3+1]=s.y+i.y*M+e.y*p+t.y*y,Mu[u*3+2]=s.z+i.z*M+e.z*p+t.z*y,dg[u*4]=a*(Nt?.056:.044)*(.8+.5*v)*Xr(E*5);let R=je((E-.35)/.5);SM[u]=$c(Ke(1,.22,R),Ke(.62,.5,R),Ke(.2,1,R),1),MM[u]=.75*(1-R)}}var ur={en:{account:4.77,locked:7.05,idea:4.64,stepOne:6.73,stepTwo:6.42,far:6.29,stepThree:9.61,name:10.58,honest:9.04,take:3.56,next:3.58},de:{account:5.19,locked:6.41,idea:4.87,stepOne:6.15,stepTwo:5.35,far:6.05,stepThree:8.2,name:9.75,honest:9.8,take:3.4,next:2.85}};var lf={en:{title:"Take a Number",account:"Your account feels like yours. But it belongs to the company that gave it to you.",locked:"If they lock it, your name is gone. And so are your contacts, your pictures, everything you wrote.",idea:"But what if nobody had to give you an account? What if you could simply make one?",stepOne:"Your device picks a secret number, purely by chance. Like one grain of sand out of a huge heap.",stepTwo:"The number has up to 78 digits. There are so many of them that nobody else will ever pick yours.",far:"Even if the whole Earth were made of sand, there would be far, far more of these numbers than grains.",stepThree:"From it, your device works out your public name. You can give that to anybody, like a phone number. But nobody can work back from it to the secret.",name:"The secret number is called your key. With it you can use apps that no single company owns. No company gave it to you, so no company can take it away.",honest:"But keep a copy in a safe place, then a lost phone is no problem. And guard it like a passport. Whoever has it can be you.",take:"Your key is your account. And you made it yourself.",next:"But how do other people know that something really comes from you?",ownedAt:"But it belongs",partsAt:["your name","your contacts","your pictures","everything"],backAt:"But nobody",appsAt:"With it",gaveAt:"so no company",copyAt:"keep a copy",whoAt:"Whoever",s1:"Pick a secret number",s2:"Nobody else has it",s3:"Get your public name",yours:"your account",card:{bar:"Home",barOwned:"Property of the company",barLocked:"This account is locked",trade:"Carpenter, by the harbour",contacts:"312 contacts",post:["Eleven years of drawing this bridge.","Today the first plank is down."],ago:"2 hours ago"},pick:"Pick a grain",secretNumber:"your secret number",digits:i=>i===1?"1 digit":`${i} digits`,secret:"secret",public:"public: your name for everybody",oneWay:"only this way",yourKey:"your key",apps:["a chat app","a photo app","a music app","a news app"],copy:"a copy",safe:"in a safe place",truth:["","There are exactly 115792089237316195423570985008687907852837564279074904382605163141518161494336 such numbers, about as many as atoms in a billion galaxies like ours. That is why nobody hands them out, and nobody keeps a list. Nobody can prove that yours was never picked before. It is only far less likely than anything you have ever called impossible.","The profile is made up, and the sand, the Earth and the galaxies are drawn. An Earth made of sand would be a number of grains with about 32 digits.","Nobody knows a quick way back from the public name to the secret. Even at the pace of the whole Bitcoin network, the largest guessing machine on Earth, it would take about ten billion years. Whether a large quantum computer could do it one day is disputed.","One honest limit: all this only holds if the number comes from real chance. And if you lose it, nobody can give you a new one."],drawn:({figures:i,name:e})=>`Your number was real. This device picked it just now, from real chance, and worked out the public name from it, the way Nostr does. The secret began with ${i.slice(0,6)}, the name was ${e}. Nothing was stored and nothing was sent, and both are gone when you close this. Please do not use them: they were on a screen.`},de:{title:"Zieh eine Nummer",account:"Dein Konto f\xFChlt sich an, als w\xE4re es deins. Aber es geh\xF6rt der Firma, die es dir gegeben hat.",locked:"Sperrt sie es, ist dein Name weg. Und mit ihm deine Kontakte, deine Bilder und alles, was du geschrieben hast.",idea:"Aber was, wenn dir niemand ein Konto geben m\xFCsste? Wenn du dir einfach selbst eins machen k\xF6nntest?",stepOne:"Dein Ger\xE4t zieht eine geheime Zahl, rein zuf\xE4llig. Wie ein einziges Sandkorn aus einem riesigen Haufen.",stepTwo:"Die Zahl hat bis zu 78 Stellen. Es gibt so viele davon, dass niemand sonst jemals deine zieht.",far:"Selbst wenn die ganze Erde aus Sand w\xE4re: Von diesen Zahlen g\xE4be es noch viel, viel mehr als K\xF6rner.",stepThree:"Daraus errechnet dein Ger\xE4t deinen \xF6ffentlichen Namen. Den kannst du jedem geben, wie eine Telefonnummer. Aber niemand kann aus ihm die geheime Zahl zur\xFCckrechnen.",name:"Die geheime Zahl hei\xDFt dein Schl\xFCssel. Mit ihm kannst du Apps benutzen, die keiner einzelnen Firma geh\xF6ren. Keine Firma hat ihn dir gegeben, also kann ihn dir auch keine wegnehmen.",honest:"Aber leg eine Kopie an einen sicheren Ort, dann ist ein verlorenes Handy kein Problem. Und h\xFCte ihn wie deinen Pass. Wer ihn hat, kann sich als du ausgeben.",take:"Dein Schl\xFCssel ist dein Konto. Und du hast ihn selbst gemacht.",next:"Aber woher wissen die anderen, dass etwas wirklich von dir kommt?",ownedAt:"Aber es geh\xF6rt",partsAt:["dein Name","deine Kontakte","deine Bilder","alles"],backAt:"Aber niemand",appsAt:"Mit ihm",gaveAt:"also kann",copyAt:"eine Kopie",whoAt:"Wer ihn",s1:"Geheime Zahl ziehen",s2:"Niemand sonst hat sie",s3:"\xD6ffentlichen Namen bekommen",yours:"dein Konto",card:{bar:"Start",barOwned:"Eigentum der Firma",barLocked:"Dieses Konto ist gesperrt",trade:"Zimmerin, unten am Hafen",contacts:"312 Kontakte",post:["Elf Jahre zeichne ich an dieser Br\xFCcke.","Heute liegt das erste Brett."],ago:"vor 2 Stunden"},pick:"Zieh ein Korn",secretNumber:"deine geheime Zahl",digits:i=>i===1?"1 Stelle":`${i} Stellen`,secret:"geheim",public:"\xF6ffentlich: dein Name f\xFCr alle",oneWay:"nur in diese Richtung",yourKey:"dein Schl\xFCssel",apps:["eine Chat-App","eine Foto-App","eine Musik-App","eine Nachrichten-App"],copy:"eine Kopie",safe:"an einem sicheren Ort",truth:["","Es gibt genau 115792089237316195423570985008687907852837564279074904382605163141518161494336 solche Zahlen, ungef\xE4hr so viele wie Atome in einer Milliarde Galaxien wie unserer. Darum muss sie niemand vergeben, und niemand f\xFChrt eine Liste. Beweisen kann keiner, dass deine noch nie gezogen wurde. Es ist nur viel unwahrscheinlicher als alles, was du je unm\xF6glich genannt hast.","Das Profil ist erfunden, und Sand, Erde und Galaxien sind gezeichnet. Bei einer Erde aus Sand h\xE4tte die Zahl der K\xF6rner ungef\xE4hr 32 Stellen.","Einen schnellen Weg vom \xF6ffentlichen Namen zur\xFCck zur geheimen Zahl kennt niemand. Selbst im Tempo des ganzen Bitcoin-Netzes, der gr\xF6\xDFten Ratemaschine der Erde, w\xFCrde es ungef\xE4hr zehn Milliarden Jahre dauern. Ob ein gro\xDFer Quantencomputer es eines Tages k\xF6nnte, ist umstritten.","Und ehrlich: Das alles gilt nur, wenn die Zahl aus echtem Zufall kommt. Und wenn du sie verlierst, gibt dir niemand eine neue."],drawn:({figures:i,name:e})=>`Deine Zahl war echt. Dieses Ger\xE4t hat sie eben gezogen, aus echtem Zufall, und den \xF6ffentlichen Namen daraus errechnet, so wie es bei Nostr geht. Die geheime begann mit ${i.slice(0,6)}, der Name war ${e}. Nichts davon wurde gespeichert oder verschickt, und wenn du das hier schlie\xDFt, ist beides weg. Benutz sie bitte nicht: Sie standen auf einem Bildschirm.`}};var{card:bn}=Rd,ne=bm({step:RM,draw:i=>Au&&!ne.isBlind&&yd(i,ne),resize:i=>(td(i),Au&&da(),bn.plane.visible&&!bn.isFalling&&bg())}),Au=!1,Tu=ce.open,ci="account",Ua=document.querySelector("#pick"),It=Cm(ne,Pe,lf,(i,e)=>{Ua.setAttribute("aria-label",e.pick),bn.isFalling||xa(e.card),queueMicrotask(rg)}),Ni=Am(ne,Pe,It,ur),{tell:zn}=Ni,cf=["s1","s2","s3"],ws=()=>ne.H<500&&!ne.isTall,uf=new Int16Array(await(await fetch("heap.bin")).arrayBuffer());for(let i=0;i<tn;i++)ct.lay(i,uf[i*3]/512,uf[i*3+1]/512,uf[i*3+2]/512);ct.step(1/60);ct.openUp([...Array(tn).keys()]);function EM(){for(let i=0;i<tn;i++){for(let e=0;e<3;e++)Je.at[i*3+e]=ct.at[i*3+e];for(let e=0;e<4;e++)Je.turn[i*4+e]=ct.turn[i*4+e];Je.about[i*4]=ct.size[i],Je.about[i*4+2]=ct.open[i],Je.dye[i]=0}Qs()}function vg(){for(let i=0;i<tn;i++)i!==Ut.grain&&(Je.at[i*3+1]=-9999);Je.glow.fill(0),ui.fill(0),Qs()}var Ut={grain:0,figures:"",name:""},st={at:new B,size:.5,light:0,isFree:!1},ui=new Float32Array(tn),Zt={value:0,wanted:0},vo=0,hf=0,TM=i=>i[Math.floor(Math.random()*i.length)],mf=[],yg=()=>mf=[...ct.open.keys()].filter(i=>ct.open[i]>.6),xo=()=>({wide:ne.isTall?ne.W*.93:Math.min(ne.W*.72,ne.H*(ws()?1.32:1.5)),secret:{x:ne.W/2,y:ne.H*(ne.isTall?.265:ws()?.215:.2)},name:{x:ne.W/2,y:ne.H*(ne.isTall?.48:ws()?.455:.51)}}),AM=new B,Fa=0,df=-1;function RM(i,e){if(_n.time.value=e,!Au)return;Fa=i,Zt.value=na(Zt.value,Zt.wanted,i,1.6),ce.key=Zt.value;let t=Dt||ci==="account";for(ce.turn=na(ce.turn,t?0:Math.sin(e*.13)*1.6,i,1.2),ce.tip=na(ce.tip,t?0:Math.sin(e*.17+1)*.7,i,1.2),ce.q<3.4&&da(),bn.isFalling?(Ad(i),li.sand(bn.landed/5,bn.flying*1.6,i)):Ct.isShown?li.sand(Ct.landed/3,Ct.landed*90,i):li.sand(0,0,i),hf+=vo*i;hf>1;hf--)ui[TM(mf)]=1,Math.random()<.3&&li.spark(Math.random(),.05,Math.random()-.5);if(ce.q<.5)for(let n=0;n<tn;n++){let s=Je.glow[n],r=ui[n];Math.abs(s-r)>.002&&(Je.glow[n]=na(s,r,i,r>s?14:5)),vo&&r>0&&(ui[n]=Math.max(0,r-i*1.4))}if(st.isFree&&(st.at.toArray(Je.at,Ut.grain*3),Je.about[Ut.grain*4]=st.size,Je.about[Ut.grain*4+2]=1,ui[Ut.grain]=1),Fn.flame.value.set(st.at.x,st.at.y+.3,st.at.z,st.light),xt.isShown){xt.fallen>0&&(xt.fallen+=i);let n=Math.round(xt.at);if(n!==df&&n>=0&&n<xt.figures.length&&!xt.fallen){let s=Number(xt.figures[n]);Pe.note("grain",62+s*2,{loud:.12,wet:.7,pan:.1}),Pe.note("wood",50+s*2,{loud:.04,wet:.5})}df=n,xt.fallen>2.6?xt.isShown=!1:m0(Ii(),CM,ne.W/2*Ii().unit,e)}if(Ct.isShown){let{wide:n,name:s}=xo();gg(Ii(),st.at,ro(s.x,s.y,AM),n*Ii().unit,i)}li.fall(Dt?0:ce.speed,ce.q),ne.still&&Object.assign(ce,ne.still),tf()}var CM=new B(0,25.5,0);async function _o(i,e,t=en){let n=ce.q;await ne.during(e,s=>ce.q=Ke(n,i,t(s)))}async function Oa(i,e,t,n){let s=ce.aim.clone(),r=new B(i,e,t);await ne.during(n,o=>ce.aim.lerpVectors(s,r,en(o)))}async function Na(i){await ne.during(.4,e=>Zs.light.value=1-je(e)),i(),await ne.during(.6,e=>Zs.light.value=je(e))}function IM(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let[n,s]=[i[t-1],i[t]],r=s[0]-n[0],o=mt((e-n[0])/r),a=l=>l<=0||l>=i.length-1?0:(i[l+1][1]-i[l-1][1])/(i[l+1][0]-i[l-1][0]);return(2*o**3-3*o*o+1)*n[1]+(o**3-2*o*o+o)*r*a(t-1)+(3*o*o-2*o**3)*s[1]+(o**3-o*o)*r*a(t)}var ff=()=>{let i=Math.min(ne.H*(ne.isTall?.5:ws()?.55:.6),ne.W*.88*1120/1e3);return{x:ne.W/2,y:ne.H*(ne.isTall?.38:ws()?.385:.405),high:i}};function bg(){let{x:i,y:e,high:t}=ff();Ed(ro(i,e),Ii().turn,t*Ii().unit)}var Mg={async account(){for(let o=0;o<tn;o++)Je.at[o*3+1]=-9999;Qs(),Object.assign(ce,{q:-1.15,palm:0,turn:0,tip:0,open:0}),ce.aim.set(0,28,0),Zt.value=Zt.wanted=.75,da(),bg(),bn.plane.visible=!0,Ni.ready("account","locked","idea"),Pe.mood("open",{loud:.4,open:700}),ne.during(4,o=>bn.light.value=je((o-.42)/.35)),await wm(ne,{to:()=>{let{x:o,y:a,high:l}=ff();return{x:o-l*.3,y:a-l*.14,size:40}},hold:.7,seconds:1.3});let i=Di(()=>{let{x:o,y:a,high:l}=ff();return{x:o,y:a-l/2-(ne.H<500?14:26)}},()=>[It.of("yours")]),e=zn("account",{rest:.6});await ne.wait(ji("account","ownedAt")),xa(It.of("card"),"owned"),Pe.note("wood",50,{loud:.3}),Pe.note("bowl",45,{loud:.12}),Pe.mood("tense",{loud:.4,open:520,seconds:1}),await e;let t=zn("locked",{rest:.4});await ne.wait(.45),Ss(i),xa(It.of("card"),"locked"),Pe.thump({note:33,loud:.7,seconds:1.4}),Pe.mood("dark",{loud:.5,open:420,seconds:.5}),ne.during(.35,o=>bn.grey.value=o);let n=ur[It.language].locked,s=It.of("partsAt").map(o=>ji("locked",o)-.45);s.push(n-.3),bn.time=0;let r=Td(s);ne.during(n+1,o=>Zt.wanted=Ke(.75,1,je(o))),ne.wait(s[1]).then(()=>Oa(0,3.4,0,r-s[1]+.6)),ne.wait(s[1]).then(()=>_o(-1.27,r-s[1])),ne.wait(s[3]).then(()=>ne.during(2,o=>ce.open=Tu*je(o))),await t,await ne.until(()=>!bn.isFalling,6)},async idea(){Ni.ready("stepOne","stepTwo"),Pe.mood("night",{loud:.45,open:700,seconds:2}),yg(),vo=9,await Promise.all([zn("idea",{rest:.4}),Dt?void 0:_o(-1.42,6.5)])},async pick(){Ni.steps(cf,1),Pe.mood("open",{loud:.45,open:900,seconds:2}),vo=34,Oa(0,3.4,0,2),_o(-1.33,3);let i;Ua.onclick=s=>i=s.detail?{x:s.clientX,y:s.clientY}:oo(new B(2,7,4));let e=zn("stepOne",{rest:.3});await ne.wait(ur[It.language].stepOne*.55),Ua.hidden=!1;let t=Di(()=>({x:ne.W/2,y:ne.H*(ne.isTall?.26:ws()?.2:.155)}),()=>[It.of("pick")],"touch"),n=await ne.until(()=>i,ur[It.language].stepOne*.45+5.5);ne.isPicked=n,Ua.hidden=!0,Ua.onclick=void 0,Ss(t),i??=oo(new B(1.5,7,3)),Sg(i),await Promise.all([e,LM()])},async number(){Ni.steps(cf,2),Ni.ready("far","stepThree"),await xt.prepare(Ut.figures),ce.sharp=1,Zt.wanted=1,Object.assign(xt,{at:-2.2,fallen:0,isShown:!0}),df=-1,Pe.mood("night",{loud:.5,open:900,seconds:2}),Pe.air({from:900,to:6e3,seconds:1.6,loud:.1}),ne.during(1.2,t=>st.light=2.6*(1-t)),Oa(0,22.5,0,1.1),_o(-1.12,1.1);let i=Di(()=>({x:ne.W/2,y:ne.H*(ne.isTall?.52:.62)}),()=>[It.of("digits")(mt(Math.round(xt.at)+1,1,Ut.figures.length))],"count"),e=Ut.figures.length;ne.during(ur[It.language].stepTwo+1.2,t=>{xt.at=Ke(-2.2,e+.4,t<.12?t*t*3.8:Ke(.0547,1,1-(1-(t-.12)/.88)**1.25)),Aa(i)}),await zn("stepTwo",{rest:1}),xt.fallen=.001,Ss(i)},async fall(){ce.sharp=0,ui.fill(0),vo=0,Oa(0,3,0,2),ne.wait(.7).then(()=>ne.during(1.2,u=>ce.palm=je(u)));let i=0,e=()=>ce.dry=Math.max(i,je((ce.q-7.45)/.4)),t=()=>ne.during(2.6,u=>(i=je(u),e()));if(ce.day=1,Dt){await Na(()=>ce.q=.6),await ne.wait(1.2),await Na(()=>ce.q=7.24);let u=zn("far",{rest:1});await t(),await ne.wait(2),await Na(()=>ce.q=14),await u;return}let n=5.4,s=[[0,ce.q],[1.6,-1.05],[3,.35],[4.7,1.8],[7,6.8],[7.9,7.2],[9.8,7.28],[10.5,7.42],[13,11.1],[15.4,13.8],[17.4,14.12]],r=ce.q,o=0,a=[[1.4,"open",900],[7,"warm",1200],[12,"lift",1600],[13.6,"hope",2300]],l=ne.during(17.4,(u,h)=>{let d=IM(s,h);for(ce.speed=Fa>0?(d-r)/Fa:0,Math.floor(d*3)!==Math.floor(r*3)&&li.step(o++,ce.speed);a.length&&d>a[0][0];){let[,f,x]=a.shift();Pe.mood(f,{loud:.62,open:x,seconds:1.4}),Pe.thump({note:40-a.length*2,loud:.5,seconds:2.2})}r=ce.q=d,e()});ne.wait(7.6).then(t),await ne.wait(n);let c=zn("far",{rest:.4});await l,await c},async back(){Ni.ready("stepThree","name"),vg(),Object.assign(st,{size:.72,isFree:!0,light:0}),st.at.set(.3,.6,.2),ce.palm=1,ce.lamp=1,ce.aim.copy(st.at);let i=-.62;if(Dt)await Na(()=>(Object.assign(ce,{day:.16,q:i}),Zt.value=Zt.wanted=.13));else{let e=ce.q;Pe.air({from:120,to:5200,seconds:2.8,loud:.34,attack:1,q:.5,wet:.8}),Pe.thump({note:26,loud:.9,seconds:2.4});let t=e;await ne.during(4.1,n=>{let s=Ke(e,i,PM(n));ce.speed=Fa>0?(s-t)/Fa:0,Math.floor(t*2)!==Math.floor(s*2)&&Pe.note("grain",100-Math.round((e-s)/(e-i)*50),{loud:.09+.08*Math.sin(n*3.1),pan:Math.sin(s*4.2)*.7,wet:1});let r=je((n-.42)/.4);ce.day=Ke(1,.16,r),Zt.value=Zt.wanted=Ke(.62,.13,r),t=ce.q=s}),ce.speed=0}ce.dry=0,li.quiet(),Pe.note("grain",74,{loud:.4,wet:1})},async name(){ci="name",Ni.steps(cf,3),Pe.mood("warm",{loud:.45,open:800,seconds:2}),await mg(Ut.name);let i=st.at.clone(),e=new B,t=new B(0,9,0),n=ce.aim.clone();Ct.time=-1e9;let s=zn("stepThree",{rest:.8}),r=ce.q;ne.during(1.6,c=>{let u=en(c);ce.palm=1-je(c*1.3),ce.q=Ke(r,-1.27,u),ce.aim.lerpVectors(n,t,u),ce.lamp=1-u,ce.open=Tu*(1-u),da();let{secret:h}=xo();st.at.lerpVectors(i,ro(h.x,h.y,e),u),st.size=Ke(.72,Ii().high*(ne.isTall?.026:.034),u),st.light=3*u,Zt.value=Zt.wanted=Ke(.13,1,u),ce.day=.16*(1-u)}).then(()=>ne.until(()=>{let{secret:c}=xo();return ci==="name"&&ro(c.x,c.y,st.at),ci!=="name"})),await ne.wait(1);let a=[Di(((c,u)=>()=>{let{secret:h}=xo();return{x:h.x+c(),y:h.y+u}})(()=>ne.isTall?0:Math.min(ne.W*.13,170),ne.isTall?-62:0),()=>[It.of("secret"),`${Ut.figures.slice(0,9)} \u2026`],"key")];await ne.wait(.9),Ct.time=0,Pe.mood("open",{loud:.5,open:1100,seconds:1.5}),[62,66,69,71,74,78].forEach((c,u)=>Pe.note("grain",c,{late:u*.6,loud:.16,wet:1})),await ne.wait(1.1);let l=()=>{let{secret:c,name:u}=xo();return{x:c.x+(ne.isTall?74:110),y:Ke(c.y,u.y,.5)}};await ne.wait(Eu*.45),a.push(Di(()=>{let{name:c,wide:u}=xo();return{x:c.x,y:c.y+u/14*1.1+(ws()?22:34)}},()=>[It.of("public"),Ut.name],"open")),Pe.note("glass",74,{loud:.14,wet:.9}),await ne.wait(Math.max(0,ji("stepThree","backAt")-(1+.9+1.1+Eu*.45))),Ct.back=0,Pe.mood("tense",{loud:.5,open:700,seconds:.5}),Pe.air({from:500,to:2600,seconds:.9,loud:.12}),await ne.wait(1.1),a.push(Di(l,()=>[It.of("oneWay")],"way")),await ne.wait(.4),Pe.thump({note:38,loud:.45,seconds:1.4}),Pe.mood("warm",{loud:.5,open:900,seconds:1}),await s,a.forEach(Ss),Ni.noSteps(),ne.during(1.4,c=>Ct.gone=c).then(()=>Ct.isShown=!1)},async key(){ci="key",Ni.ready("honest","take","next");let i=st.at.clone(),e=ce.aim.clone(),t=new B(.3,.6,.2),[n,s]=[ce.q,st.size];Pe.mood("home",{loud:.45,open:900,seconds:2});let r=zn("name",{rest:.7});await ne.during(Dt?1:1.9,u=>{let h=en(u);ce.palm=je(u*1.4-.2),ce.q=Ke(n,-.58,h),ce.aim.lerpVectors(e,t,h),ce.lamp=h,ce.open=Tu*h,ce.day=.16*h,st.at.lerpVectors(i,t,h),st.size=Ke(s,.8,h),st.light=3*(1-h),Zt.value=Zt.wanted=Ke(1,.13,h)}),Pe.note("bowl",50,{loud:.25,wet:1});let a=Di((u=>()=>{let{x:h,y:d}=oo(st.at);return{x:h,y:d+u*ne.H}})(ws()?.13:.1),()=>[It.of("yourKey")],"key");await ne.wait(Math.max(0,ji("name","appsAt")-1.9));let c=(ne.isTall?[[.24,.17],[.76,.17],[.2,.31],[.8,.31]]:[[.16,.17],[.86,.15],[.12,.45],[.9,.45]]).map((u,h)=>xg(h,u));await ne.wait(Math.max(2.5,ji("name","gaveAt")-ji("name","appsAt"))),c.forEach((u,h)=>{ne.wait(h*.18).then(u.leave)}),ne.during(2.4,u=>ce.lamp=1+.9*Math.sin(Math.PI*u)),Pe.note("bowl",62,{loud:.2,wet:1}),await r,Ut.label=a},async honest(){ci="honest",Pe.mood("alone",{loud:.45,open:600,seconds:2});let i=zn("honest",{rest:.8});await ne.wait(ji("honest","copyAt"));let e=xg(4,ne.isTall?[.24,.24]:[.16,.4],"copy");await ne.wait(Math.max(.5,ji("honest","whoAt")-ji("honest","copyAt"))),Pe.mood("tense",{loud:.45,open:480,seconds:.8}),ne.during(3.2,t=>ce.lamp=1-.72*Math.sin(Math.PI*t)**2+(Dt?0:.05*Math.sin(t*50))),await i,ce.lamp=1,Ss(Ut.label),e.leave()},async home(){ci="home",Pe.mood("home",{loud:.6,open:1e3,seconds:2}),Dt?Na(()=>ce.q=.3):_o(.36,9,i=>en(i*.98)),li.theme(),await ne.wait(.5),await zn("take",{rest:2.4}),Pe.mood("open",{loud:.4,open:800,seconds:2}),await zn("next",{rest:.6}),li.quiet(),await It.end({from:()=>({...oo(st.at),size:20})}),ci="over"}};function ji(i,e){let t=It.of(i),n=It.of(e)??e,s=t.indexOf(n);if(s<0)throw new Error(`The line ${i} does not say "${n}"`);return s/t.length*ur[It.language][i]}function xg(i,[e,t],n){let s=(Ut.grain+1+i)%tn,r=new B,o=new B,a=st.at.clone(),[l,c]=[0,0];Je.about[s*4+2]=1,ui[s]=1,Pe.note("glass",[69,74,78,81,66][i],{loud:.09,late:i%4*.25,wet:1,pan:e*2-1}),ne.until(()=>{ro(e*ne.W,t*ne.H,o,.7);let h=en(l);return r.lerpVectors(a,o,h).addScaledVector(Ii().up,Math.sin(h*Math.PI)*14),r.toArray(Je.at,s*3),Je.about[s*4]=Ke(.7,Ii().high*.0105,h)*(1-c),c<1?!1:(Je.at[s*3+1]=-9999,!0)});let u;return ne.wait(n?0:i*.25).then(()=>ne.during(Dt?.6:1.1,h=>l=h)).then(()=>{c||(u=Di(()=>({x:e*ne.W,y:t*ne.H+38}),()=>n?[It.of(n),It.of("safe")]:[It.of("apps")[i]]))}),{leave(){Ss(u),ne.during(.9,h=>c=h)}}}function PM(i){return i<.13?.088*(i/.13)**2:.088+(1-.088)*(1-(1-(i-.13)/(1-.13))**3.1)}function Sg({x:i,y:e}){let t=u0(i,e)??{x:0,z:0},n=Math.hypot(t.x,t.z);n>11&&(t={x:t.x*11/n,z:t.z*11/n}),Object.assign(Ut,{grain:Math.max(0,ct.top(t.x,t.z,1.5).grain)},sg(i,e));for(let s of Object.values(lf))s.truth_[0]=s.drawn(Ut)}async function LM(){vo=0,Zt.wanted=.25,Pe.mood("tense",{loud:.4,open:800,seconds:.6});let i=mf.filter(()=>Math.random()<.4);ui.fill(0);for(let a of i)ui[a]=1;for(let a=0;i.length>1;a++)await ne.wait(.16),i=i.filter(l=>Math.random()<.5||(ui[l]=0,!1)),li.spark(a/8,.2,(a%2?1:-1)*.3);ui.fill(0);let[e,t,n]=ct.at.subarray(Ut.grain*3,Ut.grain*3+3);st.at.set(e,t,n),Object.assign(st,{size:ct.size[Ut.grain],isFree:!0}),ne.during(1.5,a=>{st.at.y=t+1.9*ym(a,Dt?0:1),st.size=Ke(ct.size[Ut.grain],.8,je(a)),st.light=3*je(a),Qs()}),Pe.mood("warm",{loud:.55,open:1100,seconds:1.6}),Pe.note("bowl",50,{loud:.22,wet:1}),Oa(e,t+1,n,2.2),_o(-1.84,2.4),await ne.wait(1.1);let s=0,r=()=>[...Ut.figures].map((a,l)=>l<s?a:Math.floor(Math.random()*10)).join(""),o=Di(()=>{let a=oo(st.at);return{x:ne.W/2,y:a.y+ne.H*(ne.isTall?.14:.2)}},()=>[It.of("secretNumber"),r()],"key long");await ne.during(1.6,a=>{let l=s;s=Math.ceil(Xr(a)*Ut.figures.length),s>l&&s%3===0&&Pe.note("grain",74+s%5*2,{loud:.08,wet:.6}),Aa(o)}),await ne.wait(2.2),Ss(o)}a0();yn.person.value=await Jm;await xt.prepare("0");Au=!0;td({W:ne.W,H:ne.H,ratio:.2});ce.palm=1;for(let i of[-1.3,1,7.4,12,13.6])ce.q=i,yd(.01,{W:64,H:64,ratio:1});ce.palm=0;var hr=Object.keys(Mg),pf={pick:"pick",number:"number",fall:"fall",public:"back",key:"key"},Qi;function _g(i){Tm(),EM(),yg(),bn.plane.visible=bn.isFalling=xt.isShown=Ct.isShown=!1,Sg({x:ne.W/2,y:ne.H*.4});let e=hr.indexOf(i)>=hr.indexOf("back");Object.assign(ce,{q:i==="back"?14:-1.27,palm:0,lamp:0,day:1,dry:0,sharp:0,speed:0,open:Tu}),ce.aim.set(0,e?9:3.4,0),Object.assign(st,{light:0,isFree:e,size:1}),st.at.set(0,14,0),e&&vg(),Zt.wanted=Zt.value=1,Zs.light.value=1}async function DM(){let i=0;Qi&&(i=hr.indexOf(Qi),_g(Qi),Qi=void 0);for(let e=i;e<hr.length;e++){let[t]=Object.entries(pf).find(([,n])=>n===hr[e])??[];t&&e>i&&globalThis.ascent?.bookmark(t).catch(console.warn),ci=hr[e],await Mg[ci](),Qi&&(e=hr.indexOf(Qi)-1,_g(Qi),Qi=void 0)}}globalThis.ascent?.onSpot?.(i=>Object.hasOwn(pf,i)&&(Qi=pf[i]));globalThis.film=Object.assign(ne,{now:ce,mine:Ut,secret:st,card:bn,words:It,number:xt,publicName:Ct,renderer:St,async to(i,e=240){ne.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await ne.run(.05,.05);return ne.isBlind=!1,t}});Object.defineProperties(ne,{act:{get:()=>ci},line:{get:()=>document.getElementById("together-line").textContent}});ne.start(St);DM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
