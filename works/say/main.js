await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var kx=Object.defineProperty;var Hx=(i,t)=>{for(var e in t)kx(i,e,{get:t[e],enumerable:!0})};var s0=0,Wu=1,r0=2;var ga=1,o0=2,co=3,Us=0,mn=1,Qe=2,hr=0,lo=1,hs=2,qu=3,Xu=4,vl=5;var ur=100,a0=101,c0=102,l0=103,h0=104,u0=200,xa=201,d0=202,f0=203,Yu=204,$u=205,p0=206,m0=207,g0=208,x0=209,v0=210,_0=211,y0=212,b0=213,M0=214,Hc=0,Vc=1,Gc=2,Xr=3,Wc=4,qc=5,Xc=6,Yc=7,Zu=0,w0=1,S0=2,Fi=0,Ju=1,Ku=2,ju=3,Qu=4,td=5,ed=6,nd=7,Nu="attached",E0="detached",id=300,us=301,Bs=302,va=303,_a=304,is=1e3,Di=1001,$c=1002,He=1003,_l=1004;var sd=1005;var je=1006,T0=1007;var Gn=1008;var Wn=1009,rd=1010,od=1011,ho=1012,yl=1013,ti=1014,An=1015,on=1016,bl=1017,Ml=1018,dr=1020,ad=35902,cd=35899,ld=1021,hd=1022,ei=1023,Ui=1026,zi=1027,ud=1028,wl=1029,Os=1030,Sl=1031;var El=1033,ya=33776,ba=33777,Ma=33778,wa=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Ll=37492,Pl=37496,Dl=37488,Nl=37489,Sa=37490,Ul=37491,Bl=37808,Ol=37809,Fl=37810,zl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,ql=37817,Xl=37818,Yl=37819,$l=37820,Zl=37821,Jl=36492,Kl=36494,jl=36495,Ql=36283,th=36284,Ea=36285,eh=36286;var Yo=2300,Zc=2301,zc=2302,Uu=2303,Bu=2400,Ou=2401,Fu=2402;var A0=3200;var nh=0,R0=1,ds="",Jn="srgb",er="srgb-linear",$o="linear",Me="srgb";var kc=7680;var C0=519,I0=512,L0=513,P0=514,dd=515,D0=516,N0=517,fd=518,pd=519,md=35044;var gd="300 es",ai=2e3,Yr=2001;function Vx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gx.Float16Array=Float16Array);function Wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=Zo("canvas");return i.style.display="block",i}var vp={},$r=null;function Jo(...i){let t="THREE."+i.shift();$r?$r("log",t,...i):console.log(t,...i)}function B0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=B0(i);let t="THREE."+i.shift();if($r)$r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=B0(i);let t="THREE."+i.shift();if($r)$r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ni(...i){let t=i.join(" ");t in vp||(vp[t]=!0,Vt(...i))}function O0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var F0={[Hc]:Hc,[Gc]:Xc,[Wc]:Wc,[Xr]:qc,[Vc]:Vc,[Xc]:Gc,[Yc]:Yc,[qc]:Xr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Go=Math.PI/180,Zr=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function qx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xx(i,t,e){return i!==t?(e-i)/(t-i):0}function Wo(i,t,e){return(1-e)*i+e*t}function Yx(i,t,e,n){return Wo(i,t,1-Math.exp(-e*n))}function $x(i,t=1){return t-Math.abs(xd(i,t*2)-t)}function Zx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jx(i,t){return i+Math.random()*(t-i)}function Qx(i){return i*(.5-Math.random())}function tv(i){i!==void 0&&(_p=i);let t=_p+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ev(i){return i*Go}function nv(i){return i*Zr}function iv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rv(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Aa={DEG2RAD:Go,RAD2DEG:Zr,generateUUID:fs,clamp:ie,euclideanModulo:xd,mapLinear:qx,inverseLerp:Xx,lerp:Wo,damp:Yx,pingpong:$x,smoothstep:Zx,smootherstep:Jx,randInt:Kx,randFloat:jx,randFloatSpread:Qx,seededRandom:tv,degToRad:ev,radToDeg:nv,isPowerOfTwo:iv,ceilPowerOfTwo:sv,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:rv,normalize:_d,denormalize:vd},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,a=Math.sin(a*y)/w,c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+_*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new O,yp=new rn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],w=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*p+a*w+c*S,r[6]=o*m+a*M+c*v,r[1]=l*_+h*y+u*T,r[4]=l*p+h*w+u*S,r[7]=l*m+h*M+u*v,r[2]=d*_+f*y+g*T,r[5]=d*p+f*w+g*S,r[8]=d*m+f*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(au.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(au.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},au=new Zt,bp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ov(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:bp,fromXYZ:Mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:bp,fromXYZ:Mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var le=ov();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Zo("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},av=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var cv=0,lu=new O,On=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=je,o=Gn,a=ei,c=Wn,l=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=fs(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case $c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case $c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=id;On.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(f+1)/2,T=(m+1)/2,S=(h+d)/4,v=(u+_)/4,E=(g+p)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lv,t,hv)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Es.crossVectors(n,$n),Es.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Es.crossVectors(n,$n)),Es.normalize(),hc.crossVectors($n,Es),s[0]=Es.x,s[4]=hc.x,s[8]=$n.x,s[1]=Es.y,s[5]=hc.y,s[9]=$n.y,s[2]=Es.z,s[6]=hc.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],w=n[7],M=n[11],T=n[15],S=s[0],v=s[4],E=s[8],L=s[12],U=s[1],F=s[5],V=s[9],C=s[13],D=s[2],z=s[6],J=s[10],W=s[14],k=s[3],G=s[7],Z=s[11],ct=s[15];return r[0]=o*S+a*U+c*D+l*k,r[4]=o*v+a*F+c*z+l*G,r[8]=o*E+a*V+c*J+l*Z,r[12]=o*L+a*C+c*W+l*ct,r[1]=h*S+u*U+d*D+f*k,r[5]=h*v+u*F+d*z+f*G,r[9]=h*E+u*V+d*J+f*Z,r[13]=h*L+u*C+d*W+f*ct,r[2]=g*S+_*U+p*D+m*k,r[6]=g*v+_*F+p*z+m*G,r[10]=g*E+_*V+p*J+m*Z,r[14]=g*L+_*C+p*W+m*ct,r[3]=y*S+w*U+M*D+T*k,r[7]=y*v+w*F+M*z+T*G,r[11]=y*E+w*V+M*J+T*Z,r[15]=y*L+w*C+M*W+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=c*f-l*d,w=a*f-l*u,M=a*d-c*u,T=o*f-l*h,S=o*d-c*h,v=o*u-a*h;return e*(_*y-p*w+m*M)-n*(g*y-p*T+m*S)+s*(g*w-_*T+m*v)-r*(g*M-_*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*a-n*o,w=e*c-s*o,M=e*l-r*o,T=n*c-s*a,S=n*l-r*a,v=s*l-r*c,E=h*_-u*g,L=h*p-d*g,U=h*m-f*g,F=u*p-d*_,V=u*m-f*_,C=d*m-f*p,D=y*C-w*V+M*F+T*U-S*L+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(a*C-c*V+l*F)*z,t[1]=(s*V-n*C-r*F)*z,t[2]=(_*v-p*S+m*T)*z,t[3]=(d*S-u*v-f*T)*z,t[4]=(c*U-o*C-l*L)*z,t[5]=(e*C-s*U+r*L)*z,t[6]=(p*M-g*v-m*w)*z,t[7]=(h*v-d*M+f*w)*z,t[8]=(o*V-a*U+l*E)*z,t[9]=(n*U-e*V-r*E)*z,t[10]=(g*S-_*M+m*y)*z,t[11]=(u*M-h*S-f*y)*z,t[12]=(a*L-o*F-c*E)*z,t[13]=(e*F-n*L+s*E)*z,t[14]=(_*w-g*T-p*y)*z,t[15]=(h*T-u*w+d*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=c*l,w=c*h,M=c*u,T=n.x,S=n.y,v=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+M)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+m))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(p-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),c=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let l=1/o,h=1/a,u=1/c;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Yr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ai)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Yr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new O,gi=new Kt,lv=new O(0,0,0),hv=new O(1,1,1),Es=new O,hc=new O,$n=new O,wp=new Kt,Sp=new rn,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uv=0,Ep=new O,Ir=new rn,Ki=new Kt,uc=new O,No=new O,dv=new O,fv=new rn,Tp=new O(1,0,0),Ap=new O(0,1,0),Rp=new O(0,0,1),Cp={type:"added"},pv={type:"removed"},Lr={type:"childadded",child:null},hu={type:"childremoved",child:null},uu=!0,du=!0,Tn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new ci,n=new rn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Zt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=uu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Rp,t)}translateOnAxis(t,e){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(No,uc,this.up):Ki.lookAt(uc,No,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cp),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pv),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cp),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,dv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,fv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=t}};Tn.DEFAULT_UP=new O(0,1,0);var Be=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mv={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function fu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=xd(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fu(o,r,t+1/3),this.g=fu(o,r,t),this.b=fu(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return le.workingToColorSpace(En.copy(this),t),Math.round(ie(En.r*255,0,255))*65536+Math.round(ie(En.g*255,0,255))*256+Math.round(ie(En.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Jn){le.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Js),xi.s===0&&(xi.h=Js.h),Js.s===0&&(Js.h=xi.h);let n=Wo(xi.h,Js.h,e),s=Wo(xi.s,Js.s,e),r=Wo(xi.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Yt;Yt.NAMES=z0;var nr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new O,ji=new O,pu=new O,Qi=new O,Pr=new O,Dr=new O,Ip=new O,mu=new O,gu=new O,xu=new O,vu=new Qt,_u=new Qt,yu=new Qt,Qr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),ji.subVectors(n,e),pu.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(ji),c=vi.dot(pu),l=ji.dot(ji),h=ji.dot(pu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vu.setScalar(0),_u.setScalar(0),yu.setScalar(0),vu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,n),yu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),ji.subVectors(t,e),vi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),vi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Dr.subVectors(r,n),mu.subVectors(t,n);let c=Pr.dot(mu),l=Dr.dot(mu);if(c<=0&&l<=0)return e.copy(n);gu.subVectors(t,s);let h=Pr.dot(gu),u=Dr.dot(gu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Pr,o);xu.subVectors(t,r);let f=Pr.dot(xu),g=Dr.dot(xu);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Dr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ip.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ip,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Pr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),fc.subVectors(this.max,Uo),Nr.subVectors(t.a,Uo),Ur.subVectors(t.b,Uo),Br.subVectors(t.c,Uo),!bu(gv,Nr,Ur,Br,fc)))return!1;Ts.subVectors(Ur,Nr),As.subVectors(Br,Ur),Ks.subVectors(Nr,Br);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Ks.z,Ks.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Ks.z,0,-Ks.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Ks.y,Ks.x,0];return bu(e,Nr,Ur,Br,fc)?(pc.crossVectors(Ts,As),e=[pc.x,pc.y,pc.z],bu(e,Nr,Ur,Br,fc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new O,new O,new O,new O,new O,new O,new O,new O],_i=new O,dc=new ss,Nr=new O,Ur=new O,Br=new O,Ts=new O,As=new O,Ks=new O,Uo=new O,fc=new O,pc=new O,js=new O,gv=[1,0,0,0,1,0,0,0,1];function bu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var en=new O,mc=new xt,xv=0,dn=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mc.fromBufferAttribute(this,e),mc.applyMatrix3(t),this.setXY(e,mc.x,mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var Qo=class extends dn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var to=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vv=new ss,Bo=new O,Mu=new O,Cs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);let e=Bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(Mu)),this.expandByPoint(Bo.copy(t.center).sub(Mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_v=0,oi=new Kt,wu=new Tn,Or=new O,Zn=new ss,Oo=new ss,Li=new O,gc=new O,xc=new O,Ee=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vx(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,Zn.min),xc.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(xc)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(gc.addVectors(Zn.min,Oo.min),xc.addVectors(Zn.max,Oo.max),Zn.expandByPoint(gc),Zn.expandByPoint(xc)):(Zn.expandByPoint(Oo.min),Zn.expandByPoint(Oo.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Li.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(t,l),Li.add(Or)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let h=new O,u=new O,d=new O,f=new xt,g=new xt,_=new xt,p=new O,m=new O;function y(L,U,F){l[L]=l[U]=l[F]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,U),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,U),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(V),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(V),a[L].add(p),a[U].add(p),a[F].add(p),c[L].add(m),c[U].add(m),c[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,U=w.length;L<U;++L){let F=w[L],V=F.start,C=F.count;for(let D=V,z=Math.min(t.count,V+C);D<z;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new O,T=new O,S=new O,v=new O;function E(L){S.fromBufferAttribute(s,L),v.copy(S);let U=a[L];M.copy(U),M.sub(S.multiplyScalar(S.dot(U))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,U);let V=T.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,V)}for(let L=0,U=n.count;L<U;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new dn(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=md,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new O,no=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ih(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.data.array)}},Su=new O,yv=new O,bv=new Zt,yi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Su.subVectors(n,e).cross(yv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bv.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mv=0,rs=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=lo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ir=class extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,Fo=new O,zr=new O,kr=new O,Hr=new xt,zo=new xt,k0=new Kt,vc=new O,ko=new O,_c=new O,Pp=new xt,Eu=new xt,Dp=new xt,io=class extends Tn{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new no(n,3,0,!1)),Fr.setAttribute("uv",new no(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),k0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yc(vc.set(-.5,-.5,0),kr,o,zr,s,r),yc(ko.set(.5,-.5,0),kr,o,zr,s,r),yc(_c.set(.5,.5,0),kr,o,zr,s,r),Pp.set(0,0),Eu.set(1,0),Dp.set(1,1);let a=t.ray.intersectTriangle(vc,ko,_c,!1,Fo);if(a===null&&(yc(ko.set(-.5,.5,0),kr,o,zr,s,r),Eu.set(0,1),a=t.ray.intersectTriangle(vc,_c,ko,!1,Fo),a===null))return;let c=t.ray.origin.distanceTo(Fo);c<t.near||c>t.far||e.push({distance:c,point:Fo.clone(),uv:Qr.getInterpolation(Fo,vc,ko,_c,Pp,Eu,Dp,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yc(i,t,e,n,s,r){Hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zo.x=r*Hr.x-s*Hr.y,zo.y=s*Hr.x+r*Hr.y):zo.copy(Hr),i.copy(t),i.x+=zo.x,i.y+=zo.y,i.applyMatrix4(k0)}var es=new O,Tu=new O,bc=new O,Mc=new O,so=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tu.copy(t).add(e).multiplyScalar(.5),bc.copy(e).sub(t).normalize(),Mc.copy(this.origin).sub(Tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bc),a=Mc.dot(this.direction),c=-Mc.dot(bc),l=Mc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tu).addScaledVector(bc,d),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,w=n.z-o.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(h),v,E,L,U,F,V,C,D,z,J,W,k;if(M>=T&&M>=S?(L=c,V=u,z=g,k=m,c>=0?(v=l,E=h,U=d,F=f,C=_,D=p,J=y,W=w):(v=h,E=l,U=f,F=d,C=p,D=_,J=w,W=y)):T>=S?(L=l,V=d,z=_,k=y,l>=0?(v=h,E=c,U=f,F=u,C=p,D=g,J=w,W=m):(v=c,E=h,U=u,F=f,C=g,D=p,J=m,W=w)):(L=h,V=f,z=p,k=w,h>=0?(v=c,E=l,U=u,F=d,C=g,D=_,J=m,W=y):(v=l,E=c,U=d,F=u,C=_,D=g,J=y,W=m)),L===0)return null;let G=v/L,Z=E/L,ct=1/L,dt=U-G*V,Dt=F-Z*V,tt=C-G*z,ht=D-Z*z,_t=J-G*k,Ct=W-Z*k,Mt=_t*ht-Ct*tt,It=dt*Ct-Dt*_t,pe=tt*Dt-ht*dt;if(s){if(Mt<0||It<0||pe<0)return null}else if((Mt<0||It<0||pe<0)&&(Mt>0||It>0||pe>0))return null;let kt=Mt+It+pe;if(kt===0)return null;let oe=ct*(Mt*V+It*z+pe*k);return(kt>0?oe<0:oe>0)?null:this.at(oe/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Np=new Kt,Qs=new so,wc=new Cs,Up=new O,Sc=new O,Ec=new O,Tc=new O,Bp=new O,Op=new O,Fp=new O,Ac=new xt,Rc=new xt,Cc=new xt,Au=new Qt,Ic=new Qt,zp=new O,Lc=new O,Jt=class extends Tn{constructor(t=new Ee,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Ic.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Au.fromBufferAttribute(o[l],e),a?Ic.addScaledVector(Au,u):Ic.addScaledVector(Au.sub(n),u))}n.add(Ic)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(wc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(wc,Up)===null||Qs.origin.distanceToSquared(Up)>(t.far-t.near)**2))&&(Np.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Np),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){let S=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=Pc(this,m,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);s=Pc(this,o,t,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){let S=M,v=M+1,E=M+2;s=Pc(this,m,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,M=p+2;s=Pc(this,o,t,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function wv(i,t,e,n,s,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Us,a),c===null)return null;Lc.copy(a),Lc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lc);return l<e.near||l>e.far?null:{distance:l,point:Lc.clone(),object:i}}function Pc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Sc),i.getVertexAttribute("position",c,Ec),i.getVertexAttribute("position",l,Tc);let h=wv(i,t,e,n,Sc,Ec,Tc,zp);if(h){let u=new O;Qr.getBarycoord(zp,Sc,Ec,Tc,u),s&&(i.getVertexAttribute("uv",a,Ac),i.getVertexAttribute("uv",c,Rc),i.getVertexAttribute("uv",l,Cc),h.uv=new xt().addScaledVector(Ac,u.x).addScaledVector(Rc,u.y).addScaledVector(Cc,u.z)),r&&(i.getVertexAttribute("uv1",a,Ac),i.getVertexAttribute("uv1",c,Rc),i.getVertexAttribute("uv1",l,Cc),h.uv1=new xt().addScaledVector(Ac,u.x).addScaledVector(Rc,u.y).addScaledVector(Cc,u.z)),o&&(i.getVertexAttribute("normal",a,Bp),i.getVertexAttribute("normal",c,Op),i.getVertexAttribute("normal",l,Fp),h.normal=new O().addScaledVector(Bp,u.x).addScaledVector(Op,u.y).addScaledVector(Fp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Qr.getNormal(Sc,Ec,Tc,d.normal),h.face=d,h.barycoord=u}return h}var Ho=new Qt,kp=new Qt,Hp=new Qt,Vp=new Qt,Vo=new Qt,Dc=new O,Ru=new Cs,Gp=new Kt,Cu=new so,ea=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ss),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dc),this.boundingSphere.expandByPoint(Dc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),t.ray.intersectsSphere(Ru)!==!1&&(Gp.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Gp),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Cu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Vo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Vo),n.x=Vo.x,n.y=Vo.y,n.z=Vo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;kp.fromBufferAttribute(s.attributes.skinIndex,t),Hp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ho.copy(e),e.set(0,0,0,0)):(Ho.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hp.getComponent(r);if(o!==0){let a=kp.getComponent(r);Vp.copy(Ho).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Vp,o)}}return e.isVector4&&(e.w=Ho.w),e.applyMatrix4(this.bindMatrixInverse)}},ro=class extends Tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wp=new Kt,Sv=new Kt,na=class i{constructor(t=[],e=[]){this.uuid=fs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Sv;Wp.multiplyMatrices(a,e[r]),Wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,ei,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Vt("Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Kn=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var tr=new Cs,Ev=new xt(.5,.5),Nc=new O,Is=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,m-g,T-y).normalize(),s[1].setComponents(l+o,f+h,m+g,T+y).normalize(),s[2].setComponents(l+a,f+u,m+_,T+w).normalize(),s[3].setComponents(l-a,f-u,m-_,T-w).normalize(),n)s[4].setComponents(c,d,p,M).normalize(),s[5].setComponents(l-c,f-d,m-p,T-M).normalize();else if(s[4].setComponents(l-c,f-d,m-p,T-M).normalize(),e===ai)s[5].setComponents(l+c,f+d,m+p,T+M).normalize();else if(e===Yr)s[5].setComponents(c,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=Ev.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new Kt,jc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(qp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ia=class extends On{constructor(t=[],e=us,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends On{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends On{constructor(t,e,n=ti,s,r,o,a=He,c=He,l,h=Ui,u=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends wi{constructor(t,e=ti,n=us,s,r,o=He,a=He,c,l=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,p,m,y,w,M,T,S,v,E,L){let U=M/v,F=T/E,V=M/2,C=T/2,D=S/2,z=v+1,J=E+1,W=0,k=0,G=new O;for(let Z=0;Z<J;Z++){let ct=Z*F-C;for(let dt=0;dt<z;dt++){let Dt=dt*U-V;G[_]=Dt*y,G[p]=ct*w,G[m]=D,l.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(dt/v),u.push(1-Z/E),W+=1}}for(let Z=0;Z<E;Z++)for(let ct=0;ct<v;ct++){let dt=d+ct+z*Z,Dt=d+ct+z*(Z+1),tt=d+(ct+1)+z*(Z+1),ht=d+(ct+1)+z*Z;c.push(dt,Dt,ht),c.push(Dt,tt,ht),k+=6}a.addGroup(f,k,L),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function y(){let M=new O,T=new O,S=0,v=(e-t)/n;for(let E=0;E<=r;E++){let L=[],U=E/r,F=U*(e-t)+t;for(let V=0;V<=s;V++){let C=V/s,D=C*c+a,z=Math.sin(D),J=Math.cos(D);T.x=F*z,T.y=-U*n+p,T.z=F*J,u.push(T.x,T.y,T.z),M.set(z,v,J).normalize(),d.push(M.x,M.y,M.z),f.push(C,1-U),L.push(g++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let U=_[L][E],F=_[L+1][E],V=_[L+1][E+1],C=_[L][E+1];(t>0||L!==0)&&(h.push(U,F,C),S+=3),(e>0||L!==r-1)&&(h.push(F,V,C),S+=3)}l.addGroup(m,S,0),m+=S}function w(M){let T=g,S=new xt,v=new O,E=0,L=M===!0?t:e,U=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*U,0),d.push(0,U,0),f.push(.5,.5),g++;let F=g;for(let V=0;V<=s;V++){let D=V/s*c+a,z=Math.cos(D),J=Math.sin(D);v.x=L*J,v.y=p*U,v.z=L*z,u.push(v.x,v.y,v.z),d.push(0,U,0),S.x=z*.5+.5,S.y=J*.5*U+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let C=T+V,D=F+V;M===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}l.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Kt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends aa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xp=new O,Yp=new O,Iu=new yd,Lu=new yd,Pu=new yd,Oi=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yp.subVectors(s[0],s[1]).add(s[0]),l=Yp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Iu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),Lu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Pu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Lu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Pu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Iu.calc(c),Lu.calc(c),Pu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $p(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Tv(i,t){let e=1-i;return e*e*t}function Av(i,t){return 2*(1-i)*i*t}function Rv(i,t){return i*i*t}function qo(i,t,e,n){return Tv(i,t)+Av(i,e)+Rv(i,n)}function Cv(i,t){let e=1-i;return e*e*e*t}function Iv(i,t){let e=1-i;return 3*e*e*i*t}function Lv(i,t){return 3*(1-i)*i*i*t}function Pv(i,t){return i*i*i*t}function Xo(i,t,e,n,s){return Cv(i,t)+Iv(i,e)+Lv(i,n)+Pv(i,s)}var tl=class extends hi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends hi{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y),Xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends hi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends hi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends hi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends hi{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y),qo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($p(a,c.x,l.x,h.x,u.x),$p(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Dv=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:Oi,CubicBezierCurve:tl,CubicBezierCurve3:el,EllipseCurve:aa,LineCurve:nl,LineCurve3:il,QuadraticBezierCurve:sl,QuadraticBezierCurve3:ca,SplineCurve:rl});var la=class i extends Ee{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,d=new xt,f=new O,g=new O,_=new O,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let w=n+y*h*s,M=Math.sin(w),T=Math.cos(w);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let v=c[3*S+0]*M,E=c[3*S+1],L=c[3*S+0]*T;l.push(v,E,L)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let M=w+y*t.length,T=M,S=M+t.length,v=M+t.length+1,E=M+1;r.push(T,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var os=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let w=0;w<l;w++){let M=w*u-r;g.push(M,-y,0),_.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let w=y+l*m,M=y+l*(m+1),T=y+1+l*(m+1),S=y+1+l*m;f.push(w,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],w=m/n,M=o+w*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let L=E/e,U=s+L*r;u.x=-S*Math.cos(U),u.y=T,u.z=S*Math.sin(U),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(L+v,1-w),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let w=h[m][y+1],M=h[m][y],T=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&f.push(w,M,S),(m!==n-1||c<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new O,f=new O,g=new O;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,M=(s+1)*_+p;c.push(m,y,M),c.push(y,w,M)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ar=class i extends Ee{constructor(t=new ca(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new xt,h=new O,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function _(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),m()}function p(w){h=t.getPointAt(w/e,h);let M=o.normals[w],T=o.binormals[w];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,E=Math.sin(v),L=-Math.cos(v);c.x=L*M.x+E*T.x,c.y=L*M.y+E*T.y,c.z=L*M.z+E*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let T=(s+1)*(w-1)+(M-1),S=(s+1)*w+(M-1),v=(s+1)*w+M,E=(s+1)*(w-1)+M;g.push(T,S,E),g.push(S,v,E)}}function y(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)l.x=w/e,l.y=M/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zp(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Zp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ra={clone:fr,merge:Rn},Uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uv,this.fragmentShader=Bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Nv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cr=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ha=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,a=2*e-n;break;case Fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:o=t,c=2*n-e;break;case Fu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[l+T]+w*o[c+T]+M*o[u+T];return r}},cl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ll=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[l+g],p=o[c+g],m=f*d+g*2,y=u[m],w=u[m+1],M=t*d+g*2,T=h[M],S=h[M+1],v=Fv(n,e,y,T,s);r[g]=H0(v,_,w,S,p)}return r}};function H0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ov(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=H0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Ov(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Uc(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Zc:e=this.InterpolantFactoryMethodLinear;break;case zc:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Uc(this.settings)&&(Jp(this.settings.inTangents,t),Jp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Uc(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Zc;var Ps=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="color";var dl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="number";var fl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},da=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Yo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V0=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lr=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Du=new Kt,jp=new O,Qp=new O,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Du,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bc=new O,Oc=new rn,Pi=new O,pa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,Oc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bc,Oc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Oc,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new O,t0=new xt,e0=new xt,Ke=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,t0,e0),e.subVectors(e0,t0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zu=class extends fa{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends oo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cs=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends fa{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gr=-90,Wr=1,ao=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Gr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let c=new Ke(Gr,Wr,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Gr,Wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",zv=new RegExp("["+Md+"]","g"),wd="[^"+Md+"]",kv="[^"+Md.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",wd),Vv=/(WCOD+)?/.source.replace("WCOD",kv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),qv=new RegExp("^"+Hv+Vv+Gv+Wv+"$"),Xv=["material","materials","bones","map"],Fc=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zv,"")}static parseTrackName(t){let e=qv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fc.includes(n)||Fc.includes(e.objectIndex)||Fc.includes(s)||Fc.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Hu;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QS=new Float32Array(1);var n0=new Kt,ma=class{constructor(t,e,n=0,s=1/0){this.ray=new so(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return n0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(i0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vu(t[s],this,n,e);return n.sort(i0),n}};function i0(i,t){return i.distance-t.distance}function Vu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],t,e,!0)}}var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sd(i,t,e,n){let s=Yv(n);switch(e){case ld:return i*t;case ud:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Ll:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Sa:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yv(i){switch(i){case Wn:case rd:return{byteLength:1,components:1};case ho:case od:case on:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case ti:case yl:case An:return{byteLength:4,components:1};case ad:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e_(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E_=`#define PI 3.141592653589793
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
} // validated`,T_=`vec3 transformedNormal = objectNormal;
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
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y_=`#ifdef USE_ANISOTROPY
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
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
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
#endif`,Q_=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,c1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,b1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:o_,alphatest_pars_fragment:a_,aomap_fragment:c_,aomap_pars_fragment:l_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:d_,beginnormal_vertex:f_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:__,clipping_planes_vertex:y_,color_fragment:b_,color_pars_fragment:M_,color_pars_vertex:w_,color_vertex:S_,common:E_,defaultnormal_vertex:T_,displacementmap_pars_vertex:A_,displacementmap_vertex:R_,emissivemap_fragment:C_,emissivemap_pars_fragment:I_,colorspace_fragment:L_,colorspace_pars_fragment:P_,envmap_fragment:D_,envmap_common_pars_fragment:N_,envmap_pars_fragment:U_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:Y_,envmap_vertex:O_,fog_vertex:F_,fog_pars_vertex:z_,fog_fragment:k_,fog_pars_fragment:H_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:G_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:q_,lights_pars_begin:X_,lights_toon_fragment:$_,lights_toon_pars_fragment:Z_,lights_phong_fragment:J_,lights_phong_pars_fragment:K_,lights_physical_fragment:j_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:cy,map_pars_fragment:ly,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:fy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:vy,normal_fragment_begin:_y,normal_fragment_maps:yy,normal_pars_fragment:by,normal_pars_vertex:My,normal_vertex:wy,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Iy,premultiplied_alpha_fragment:Ly,project_vertex:Py,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:Fy,shadowmap_vertex:zy,shadowmask_pars_fragment:ky,skinbase_vertex:Hy,skinning_pars_vertex:Vy,skinning_vertex:Gy,skinnormal_vertex:Wy,specularmap_fragment:qy,specularmap_pars_fragment:Xy,tonemapping_fragment:Yy,tonemapping_pars_fragment:$y,transmission_fragment:Zy,transmission_pars_fragment:Jy,uv_pars_fragment:Ky,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:c1,distance_vert:l1,distance_frag:h1,equirect_vert:u1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:y1,meshnormal_vert:b1,meshnormal_frag:M1,meshphong_vert:w1,meshphong_frag:S1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:I1,shadow_vert:L1,shadow_frag:P1,sprite_vert:D1,sprite_frag:N1},La=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:hr});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=je),new ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ao(1,10,null),this._boxMesh=new Jt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===us||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(i,t,e){return new La(i,{minFilter:Gn,generateMipmaps:t,type:on,colorSpace:er,depthBuffer:e})}function fo(i,t,e){return new xe({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:mn,blending:hr,depthTest:!1,depthWrite:!1})}function G0(i){return fo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(i){return fo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U1=256,q0=256,B1=512,Ad=class{constructor(t){this._cubeMapGenerator=new oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),U1),a=Math.min(2*o,q0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ah(o,!1,!1),n.texture.minFilter=je);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===us||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),q0),B1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function O1(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hi={basic:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Rn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Rn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Rn([At.points,At.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Rn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Rn([At.common,At.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Rn([At.sprite,At.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Rn([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Rn([At.lights,At.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hi.physical={uniforms:Rn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var sh={r:0,b:0,g:0},F1=new Kt,um=new Zt;um.set(-1,0,0,0,1,0,0,0,1);function z1(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===us||v===Bs||v===va||v===_a)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=t.get(S)}return S}function p(T){let S=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let E=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==E){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Ad(i)),v.renderTarget=g.fromTexture(S,E,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function m(T){let S=!1,v=_(T);v===null?w(o,a):v&&v.isColor&&(w(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let v=_(S);v&&v.isCubeTexture?(l===void 0&&(l=new Jt(new li(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:fr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(um),l.material.toneMapped=le.getTransfer(v.colorSpace)!==Me,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Jt(new os(2,2),new xe({name:"BackgroundMaterial",uniforms:fr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,S){T.getRGB(sh,bd(i)),e.buffers.color.setClear(sh.r,sh.g,sh.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:m,addToRenderList:y,dispose:M}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,V,C,D,z){let J=!1,W=u(F,D,C,V);r!==W&&(r=W,l(r.object)),J=f(F,D,C,z),J&&g(F,D,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(F,V,C,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,V,C,D){let z=D.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let W=F.isInstancedMesh===!0?F.id:0,k=J[W];k===void 0&&(k={},J[W]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let Z=G[z];return Z===void 0&&(Z=d(c()),G[z]=Z),Z}function d(F){let V=[],C=[],D=[];for(let z=0;z<e;z++)V[z]=0,C[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,V,C,D){let z=r.attributes,J=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let ct=z[G],dt=J[G];if(dt===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(F,V,C,D){let z={},J=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let ct=J[G];ct===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(ct=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(ct=F.instanceColor));let dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),z[G]=dt,W++}r.attributes=z,r.attributesNum=W,r.index=D}function _(){let F=r.newAttributes;for(let V=0,C=F.length;V<C;V++)F[V]=0}function p(F){m(F,0)}function m(F,V){let C=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;C[F]=1,D[F]===0&&(i.enableVertexAttribArray(F),D[F]=1),z[F]!==V&&(i.vertexAttribDivisor(F,V),z[F]=V)}function y(){let F=r.newAttributes,V=r.enabledAttributes;for(let C=0,D=V.length;C<D;C++)V[C]!==F[C]&&(i.disableVertexAttribArray(C),V[C]=0)}function w(F,V,C,D,z,J,W){W===!0?i.vertexAttribIPointer(F,V,C,z,J):i.vertexAttribPointer(F,V,C,D,z,J)}function M(F,V,C,D){_();let z=D.attributes,J=C.getAttributes(),W=V.defaultAttributeValues;for(let k in J){let G=J[k];if(G.location>=0){let Z=z[k];if(Z===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let ct=Z.normalized,dt=Z.itemSize,Dt=t.get(Z);if(Dt===void 0)continue;let tt=Dt.buffer,ht=Dt.type,_t=Dt.bytesPerElement,Ct=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===yl;if(Z.isInterleavedBufferAttribute){let Mt=Z.data,It=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,pe=Z.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let kt=0;kt<G.locationSize;kt++)p(G.location+kt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let kt=0;kt<G.locationSize;kt++)w(G.location+kt,dt/G.locationSize,ht,ct,It*_t,(pe+dt/G.locationSize*kt)*_t,Ct)}else{if(Z.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt,Z.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)p(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<G.locationSize;Mt++)w(G.location+Mt,dt/G.locationSize,ht,ct,dt*_t,dt/G.locationSize*Mt*_t,Ct)}}else if(W!==void 0){let ct=W[k];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}y()}function T(){L();for(let F in n){let V=n[F];for(let C in V){let D=V[C];for(let z in D){let J=D[z];for(let W in J)h(J[W].object),delete J[W];delete D[z]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let V=n[F.id];for(let C in V){let D=V[C];for(let z in D){let J=D[z];for(let W in J)h(J[W].object),delete J[W];delete D[z]}}delete n[F.id]}function v(F){for(let V in n){let C=n[V];for(let D in C){let z=C[D];if(z[F.id]===void 0)continue;let J=z[F.id];for(let W in J)h(J[W].object),delete J[W];delete z[F.id]}}}function E(F){for(let V in n){let C=n[V],D=F.isInstancedMesh===!0?F.id:0,z=C[D];if(z!==void 0){for(let J in z){let W=z[J];for(let k in W)h(W[k].object),delete W[k];delete z[J]}delete C[D],Object.keys(C).length===0&&delete n[V]}}}function L(){U(),o=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function H1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ei&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Wn&&v!==An&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:S}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,w=y*4,M=m.clippingState||null;c.value=M,M=h(g,d,w,f);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=f;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var X0=256,W1=3,q1=20,dm=256,fm=16,X1=3,Y1=new O,$1=new Yt,ch=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Y1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor($1));let p=new ao(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(X0,Ta(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Bs?this._setSize(t.image.length===0?X0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ah(t,!1,!1),n=Math.log2(t)-W1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=J1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Z1(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function J1(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function K1(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q1}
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
	`)}function j1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===va||f===_a)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new La(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===va||f===_a,_=f===us||f===Bs;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ch(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new ch(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===va?d.mapping=us:f===_a&&(d.mapping=Bs),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ni("WebGLRenderer: "+n+" extension not supported."),s}}}function tb(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=p.count>=65535?eo:to,M=new w(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let v=_.array;m=_.version;for(let E=0,L=0;E<y;E+=3){let U=v[E+0],F=v[E+1],V=v[E+2];T[L++]=U,T[L++]=F,T[L++]=F,T[L++]=V,T[L++]=V,T[L++]=U}}else{m=p.version;for(let v=0,E=0;v<y;v+=3){let L=v+0,U=v+1,F=v+2;T[E++]=L,T[E++]=U,T[E++]=U,T[E++]=F,T[E++]=F,T[E++]=L}}M.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function eb(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function nb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ib(i,t,e){let n=new WeakMap,s=new Qt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),v=new Ko(S,M,T,u);v.type=An,v.needsUpdate=!0;let E=w*4;for(let U=0;U<u;U++){let F=p[U],V=m[U],C=y[U],D=M*T*4*U;for(let z=0;z<F.count;z++){let J=z*E;f===!0&&(s.fromBufferAttribute(F,z),S[D+J+0]=s.x,S[D+J+1]=s.y,S[D+J+2]=s.z,S[D+J+3]=0),g===!0&&(s.fromBufferAttribute(V,z),S[D+J+4]=s.x,S[D+J+5]=s.y,S[D+J+6]=s.z,S[D+J+7]=0),_===!0&&(s.fromBufferAttribute(C,z),S[D+J+8]=s.x,S[D+J+9]=s.y,S[D+J+10]=s.z,S[D+J+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new xt(M,T)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sb(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var rb={[Ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function ob(i,t,e,n,s,r){let o=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ee;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(h,u),f=new cs(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],M=!1,T=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),c!==null&&c.setSize(S,v);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(S,v)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let v=o.width,E=o.height;w.length>0&&a===null&&(a=new Xe(v,E,{type:on,depthBuffer:!1,stencilBuffer:!1}),c=new Xe(v,E,{type:on,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(U=>U.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new wi(v,E),r===!0&&(l.format=zi,l.type=dr)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let U=0;U<w.length;U++){let F=w[U];F.setSize&&F.setSize(v,E),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,v){if(p||S.toneMapping===Fi&&w.length===0)return!1;if(y=v,v!==null){let E=v.width,L=v.height;(o.width!==E||o.height!==L)&&this.setSize(E,L)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let v=performance.now(),E=(v-T)/1e3;T=v;let L=o,U=a;for(let F=0;F<w.length;F++){let V=w[F];V.enabled!==!1&&(V.render(S,U,L,E),V.needsSwap!==!1&&(L=U,U=U===a?c:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},le.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let F=rb[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(y),S.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var pm=new On,mm=new wi(1,1),gm=new sa(1),xm=new Ko,vm=new jo,_m=new ia,Y0=[],$0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=$0[t];e===void 0&&(e=new Int32Array(t),$0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ab(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;K0.set(n),i.uniformMatrix2fv(this.addr,!1,K0),cn(e,n)}}function db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),cn(e,n)}}function fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),cn(e,n)}}function pb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function vb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function uh(i){return i.version===0&&(i.compareFunction=pd,i.needsUpdate=!0),i}function Mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uh(mm):r=pm,e.setTexture2D(t||r,s)}function wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function Sb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uh(gm):r=_m,e.setTextureCube(t||r,s)}function Eb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xm,s)}function Tb(i){switch(i){case 5126:return ab;case 35664:return cb;case 35665:return lb;case 35666:return hb;case 35674:return ub;case 35675:return db;case 35676:return fb;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return vb;case 36294:return _b;case 36295:return yb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Eb}}function Ab(i,t){i.uniform1fv(this.addr,t)}function Rb(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function Cb(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function Ib(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function Lb(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pb(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Db(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nb(i,t){i.uniform1iv(this.addr,t)}function Ub(i,t){i.uniform2iv(this.addr,t)}function Bb(i,t){i.uniform3iv(this.addr,t)}function Ob(i,t){i.uniform4iv(this.addr,t)}function Fb(i,t){i.uniform1uiv(this.addr,t)}function zb(i,t){i.uniform2uiv(this.addr,t)}function kb(i,t){i.uniform3uiv(this.addr,t)}function Hb(i,t){i.uniform4uiv(this.addr,t)}function Vb(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uh(mm):o=pm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Gb(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function Wb(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uh(gm):o=_m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qb(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function Xb(i){switch(i){case 5126:return Ab;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Lb;case 35675:return Pb;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Bb;case 35669:case 35673:return Ob;case 5125:return Fb;case 36294:return zb;case 36295:return kb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}var Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tb(e.type)}},Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xb(e.type)}},Id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function j0(i,t){i.seq.push(t),i.map[t.id]=t}function Yb(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){j0(e,l===void 0?new Rd(a,i,t):new Cd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Id(a),j0(e,u)),e=u}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Yb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Q0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $b=37297,Zb=0;function Jb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tm=new Zt;function Kb(i){le._getMatrix(tm,le.workingColorSpace,i);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jb(i.getShaderSource(t),a)}else return r}function jb(i,t){let e=Kb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qb={[Ju]:"Linear",[Ku]:"Reinhard",[ju]:"Cineon",[Qu]:"ACESFilmic",[ed]:"AgX",[nd]:"Neutral",[td]:"Custom"};function tM(i,t){let e=Qb[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new O;function eM(){le.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ia(i){return i!==""}function nm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(rM,oM)}function oM(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ld(e)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(i){return i.replace(aM,cM)}function cM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var lM={[ga]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function hM(i){return lM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[Bs]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[S0]:"ENVMAP_BLENDING_ADD"};function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(e),u=pM(e),d=nM(e),f=iM(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(_=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,jb("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ld(o),o=nm(o,e),o=im(o,e),a=Ld(a),a=nm(a,e),a=im(a,e),o=sm(o),a=sm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,w=m+p+a,M=Q0(s,s.VERTEX_SHADER,y),T=Q0(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(U){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",D=F.trim(),z=V.trim(),J=C.trim(),W=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let G=em(s,M,"vertex"),Z=em(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(z===""||J==="")&&(k=!1);k&&(U.diagnostics={runnable:W,programLog:D,vertexShader:{log:z,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new uo(s,g),E=sM(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,$b)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var gM=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function xM(i){return i===Os||i===Sa||i===Ea}function vM(i,t,e,n,s,r){let o=new Kr,a=new Pd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,E,L,U,F,V){let C=U.fog,D=F.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||z,J),k=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=Z!==void 0?Z.length:0,dt=0;D.morphAttributes.position!==void 0&&(dt=1),D.morphAttributes.normal!==void 0&&(dt=2),D.morphAttributes.color!==void 0&&(dt=3);let Dt,tt,ht,_t;if(k){let Tt=Hi[k];Dt=Tt.vertexShader,tt=Tt.fragmentShader}else{Dt=v.vertexShader,tt=v.fragmentShader;let Tt=a.getVertexShaderStage(v),ne=a.getFragmentShaderStage(v);a.update(v,Tt,ne),ht=Tt.id,_t=ne.id}let Ct=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,kt=!!v.map,oe=!!v.matcap,be=!!W,se=be&&W.isPMREMTexture===!0,Ue=!!v.aoMap,Se=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,me=!!v.displacementMap,ee=!!v.emissiveMap,yn=!!v.metalnessMap,Vn=!!v.roughnessMap,We=v.anisotropy>0,Y=v.clearcoat>0,bn=v.diffuseRoughness>0,_e=v.dispersion>0,Te=v.retroreflectivity>0,wt=v.iridescence>0,ke=v.sheen>0,Ot=v.transmission>0,B=We&&!!v.anisotropyMap,b=Y&&!!v.clearcoatMap,x=Y&&!!v.clearcoatNormalMap,R=Y&&!!v.clearcoatRoughnessMap,P=bn&&!!v.diffuseRoughnessMap,N=wt&&!!v.iridescenceMap,H=wt&&!!v.iridescenceThicknessMap,j=ke&&!!v.sheenColorMap,q=ke&&!!v.sheenRoughnessMap,K=!!v.specularMap,rt=!!v.specularColorMap,lt=!!v.specularIntensityMap,I=Ot&&!!v.transmissionMap,$=Ot&&!!v.thicknessMap,ot=!!v.gradientMap,pt=!!v.alphaMap,mt=v.alphaTest>0,gt=!!v.alphaHash,Ft=!!v.extensions,ut=Fi;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ut=i.toneMapping);let $t=se?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Bt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:tt,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:oe,envMap:be,envMapMode:be&&W.mapping,envMapPMREM:se,envMapMaxLod:se?$t.length-1:null,envMapSize:se?$t[0].width:null,aoMap:Ue,lightMap:Se,bumpMap:Wt,normalMap:de,displacementMap:me,emissiveMap:ee,normalMapObjectSpace:de&&v.normalMapType===R0,normalMapTangentSpace:de&&v.normalMapType===nh,packedNormalMap:de&&v.normalMapType===nh&&xM(v.normalMap.format),metalnessMap:yn,roughnessMap:Vn,anisotropy:We,anisotropyMap:B,clearcoat:Y,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:bn,diffuseRoughnessMap:P,dispersion:_e,retroreflection:Te,iridescence:wt,iridescenceMap:N,iridescenceThicknessMap:H,sheen:ke,sheenColorMap:j,sheenRoughnessMap:q,specularMap:K,specularColorMap:rt,specularIntensityMap:lt,transmission:Ot,transmissionMap:I,thicknessMap:$,gradientMap:ot,opaque:v.transparent===!1&&v.blending===lo&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:gt,combine:v.combine,mapUv:kt&&f(v.map.channel),aoMapUv:Ue&&f(v.aoMap.channel),lightMapUv:Se&&f(v.lightMap.channel),bumpMapUv:Wt&&f(v.bumpMap.channel),normalMapUv:de&&f(v.normalMap.channel),displacementMapUv:me&&f(v.displacementMap.channel),emissiveMapUv:ee&&f(v.emissiveMap.channel),metalnessMapUv:yn&&f(v.metalnessMap.channel),roughnessMapUv:Vn&&f(v.roughnessMap.channel),anisotropyMapUv:B&&f(v.anisotropyMap.channel),clearcoatMapUv:b&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:N&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:H&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:rt&&f(v.specularColorMap.channel),specularIntensityMapUv:lt&&f(v.specularIntensityMap.channel),transmissionMapUv:I&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:pt&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||We),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(kt||pt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:ee&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qe,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ft&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&v.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function _(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)E.push(L),E.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(E,v),m(E,v)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let E=d[v.type],L;if(E){let U=Hi[E];L=Ra.clone(U.uniforms)}else L=v.uniforms;return L}function w(v,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new mM(i,E,v,s),l.push(L),h.set(E,L)),L}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function _M(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,p,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function c(d,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=a(d,f,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(d,f,g,_,p,m){let y=a(d,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||yM),n.length>1&&n.sort(f||om),s.length>1&&s.sort(f||om)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new am,i.set(n,[o])):s>=r.length?(o=new am,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function MM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var SM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function TM(i){let t=new MM,e=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Kt,o=new Kt;function a(l){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,y=0,w=0,M=0,T=0,S=0,v=0,E=0,L=0;l.sort(EM);for(let F=0,V=l.length;F<V;F++){let C=l[F],D=C.color,z=C.intensity,J=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Os?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=W;let ct=G.getViewportCount();for(let dt=0;dt<ct;dt++)n.sunShadowMatrix[_+dt]=G.getMatrix(dt),n.sunShadowCascade[_+dt]=G._cascadeData[dt];_+=ct,g++}n.sun[f]=k,f++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(z),k.distance=J,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;let G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[y]=G.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=W,v++}y++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(D).multiplyScalar(z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=k,w++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(z),k.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[M]=k,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==w||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==S||U.numSpotShadows!==v||U.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=y,U.rectAreaLength=w,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=S,U.numSpotShadows=v,U.numSpotMaps=E,n.version=SM++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let M=l[y];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function cm(i){let t=new TM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function AM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,IM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],LM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],lm=new Kt,Ca=new O,Td=new O;function PM(i,t,e){let n=new Is,s=new xt,r=new xt,o=new Qt,a=new ha,c=new ua,l={},h=e.maxTextureSize,u={[Us]:mn,[mn]:Us,[Qe]:Qe},d=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let m=this.type;this.render=function(S,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===o0&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let L=i.getRenderTarget(),U=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(hr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=S.length;D<z;D++){let J=S[D],W=J.shadow;if(W===void 0){Vt("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===co){if(J.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Xe(s.x,s.y,{format:Os,type:on,minFilter:je,magFilter:je,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new wi(s.x,s.y,An),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Ui,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=He,W.map.depthTexture.magFilter=He}else J.isPointLight?(W.map=new La(s.x),W.map.depthTexture=new sa(s.x,ti)):(W.map=new Xe(s.x,s.y),W.map.depthTexture=new wi(s.x,s.y,ti)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Ui,this.type===ga?(W.map.depthTexture.compareFunction=G?fd:dd,W.map.depthTexture.minFilter=je,W.map.depthTexture.magFilter=je):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=He,W.map.depthTexture.magFilter=He);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,E);let ct=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let dt=0;dt<Z;dt++){let Dt=W.getCamera(dt);if(J.isPointLight){let tt=W.camera,ht=W.matrix,_t=J.distance||tt.far;_t!==tt.far&&(tt.far=_t,tt.updateProjectionMatrix()),Ca.setFromMatrixPosition(J.matrixWorld),tt.position.copy(Ca),Td.copy(tt.position),Td.add(IM[dt]),tt.up.copy(LM[dt]),tt.lookAt(Td),tt.updateMatrixWorld(),ht.makeTranslation(-Ca.x,-Ca.y,-Ca.z),lm.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(lm,tt.coordinateSystem,tt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(W.map),i.clear());let tt=W.getViewport(dt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(o)}n=W.getFrustum(dt),M(v,E,Dt,J,ct,this.type)}W.isPointLightShadow!==!0&&this.type===co&&y(W,E),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,U,F)};function y(S,v){let E=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xe(s.x,s.y,{format:Os,type:on}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,E,f,_,null)}function w(S,v,E,L){let U=null,F=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)U=F;else if(U=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=U.uuid,C=v.uuid,D=l[V];D===void 0&&(D={},l[V]=D);let z=D[C];z===void 0&&(z=U.clone(),D[C]=z,v.addEventListener("dispose",T)),U=z}if(U.visible=v.visible,U.wireframe=v.wireframe,L===co?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:u[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=i.properties.get(U);V.light=E}return U}function M(S,v,E,L,U,F){if(S.visible===!1)return;if(S.layers.test(U)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===co)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=t.update(S),z=S.material;if(Array.isArray(z)){let J=D.groups;for(let W=0,k=J.length;W<k;W++){let G=J[W],Z=z[G.materialIndex];if(Z&&Z.visible){let ct=w(S,Z,L,F);S.onBeforeShadow(i,S,v,E,D,ct,G),i.renderBufferDirect(E,null,D,ct,S,G),S.onAfterShadow(i,S,v,E,D,ct,G)}}}else if(z.visible){let J=w(S,z,L,F);S.onBeforeShadow(i,S,v,E,D,J,null),i.renderBufferDirect(E,null,D,J,S,null),S.onAfterShadow(i,S,v,E,D,J,null)}}let C=S.children;for(let D=0,z=C.length;D<z;D++)M(C[D],v,E,L,U,F)}function T(S){S.target.removeEventListener("dispose",T);for(let E in l){let L=l[E],U=S.target.uuid;U in L&&(L[U].dispose(),delete L[U])}}}function DM(i,t){function e(){let I=!1,$=new Qt,ot=null,pt=new Qt(0,0,0,0);return{setMask:function(mt){ot!==mt&&!I&&(i.colorMask(mt,mt,mt,mt),ot=mt)},setLocked:function(mt){I=mt},setClear:function(mt,gt,Ft,ut,$t){$t===!0&&(mt*=ut,gt*=ut,Ft*=ut),$.set(mt,gt,Ft,ut),pt.equals($)===!1&&(i.clearColor(mt,gt,Ft,ut),pt.copy($))},reset:function(){I=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,ot=null,pt=null,mt=null;return{setReversed:function(gt){if($!==gt){let Ft=t.get("EXT_clip_control");gt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return $},setTest:function(gt){gt?Mt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(gt){ot!==gt&&!I&&(i.depthMask(gt),ot=gt)},setFunc:function(gt){if($&&(gt=F0[gt]),pt!==gt){switch(gt){case Hc:i.depthFunc(i.NEVER);break;case Vc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){mt!==gt&&(mt=gt,$&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,ot=null,pt=null,mt=null,$=!1}}}function s(){let I=!1,$=null,ot=null,pt=null,mt=null,gt=null,Ft=null,ut=null,$t=null;return{setTest:function(Bt){I||(Bt?Mt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Bt){$!==Bt&&!I&&(i.stencilMask(Bt),$=Bt)},setFunc:function(Bt,Tt,ne){(ot!==Bt||pt!==Tt||mt!==ne)&&(i.stencilFunc(Bt,Tt,ne),ot=Bt,pt=Tt,mt=ne)},setOp:function(Bt,Tt,ne){(gt!==Bt||Ft!==Tt||ut!==ne)&&(i.stencilOp(Bt,Tt,ne),gt=Bt,Ft=Tt,ut=ne)},setLocked:function(Bt){I=Bt},setClear:function(Bt){$t!==Bt&&(i.clearStencil(Bt),$t=Bt)},reset:function(){I=!1,$=null,ot=null,pt=null,mt=null,gt=null,Ft=null,ut=null,$t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,M=null,T=null,S=null,v=null,E=new Yt(0,0,0),L=0,U=!1,F=null,V=null,C=null,D=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=k>=2);let Z=null,ct={},dt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),tt=new Qt().fromArray(dt),ht=new Qt().fromArray(Dt);function _t(I,$,ot,pt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<ot;Ft++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D($+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let Ct={};Ct[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Xr),de(!1),me(Wu),Mt(i.CULL_FACE),Se(hr);function Mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function It(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function pe(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function kt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function oe(I,$){let ot=g,pt=!1;if(I){ot=f.get($),ot===void 0&&(ot=[],f.set($,ot));let mt=I.textures;if(ot.length!==mt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ft=mt.length;gt<Ft;gt++)ot[gt]=i.COLOR_ATTACHMENT0+gt;ot.length=mt.length,pt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ot)}function be(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let se={[ur]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};se[l0]=i.MIN,se[h0]=i.MAX;let Ue={[u0]:i.ZERO,[xa]:i.ONE,[d0]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[M0]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(I,$,ot,pt,mt,gt,Ft,ut,$t,Bt){if(I===hr){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),I!==vl){if(I!==m||Bt!==U){if((y!==ur||T!==ur)&&(i.blendEquation(i.FUNC_ADD),y=ur,T=ur),Bt)switch(I){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}w=null,M=null,S=null,v=null,E.set(0,0,0),L=0,m=I,U=Bt}return}mt=mt||$,gt=gt||ot,Ft=Ft||pt,($!==y||mt!==T)&&(i.blendEquationSeparate(se[$],se[mt]),y=$,T=mt),(ot!==w||pt!==M||gt!==S||Ft!==v)&&(i.blendFuncSeparate(Ue[ot],Ue[pt],Ue[gt],Ue[Ft]),w=ot,M=pt,S=gt,v=Ft),(ut.equals(E)===!1||$t!==L)&&(i.blendColor(ut.r,ut.g,ut.b,$t),E.copy(ut),L=$t),m=I,U=!1}function Wt(I,$){I.side===Qe?It(i.CULL_FACE):Mt(i.CULL_FACE);let ot=I.side===mn;$&&(ot=!ot),de(ot),I.blending===lo&&I.transparent===!1?Se(hr):Se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;a.setTest(pt),pt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function me(I){I!==s0?(Mt(i.CULL_FACE),I!==V&&(I===Wu?i.cullFace(i.BACK):I===r0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),V=I}function ee(I){I!==C&&(W&&i.lineWidth(I),C=I)}function yn(I,$,ot){I?(Mt(i.POLYGON_OFFSET_FILL),(D!==$||z!==ot)&&(D=$,z=ot,o.getReversed()&&($=-$,ot=-ot),i.polygonOffset($,ot))):It(i.POLYGON_OFFSET_FILL)}function Vn(I){I?Mt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function We(I){I===void 0&&(I=i.TEXTURE0+J-1),Z!==I&&(i.activeTexture(I),Z=I)}function Y(I,$,ot){ot===void 0&&(Z===null?ot=i.TEXTURE0+J-1:ot=Z);let pt=ct[ot];pt===void 0&&(pt={type:void 0,texture:void 0},ct[ot]=pt),(pt.type!==I||pt.texture!==$)&&(Z!==ot&&(i.activeTexture(ot),Z=ot),i.bindTexture(I,$||Ct[I]),pt.type=I,pt.texture=$)}function bn(){let I=ct[Z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function wt(){try{i.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ke(){try{i.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function B(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function b(){try{i.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function R(){try{i.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function P(){try{i.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function N(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function H(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function j(I){tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function q(I){ht.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ht.copy(I))}function K(I,$){let ot=l.get($);ot===void 0&&(ot=new WeakMap,l.set($,ot));let pt=ot.get(I);pt===void 0&&(pt=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,pt,pt),ot.set(I,pt))}function rt(I,$,ot){let mt=l.get($).get(I);c[mt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,ot),c[mt]=ot)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ct={},d={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,M=null,T=null,S=null,v=null,E=new Yt(0,0,0),L=0,U=!1,F=null,V=null,C=null,D=null,z=null,tt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:It,bindFramebuffer:pe,getBoundFramebuffer:kt,drawBuffers:oe,useProgram:be,setBlending:Se,setMaterial:Wt,setFlipSided:de,setCullFace:me,setLineWidth:ee,setPolygonOffset:yn,setScissorTest:Vn,activeTexture:We,bindTexture:Y,unbindTexture:bn,compressedTexImage2D:_e,compressedTexImage3D:Te,texImage2D:R,texImage3D:P,pixelStorei:H,getParameter:N,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:b,texStorage3D:x,texSubImage2D:wt,texSubImage3D:ke,compressedTexSubImage2D:Ot,compressedTexSubImage3D:B,scissor:j,viewport:q,reset:lt}}function NM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return p?new OffscreenCanvas(b,x):Zo("canvas")}function y(b,x,R){let P=1,N=B(b);if((N.width>R||N.height>R)&&(P=R/Math.max(N.width,N.height)),P<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let H=Math.floor(P*N.width),j=Math.floor(P*N.height);d===void 0&&(d=m(H,j));let q=x?m(H,j):d;return q.width=H,q.height=j,q.getContext("2d").drawImage(b,0,0,H,j),Vt("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+H+"x"+j+")."),q}else return"data"in b&&Vt("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),b;return b}function w(b){return b.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function M(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,x,R,P,N,H=!1){if(b!==null){if(i[b]!==void 0)return i[b];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j;P&&(j=t.get("EXT_texture_norm16"),j||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(R===i.FLOAT&&(q=i.R32F),R===i.HALF_FLOAT&&(q=i.R16F),R===i.UNSIGNED_BYTE&&(q=i.R8),R===i.UNSIGNED_SHORT&&j&&(q=j.R16_EXT),R===i.SHORT&&j&&(q=j.R16_SNORM_EXT)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.R8UI),R===i.UNSIGNED_SHORT&&(q=i.R16UI),R===i.UNSIGNED_INT&&(q=i.R32UI),R===i.BYTE&&(q=i.R8I),R===i.SHORT&&(q=i.R16I),R===i.INT&&(q=i.R32I)),x===i.RG&&(R===i.FLOAT&&(q=i.RG32F),R===i.HALF_FLOAT&&(q=i.RG16F),R===i.UNSIGNED_BYTE&&(q=i.RG8),R===i.UNSIGNED_SHORT&&j&&(q=j.RG16_EXT),R===i.SHORT&&j&&(q=j.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RG8UI),R===i.UNSIGNED_SHORT&&(q=i.RG16UI),R===i.UNSIGNED_INT&&(q=i.RG32UI),R===i.BYTE&&(q=i.RG8I),R===i.SHORT&&(q=i.RG16I),R===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGB8UI),R===i.UNSIGNED_SHORT&&(q=i.RGB16UI),R===i.UNSIGNED_INT&&(q=i.RGB32UI),R===i.BYTE&&(q=i.RGB8I),R===i.SHORT&&(q=i.RGB16I),R===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),R===i.UNSIGNED_INT&&(q=i.RGBA32UI),R===i.BYTE&&(q=i.RGBA8I),R===i.SHORT&&(q=i.RGBA16I),R===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_SHORT&&j&&(q=j.RGB16_EXT),R===i.SHORT&&j&&(q=j.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let K=H?$o:le.getTransfer(N);R===i.FLOAT&&(q=i.RGBA32F),R===i.HALF_FLOAT&&(q=i.RGBA16F),R===i.UNSIGNED_BYTE&&(q=K===Me?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&j&&(q=j.RGBA16_EXT),R===i.SHORT&&j&&(q=j.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(b,x){let R;return b?x===null||x===ti||x===dr?R=i.DEPTH24_STENCIL8:x===An?R=i.DEPTH32F_STENCIL8:x===ho&&(R=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===dr?R=i.DEPTH_COMPONENT24:x===An?R=i.DEPTH_COMPONENT32F:x===ho&&(R=i.DEPTH_COMPONENT16),R}function E(b,x){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==He&&b.minFilter!==je?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function L(b){let x=new WeakRef(b);n.get(b).__ref=x,g.add(x),_.register(b,x,x)}function U(b){let x=n.get(b).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function F(b){C(b.target)}function V(b){D(b.target)}function C(b){b.removeEventListener("dispose",F),U(b),J(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function D(b){b.removeEventListener("dispose",V),U(b),k(b)}function z(){for(let b of g){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):C(x))}g.clear(),u.clear()}function J(b){let x=n.get(b);if(x.__webglInit===void 0)return;let R=b.source,P=f.get(R);if(P){let N=P[x.__cacheKey];N.usedTimes--,N.usedTimes===0&&W(b),Object.keys(P).length===0&&f.delete(R)}n.remove(b)}function W(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let R=b.source,P=f.get(R);delete P[x.__cacheKey],o.memory.textures--}function k(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=b.depthTexture;if(R&&R.renderTarget===b&&C(R),b.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(x.__webglFramebuffer[N]))for(let H=0;H<x.__webglFramebuffer[N].length;H++)i.deleteFramebuffer(x.__webglFramebuffer[N][H]);else i.deleteFramebuffer(x.__webglFramebuffer[N]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[N])}else{if(Array.isArray(x.__webglFramebuffer))for(let N=0;N<x.__webglFramebuffer.length;N++)i.deleteFramebuffer(x.__webglFramebuffer[N]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let N=0;N<x.__webglColorRenderbuffer.length;N++)x.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[N]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=b.textures;for(let N=0,H=P.length;N<H;N++){let j=n.get(P[N]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(P[N])}n.remove(b)}let G=0;function Z(){G=0}function ct(){return G}function dt(b){G=b}function Dt(){let b=G;return b>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function tt(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ht(b,x){let R=n.get(b);if(b.isVideoTexture&&ke(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&R.__version!==b.version){let P=b.image;if(P===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(R,b,x);return}}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function _t(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Se(R,b,x);return}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function Ct(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Se(R,b,x);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function Mt(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){Wt(R,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let It={[is]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[$c]:i.MIRRORED_REPEAT},pe={[He]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[sd]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[T0]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},kt={[I0]:i.NEVER,[pd]:i.ALWAYS,[L0]:i.LESS,[dd]:i.LEQUAL,[P0]:i.EQUAL,[fd]:i.GEQUAL,[D0]:i.GREATER,[N0]:i.NOTEQUAL};function oe(b,x){let R=x.magFilter,P=x.minFilter;if(x.type===An&&x.format!==Ui&&x.format!==zi&&t.has("OES_texture_float_linear")===!1&&((R!==He||P!==He&&P!==_l)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=He,P=P!==He&&P!==je&&x.mipmaps.length>0?_l:He),i.texParameteri(b,i.TEXTURE_WRAP_S,It[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,It[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,It[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,pe[R]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,pe[P]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===He||x.minFilter!==sd&&x.minFilter!==Gn||x.type===An&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function be(b,x){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",F),L(x));let P=x.source,N=f.get(P);N===void 0&&(N={},f.set(P,N));let H=tt(x);if(H!==b.__cacheKey){N[H]===void 0&&(N[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),N[H].usedTimes++;let j=N[b.__cacheKey];j!==void 0&&(N[b.__cacheKey].usedTimes--,j.usedTimes===0&&W(x)),b.__cacheKey=H,b.__webglTexture=N[H].texture}return R}function se(b,x,R){return Math.floor(Math.floor(b/R)/x)}function Ue(b,x,R,P){let H=b.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,P,x.data);else{H.sort((lt,I)=>lt.start-I.start);let j=0;for(let lt=1;lt<H.length;lt++){let I=H[j],$=H[lt],ot=I.start+I.count,pt=se($.start,x.width,4),mt=se(I.start,x.width,4);$.start<=ot+1&&pt===mt&&se($.start+$.count-1,x.width,4)===pt?I.count=Math.max(I.count,$.start+$.count-I.start):(++j,H[j]=$)}H.length=j+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let lt=0,I=H.length;lt<I;lt++){let $=H[lt],ot=Math.floor($.start/4),pt=Math.ceil($.count/4),mt=ot%x.width,gt=Math.floor(ot/x.width),Ft=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,mt,gt,Ft,ut,R,P,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Se(b,x,R){let P=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(P=i.TEXTURE_3D);let N=be(b,x),H=x.source;e.bindTexture(P,b.__webglTexture,i.TEXTURE0+R);let j=n.get(H);if(H.version!==j.__version||N===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ut=le.getPrimaries(le.workingColorSpace),$t=x.colorSpace===ds?null:le.getPrimaries(x.colorSpace),Bt=x.colorSpace===ds||ut===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=y(x.image,!1,s.maxTextureSize);K=Ot(x,K);let rt=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),I=S(x.internalFormat,rt,lt,x.normalized,x.colorSpace,x.isVideoTexture);oe(P,x);let $,ot=x.mipmaps,pt=x.isVideoTexture!==!0,mt=j.__version===void 0||N===!0,gt=H.dataReady,Ft=E(x,K);if(x.isDepthTexture)I=v(x.format===zi,x.type),mt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,rt,lt,null));else if(x.isDataTexture)if(ot.length>0){pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,ot[0].width,ot[0].height);for(let ut=0,$t=ot.length;ut<$t;ut++)$=ot[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,rt,lt,$.data):e.texImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,rt,lt,$.data);x.generateMipmaps=!1}else pt?(mt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,K.width,K.height),gt&&Ue(x,K,rt,lt)):e.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,rt,lt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){pt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,I,ot[0].width,ot[0].height,K.depth);for(let ut=0,$t=ot.length;ut<$t;ut++)if($=ot[ut],x.format!==ei)if(rt!==null)if(pt){if(gt)if(x.layerUpdates.size>0){let Bt=Sd($.width,$.height,x.format,x.type);for(let Tt of x.layerUpdates){let ne=$.data.subarray(Tt*Bt/$.data.BYTES_PER_ELEMENT,(Tt+1)*Bt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Tt,$.width,$.height,1,rt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,K.depth,rt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,I,$.width,$.height,K.depth,0,$.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,K.depth,rt,lt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,I,$.width,$.height,K.depth,0,rt,lt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,I,ot[0].width,ot[0].height);for(let ut=0,$t=ot.length;ut<$t;ut++)$=ot[ut],x.format!==ei?rt!==null?pt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,rt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,$.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,rt,lt,$.data):e.texImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,rt,lt,$.data)}else if(x.isDataArrayTexture)if(pt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,I,K.width,K.height,K.depth),gt)if(x.layerUpdates.size>0){let ut=Sd(K.width,K.height,x.format,x.type);for(let $t of x.layerUpdates){let Bt=K.data.subarray($t*ut/K.data.BYTES_PER_ELEMENT,($t+1)*ut/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,rt,lt,Bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,lt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,rt,lt,K.data);else if(x.isData3DTexture)pt?(mt&&e.texStorage3D(i.TEXTURE_3D,Ft,I,K.width,K.height,K.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,lt,K.data)):e.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,rt,lt,K.data);else if(x.isFramebufferTexture){if(mt)if(pt)e.texStorage2D(i.TEXTURE_2D,Ft,I,K.width,K.height);else{let ut=K.width,$t=K.height;for(let Bt=0;Bt<Ft;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,I,ut,$t,0,rt,lt,null),ut>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ut){ut.appendChild(K),u.add(x),ut.onpaint=ne=>{let tn=ne.changedElements;for(let pi of u)tn.includes(pi.image)&&(pi.needsUpdate=!0)},ut.requestPaint();return}let $t;try{$t=ut.getElementImageDefaultSize(K)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Bt=Math.ceil($t.width),Tt=Math.ceil($t.height);if(Bt===0||Tt===0)return;(mt||b.__width!==Bt||b.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Bt,b.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Bt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&mt){let ut=B(ot[0]);e.texStorage2D(i.TEXTURE_2D,Ft,I,ut.width,ut.height)}for(let ut=0,$t=ot.length;ut<$t;ut++)$=ot[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt,lt,$):e.texImage2D(i.TEXTURE_2D,ut,I,rt,lt,$);x.generateMipmaps=!1}else if(pt){if(mt){let ut=B(K);e.texStorage2D(i.TEXTURE_2D,Ft,I,ut.width,ut.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,lt,K)}else e.texImage2D(i.TEXTURE_2D,0,I,rt,lt,K);w(x)&&x.mipmapsAutoUpdate===!0&&M(P),j.__version=H.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Wt(b,x,R){if(x.image.length!==6)return;let P=be(b,x),N=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let H=n.get(N);if(N.version!==H.__version||P===!0){e.activeTexture(i.TEXTURE0+R);let j=le.getPrimaries(le.workingColorSpace),q=x.colorSpace===ds?null:le.getPrimaries(x.colorSpace),K=x.colorSpace===ds||j===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Tt=0;Tt<6;Tt++)!rt&&!lt?I[Tt]=y(x.image[Tt],!0,s.maxCubemapSize):I[Tt]=lt?x.image[Tt].image:x.image[Tt],I[Tt]=Ot(x,I[Tt]);let $=I[0],ot=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),mt=S(x.internalFormat,ot,pt,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,Ft=H.__version===void 0||P===!0,ut=N.dataReady,$t=E(x,$);oe(i.TEXTURE_CUBE_MAP,x);let Bt;if(x.isDepthTexture){if(mt=v(x.format===zi,x.type),Ft)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,$.width,$.height,0,ot,pt,null)}else if(rt){gt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Bt=I[Tt].mipmaps;for(let ne=0;ne<Bt.length;ne++){let tn=Bt[ne];x.format!==ei?ot!==null?gt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,tn.width,tn.height,ot,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,tn.width,tn.height,0,tn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,tn.width,tn.height,ot,pt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,tn.width,tn.height,0,ot,pt,tn.data)}}}else{if(Bt=x.mipmaps,gt&&Ft){Bt.length>0&&$t++;let Tt=B(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(lt){gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,I[Tt].width,I[Tt].height,ot,pt,I[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,I[Tt].width,I[Tt].height,0,ot,pt,I[Tt].data);for(let ne=0;ne<Bt.length;ne++){let pi=Bt[ne].image[Tt].image;gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,pi.width,pi.height,ot,pt,pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,pi.width,pi.height,0,ot,pt,pi.data)}}else{gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ot,pt,I[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,ot,pt,I[Tt]);for(let ne=0;ne<Bt.length;ne++){let tn=Bt[ne];gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,ot,pt,tn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,ot,pt,tn.image[Tt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),H.__version=N.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function de(b,x,R,P,N,H){let j=r.convert(R.format,R.colorSpace),q=r.convert(R.type),K=S(R.internalFormat,j,q,R.normalized,R.colorSpace),rt=n.get(x),lt=n.get(R);if(lt.__renderTarget=x,!rt.__hasExternalTextures){let I=Math.max(1,x.width>>H),$=Math.max(1,x.height>>H);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,H,K,I,$,x.depth,0,j,q,null):e.texImage2D(N,H,K,I,$,0,j,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,N,lt.__webglTexture,0,Te(x)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,N,lt.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(b,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let P=x.depthTexture,N=P&&P.isDepthTexture?P.type:null,H=v(x.stencilBuffer,N),j=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),H,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,b)}else{let P=x.textures;for(let N=0;N<P.length;N++){let H=P[N],j=r.convert(H.format,H.colorSpace),q=r.convert(H.type),K=S(H.internalFormat,j,q,H.normalized,H.colorSpace);wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),K,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(b,x,R){let P=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(x.depthTexture);N.__renderTarget=x;let H=P?x.depthTexture.image[0]:x.depthTexture.image;(!N.__webglTexture||H.width!==x.width||H.height!==x.height)&&(H.width=x.width,H.height=x.height,x.depthTexture.needsUpdate=!0),P?Mt(x.depthTexture,0):ht(x.depthTexture,0);let j=N.__webglTexture,q=Te(x),K=P?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,rt=x.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ui)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,j,0);else if(x.depthTexture.format===zi)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(b){let x=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let P=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),P){let N=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,P.removeEventListener("dispose",N)};P.addEventListener("dispose",N),x.__depthDisposeCallback=N}x.__boundDepthTexture=P}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let P=0;P<6;P++)ee(x.__webglFramebuffer[P],b,P);else b.texture.mipmaps.length>0?ee(x.__webglFramebuffer[0],b,0):ee(x.__webglFramebuffer,b,0);else if(R){x.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[P]),x.__webglDepthbuffer[P]===void 0)x.__webglDepthbuffer[P]=i.createRenderbuffer(),me(x.__webglDepthbuffer[P],b,!1);else{let N=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),me(x.__webglDepthbuffer,b,!1);else{let N=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(b,x,R){let P=n.get(b);x!==void 0&&de(P.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&yn(b)}function We(b){let x=b.texture,R=n.get(b),P=n.get(x);b.addEventListener("dispose",V),L(b);let N=b.textures,H=b.isWebGLCubeRenderTarget===!0,j=N.length>1;if(j||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=x.version,o.memory.textures++),H){R.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){R.__webglFramebuffer[q]=[];for(let K=0;K<x.mipmaps.length;K++)R.__webglFramebuffer[q][K]=i.createFramebuffer()}else R.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)R.__webglFramebuffer[q]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(j)for(let q=0,K=N.length;q<K;q++){let rt=n.get(N[q]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&wt(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let q=0;q<N.length;q++){let K=N[q];R.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[q]);let rt=r.convert(K.format,K.colorSpace),lt=r.convert(K.type),I=S(K.internalFormat,rt,lt,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),$=Te(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,R.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),me(R.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),oe(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)de(R.__webglFramebuffer[q][K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else de(R.__webglFramebuffer[q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(j){for(let q=0,K=N.length;q<K;q++){let rt=N[q],lt=n.get(rt),I=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,lt.__webglTexture),oe(I,rt),de(R.__webglFramebuffer,b,rt,i.COLOR_ATTACHMENT0+q,I,0),w(rt)&&M(I)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,P.__webglTexture),oe(q,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)de(R.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,q,K);else de(R.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,q,0);w(x)?M(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&yn(b)}function Y(b){let x=b.textures;for(let R=0,P=x.length;R<P;R++){let N=x[R];if(w(N)&&N.mipmapsAutoUpdate===!0){let H=T(b),j=n.get(N).__webglTexture;e.bindTexture(H,j),M(H),e.unbindTexture()}}}let bn=[];function _e(b){if(b.samples>0){if(wt(b)===!1){let x=b.textures,R=b.width,P=b.height,N=i.COLOR_BUFFER_BIT,H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(b),q=x.length>1;if(q)for(let rt=0;rt<x.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let lt=n.get(x[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,R,P,0,0,R,P,N,i.NEAREST),c===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+rt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&bn.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let rt=0;rt<x.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let lt=n.get(x[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Te(b){return Math.min(s.maxSamples,b.samples)}function wt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ke(b){let x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function Ot(b,x){let R=b.colorSpace,P=b.format,N=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==er&&R!==ds&&(le.getTransfer(R)===Me?(P!==ei||N!==Wn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",R)),x}function B(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=Z,this.getTextureUnits=ct,this.setTextureUnits=dt,this.setTexture2D=ht,this.setTexture2DArray=_t,this.setTexture3D=Ct,this.setTextureCube=Mt,this.rebindTextures=Vn,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=wt,this.dispose=z}function UM(i,t){function e(n,s=ds){let r,o=le.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return i.BYTE;if(n===od)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===hd)return i.RGB;if(n===ei)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===ud)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===ya||n===ba||n===Ma||n===wa)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Pl||n===Dl||n===Nl||n===Sa||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===Ol||n===Fl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===th||n===Ea||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:BM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Nd,m={},y=e.getContextAttributes(),w=null,M=null,T=[],S=[],v=new xt,E=null,L=null,U=new Ke;U.viewport=new Qt;let F=new Ke;F.viewport=new Qt;let V=[U,F],C=new xl,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=T[tt];return ht===void 0&&(ht=new jr,T[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=T[tt];return ht===void 0&&(ht=new jr,T[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=T[tt];return ht===void 0&&(ht=new jr,T[tt]=ht),ht.getHandSpace()};function J(tt){let ht=S.indexOf(tt.inputSource);if(ht===-1)return;let _t=T[ht];_t!==void 0&&(_t.update(tt.inputSource,tt.frame,l||o),_t.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let tt=0;tt<T.length;tt++){let ht=S[tt];ht!==null&&(S[tt]=null,T[tt].disconnect(ht))}D=null,z=null,p.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ct=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?zi:Ui,Ct=y.stencil?dr:ti);let It={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Xe(d.textureWidth,d.textureHeight,{format:ei,type:Wn,depthTexture:new wi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xe(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(tt){for(let ht=0;ht<tt.removed.length;ht++){let _t=tt.removed[ht],Ct=S.indexOf(_t);Ct>=0&&(S[Ct]=null,T[Ct].disconnect(_t))}for(let ht=0;ht<tt.added.length;ht++){let _t=tt.added[ht],Ct=S.indexOf(_t);if(Ct===-1){for(let It=0;It<T.length;It++)if(It>=S.length){S.push(_t),Ct=It;break}else if(S[It]===null){S[It]=_t,Ct=It;break}if(Ct===-1)break}let Mt=T[Ct];Mt&&Mt.connect(_t)}}function G(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,_t=tt.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),C.near=F.near=U.near=ht,C.far=F.far=U.far=_t,(D!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,z=C.far),C.layers.mask=tt.layers.mask|6,U.layers.mask=C.layers.mask&-5,F.layers.mask=C.layers.mask&-3;let Ct=tt.parent,Mt=C.cameras;G(C,Ct);for(let It=0;It<Mt.length;It++)G(Mt[It],Ct);C.projectionMatrix.copy(U.projectionMatrix),C.projectionMatrixInverse.copy(U.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,C,Ct)};function Z(tt,ht,_t){_t===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(_t.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Zr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(tt){return m[tt]};let ct=null;function dt(tt,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ct=!1;_t.length!==C.cameras.length&&(C.cameras.length=0,Ct=!0);for(let kt=0;kt<_t.length;kt++){let oe=_t[kt],be=null;if(f!==null)be=f.getViewport(oe);else{let Ue=u.getViewSubImage(d,oe);be=Ue.viewport,kt===0&&(t.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(M))}let se=V[kt];se===void 0&&(se=new Ke,se.layers.enable(kt),se.viewport=new Qt,V[kt]=se),se.matrix.fromArray(oe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(oe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(be.x,be.y,be.width,be.height),kt===0&&(C.matrix.copy(se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ct===!0&&C.cameras.push(se)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let kt=u.getDepthInformation(_t[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<_t.length;kt++){let oe=_t[kt].camera;if(oe){let be=m[oe];be||(be=new ra,m[oe]=be);let se=u.getCameraImage(oe);be.sourceTexture=se}}}}for(let _t=0;_t<T.length;_t++){let Ct=S[_t],Mt=T[_t];Ct!==null&&Mt!==void 0&&Mt.update(Ct,ht,l||o)}ct&&ct(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Dt=new hm;Dt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){ct=tt},this.dispose=function(){}}},FM=new Kt,ym=new Zt;ym.set(-1,0,0,0,1,0,0,0,1);function zM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ym),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,t,e,n){let s={},r={};function o(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,w){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let w=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,v=M.length;S<v;S++){let E=M[S];if(Array.isArray(E))for(let L=0,U=E.length;L<U;L++)h(E[L],S,L,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,M,T){if(d(y,w,M,T)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let L=0;L<v.length;L++){let U=v[L],F=_(U,!0);u(U,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,T){let S=y.value,v=w+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let E=T[v],L=!1;for(let U=0;U<S.length;U++)f(S[U],E,U)===!0&&(L=!0);return L}return f(S,T,v)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let T=w[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,M=0,T=16;for(let v=0,E=w.length;v<E;v++){let L=Array.isArray(w[v])?w[v]:[w[v]];for(let U=0,F=L.length;U<F;U++){let V=L[U],C=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(w[v])||Array.isArray(V.value),z=M;for(let W=0,k=C.length;W<k;W++){let G=C[W],Z=_(G,D),ct=M%T,dt=ct%Z.boundary,Dt=ct+dt;M+=dt,Dt!==0&&T-Dt<Z.storage&&(M+=T-Dt),W===0&&(z=M),M+=Z.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((M-z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=z}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function _(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function VM(){return ki===null&&(ki=new Mi(HM,16,16,Os,on),ki.name="DFG_LUT",ki.minFilter=je,ki.magFilter=je,ki.wrapS=Di,ki.wrapT=Di,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var lh=class{constructor(t={}){let{canvas:e=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,p=new Set([El,Sl,wl]),m=new Set([Wn,ti,ho,dr,bl,Ml]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,F=!1,V=null,C=null,D=null,z=null;this._outputColorSpace=Jn;let J=0,W=0,k=null,G=-1,Z=null,ct=new Qt,dt=new Qt,Dt=null,tt=new Yt(0),ht=0,_t=e.width,Ct=e.height,Mt=1,It=null,pe=null,kt=new Qt(0,0,_t,Ct),oe=new Qt(0,0,_t,Ct),be=!1,se=new Is,Ue=new jc,Se=!1,Wt=!1,de=new Kt,me=new O,ee=new Qt,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function We(){return k===null?Mt:1}let Y=n;function bn(A,X){return e.getContext(A,X)}let _e,Te,wt,ke,Ot,B,b,x,R,P,N,H,j,q,K,rt,lt,I,$,ot,pt,mt,gt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),Y===null){let X="webgl2";if(Y=bn(X,A),Y===null)throw bn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Gt("WebGLRenderer: "+A.message),A}function Ft(){_e=new Q1(Y),_e.init(),pt=new UM(Y,_e),Te=new V1(Y,_e,t,pt),wt=new DM(Y,_e),Te.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),D=Y.createFramebuffer(),z=Y.createFramebuffer(),ke=new nb(Y),Ot=new _M,B=new NM(Y,_e,wt,Ot,Te,pt,ke),b=new j1(U),x=new e_(Y),mt=new k1(Y,x),R=new tb(Y,x,ke,mt),P=new sb(Y,R,x,mt,ke),I=new ib(Y,Te,B),K=new G1(Ot),N=new vM(U,b,_e,Te,mt,K),H=new zM(U,Ot),j=new bM,q=new AM(_e),lt=new z1(U,b,wt,P,g,c),rt=new PM(U,P,Te),gt=new kM(Y,ke,Te,wt),$=new H1(Y,_e,ke),ot=new eb(Y,_e,ke),ke.programs=N.programs,U.capabilities=Te,U.extensions=_e,U.properties=Ot,U.renderLists=j,U.shadowMap=rt,U.state=wt,U.info=ke}_!==Wn&&(L=new ob(_,e.width,e.height,a,s,r));let ut=new Ud(U,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let A=_e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(A){A===void 0||A===Mt||(Mt=A,this.setSize(_t,Ct,!1))},this.getSize=function(A){return A.set(_t,Ct)},this.setSize=function(A,X,st=!0){if(ut.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,Ct=X,e.width=Math.floor(A*Mt),e.height=Math.floor(X*Mt),st===!0&&(e.style.width=A+"px",e.style.height=X+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(_t*Mt,Ct*Mt).floor()},this.setDrawingBufferSize=function(A,X,st){_t=A,Ct=X,Mt=st,e.width=Math.floor(A*st),e.height=Math.floor(X*st),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(_===Wn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,X,st,et){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,X,st,et),wt.viewport(ct.copy(kt).multiplyScalar(We()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,X,st,et){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,X,st,et),wt.scissor(dt.copy(oe).multiplyScalar(We()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){wt.setScissorTest(be=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,st=!0){let et=0;if(A){let nt=!1;if(k!==null){let St=k.texture.format;nt=p.has(St)}if(nt){let St=k.texture.type,Lt=m.has(St),Et=lt.getClearColor(),Rt=lt.getClearAlpha(),Ht=Et.r,Xt=Et.g,ce=Et.b;Lt?(y[0]=Ht,y[1]=Xt,y[2]=ce,y[3]=Rt,Y.clearBufferuiv(Y.COLOR,0,y)):(w[0]=Ht,w[1]=Xt,w[2]=ce,w[3]=Rt,Y.clearBufferiv(Y.COLOR,0,w))}else et|=Y.COLOR_BUFFER_BIT}X&&(et|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),lt.dispose(),j.dispose(),q.dispose(),B.dispose(),Ot.dispose(),b.dispose(),P.dispose(),R.dispose(),mt.dispose(),gt.dispose(),N.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",cp),ut.removeEventListener("sessionend",lp),Ys.stop()};function $t(A){A.preventDefault(),Jo("WebGLRenderer: Context Lost."),F=!0}function Bt(){Jo("WebGLRenderer: Context Restored."),F=!1;let A=ke.autoReset,X=rt.enabled,st=rt.autoUpdate,et=rt.needsUpdate,nt=rt.type;Ft(),ke.autoReset=A,rt.enabled=X,rt.autoUpdate=st,rt.needsUpdate=et,rt.type=nt}function Tt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let X=A.target;X.removeEventListener("dispose",ne),tn(X)}function tn(A){pi(A),Ot.remove(A)}function pi(A){let X=Ot.get(A).programs;X!==void 0&&(X.forEach(function(st){N.releaseProgram(st)}),(A.isShaderMaterial||A.isNodeMaterial)&&N.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,st,et,nt,St){X===null&&(X=yn);let Lt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Et=Ox(A,X,st,et,nt);wt.setMaterial(et,Lt);let Rt=st.index,Ht=1;if(et.wireframe===!0){if(Rt=R.getWireframeAttribute(st),Rt===void 0)return;Ht=2}let Xt=st.drawRange,ce=st.attributes.position,Ut=Xt.start*Ht,ae=(Xt.start+Xt.count)*Ht;St!==null&&(Ut=Math.max(Ut,St.start*Ht),ae=Math.min(ae,(St.start+St.count)*Ht)),Rt!==null?(Ut=Math.max(Ut,0),ae=Math.min(ae,Rt.count)):ce!=null&&(Ut=Math.max(Ut,0),ae=Math.min(ae,ce.count));let qe=ae-Ut;if(qe<0||qe===1/0)return;mt.setup(nt,et,Et,st,Rt);let Ie,Ae=$;if(Rt!==null&&(Ie=x.get(Rt),Ae=ot,Ae.setIndex(Ie)),nt.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*We()),Ae.setMode(Y.LINES)):Ae.setMode(Y.TRIANGLES);else if(nt.isLine){let Mn=et.linewidth;Mn===void 0&&(Mn=1),wt.setLineWidth(Mn*We()),nt.isLineSegments?Ae.setMode(Y.LINES):nt.isLineLoop?Ae.setMode(Y.LINE_LOOP):Ae.setMode(Y.LINE_STRIP)}else nt.isPoints?Ae.setMode(Y.POINTS):nt.isSprite&&Ae.setMode(Y.TRIANGLES);if(nt.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ae.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Mn=nt._multiDrawStarts,Pt=nt._multiDrawCounts,Un=nt._multiDrawCount,ye=Rt?x.get(Rt).bytesPerElement:1,$s=Ot.get(et).currentProgram.getUniforms();for(let wn=0;wn<Un;wn++)$s.setValue(Y,"_gl_DrawID",wn),Ae.render(Mn[wn]/ye,Pt[wn])}else if(nt.isInstancedMesh)Ae.renderInstances(Ut,qe,nt.count);else if(st.isInstancedBufferGeometry){let Mn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Pt=Math.min(st.instanceCount,Mn);Ae.renderInstances(Ut,qe,Pt)}else Ae.render(Ut,qe)};function ap(A,X,st,et){V!==null&&A.isNodeMaterial&&V.setObject(et,A),Se===!0&&K.setState(A,st,!1),A.transparent===!0&&A.side===Qe&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,Do(A,X,et),A.side=Us,A.needsUpdate=!0,Do(A,X,et),A.side=Qe):Do(A,X,et)}this.compile=function(A,X,st=null){st===null&&(st=A),V!==null&&V.renderStart(A,X,st),S=q.get(st),S.init(X),E.push(S),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),A!==st&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Wt=this.localClippingEnabled,Se=K.init(this.clippingPlanes,Wt),Se===!0&&K.setGlobalState(this.clippingPlanes,X),V!==null&&rt.render(S.state.shadowsArray,st,X);let et=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let St=nt.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let Et=St[Lt];ap(Et,st,X,nt),et.add(Et)}else ap(St,st,X,nt),et.add(St)}),S=E.pop(),V!==null&&V.renderEnd(),et},this.compileAsync=function(A,X,st=null){let et=this.compile(A,X,st);return new Promise(nt=>{function St(){if(et.forEach(function(Lt){let Rt=Ot.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&et.delete(Lt)}),et.size===0){nt(A);return}setTimeout(St,10)}_e.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let su=null;function Ux(A){su&&su(A)}function cp(){Ys.stop()}function lp(){Ys.start()}let Ys=new hm;Ys.setAnimationLoop(Ux),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(A){su=A,ut.setAnimationLoop(A),A===null?Ys.stop():Ys.start()},ut.addEventListener("sessionstart",cp),ut.addEventListener("sessionend",lp),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(A,X);let st=ut.enabled===!0&&ut.isPresenting===!0,et=L!==null&&(k===null||st)&&L.begin(U,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,X,k),S=q.get(A,E.length),S.init(X),S.state.textureUnits=B.getTextureUnits(),E.push(S),de.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ue.setFromArrayCamera(X):se.setFromProjectionMatrix(de,ai,X.reversedDepth),Wt=this.localClippingEnabled,Se=K.init(this.clippingPlanes,Wt),T=j.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=U.xr.getDepthSensingMesh();Lt!==null&&ru(Lt,X,-1/0,U.sortObjects)}ru(A,X,0,U.sortObjects),T.finish(),V!==null&&V.updateLights(S.state.lightsArray),U.sortObjects===!0&&T.sort(It,pe),Vn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Vn&&lt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Se===!0&&K.beginShadows();let nt=S.state.shadowsArray;if(rt.render(nt,A,X),Se===!0&&K.endShadows(),(et&&L.hasRenderPass())===!1){let Lt=T.opaque,Et=T.transmissive;if(S.setupLights(),X.isArrayCamera){let Rt=X.cameras;if(Et.length>0)for(let Ht=0,Xt=Rt.length;Ht<Xt;Ht++){let ce=Rt[Ht];up(Lt,Et,A,ce)}Vn&&lt.render(A);for(let Ht=0,Xt=Rt.length;Ht<Xt;Ht++){let ce=Rt[Ht];hp(T,A,ce,ce.viewport)}}else Et.length>0&&up(Lt,Et,A,X),Vn&&lt.render(A),hp(T,A,X)}k!==null&&W===0&&(B.updateMultisampleRenderTarget(k),B.updateRenderTargetMipmap(k)),et&&L.end(U),A.isScene===!0&&A.onAfterRender(U,A,X),mt.resetDefaultState(),G=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],B.setTextureUnits(S.state.textureUnits),Se===!0&&K.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,V!==null&&V.renderEnd()};function ru(A,X,st,et){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Lt=X.isArrayCamera?Ue:se;if(!A.frustumCulled||A.intersectsFrustum(Lt)){et&&ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let Et=P.update(A),Rt=A.material;Rt.visible&&T.push(A,Et,Rt,st,ee.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=X.isArrayCamera?Ue:se;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let Et=P.update(A),Rt=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ee.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ee.copy(Et.boundingSphere.center)),ee.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Rt)){let Ht=Et.groups;for(let Xt=0,ce=Ht.length;Xt<ce;Xt++){let Ut=Ht[Xt],ae=Rt[Ut.materialIndex];ae&&ae.visible&&T.push(A,Et,ae,st,ee.z,Ut,X)}}else Rt.visible&&T.push(A,Et,Rt,st,ee.z,null,X)}}}let St=A.children;for(let Lt=0,Et=St.length;Lt<Et;Lt++)ru(St[Lt],X,st,et)}function hp(A,X,st,et){let{opaque:nt,transmissive:St,transparent:Lt}=A;S.setupLightsView(st),Se===!0&&K.setGlobalState(U.clippingPlanes,st),et&&wt.viewport(ct.copy(et)),nt.length>0&&cc(nt,X,st),St.length>0&&cc(St,X,st),Lt.length>0&&cc(Lt,X,st),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function up(A,X,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let Ut=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new Xe(1,1,{generateMipmaps:!0,type:Ut?on:Wn,minFilter:Gn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let St=S.state.transmissionRenderTarget[et.id],Lt=et.viewport||ct;St.setSize(Lt.z*U.transmissionResolutionScale,Lt.w*U.transmissionResolutionScale);let Et=U.getRenderTarget(),Rt=U.getActiveCubeFace(),Ht=U.getActiveMipmapLevel();U.setRenderTarget(St),U.getClearColor(tt),ht=U.getClearAlpha(),ht<1&&U.setClearColor(16777215,.5),U.clear(),Vn&&lt.render(st);let Xt=U.toneMapping;U.toneMapping=Fi;let ce=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),Se===!0&&K.setGlobalState(U.clippingPlanes,et),cc(A,st,et),B.updateMultisampleRenderTarget(St),B.updateRenderTargetMipmap(St),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ae=0,qe=X.length;ae<qe;ae++){let Ie=X[ae],{object:Ae,geometry:Mn,material:Pt,group:Un}=Ie;if(Pt.side===Qe&&Ae.layers.test(et.layers)){let ye=Pt.side;Pt.side=mn,Pt.needsUpdate=!0,dp(Ae,st,et,Mn,Pt,Un),Pt.side=ye,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(B.updateMultisampleRenderTarget(St),B.updateRenderTargetMipmap(St))}U.setRenderTarget(Et,Rt,Ht),U.setClearColor(tt,ht),ce!==void 0&&(et.viewport=ce),U.toneMapping=Xt}function cc(A,X,st){let et=X.isScene===!0?X.overrideMaterial:null;for(let nt=0,St=A.length;nt<St;nt++){let Lt=A[nt],{object:Et,geometry:Rt,group:Ht}=Lt,Xt=Lt.material;Xt.allowOverride===!0&&et!==null&&(Xt=et),Et.layers.test(st.layers)&&dp(Et,X,st,Rt,Xt,Ht)}}function dp(A,X,st,et,nt,St){V!==null&&nt.isNodeMaterial&&V.setObject(A,nt),A.onBeforeRender(U,X,st,et,nt,St),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(U,X,st,et,A,St),nt.transparent===!0&&nt.side===Qe&&nt.forceSinglePass===!1?(nt.side=mn,nt.needsUpdate=!0,U.renderBufferDirect(st,X,et,nt,A,St),nt.side=Us,nt.needsUpdate=!0,U.renderBufferDirect(st,X,et,nt,A,St),nt.side=Qe):U.renderBufferDirect(st,X,et,nt,A,St),A.onAfterRender(U,X,st,et,nt,St)}function fp(A){let X=0;for(let st of A)st.texture!==null&&X++;return X}function Do(A,X,st){X.isScene!==!0&&(X=yn);let et=Ot.get(A),nt=S.state.lights,St=S.state.shadowsArray,Lt=nt.state.version,Et=N.getParameters(A,nt.state,St,X,st,S.state.lightProbeGridArray),Rt=N.getProgramCacheKey(Et),Ht=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=b.get(A.envMap||et.environment,Xt),et.envMapRotation=et.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",ne),Ht=new Map,et.programs=Ht,et.programVariants=new Map);let ce=Ht.get(Rt);if(ce!==void 0){if(et.currentProgram===ce&&et.lightsStateVersion===Lt)return mp(A,Et),ce}else Et.uniforms=N.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,st,Et),A.onBeforeCompile(Et,U),ce=N.acquireProgram(Et,Rt),Ht.set(Rt,ce),et.uniforms=Et.uniforms;let Ut=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=K.uniform),mp(A,Et),et.needsLights=zx(A),et.lightsStateVersion=Lt,et.needsLights&&(Ut.ambientLightColor.value=nt.state.ambient,Ut.sunLights.value=nt.state.sun,Ut.sunLightShadows.value=nt.state.sunShadow,Ut.directionalLights.value=nt.state.directional,Ut.directionalLightShadows.value=nt.state.directionalShadow,Ut.spotLights.value=nt.state.spot,Ut.spotLightShadows.value=nt.state.spotShadow,Ut.rectAreaLights.value=nt.state.rectArea,Ut.ltc_1.value=nt.state.rectAreaLTC1,Ut.ltc_2.value=nt.state.rectAreaLTC2,Ut.pointLights.value=nt.state.point,Ut.pointLightShadows.value=nt.state.pointShadow,Ut.hemisphereLights.value=nt.state.hemi,Ut.sunShadowMatrix.value=nt.state.sunShadowMatrix,Ut.sunShadowCascade.value=nt.state.sunShadowCascade,Ut.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ut.spotLightMatrix.value=nt.state.spotLightMatrix,Ut.spotLightMap.value=nt.state.spotLightMap,Ut.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=fp(S.state.lightProbeGridArray),et.currentProgram=ce,et.uniformsList=null,ce}function Bx(A,X,st,et,nt){let St=Ot.get(A),Lt=St.currentProgram.id+","+et+","+nt,Et=St.programVariants.get(Lt);return Et===void 0?(Et=Do(A,X,st),St.programVariants.set(Lt,Et)):(St.currentProgram=Et,St.uniformsList=null,St.outputColorSpace=et,St.toneMapping=nt),Et}function pp(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=uo.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function mp(A,X){let st=Ot.get(A);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Ox(A,X,st,et,nt){X.isScene!==!0&&(X=yn),B.resetTextureUnits();let St=X.fog,Lt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,Et=k===null?U.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:le.workingColorSpace,Rt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Ht=b.get(et.envMap||Lt,Rt),Xt=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ce=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ut=!!st.morphAttributes.position,ae=!!st.morphAttributes.normal,qe=!!st.morphAttributes.color,Ie=Fi;et.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ie=U.toneMapping);let Ae=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Mn=Ae!==void 0?Ae.length:0,Pt=Ot.get(et),Un=S.state.lights;if(Se===!0&&(Wt===!0||A!==Z)){let Pe=A===Z&&et.id===G;K.setState(et,A,Pe)}let ye=!1,$s=!1;et.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Un.state.version||nt.isBatchedMesh&&Pt.batching===!1||!nt.isBatchedMesh&&Pt.batching===!0||nt.isBatchedMesh&&Pt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Pt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Pt.instancing===!1||!nt.isInstancedMesh&&Pt.instancing===!0||nt.isSkinnedMesh&&Pt.skinning===!1||!nt.isSkinnedMesh&&Pt.skinning===!0||nt.isInstancedMesh&&Pt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Pt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Pt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Pt.instancingMorph===!1&&nt.morphTexture!==null||Pt.envMap!==Ht||et.fog===!0&&Pt.fog!==St||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==ce||Pt.morphTargets!==Ut||Pt.morphNormals!==ae||Pt.morphColors!==qe||Pt.morphTargetsCount!==Mn||Pt.numLightProbeGrids!==fp(S.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==Et||Pt.toneMapping!==Ie)&&($s=!0):(ye=!0,Pt.__version=et.version);let wn=Pt.currentProgram;(ye===!0||$s===!0)&&(wn=$s===!0?Bx(et,X,nt,Et,Ie):Do(et,X,nt),V&&et.isNodeMaterial&&V.onUpdateProgram(et,wn,Pt));let lc=!1,Ss=!1,Zs=!1,ge=wn.getUniforms(),un=Pt.uniforms;if(wt.useProgram(wn.program)&&(lc=!0,Ss=!0,Zs=!0),et.id!==G&&(G=et.id,Ss=!0),lc||Z!==A){wt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(Y,"projectionMatrix",A.projectionMatrix),ge.setValue(Y,"viewMatrix",A.matrixWorldInverse);let sn=ge.map.cameraPosition;sn!==void 0&&sn.setValue(Y,me.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&ge.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ge.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Ss=!0,Zs=!0)}if(Pt.needsLights&&(Un.state.sunShadowMap.length>0&&ge.setValue(Y,"sunShadowMap",Un.state.sunShadowMap,B),Un.state.directionalShadowMap.length>0&&ge.setValue(Y,"directionalShadowMap",Un.state.directionalShadowMap,B),Un.state.spotShadowMap.length>0&&ge.setValue(Y,"spotShadowMap",Un.state.spotShadowMap,B),Un.state.pointShadowMap.length>0&&ge.setValue(Y,"pointShadowMap",Un.state.pointShadowMap,B)),nt.isSkinnedMesh){ge.setOptional(Y,nt,"bindMatrix"),ge.setOptional(Y,nt,"bindMatrixInverse");let Pe=nt.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ge.setValue(Y,"boneTexture",Pe.boneTexture,B))}nt.isBatchedMesh&&(ge.setOptional(Y,nt,"batchingTexture"),ge.setValue(Y,"batchingTexture",nt._matricesTexture,B),ge.setOptional(Y,nt,"batchingIdTexture"),ge.setValue(Y,"batchingIdTexture",nt._indirectTexture,B),ge.setOptional(Y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ge.setValue(Y,"batchingColorTexture",nt._colorsTexture,B));let mi=st.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&I.update(nt,st,wn),(Ss||Pt.receiveShadow!==nt.receiveShadow)&&(Pt.receiveShadow=nt.receiveShadow,ge.setValue(Y,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(un.envMapIntensity.value=X.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=VM()),Ss){if(ge.setValue(Y,"toneMappingExposure",U.toneMappingExposure),Pt.needsLights&&Fx(un,Zs),St&&et.fog===!0&&H.refreshFogUniforms(un,St),H.refreshMaterialUniforms(un,et,Mt,Ct,S.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Pe=M,sn=0;for(let Ii of S.state.lightProbeGridArray)Ii.texture!==null&&(Pe.textures[sn]=Ii.texture,Pe.min[sn]=Ii.boundingBox.min,Pe.max[sn]=Ii.boundingBox.max,Pe.resolution[sn]=Ii.resolution,Pe.intensity[sn]=Ii.intensity,sn++);for(let Ii in Pe)Pe[Ii].length=sn;un.probesSH.value=Pe.textures,un.probesMin.value=Pe.min,un.probesMax.value=Pe.max,un.probesResolution.value=Pe.resolution,un.probesIntensity.value=Pe.intensity}uo.upload(Y,pp(Pt),un,B)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(uo.upload(Y,pp(Pt),un,B),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ge.setValue(Y,"center",nt.center),ge.setValue(Y,"modelViewMatrix",nt.modelViewMatrix),ge.setValue(Y,"normalMatrix",nt.normalMatrix),ge.setValue(Y,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Pe=et.uniformsGroups;for(let sn=0,Ii=Pe.length;sn<Ii;sn++){let xp=Pe[sn];gt.update(xp,wn),gt.bind(xp,wn)}}return wn}function Fx(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function zx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,X,st){let et=Ot.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=X,Ot.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let st=Ot.get(A);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,st=0){k=A,J=X,W=st;let et=null,nt=!1,St=!1;if(A){let Et=Ot.get(A);if(Et.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(Y.FRAMEBUFFER,Et.__webglFramebuffer),ct.copy(A.viewport),dt.copy(A.scissor),Dt=A.scissorTest,wt.viewport(ct),wt.scissor(dt),wt.setScissorTest(Dt),G=-1;return}else if(Et.__webglFramebuffer===void 0)B.setupRenderTarget(A);else if(Et.__hasExternalTextures)B.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(Et.__boundDepthTexture!==Xt){if(Xt!==null&&Ot.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(St=!0);let Ht=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[X])?et=Ht[X][st]:et=Ht[X],nt=!0):A.samples>0&&B.useMultisampledRTT(A)===!1?et=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?et=Ht[st]:et=Ht,ct.copy(A.viewport),dt.copy(A.scissor),Dt=A.scissorTest}else ct.copy(kt).multiplyScalar(Mt).round(),dt.copy(oe).multiplyScalar(Mt).round(),Dt=be;if(st!==0&&(et=C),wt.bindFramebuffer(Y.FRAMEBUFFER,et)&&wt.drawBuffers(A,et),wt.viewport(ct),wt.scissor(dt),wt.setScissorTest(Dt),nt){let Et=Ot.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Et.__webglTexture,st)}else if(St){let Et=X;for(let Rt=0;Rt<A.textures.length;Rt++){let Ht=Ot.get(A.textures[Rt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Rt,Ht.__webglTexture,st,Et)}}else if(A!==null&&st!==0){let Et=Ot.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Et.__webglTexture,st)}G=-1};function gp(A){let X=Ot.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Te.textureFormatReadable(A.format),X.__typeReadable=Te.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,st,et,nt,St,Lt,Et=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ht=wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Rt);try{let Xt=A.textures[Et],ce=Xt.format,Ut=Xt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ae=gp(Xt);if(ae.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-et&&st>=0&&st<=A.height-nt&&Y.readPixels(X,st,et,nt,pt.convert(ce),pt.convert(Ut),St)}finally{wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,X,st,et,nt,St,Lt,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(X>=0&&X<=A.width-et&&st>=0&&st<=A.height-nt){let Ht=wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Rt);let Xt=A.textures[Et],ce=Xt.format,Ut=Xt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ae=gp(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,qe),Y.bufferData(Y.PIXEL_PACK_BUFFER,St.byteLength,Y.STREAM_READ),Y.readPixels(X,st,et,nt,pt.convert(ce),pt.convert(Ut),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ht);let Ie=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await O0(Y,Ie,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,qe),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,St),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(qe),Y.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,st=0){let et=Math.pow(2,-st),nt=Math.floor(A.image.width*et),St=Math.floor(A.image.height*et),Lt=X!==null?X.x:0,Et=X!==null?X.y:0;B.setTexture2D(A,0),wt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,Lt,Et,nt,St),wt.unbindTexture()},this.copyTextureToTexture=function(A,X,st=null,et=null,nt=0,St=0){let Lt,Et,Rt,Ht,Xt,ce,Ut,ae,qe,Ie=A.isCompressedTexture?A.mipmaps[St]:A.image;if(st!==null)Lt=st.max.x-st.min.x,Et=st.max.y-st.min.y,Rt=st.isBox3?st.max.z-st.min.z:1,Ht=st.min.x,Xt=st.min.y,ce=st.isBox3?st.min.z:0;else{let ge=Math.pow(2,-nt);Lt=Math.floor(A.width*ge),Et=Math.floor(A.height*ge),A.isDataArrayTexture?Rt=Ie.depth:A.isData3DTexture?Rt=Math.floor(Ie.depth*ge):Rt=1,Ht=0,Xt=0,ce=0}et!==null?(Ut=et.x,ae=et.y,qe=et.z):(Ut=0,ae=0,qe=0);let Ae=pt.convert(X.format),Mn=pt.convert(X.type),Pt;X.isData3DTexture?(B.setTexture3D(X,0),Pt=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(B.setTexture2DArray(X,0),Pt=Y.TEXTURE_2D_ARRAY):(B.setTexture2D(X,0),Pt=Y.TEXTURE_2D),wt.activeTexture(Y.TEXTURE0),wt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),wt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),wt.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let Un=wt.getParameter(Y.UNPACK_ROW_LENGTH),ye=wt.getParameter(Y.UNPACK_IMAGE_HEIGHT),$s=wt.getParameter(Y.UNPACK_SKIP_PIXELS),wn=wt.getParameter(Y.UNPACK_SKIP_ROWS),lc=wt.getParameter(Y.UNPACK_SKIP_IMAGES);wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ie.width),wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie.height),wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ht),wt.pixelStorei(Y.UNPACK_SKIP_ROWS,Xt),wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ce);let Ss=A.isDataArrayTexture||A.isData3DTexture,Zs=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let ge=Ot.get(A),un=Ot.get(X),mi=Ot.get(ge.__renderTarget),Pe=Ot.get(un.__renderTarget);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,mi.__webglFramebuffer),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let sn=0;sn<Rt;sn++)Ss&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,nt,ce+sn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get(X).__webglTexture,St,qe+sn)),Y.blitFramebuffer(Ht,Xt,Ht+Lt,Xt+Et,Ut,ae,Ut+Lt,ae+Et,Y.DEPTH_BUFFER_BIT,Y.NEAREST);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||Ot.has(A)){let ge=Ot.get(A),un=Ot.get(X);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,D),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let mi=0;mi<Rt;mi++)Ss?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ge.__webglTexture,nt,ce+mi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ge.__webglTexture,nt),Zs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,un.__webglTexture,St,qe+mi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,un.__webglTexture,St),nt!==0?Y.blitFramebuffer(Ht,Xt,Ht+Lt,Xt+Et,Ut,ae,Ut+Lt,ae+Et,Y.COLOR_BUFFER_BIT,Y.NEAREST):Zs?Y.copyTexSubImage3D(Pt,St,Ut,ae,qe+mi,Ht,Xt,Lt,Et):Y.copyTexSubImage2D(Pt,St,Ut,ae,Ht,Xt,Lt,Et);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Zs?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Pt,St,Ut,ae,qe,Lt,Et,Rt,Ae,Mn,Ie.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Pt,St,Ut,ae,qe,Ie.width,Ie.height,Rt,Ae,Ie.data):Y.texSubImage3D(Pt,St,Ut,ae,qe,Lt,Et,Rt,Ae,Mn,Ie):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,St,Ut,ae,Lt,Et,Ae,Mn,Ie.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,St,Ut,ae,Ie.width,Ie.height,Ae,Ie.data):Y.texSubImage2D(Y.TEXTURE_2D,St,Ut,ae,Lt,Et,Ae,Mn,Ie);wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Un),wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ye),wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,$s),wt.pixelStorei(Y.UNPACK_SKIP_ROWS,wn),wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,lc),St===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Pt),wt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&B.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?B.setTextureCube(A,0):A.isData3DTexture?B.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?B.setTexture2DArray(A,0):B.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){J=0,W=0,k=null,wt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Re=matchMedia("(prefers-reduced-motion: reduce)").matches,Ne=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Oe=(i,t,e)=>i+(t-i)*e,gn=i=>(i=Ne(i))*i*(3-2*i),Ye=i=>(i=Ne(i))*i*i*(i*(i*6-15)+10),dh=i=>1-(1-Ne(i))**3,bm=(i,t=1.5)=>1+(t+1)*(Ne(i)-1)**3+t*(Ne(i)-1)**2,pr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function GM(){Bd>=3||(location.replace(`#gently-${Bd+1}`),location.reload())}function Mm({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Bd),o=[],a=!1,c,l=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(y,w=()=>{}){return new Promise(M=>o.push({t:0,seconds:y,fn:w,done:M}))},wait:y=>d.during(y),until(y,w=1/0){return new Promise(M=>o.push({t:0,seconds:w,test:y,done:M}))},async run(y,w=1/30){for(let M=0;M<y;M+=w){_(w);for(let T=0;T<4;T++)await null}t(w)},sharpen(y=2){a=!0,r=y,f()},async start(y){f(),addEventListener("resize",f),addEventListener("webglcontextlost",GM,{capture:!0});for(let w of["pointerdown","pointermove","keydown","wheel"])addEventListener(w,M=>(w!=="pointermove"||M.buttons||M.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});y&&await g(y),requestAnimationFrame(m)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}async function g(y){let{render:w,debug:M}=y;M.checkShaderErrors=!1,y.render=(S,v)=>y.compile(S,v);try{t(0)}finally{y.render=w,y.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!y.info.programs.every(S=>S.isReady());)await new Promise(S=>setTimeout(S,30))}function _(y){d.time+=y,d.idle+=y;let w=o;o=[];for(let M of w){if(M.t+=y,M.test){let T=!!M.test();T||M.t>=M.seconds?M.done(T):o.push(M);continue}M.fn(M.seconds>0?Ne(M.t/M.seconds):1,M.t),M.t>=M.seconds?M.done():o.push(M)}i(y,d.time)}function p(y){if(a||y>.4||(h+=y,l.push(y)<30&&(l.length<9||h<.8)))return;let w=l.sort((M,T)=>M-T)[l.length>>1];l=[],h=0,u&&w>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):w>.026&&r>s?(u={ratio:r,usual:w},r=Math.max(s,r*Ne(Math.sqrt(.018/w),.5,.85)),f()):u=void 0}function m(y){let w=c===void 0?0:(y-c)/1e3;c=y,w>0&&p(w);let M=Math.ceil(Math.min(.4,w)/.05)||1;for(let T=0;T<M;T++)_(Math.min(.4,w)/M);t(Math.min(.05,w)),requestAnimationFrame(m)}return d}var Pa=Object.assign(document.createElement("div"),{id:"together-night"}),fh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Pa,fh);var Vi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Od=document.querySelector("#together-wait");function WM(){let i=Od;Od=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ps={...Vi(),light:0,turn:0};function Gi(i){ps={...ps,...i},fh.style.transform=`translate(${ps.x}px, ${ps.y}px) rotate(${ps.turn}rad) scale(${Math.max(1e-4,ps.size/86)})`,fh.style.opacity=ps.light,fh.style.visibility=ps.light>.003?"visible":"hidden",Od&&ps.light>.97&&WM()}Gi({});var wm=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:Oe(i.x,t.x,e)+s*(t.y-i.y)*.35,y:Oe(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function Sm(i,{to:t=Vi,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>Gi({...Vi(),light:a,turn:0,size:Vi().size*Oe(.86,1,Ye(a))})),await i.during(e,a=>Gi({...Vi(),light:1,size:Vi().size*(1+Math.sin(a*Math.PI)*(Re?0:.05))})),await i.during(Re?.9:n,a=>{let c=Ye(a);Gi({...wm(Vi(),o(),Re?a<.5?0:1:c,s),light:Re?Math.abs(a*2-1):1,turn:Re?0:c*Math.PI*.5}),Pa.style.opacity=1-Ye(Ne((a-.25)/.75))}),Pa.style.opacity=0,r||await i.during(.5,a=>Gi({...o(),light:1-a}))}async function Em(i,{from:t=Vi,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>Gi({...s,light:Ye(r),turn:0})),await i.during(Re?1:e,r=>{let o=Ye(r);Gi({...wm(s,Vi(),Re?r<.5?0:1:o,n),light:Re?Math.abs(r*2-1):1,turn:Re?0:o*Math.PI*.5}),Pa.style.opacity=Ye(Ne(r/.8))}),Gi({...Vi(),light:1,turn:0}),Pa.style.opacity=1}var Tm=[62,69,71,66],qM=[67,69,64,62],kd=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],XM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ms=i=>440*2**((i-69)/12),Rm=1.8,zd=.55,Nt,gh,ph,Ua,Ba,mo,Na=!1,Cm=[],Si={chord:"alone",loud:0,open:500},Fd=new Map,Fe=(i,t)=>{let e=new GainNode(Nt,{gain:i});return t&&e.connect(t),e};function YM(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(Nt,{curve:t});return e.connect(i),Fe(.5,e)}function $M(){Nt=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Nt,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(YM(Nt.destination)),gh=Fe(Na?0:Rm,i),ph=Fe(zd,gh),Ua=Fe(1,ph);let t=Math.floor(Nt.sampleRate*4.6),e=Nt.createBuffer(2,t,Nt.sampleRate);mo=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let n=mo.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=e.getChannelData(r),a=0;for(let c=0;c<t;c++){let l=c/Nt.sampleRate;l<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-l*1.5)),o[c]=a*Math.exp(-l*1.35)*(1-c/t))}}let s=new ConvolverNode(Nt,{buffer:e});Ba=Fe(1,s),s.connect(Fe(.9,ph));for(let r=0;r<7;r++){let o=Fe(0,Ua);o.connect(Fe(.6,Ba));let a=new BiquadFilterNode(Nt,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let c=[-6,5].map((l,h)=>{let u=new OscillatorNode(Nt,{type:h?"triangle":"sawtooth",frequency:110,detune:l});return u.connect(Fe(h?.9:.42,a)),u.start(),u});Cm.push({loud:o,filter:a,tones:c})}mh(.05)}function mh(i){if(!Nt)return;let t=Array.isArray(Si.chord)?Si.chord:XM[Si.chord];Cm.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:Si.loud*.055/(1+n*.28),Nt.currentTime,i),e.filter.frequency.setTargetAtTime(Si.open,Nt.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(ms(s),Nt.currentTime,.35)})}function ZM(i,t){let e=`${i}:${t}`;if(Fd.has(e))return Fd.get(e);let n=Nt.sampleRate,s=Math.round(n/ms(i)),r=Nt.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let c=0;c<s;c++)o[c]=a+=(Math.random()*2-1-a)*(1-t);for(let c=s;c<o.length;c++)o[c]=(o[c-s]*.5+o[c-s+1>=0?c-s+1:0]*.5)*.9965;return Fd.set(e,r),r}var Am={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},JM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},KM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Da(i,t,e,n){let s=Fe(t),r=new StereoPannerNode(Nt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(Ua),r.connect(Fe(n,Ba)),s}var zt={wake(){Nt||$M(),Nt.state!=="running"&&!document.hidden&&Nt.resume()},get isAwake(){return!!Nt&&Nt.state==="running"},get inside(){return Nt?{audio:Nt,out:gh,dry:Ua,hall:Ba,noise:mo,gain:Fe}:void 0},toggle(){return Na=!Na,gh?.gain.setTargetAtTime(Na?0:Rm,Nt.currentTime,.08),!Na},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){Si={chord:i,loud:t,open:e},mh(n)},duck(i){ph?.gain.setTargetAtTime(i?zd*.35:zd,Nt.currentTime,i?.12:.6)},hush(i=.25){Si={...Si,loud:0},mh(i)},rest(){Si={...Si,loud:Si.loud*.35},mh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Nt||Nt.state!=="running")return;let c=Nt.currentTime+s;if(i in Am){let{partials:l,attack:h}=Am[i],u=Da(c,e,n,o);for(let[d,f,g]of l){let _=ms(t)*d;if(_>15e3)continue;let p=new OscillatorNode(Nt,{frequency:_}),m=Fe(0,u),y=g*Math.min(1.4,(440/ms(t))**.35);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(f,c+h),m.gain.exponentialRampToValueAtTime(1e-4,c+h+y),p.connect(m),p.start(c),p.stop(c+h+y+.05)}}else if(i==="pluck"||i==="paper"){let l=Da(c,e*1.5,n,o),h=new AudioBufferSourceNode(Nt,{buffer:ZM(t,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:JM[i],_=Da(c,e*(l?1.4:1),n,o),p=Fe(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+d),p.gain.setValueAtTime(1,c+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let m=new BiquadFilterNode(Nt,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[w,M,T]of KM[a])m.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:w,Q:T})).connect(Fe(M,p));else m.connect(p);p.connect(_);let y=c+r+1.4;for(let[w,M,T]of h){let S=new OscillatorNode(Nt,{type:w,frequency:ms(t)*M});if(S.connect(Fe(T,m)),f){let v=new OscillatorNode(Nt,{frequency:f}),E=Fe(0,S.detune);E.gain.setValueAtTime(0,c),E.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),v.connect(E),v.start(c),v.stop(y)}S.start(c),S.stop(y)}if(g){let w=new AudioBufferSourceNode(Nt,{buffer:mo,loop:!0});w.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:ms(t)*2,Q:4})).connect(Fe(g,p)),w.start(c),w.stop(y)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let c=n?[...Tm,...qM]:Tm,l=c.map((h,u)=>u*t+(u>=4?t*.5:0));return c.forEach((h,u)=>zt.note(i,h+s,{loud:e,pan:o,wet:a,late:r+l[u],long:u%4===3?t*2.2:t*1.05})),r+l.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:c="bandpass",wet:l=.35}={}){if(!Nt||Nt.state!=="running")return;let h=Nt.currentTime+r,u=Fe(0,Da(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+e);let d=new BiquadFilterNode(Nt,{type:c,frequency:i,Q:o});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(t,h+a+e);let f=new AudioBufferSourceNode(Nt,{buffer:mo,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!Nt||Nt.state!=="running")return;let s=Nt.currentTime+n,r=Fe(0,Da(s,Re?t*.5:t,0,.3)),o=new OscillatorNode(Nt,{frequency:ms(i)*2.4});o.frequency.setValueAtTime(ms(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(ms(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},c,l=()=>{if(c||!Nt)return;let h=new StereoPannerNode(Nt,{pan:o});h.connect(Ua),h.connect(Fe(r,Ba));let u=Fe(0,h),d=new BiquadFilterNode(Nt,{type:n,frequency:i,Q:e}),f=new AudioBufferSourceNode(Nt,{buffer:mo,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let g=new OscillatorNode(Nt,{frequency:s}),_=Fe(1,h);u.disconnect(),u.connect(_),g.connect(Fe(.45,_.gain)),g.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){a={...a,...h},l(),c&&(c.level.gain.setTargetAtTime(a.loud,Nt.currentTime,u),c.filter.frequency.setTargetAtTime(a.frequency,Nt.currentTime,u),c.side.pan.setTargetAtTime(a.pan,Nt.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>zt.wake(),{capture:!0});zt.wake();document.addEventListener("visibilitychange",()=>Nt&&void(document.hidden?Nt.suspend():Nt.resume()));function Im(i,t,e,n){let s=new Map,r,o=0,a=(u,d)=>{let f=`voice/${u}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let g=await fetch(f);if(!g.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await g.arrayBuffer())})().catch(g=>console.warn(g.message))),s.get(f)},c=()=>{r?.stop(),r=void 0};async function l(u){let d=++o;c();let f=await a(e.language,u);if(d!==o||!f||!t.isAwake)return;let{audio:g,out:_,gain:p}=t.inside;r=new AudioBufferSourceNode(g,{buffer:f}),r.connect(p(.55,_)),r.start(),t.duck(!0),r.onended=()=>d===o&&t.duck(!1)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(d=>{a(e.language,d)}),async tell(u,{at:d,rest:f=.25,fill:g,isShown:_=!0}={}){let p=n[e.language]?.[u];if(!p)throw new Error(`Nobody has spoken the line ${u}`);l(u),await(_?e.say(u,{seconds:p+f,at:d,fill:g}):i.wait(p+f))},steps(u,d){h.hidden=!1,h.replaceChildren(...u.map((f,g)=>{let _=Object.assign(document.createElement("li"),{textContent:e.of(f)});return g+1===d?_.setAttribute("aria-current","step"):g+1<d&&(_.className="done"),_})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,c(),t.duck(!1)}}}var Lm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},mr=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function Pm(i,t,e,n=()=>{}){let s=mr("p","together-line");s.setAttribute("aria-live","polite");let r=mr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Lm.en,...e.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},d=setInterval(()=>{!t.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),h=t.toggle(),u()};function f(_){let[p]=_.map(m=>m.slice(0,2).toLowerCase()).filter(m=>e[m]);o=p??"en",a={...Lm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",c&&(s.textContent=typeof a[c]=="function"?a[c](g.fill):a[c]),u(),n(o,a)}let g={fill:{},get language(){return o},of:_=>a[_],async say(_,{seconds:p,at:m="low",fill:y={}}={}){let w=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),w!==l))return;if(!(_ in a))throw new Error(`No line is called ${_}`);c=_,g.fill=y;let M=typeof a[_]=="function"?a[_](y):a[_];s.dataset.at=m,s.textContent=M,s.classList.add("shown");let T=p??Math.max(3.2,1.6+M.length*.062);T!==1/0&&(await i.wait(T),w===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:_,again:p=()=>location.reload()}={}){g.hush(),t.rest?.(),await Em(i,{from:_});let m=mr("div","together-end"),y=mr("button","together-ask",{type:"button",textContent:a.truth}),w=mr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),M=mr("dialog","together-truth"),T=mr("button","together-back",{type:"button",textContent:a.back}),S=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});M.append(S,...a.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),T),M.setAttribute("aria-label",a.truth),m.append(y,w),document.body.append(m,M),requestAnimationFrame(()=>m.classList.add("shown"));let v=!0;y.onclick=()=>{v=!1,M.showModal(),S.focus({preventScroll:!0}),M.scrollTop=0},T.onclick=()=>M.close(),M.oncancel=E=>E.stopPropagation(),M.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),M.close())),M.onclose=()=>v=!0,w.onclick=p,await i.wait(6.5),await i.until(()=>v),g.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),w.hidden=!1}};for(let _ of Object.values(e))_.truth_??=_.truth,delete _.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),g}var jM=[-1,1,-2,2,-3,3,-4,4,-5,5],Dm=[.32,.03,.01,0,0,0,0,0,0,0],QM=[.8,.24,.17,.07,.07,.035,.03,.018,.016,.012],Nm=(i,t)=>t?Nm(t,i%t):i;function xh(i){let t=5+i[0]%4;return[0,32].map((e,n)=>{let s=i.subarray(e,e+32),r=u=>s[u]/255,o=2+s[31]%3;for(;Nm(t,o)>1;)o++;let a=r(30)*Math.PI*2/t,c=[[1,0,o,0]];jM.forEach((u,d)=>{let f=Dm[d]+(QM[d]-Dm[d])*r(d*3),g=(s[d*3+1]*256+s[d*3+2])/65536*Math.PI*2;c.push([Math.cos(g)*f,Math.sin(g)*f,o+u*t,0])});let l=0;for(let u=0;u<720;u++)l=Math.max(l,Math.hypot(...Um(c,u/720*Math.PI*2)));let h=(n?.7:1)/l;return c.map(([u,d,f])=>[(u*Math.cos(a)-d*Math.sin(a))*h,(u*Math.sin(a)+d*Math.cos(a))*h,f,0])})}function Um(i,t){let[e,n]=[0,0];for(let[s,r,o]of i){let[a,c]=[Math.cos(o*t),Math.sin(o*t)];e+=s*a-r*c,n+=s*c+r*a}return[e,n]}function Bm(i,t,e,n,s,r,o){t.forEach((a,c)=>{i.beginPath();for(let l=0;l<=900;l++){let[h,u]=Um(a,l/900*Math.PI*2);i.lineTo(e+h*s,n-u*s)}i.closePath(),i.strokeStyle=r[c],i.lineWidth=o,i.lineJoin="round",i.stroke()})}var Rh={};Hx(Rh,{CLIP:()=>Cn,GLSL:()=>ln,LIGHTS:()=>gr,aim:()=>Ah,air:()=>Vm,camera:()=>fn,canvas:()=>zm,dice:()=>gs,draw:()=>jd,focus:()=>Gd,print:()=>ka,renderer:()=>Le,resize:()=>Kd,scene:()=>xn,shift:()=>Wd,touchWater:()=>rw,world:()=>$e});var vh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tw=new cs(-1,1,1,-1,0,1),Hd=class extends Ee{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},ew=new Hd,_h=class{constructor(t){this._mesh=new Jt(ew,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Om={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class i extends vh{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Xe(r,o,{type:on,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Xe(r,o,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Om;this.highPassUniforms=Ra.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ra.clone(yh.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:yh.vertexShader,fragmentShader:yh.fragmentShader,premultipliedAlpha:!0,blending:hs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new bi,this._fsQuad=new _h(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new xe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};go.BlurDirectionX=new xt(1,0);go.BlurDirectionY=new xt(0,1);var zm=document.querySelector("#water"),Le=new lh({canvas:zm,powerPreference:"high-performance",antialias:!1});Le.outputColorSpace=er;Le.autoClear=!1;Le.setClearColor(0,1);var xn=new nr,fn=new Ke(34,1,.08,1500),Fn=new Ke(34,1,.08,1500),gs=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},nw=(i,t)=>{let e=new Mi(i,t,t);return e.wrapS=e.wrapT=is,e.magFilter=je,e.minFilter=Gn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e},iw=(()=>{let t=gs(7),e=[0,1,2].map(()=>{let r=new Float32Array(65536);for(let c=6,l=1;c<=96;c*=2,l*=.5){let h=Float32Array.from({length:c*c},t);for(let u=0;u<256;u++)for(let d=0;d<256;d++){let[f,g]=[d/256*c,u/256*c],[_,p]=[Math.floor(f),Math.floor(g)],[m,y]=[f-_,g-p].map(M=>M*M*M*(M*(M*6-15)+10)),w=(M,T)=>h[T%c*c+M%c];r[u*256+d]+=l*((w(_,p)*(1-m)+w(_+1,p)*m)*(1-y)+(w(_,p+1)*(1-m)+w(_+1,p+1)*m)*y)}}let[o,a]=r.reduce(([c,l],h)=>[Math.min(c,h),Math.max(l,h)],[9,-9]);return r.map(c=>(c-o)/(a-o))}),n=new Uint8Array(256*256*4),s=e[2];for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=r*256+o,c=s[r*256+(o+1)%256]-s[r*256+(o+256-1)%256],l=s[(r+1)%256*256+o]-s[(r+256-1)%256*256+o];n.set([e[0][a]*255,e[1][a]*255,128+Aa.clamp(c*9,-1,1)*127,128+Aa.clamp(l*9,-1,1)*127],a*4)}return nw(n,256)})(),gr=5,Mh=8,$e={time:{value:0},noise:{value:iw},dusk:{value:1},lightAt:{value:Array.from({length:gr},()=>new O(0,-90,0))},lightIs:{value:Array.from({length:gr},()=>new O)},many:{value:0},isUnder:{value:0}},ln=`
uniform float time, dusk, many, isUnder;
uniform sampler2D noise;
uniform vec3 lightAt[${gr}], lightIs[${gr}];
float n2(vec2 p){ return texture2D(noise, p).r; }
float n3(vec2 p){ return texture2D(noise, p).g; }
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float sq(float x){ return x * x; }
float rim(vec3 n, vec3 v, float k){ return pow(clamp(1. - abs(dot(n, v)), 0., 1.), k); }
const vec2 WEST = vec2(-.30, -.954);
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  float side = max(dot(normalize(d.xz + 1e-5), WEST) * .5 + .5, 0.);
  float g = pow(side, 5.);
  vec3 c = mix(vec3(.098,.190,.292), vec3(.036,.098,.205), smoothstep(0., .16, y));
  c = mix(c, vec3(.0105,.038,.108), smoothstep(.07, .40, y));
  c = mix(c, vec3(.0035,.012,.046), smoothstep(.30, .90, y));
  c += g * (vec3(.40,.165,.085) * exp(-y * 17.) + vec3(.080,.032,.052) * exp(-y * 6.));
  return c * dusk + many * vec3(.050,.022,.008) * exp(-y * 4.);
}
vec3 mistAt(vec3 d){ return skyAt(vec3(d.x, .02, d.z)) * vec3(.52,.62,.70); }
/** The light of the evening and of the lanterns on something that is not paper. */
vec3 lit(vec3 p, vec3 n){
  vec3 c = mix(vec3(.010,.024,.042), vec3(.038,.082,.160), n.y * .5 + .5) * dusk;
  c += sq(max(dot(n.xz, WEST), 0.)) * vec3(.15,.075,.07) * dusk;
  c += many * vec3(.10,.045,.016) * (.6 + .4 * n.y);
  for (int i = 0; i < ${gr}; i++) {
    vec3 v = lightAt[i] - p; float d = dot(v, v);
    c += lightIs[i] * (.12 + .88 * max(dot(n, v / sqrt(d + .001)), 0.)) / (.25 + d);
  }
  return c;
}`,Cn="if (isUnder > .5 && at_.y < -.002) discard;",qd=new Jt(new rr(1200,48,32),new xe({side:mn,depthWrite:!1,uniforms:$e,vertexShader:"varying vec3 to_; void main(){ to_ = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 to_;
${ln}
float ridge(float a, float k){ return n2(vec2(a * k, k * .37)); }
void main(){
  vec3 d = normalize(to_);
  vec3 c = skyAt(d);
  float a = atan(d.x, -d.z);
  // Long thin clouds, lit from below by what is left of the day.
  float bank = n2(vec2(a * .16 + time * .0005, d.y * 1.7)) * .65 + n3(vec2(a * .55 - time * .0004, d.y * 6.)) * .35;
  float cloud = smoothstep(.50, .84, bank) * smoothstep(.015, .10, d.y) * (1. - smoothstep(.26, .62, d.y));
  float side = pow(max(dot(normalize(d.xz), WEST) * .5 + .5, 0.), 4.);
  c = mix(c, c * vec3(.62,.68,.80) + side * vec3(.26,.085,.075) * dusk * exp(-d.y * 6.), cloud * .85);
  // The first stars.
  vec3 s = d * 110.; vec3 cell = floor(s); float h = hash(cell.xy + cell.z * 17.3);
  if (h > .984 && d.y > .05) {
    vec3 o = fract(s) - .5 - (vec3(hash(cell.yz), hash(cell.zx), h * 61. - floor(h * 61.)) - .5) * .5;
    c += exp(-dot(o, o) * 90.) * smoothstep(.10, .5, d.y) * (1.25 - dusk) * vec3(.8,.9,1.1) * (.6 + .4 * sin(time * (1. + h * 9.) + h * 900.)) * 1.7 * (1. - cloud) * (1. - isUnder * .85);
  }
  // Four rows of mountains. Each stands at a distance of its own, so they part when the eye rises.
  float up = cameraPosition.y;
  vec3 mist = mistAt(d);
  float w = fwidth(d.y) * 1.2 + .00015;
  float e1 = d.y + up / 2600., e2 = d.y + up / 1700., e3 = d.y + up / 1050., e4 = d.y + up / 680.;
  float great = .215 * exp(-sq((a - .34) / .30)) + .100 * exp(-sq((a - .72) / .22)) + .07 * exp(-sq((a + .05) / .16));
  float h1 = .035 + great * .92 + (ridge(a, .55) - .5) * .060 + (ridge(a, 2.3) - .5) * .026 + (ridge(a, 8.) - .5) * .007;
  float h2 = .030 + .085 * smoothstep(.12, .85, abs(a + .05)) + (ridge(a, .8) - .5) * .070 + (ridge(a, 3.1) - .5) * .018 + (ridge(a, 13.) - .5) * .004;
  float h3 = .012 + .075 * smoothstep(.20, 1.1, abs(a + .02)) + (ridge(a + 3., 1.1) - .5) * .050 + (ridge(a, 6.) - .5) * .010 + (ridge(a, 31.) - .5) * .004;
  float h4 = -.004 + .055 * smoothstep(.30, 1.2, abs(a)) + (ridge(a + 5., 1.7) - .5) * .026 + (ridge(a, 17.) - .5) * .008 + (ridge(a, 60.) - .5) * .006;
  // Rock, folded four times and lit from the bright side of the sky. Snow stays where it is not too steep.
  float slope_ = 0., side_ = 0.;
  if (e1 < h1 + .01 && d.y > 0.) {
    vec2 rock = vec2(a * 8. + e1 * 5., e1 * 9.);
    float part = .5;
    for (int i = 0; i < 4; i++) {
      float here = 1. - abs(n3(rock) * 2. - 1.), next = 1. - abs(n3(rock + vec2(-.10, .13)) * 2. - 1.);
      slope_ += here * part; side_ += (here - next) * part;
      rock = mat2(1.62, 1.18, -1.18, 1.62) * rock + 7.3; part *= .52;
    }
  }
  side_ = clamp(side_ * 3.4, -1., 1.);
  float snow = smoothstep(.06, .21, e1 + (slope_ - .5) * .16) * smoothstep(-.95, -.15, side_);
  float in1 = smoothstep(-w, w, h1 - e1), in2 = smoothstep(-w, w, h2 - e2), in3 = smoothstep(-w, w, h3 - e3), in4 = smoothstep(-w, w, h4 - e4);
  vec3 far = mix(vec3(.030,.060,.112), vec3(.105,.150,.225) * (1. + side_ * .30), snow * .85) * dusk;
  c = mix(c, mix(far, mist, .30 + .55 * exp(-max(e1, 0.) * 26.)), in1);
  c = mix(c, mix(vec3(.014,.033,.066) * dusk, mist, .22 + .62 * exp(-max(e2, 0.) * 40.)), in2);
  c = mix(c, mix(vec3(.007,.018,.037) * dusk, mist, .10 + .60 * exp(-max(e3, 0.) * 62.)), in3);
  c = mix(c, mix(vec3(.0035,.010,.020) * dusk, mist, .04 + .60 * exp(-max(e4, 0.) * 95.)), in4);
  // Windows: a village on either side, dark in the gorge between them.
  vec2 g = vec2(a * 330., e3 * 330.); vec2 id = floor(g); float b = hash(id * .731 + 3.7);
  float town = exp(-sq((a + .235) / .085)) + exp(-sq((a - .185) / .075));
  town *= smoothstep(.002, .006, e3) * exp(-max(e3, 0.) * 48.);
  if (b < town * .42 * in3) {
    vec2 o = fract(g) - .5 - (vec2(hash(id + 9.), hash(id + 4.)) - .5) * .4;
    c += vec3(1.,.60,.24) * exp(-dot(o, o) * 30.) * (.8 + 1.3 * hash(id + 2.)) * (.9 + .1 * sin(time * 2. + b * 700.)) * (1.45 - dusk * .5);
  }
  gl_FragColor = vec4(c, 1.);
}`}));qd.frustumCulled=!1;qd.renderOrder=-10;xn.add(qd);var Xd=new Xe(4,4,{type:on}),km=Array.from({length:Mh},()=>new Qt(0,0,-99,0)),sw=0;function rw(i,t,e=1){km[sw++%Mh].set(i,t,$e.time.value,e)}var Hm=new Kt,wh=new Jt(new oa(690,96).rotateX(-Math.PI/2),new xe({uniforms:{...$e,picture:{value:Xd.texture},mirrored:{value:Hm},rings:{value:km}},vertexShader:"varying vec3 at_; varying vec4 in_; uniform mat4 mirrored; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; in_ = mirrored * vec4(at_, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_; varying vec4 in_;
uniform sampler2D picture; uniform vec4 rings[${Mh}];
${ln}
vec2 slope(vec2 p){ return texture2D(noise, p).ba * 2. - 1. - .004; }
void main(){
  vec3 to = at_ - cameraPosition; float far = length(to); vec3 v = to / far;
  vec2 p = at_.xz;
  float breeze = .35 + .9 * smoothstep(.35, .8, n2(p * .006 + time * .002));
  vec2 s = slope(p * .055 + vec2(time * .0050, time * .0032)) * .50
         + slope(p * .021 - vec2(time * .0022, -time * .0030)) * .45
         + slope(p * .23 + vec2(-time * .013, time * .017)) * .34 * breeze * exp(-far * .012);
  // Far away one sees many small waves at once, and they even out.
  s *= .038 * mix(1., .42, smoothstep(9., 45., far));
  for (int i = 0; i < ${Mh}; i++) {
    float age = time - rings[i].z; if (age < 0. || age > 9.) continue;
    vec2 q = p - rings[i].xy; float r = length(q) + .001, front = age * .42;
    float x = (r - front) * 15.;
    float wave = sin(x) * exp(-x * x * .035) * exp(-age * .55) * smoothstep(0., .25, age) / (1. + r * .7);
    s += q / r * wave * rings[i].w * .13;
  }
  vec3 n = normalize(vec3(-s.x, 1., -s.y));
  vec2 uv = in_.xy / in_.w;
  // The slope moves the picture in the mirror, the farther away the flatter, and always more up and down than sideways.
  vec2 off = vec2(s.x * .55, s.y * 1.15) * (1. + 2.2 / (1. + far * .25));
  float rough = .0035 + .010 * breeze * smoothstep(2., 40., far);
  vec3 c = vec3(0.); float sum = 0.;
  for (int i = 0; i < 7; i++) {
    float k = (float(i) - 3.) / 3.; float weight = exp(-k * k * 1.6);
    float j = (hash(gl_FragCoord.xy + float(i) * 7.) - .5) * .25;
    c += texture2D(picture, clamp(uv + off + vec2((n3(p * .9 + k) - .5) * rough * .5, (k + j) * rough * 1.7), .002, .998)).rgb * weight; sum += weight;
  }
  c /= sum;
  // Warm light keeps its warmth in the water.
  c *= mix(vec3(1.), vec3(1.32,.96,.66), smoothstep(.05, .6, c.r - c.b));
  float look = max(dot(-v, n), 0.);
  float fresnel = .045 + .955 * pow(max(1. - look, 0.), 4.2);
  vec3 deep = vec3(.0035,.013,.024) * (.4 + dusk) + many * vec3(.004,.003,.002);
  c = mix(deep, c * vec3(.90,.95,1.), clamp(fresnel * 1.18 + .06, 0., 1.));
  gl_FragColor = vec4(c, 1.);
}`}));wh.renderOrder=-5;xn.add(wh);var Vd=new Jt(new os(2,2));Vd.frustumCulled=!1;var ow=new cs(-1,1,1,-1,0,1),aw="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",Yd=i=>new Xe(4,4,{type:on,...i}),Fa=Yd({samples:4,depthTexture:new wi(4,4,ti)}),Eh=Yd({depthBuffer:!1}),[$d,Zd,Sh]=[0,1,2].map(()=>Yd({depthBuffer:!1})),za=(i,t)=>new xe({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:aw,fragmentShader:t}),Vm={thick:{value:1}},Fm=za({...$e,...Vm,picture:{value:Fa.texture},depth:{value:Fa.depthTexture},back:{value:new Kt}},`varying vec2 uv_;
uniform sampler2D picture, depth; uniform mat4 back; uniform float thick;
${ln}
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, min(z, .99999)) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - cameraPosition; float far = length(ray); ray /= far;
  bool isSky = z >= 1.;
  vec3 c = texture2D(picture, uv_).rgb;
  if (!(c.r + c.g + c.b < 900.)) c = vec3(0.);
  if (isSky) far = 640.;
  float j = hash(gl_FragCoord.xy + fract(time) * 61.);
  vec3 m = mistAt(ray) + many * vec3(.040,.021,.012);
  // Veils over the water, each at a pace of its own.
  float clear = 1.;
  for (int i = 0; i < 9; i++) {
    float d = 7. * pow(1.62, float(i)) * (.90 + .20 * j);
    if (d > far) break;
    vec3 p = cameraPosition + ray * d;
    float low = exp(-max(p.y, 0.) * (1.25 / (1. + d * .022)));
    vec2 q = p.xz * (.030 / (1. + d * .02)) + vec2(p.y * .10, 0.) + vec2(time * .0042, float(i) * .37);
    float bank = smoothstep(.34, .86, n2(q) * .62 + n3(q * 2.3 + 3.1) * .38);
    clear *= 1. - clamp(thick * low * (.018 + bank * .34), 0., .9) * smoothstep(6., 26., d);
  }
  float veil = isSky ? 0. : 1. - exp(-pow(far / 330., 1.5) * thick);
  c = mix(m, c, clear * (1. - veil));
  // Each light that is near wears a small halo.
  for (int i = 0; i < ${gr}; i++) {
    vec3 v = lightAt[i] - cameraPosition; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .10));
    c += lightIs[i] * ((atan((far - b) / q) + atan(b / q)) / q) * .0030 * thick;
  }
  gl_FragColor = vec4(c, 1.);
}`),Gd={at:{value:3},open:{value:1}},Th={depth:{value:Fa.depthTexture},at:Gd.at,open:Gd.open,planes:{value:new xt(fn.near,fn.far)},most:{value:12}},Jd=`varying vec2 uv_; uniform sampler2D picture, depth; uniform float at, open, most; uniform vec2 planes;
float away(vec2 uv){ float z = texture2D(depth, uv).r * 2. - 1.; return 2. * planes.x * planes.y / (planes.y + planes.x - z * (planes.y - planes.x)); }
float blurOf(float d){ return clamp(abs(1. / at - 1. / d) * open * 3.2, 0., 1.) * most; }`,cw=za({...Th,picture:{value:Eh.texture}},`${Jd} void main(){ gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(14.)), away(uv_)); }`),Gm=za({...Th,picture:{value:$d.texture},pixel:{value:new xt}},`${Jd} uniform vec2 pixel;
void main(){
  vec4 here = texture2D(picture, uv_); float d0 = here.a, b0 = blurOf(d0);
  vec3 sum = here.rgb; float count = 1., front = 0.;
  float k = most * most / 88., r = max(sqrt(k), .5);
  for (int i = 0; i < 44; i++) {
    float a = float(i) * 2.39996323;
    vec4 t = texture2D(picture, uv_ + vec2(cos(a), sin(a)) * pixel * r);
    float b = blurOf(t.a);
    if (t.a > d0) b = min(b, b0 * 2.);
    float m = smoothstep(r - .7, r + .7, b);
    if (t.a < d0 * .96) front += m;
    sum += mix(sum / count, t.rgb, m); count += 1.;
    r += k / r;
    if (r > most) break;
  }
  gl_FragColor = vec4(sum / count, max(smoothstep(.35, 1.3, b0), min(front / 9., 1.)));
}`),lw=za({...Th,picture:{value:Eh.texture},blurred:{value:Zd.texture}},`${Jd} uniform sampler2D blurred; void main(){ vec4 b = texture2D(blurred, uv_); float own = smoothstep(.35, 1.3, blurOf(away(uv_))); gl_FragColor = vec4(mix(texture2D(picture, uv_).rgb, b.rgb, max(b.a, own)), 1.); }`),Wm=new go(new xt(256,256),.3,.7,.85),ka={picture:{value:Sh.texture},time:$e.time,shape:{value:1},bright:{value:1.25},flash:{value:0},quiet:{value:0}},hw=za(ka,`varying vec2 uv_; uniform sampler2D picture; uniform float time, shape, bright, flash, quiet;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = (uv_ - .5) * vec2(min(shape, 1.), min(1. / shape, 1.) * .5 + .5); float r = dot(d, d);
  vec2 k = (uv_ - .5) * r * .0024;
  vec3 c = vec3(texture2D(picture, uv_ - k).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + k).b);
  c *= 1. - smoothstep(.10, .62, r) * .50;
  c *= 1. - quiet * .74 * smoothstep(shape < 1. ? .34 : .33, shape < 1. ? .24 : .20, uv_.y);
  c = c * bright + flash * vec3(1.,.72,.42);
  c = aces(c);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .18);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .020, 1.);
}`),Wd={x:0,y:0};function Kd({W:i,H:t,ratio:e}){Le.setPixelRatio(e),Le.setSize(i,t,!1);let[n,s]=[Math.max(2,Math.round(i*e)),Math.max(2,Math.round(t*e))];for(let a of[Fa,Eh,Sh])a.setSize(n,s);Xd.setSize(Math.round(n*.5),Math.round(s*.5)),Wm.setSize(n/2,s/2);let[r,o]=[Math.max(1,n>>1),Math.max(1,s>>1)];$d.setSize(r,o),Zd.setSize(r,o),Gm.uniforms.pixel.value.set(1/r,1/o),Th.most.value=Math.min(11,Math.max(3.5,Math.min(r,o)*.0165)),fn.aspect=i/t,ka.shape.value=i/t}function Ah(){fn.updateProjectionMatrix(),fn.projectionMatrix.elements[8]+=Wd.x,fn.projectionMatrix.elements[9]+=Wd.y,fn.projectionMatrixInverse.copy(fn.projectionMatrix).invert(),fn.updateMatrixWorld()}var Oa=(i,t)=>{Vd.material=i,Le.setRenderTarget(t),Le.render(Vd,ow)},uw=new Kt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),bh=new O;function jd(i){Ah(),Fn.position.copy(fn.position).setY(-fn.position.y),fn.getWorldDirection(bh),Fn.up.set(0,1,0).applyQuaternion(fn.quaternion),Fn.up.y*=-1,Fn.lookAt(Fn.position.x+bh.x,Fn.position.y-bh.y,Fn.position.z+bh.z),Fn.projectionMatrix.copy(fn.projectionMatrix),Fn.projectionMatrix.elements[8]*=-1,Fn.projectionMatrixInverse.copy(Fn.projectionMatrix).invert(),Fn.updateMatrixWorld(),Hm.copy(uw).multiply(Fn.projectionMatrix).multiply(Fn.matrixWorldInverse),wh.visible=!1,$e.isUnder.value=1,Le.setRenderTarget(Xd),Le.clear(),Le.render(xn,Fn),wh.visible=!0,$e.isUnder.value=0,Le.setRenderTarget(Fa),Le.clear(),Le.render(xn,fn),Fm.uniforms.back.value.multiplyMatrices(fn.matrixWorld,fn.projectionMatrixInverse),Oa(Fm,Eh),Oa(cw,$d),Oa(Gm,Zd),Oa(lw,Sh),Wm.render(Le,null,Sh,i,!1),Oa(hw,null)}var ze=.31,pn=.205,dw=.112,vn={low:.31,half:.285},Ei=1024,Va=6,fw=.2,Wa=(()=>{let e=Object.assign(document.createElement("canvas"),{width:1024,height:1024}).getContext("2d",{willReadFrequently:!0}),n=gs(21),s=h=>(e.globalAlpha=1,e.fillStyle="#808080",e.fillRect(0,0,1024,1024),h(),e.getImageData(0,0,1024,1024).data),r=(h,u,d,f,g)=>{let[_,p,m]=[n()*1024,n()*1024,n()*Math.PI*2],[y,w]=[Math.cos(m)*h,Math.sin(m)*h],[M,T]=[(n()-.5)*g*h,(n()-.5)*g*h];e.strokeStyle=d,e.globalAlpha=f,e.lineWidth=u;for(let S of[-1024,0,1024])for(let v of[-1024,0,1024])Math.max(_+S,_+S+y)<-60||Math.min(_+S,_+S+y)>1084||Math.max(p+v,p+v+w)<-60||Math.min(p+v,p+v+w)>1084||(e.beginPath(),e.moveTo(_+S,p+v),e.bezierCurveTo(_+S+y*.3+M,p+v+w*.3+T,_+S+y*.7-T,p+v+w*.7+M,_+S+y,p+v+w),e.stroke())},o=s(()=>{for(let h=0;h<260;h++){let[u,d,f]=[n()*1024,n()*1024,20+n()*90],g=n()<.5?"255,255,255":"0,0,0";for(let _ of[-1024,0,1024])for(let p of[-1024,0,1024]){let m=e.createRadialGradient(u+_,d+p,0,u+_,d+p,f);m.addColorStop(0,`rgba(${g},.10)`),m.addColorStop(1,`rgba(${g},0)`),e.fillStyle=m,e.fillRect(u+_-f,d+p-f,f*2,f*2)}}for(let h=0;h<5200;h++)r(20+n()*60,.6+n()*.9,n()<.55?"#fff":"#000",.05+n()*.12,.5)}),a=s(()=>{e.fillStyle="#000",e.fillRect(0,0,1024,1024);for(let h=0;h<210;h++)r(60+n()*210,.7+n()*1.5,"#fff",.18+n()*.5,.75);for(let h=0;h<46;h++)r(8+n()*26,2+n()*3.4,"#fff",.25+n()*.3,.6)}),c=new Uint8Array(1024*1024*4);for(let h=0;h<1024*1024;h++)c.set([o[h*4],a[h*4],(o[h*4]+a[h*4])/2,255],h*4);let l=new Mi(c,1024,1024);return l.wrapS=l.wrapT=is,l.magFilter=je,l.minFilter=Gn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l})(),Ym=i=>{let[t,e]=[Math.cos(i),Math.sin(i)],n=(Math.abs(t)**4.6+Math.abs(e)**4.6)**(-1/4.6);return[t*n,e*n]};function $m(i){if(i<.62){let e=i/.62*.7;return[e,.87+.13*Math.sin(Ne(e/.52)*Math.PI/2)-.02*gn((e-.5)/.2)]}let t=(i-.62)/.38*Math.PI/2;return[.7+.215*Math.sin(t),.98*Math.max(0,Math.cos(t))**.72]}function Lh(i,t){let[e,n,s]=[[],[],[]];for(let a=0;a<=t;a++){let[c,l]=$m(a/t),h=gn((c-.66)/.2);for(let u=0;u<=i;u++){let d=u/i*Math.PI*2-Math.PI*.75,[f,g]=Ym(d),_=1+h*.02*Math.cos(d*12+Math.sin(d*3)*1.4)+.006*Math.cos(d*7+c*9)+.004*Math.cos(d*17-c*15);if(e.push(f*l*ze*_,c+h*.008*Math.cos(d*5)*l,g*l*ze*_),n.push(u/i*2.2,c),u<i&&a<t){let p=a*(i+1)+u;s.push(p,p+i+1,p+1,p+1,p+i+1,p+i+2)}}}let r=new Ee;r.setAttribute("position",new qt(e,3)),r.setAttribute("place",new qt(n,2)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<=t;a++){let[c,l]=[a*(i+1),a*(i+1)+i],h=new O(o.getX(c)+o.getX(l),o.getY(c)+o.getY(l),o.getZ(c)+o.getZ(l)).normalize();o.setXYZ(c,h.x,h.y,h.z),o.setXYZ(l,h.x,h.y,h.z)}return r}var pw=Lh(144,84),Qd=`uniform float open;
vec3 unfold(vec3 p){
  float k = 1. - open;
  p.xz *= 1. + k * .035 * sin(p.y * 105.) + k * .05;
  return vec3(p.x, p.y * mix(.09, 1., open), p.z);
}`,tf=`
vec3 glow(vec3 p, float power){
  vec3 q = p - vec3(0., ${fw.toFixed(2)}, 0.); q.y *= .70; q.xz *= .94;
  float near = .100 / (.012 + dot(q, q));
  vec3 c = mix(vec3(.62,.115,.012), vec3(1.05,.43,.095), smoothstep(.20, .62, near));
  c = mix(c, vec3(1.50,.88,.34), smoothstep(.60, 1.15, near));
  return c * (.085 + near * .60) * power;
}`,qm="varying vec3 local_, at_, n_; varying vec2 place_;",mw=()=>new xe({side:Qe,uniforms:{...$e,paper:{value:Wa},open:{value:1},tied:{value:0},power:{value:1},before:{value:null},after:{value:null},order:{value:null},change:{value:1},written:{value:9},wiped:{value:new Qt},wet:{value:new Qt},wetness:{value:0}},vertexShader:`attribute vec2 place; ${qm} uniform float tied; ${Qd}
void main(){
  vec3 p = position;
  float off = p.y - ${pn.toFixed(3)};
  float waist = exp(-off * off / .00122);
  p.xz *= 1. - tied * .035 * waist;
  local_ = p; place_ = place;
  vec3 n = normal; n.y -= tied * .5 * waist * sign(off) * smoothstep(0., .02, abs(off));
  n.y += (1. - open) * cos(p.y * 105.) * 2.;
  at_ = (modelMatrix * vec4(unfold(p), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`${qm}
uniform sampler2D paper, before, after, order; uniform float power, tied, change, written, wetness; uniform vec4 wiped, wet;
${ln}
${tf}
float within(vec4 box, vec2 p){ return smoothstep(box.x - .015, box.x + .005, p.x) * smoothstep(box.z + .015, box.z - .005, p.x) * smoothstep(box.y - .02, box.y, p.y) * smoothstep(box.w + .02, box.w, p.y); }
void main(){
  ${Cn}
  vec3 v = normalize(cameraPosition - at_); vec3 n = normalize(n_);
  bool isIn = !gl_FrontFacing; if (isIn) n = -n;
  float flatly = smoothstep(.70, .84, local_.y);
  vec2 q = mix(place_ * 1.15, local_.xz * 1.15 + .3, flatly);
  vec3 fibre = texture2D(paper, q).rgb;
  vec3 fine = texture2D(paper, q * 2.7 + .4).rgb;
  float relief = fibre.b - texture2D(paper, q + vec2(.0016)).b;
  n = normalize(n + relief * 1.1 * vec3(1., 1., .4));
  float through = clamp(.30 + 1.25 * fibre.r + .5 * (fine.r - .5) - .62 * fibre.g, .1, 1.5);

  // The ink runs a little along the fibres and leaves a stain of water around itself.
  float ink = 0., stain = 0., damp = 0.;
  vec2 page = vec2(local_.x / ${(vn.half*2).toFixed(3)} + .5, (local_.y - ${vn.low.toFixed(3)}) / ${(vn.half*2).toFixed(3)});
  float onPage = step(.0, page.x) * step(page.x, 1.) * step(0., page.y) * step(page.y, 1.) * (isIn || n_.z < 0. && local_.z < .1 ? 0. : 1.);
  vec2 run = vec2(relief, fibre.g - .2) * .006 + (vec2(fine.r, fine.b) - .5) * .0036;
  float when = texture2D(order, page).r * 1.02;
  float done = smoothstep(when - .012, when + .012, written);
  float a = texture2D(after, page + run).r, was = texture2D(before, page + run).r;
  if (change < 1.) {
    // A finger wipes over the letter, then the new one soaks in.
    float here = within(wiped, page), k = clamp(change * 2., 0., 1.), k2 = clamp(change * 2. - 1., 0., 1.);
    float across = smoothstep(k * 1.4 - .35, k * 1.4, (page.x - wiped.x) / max(wiped.z - wiped.x, .001));
    float smear = 0.;
    for (int i = 0; i < 6; i++) smear += textureLod(before, page + run - vec2(float(i) * .012 * (1. - across), (fine.g - .5) * .006), 0.).r / 6.;
    float old = mix(smear * (1. - k * .82), was, across);
    float soaked = a * smoothstep(0., .55, k2 + (fibre.r - .5) * .4);
    a = mix(mix(was, a, smoothstep(.45, .6, change)), mix(old, soaked, smoothstep(0., .3, k2)), here);
    damp = here * (1. - k2 * .6);
  }
  float onSeal = isIn || local_.z < .1 ? 0. : 1.;
  ink = a * done * onPage;
  stain = textureLod(after, page + run * 3., 4.).r * done * onPage;
  damp = max(damp, (1. - smoothstep(when + .01, when + .13, written)) * done * .8 * smoothstep(.02, .3, stain));
  damp = max(damp, within(wet, page) * wetness) * onPage;

  float edge = rim(n, v, 1.6);
  float shadow = 1. - .42 * tied * exp(-sq((local_.y - ${(pn-.012).toFixed(3)}) / .010)) * (isIn ? 0. : 1.);
  float seam = 1. - .22 * exp(-sq(fract(place_.x / .55 + .5) - .5) * 9000.) * (1. - flatly);
  vec3 shine = glow(local_, power) * through * mix(1., .55, edge) * seam * shadow * (isIn ? 1.9 : 1.) * (1. + damp * .22);
  // Ink is no black hole: where the light is strong it shows its brown.
  shine *= exp(-ink * vec3(3.4, 5.0, 6.4)) * (1. - stain * .10);
  // The seal: a round of indigo, laid on with a wide brush. The golden knot lies on it.
  vec2 o = local_.xy - vec2(0., ${pn.toFixed(3)}); float round_ = length(o + run * 1.3) / .128 + (n2(vec2(atan(o.y, o.x) * .32, 2.)) - .5) * .07;
  float seal = smoothstep(1.03, .93, round_) * onSeal * (.80 + .34 * n3(vec2(length(o) * 9., atan(o.y, o.x) * .5))) * (.82 + .4 * fibre.r);
  seal += .25 * exp(-sq((round_ - .985) * 22.)) * onSeal;
  shine *= exp(-seal * vec3(4.6, 3.1, 1.15)); shine.b += seal * .050 * power;
  vec3 cloth = mix(vec3(.72,.70,.66), vec3(.60,.52,.42), fibre.g * .6) * (.86 + .28 * fibre.r);
  cloth *= mix(vec3(1.), vec3(.055,.05,.06), ink) * (1. - stain * .12) * mix(vec3(1.), vec3(.07,.13,.30), clamp(seal, 0., 1.));
  vec3 sky = lit(at_ + n * .3, n);
  vec3 c = shine + cloth * sky * .62;
  // Without its flame the paper still drinks the evening: pale where it faces the sky, with every fibre to be seen.
  float cold = 1. - clamp(power * 1.4, 0., 1.);
  c += cold * .8 * cloth * (vec3(.030,.040,.054) + skyAt(vec3(n.x, .25 + n.y * .5, n.z)) * .26) * (.35 + .75 * smoothstep(.0, .9, local_.y)) * (.55 + .9 * fibre.r - .35 * fibre.g) * mix(1.35, .8, edge);
  vec3 h = normalize(v + normalize(vec3(-.3, .75, -.2)));
  c += damp * pow(max(dot(n, h), 0.), 30.) * vec3(.25,.33,.45) * (.4 + ink);
  c += edge * skyAt(reflect(-v, n)) * .16;
  gl_FragColor = vec4(c, 1.);
}`});function Ph(i,t,e=1){let[n,s]=[[],[]];for(let o=0;o<e;o++){let a=n.length/3;for(let c=0;c<=i;c++)for(let l=0;l<t;l++)n.push(c/i,l/t*Math.PI*2,o);for(let c=0;c<i;c++)for(let l=0;l<t;l++){let[h,u]=[a+c*t+l,a+c*t+(l+1)%t];s.push(h,h+t,u,u,h+t,u+t)}}let r=new Ee;return r.setAttribute("position",new qt(n,3)),r.setIndex(s),r}var gw=Ph(560,6,Va),Ga=`
vec3 gold(vec3 n, vec3 v, float twist, float pale, float shine, vec3 at){
  float fine = 1. - smoothstep(.7, 2.6, fwidth(twist));
  float ply = mix(.72, .60 + .40 * sin(twist), fine);
  n = normalize(n + .35 * fine * cos(twist) * vec3(.3, .8, 0.));
  vec3 base = mix(vec3(.86,.40,.055), vec3(1.,.70,.30), pale);
  vec3 r = reflect(-v, n);
  vec3 c = base * lit(at + n * .25, n) * .8;
  c += base * skyAt(r) * 1.3;
  c += base * vec3(1.,.72,.40) * pow(max(dot(r, normalize(vec3(.35,.75,.55))), 0.), 14.) * (.35 + shine * 1.5);
  c += base * (.03 + shine * (.12 + .30 * sq(max(dot(n, v), 0.))));
  return c * ply;
}`,xw=()=>new xe({side:Qe,uniforms:{...$e,open:{value:1},arrows:{value:Array.from({length:22},()=>new Qt)},tie:{value:new Float32Array(Va)},petals:{value:5},sway:{value:new xt},shine:{value:0},pulse:{value:9},front:{value:ze*.955},thin:{value:.00235}},vertexShader:`uniform vec4 arrows[${22}]; uniform float tie[${Va}]; uniform float petals, front, time, thin; uniform vec2 sway;
varying vec3 at_, n_; varying vec4 it_; ${Qd}
vec3 slack(float t, float s){
  float k = .70 + .09 * s + .05 * sin(s * 9.);
  return vec3((.034 + .007 * s) * sin(t) * (1. - .55 * cos(t)) + .008 * sin(2. * t + s * 2.) + sway.x * (1. - cos(t)) * .5 + .004 * sin(time * 1.1 + s),
    .012 - k * .20 * (1. - cos(t)) * .5 - .012 * sin(3. * t + s), .010 + .006 * s + .012 * sin(2. * t + s * 1.7) + sway.y * (1. - cos(t)) * .5);
}
vec3 run(float t, int s, float k){
  int from = s < 3 ? 0 : ${11};
  vec2 p = vec2(0.), d = vec2(0.);
  for (int i = 0; i < ${11}; i++) {
    vec4 a = arrows[from + i]; float w = a.z * t, c = cos(w), q = sin(w);
    vec2 z = vec2(a.x * c - a.y * q, a.x * q + a.y * c);
    p += z; d += vec2(-z.y, z.x) * a.z;
  }
  vec2 side = normalize(vec2(-d.y, d.x) + 1e-4);
  float lane = float(s < 3 ? s - 1 : s - 4);
  vec3 tight = vec3(p * ${dw.toFixed(3)} + side * lane * thin * 2.05, .0045 + .0042 * sin(petals * t) + (s < 3 ? 0. : .0048));
  return mix(slack(t, float(s)), tight, k);
}
void main(){
  float t = position.x * 6.2831853; int s = int(position.z + .5);
  float e = tie[s];
  // The pull travels through the thread from its middle.
  float k = smoothstep(0., 1., clamp(e * 2.1 - abs(position.x - .5) * 1.1, 0., 1.)) + max(e - 1., 0.);
  vec3 a = run(t, s, k), b = run(t + .006, s, k);
  vec3 along = normalize(b - a), up = normalize(cross(along, vec3(.02, .01, 1.))), out_ = cross(up, along);
  vec3 n = up * cos(position.y) + out_ * sin(position.y);
  vec3 on = a + n * thin;
  // The paper leans out a little above the thread, and the knot lies on it.
  on.z += .003 + .11 * clamp(on.y, -.12, .12) * k;
  vec3 p = unfold(on + vec3(0., ${pn.toFixed(3)}, 0.)) + vec3(0., 0., front);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  it_ = vec4(position.x, position.y, s < 3 ? 0. : 1., k);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying vec4 it_; uniform float shine, pulse;
${ln}
${Ga}
void main(){
  ${Cn}
  float light = shine * smoothstep(.5, 1., it_.w) + exp(-sq((abs(it_.x - .5) * 2. - pulse) * 9.)) * 2.2;
  gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), it_.x * 1500. + it_.y, it_.z, light, at_), 1.);
}`}),Ch=(i,t,e)=>new xe({side:Qe,uniforms:{...$e,...i},vertexShader:t,fragmentShader:e}),Xm=(i,t,e)=>{let[,n]=$m(i/.7*.62),s=Array.from({length:72},(r,o)=>{let[a,c]=Ym(o/72*Math.PI*2);return new O(a*n*ze*t,i,c*n*ze*t)});return new ar(new Oi(s,!0,"centripetal"),144,e,6,!0)},xr=12,vw=Ph(44,5),_w=`uniform vec3 points[${xr}]; varying vec3 at_, n_; varying float k_;
vec3 on(float t){
  float f = clamp(t, 0., .9999) * ${(xr-1).toFixed(1)}; int i = int(f); float k = f - float(i);
  vec3 a = points[max(i - 1, 0)], b = points[i], c = points[i + 1], d = points[min(i + 2, ${xr-1})];
  return .5 * (2. * b + (c - a) * k + (2. * a - 5. * b + 4. * c - d) * k * k + (3. * b - a - 3. * c + d) * k * k * k);
}
void main(){
  vec3 t = normalize(on(position.x + .01) - on(position.x - .01) + vec3(0., -1e-5, 0.)), u = normalize(cross(t, vec3(.03, .02, 1.))), w = cross(u, t);
  n_ = u * cos(position.y) + w * sin(position.y); at_ = on(position.x) + n_ * .0034; k_ = position.x * 260. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,Ih="Marck";function ef(i,t,{hand:e=Ih,most:n=190,wide:s=890,high:r=640,size:o=Ei,middle:a=.5,spread:c=.98,like:l}={}){let h=[];t.forEach((d,f)=>{if(d===" ")return void h.push(void 0);h.at(-1)||h.push({from:f,to:f}),h.at(-1).to=f+1});let u=h.filter(Boolean);for(let d=l?.size??n;;d*=.94){i.font=`${d}px "${e}", Fraunces, serif`;let f=(M,T)=>i.measureText(t.slice(M,T).join("")).width,g=i.measureText(" ").width*(e===Ih?.72:1.1),_=[],p=!1;for(let[M,T]of u.entries()){let S=f(T.from,T.to);S>s&&(p=!0);let v=_.at(-1);v&&(l?l.rows[M]===l.rows[M-1]:v.wide+g+S<=s)?(v.words.push(T),v.wide+=g+S):_.push({words:[T],wide:S})}let m=d*c;if(!l&&(p||_.length*m>r)&&d>24||!l&&_.length>1&&_.at(-1).wide<_[0].wide*.34&&d>n*.62)continue;let y=Array.from({length:t.length});_.forEach((M,T)=>{let S=o/2-M.wide/2,v=o*a+(T-(_.length-1)/2)*m+d*.3;for(let{from:E,to:L}of M.words){for(let U=E;U<L;U++){let F=f(E,U);y[U]={x:S+F,y:v,wide:Math.max(f(E,U+1)-F,d*.1)}}S+=f(E,L),L<t.length&&(y[L]={x:S,y:v,wide:g}),S+=g}});let w=_.at(-1);return{size:d,places:y,rows:_.flatMap((M,T)=>M.words.map(()=>T)),end:{x:o/2+(w?.wide??0)/2,y:o*a+(Math.max(1,_.length)-1)/2*m+d*.3}}}}function nf(i,t,e,n=Ih){i.font=`${e.size}px "${n}", Fraunces, serif`;let s=0;for(let r=0;r<=t.length;r++)r<t.length&&t[r]!==" "||(r>s&&e.places[s]&&i.fillText(t.slice(s,r).join(""),e.places[s].x,e.places[s].y),s=r+1)}var xo=class{constructor(){this.group=new Be,this.skin=mw(),this.mesh=new Jt(pw,this.skin),this.knot=new Jt(gw,xw()),this.knot.frustumCulled=this.mesh.frustumCulled=!1,this.group.add(this.mesh,this.knot);let{open:t,power:e,tied:n}=this.skin.uniforms;this.knot.material.uniforms.open=t;let s=this.knot.material.uniforms.shine,r=l=>Ch({open:t,shine:s,tied:n},`varying vec3 at_, n_; varying float k_; uniform float tied; ${Qd} void main(){ k_ = uv.x * 900. + uv.y * 6.283; at_ = (modelMatrix * vec4(unfold(position * vec3(vec2(1. - .033 * tied * step(.1, position.y)), 1.).xzy), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }`,`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Ga} void main(){ ${Cn} vec3 v = normalize(cameraPosition - at_), n = normalize(n_); gl_FragColor = vec4(${l}, 1.); }`),o=r("gold(n, v, k_, .15, shine * .8, at_)");for(let l of[-.0052,0,.0052])this.group.add(new Jt(Xm(pn+l,1.004,.0025),o));let a=r("vec3(.42,.27,.13) * lit(at_ + n * .2, n) * 1.4");this.group.add(new Jt(Xm(.006,1.004,.0065),a));for(let l of[0,Math.PI/2])this.group.add(new Jt(new jn(.0028,.0028,ze*1.72,5).rotateZ(Math.PI/2).rotateY(l).translate(0,.006,0),a));this.group.add(new Jt(new jn(.034,.038,.05,16).translate(0,.03,0),Ch({power:e},"varying vec3 at_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_; uniform float power; ${ln} void main(){ ${Cn} gl_FragColor = vec4(vec3(1.,.5,.18) * (.03 + power * 1.3), 1.); }`))),this.tails=[0,1].map(l=>{let h=Array.from({length:xr},()=>new O),u=new Jt(vw,Ch({shine:s,points:{value:h}},_w,`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Ga} void main(){ ${Cn} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .1, shine * .7, at_), 1.); }`));return u.frustumCulled=!1,xn.add(u),{points:h,last:h.map(d=>d.clone()),mesh:u,long:l?.2:.31,side:l?.03:-.012}}),this.bead=new Jt(new rr(.0185,24,16),Ch({held:{value:0}},"varying vec3 at_, n_, l_; void main(){ l_ = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_, n_, l_; uniform float held; ${ln} void main(){ ${Cn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_);
  vec3 wood = mix(vec3(.62,.20,.10), vec3(.92,.40,.20), n2(vec2(l_.x * 9. + l_.y * 3., l_.y * 34.)));
  vec3 c = wood * lit(at_ + n * .15, n) * 1.5 + wood * (.05 + held * .32);
  c += pow(max(dot(reflect(-v, n), normalize(vec3(.1,.9,.4))), 0.), 24.) * vec3(.5,.5,.45);
  gl_FragColor = vec4(c + rim(n, v, 3.) * skyAt(n) * .5, 1.); }`)),xn.add(this.bead,this.group);let c=l=>{let h=Object.assign(document.createElement("canvas"),{width:l,height:l}),u=new sr(h);return u.minFilter=Gn,u.anisotropy=8,{canvas:h,context:h.getContext("2d"),texture:u}};this.pages=[c(Ei),c(Ei)],this.order=c(256),this.uniforms.order.value=this.order.texture,this.at=new O(0,1,0),this.turn=0,this.tilt=new xt,this.hold=void 0,this.light=1,this.tie=0,this.strands=Array.from({length:Va},()=>({at:0,speed:0,to:0})),this.beat=Math.random()*9,this.isShown=!0,this.write([]),this.write([]),this.settle()}get uniforms(){return this.skin.uniforms}show(t){this.isShown=t;for(let e of[this.group,this.bead,...this.tails.map(n=>n.mesh)])e.visible=t}write(t,{hand:e=this.hand??Ih,by:n=this.by??"",soak:s}={}){Object.assign(this,{hand:e,by:n,cells:t}),this.pages.reverse();let[r,o]=this.pages,{context:a}=r;a.globalAlpha=1,a.fillStyle="#000",a.fillRect(0,0,Ei,Ei),a.fillStyle="#fff";let c=e==="Plex Mono";if(this.set=ef(a,t,{hand:e,high:n?560:640,middle:n?.5:.53,like:s===void 0?void 0:this.set,most:c?104:190,spread:c?1.25:.98}),nf(a,t,this.set,e),n){let u=n.startsWith("npub");a.font=u?'46px "Plex Mono"':`58px "${e}", serif`,a.globalAlpha=.8,a.fillText(n,(Ei-a.measureText(n).width)/2,905)}r.texture.needsUpdate=!0,this.uniforms.after.value=r.texture,this.uniforms.before.value=o.texture;let l=this.order.context;l.fillStyle="#f8f8f8",l.fillRect(0,0,256,256);let h=256/Ei;t.forEach((u,d)=>{let f=this.set.places[d];if(!f)return;let g=p=>`rgb(${Math.round((d+p)/t.length*240)},0,0)`,_=l.createLinearGradient(f.x*h,0,(f.x+f.wide)*h,0);_.addColorStop(0,g(0)),_.addColorStop(1,g(1)),l.fillStyle=_,l.fillRect((f.x-14)*h,(f.y-this.set.size*.85)*h,(f.wide+40)*h,this.set.size*1.22*h)}),this.order.texture.needsUpdate=!0,this.uniforms.change.value=s===void 0?1:0,s!==void 0&&this.uniforms.wiped.value.copy(this.boxOf(s))}boxOf(t){let{x:e,y:n,wide:s=20}=this.set.places[t]??this.set.end;return new Qt(e/Ei-.012,1-(n+this.set.size*.3)/Ei,(e+s)/Ei+.012,1-(n-this.set.size*.72)/Ei)}spotOf(t,e=new O){let n=this.boxOf(t);return this.group.localToWorld(e.set(((n.x+n.z)/2-.5)*vn.half*2,vn.low+(n.y+n.w)/2*vn.half*2,ze*.985))}knotSpot(t=new O){return this.group.localToWorld(t.set(0,pn,ze))}lead(t){let e=this.knot.material.uniforms;xh(t).forEach((n,s)=>n.forEach((r,o)=>e.arrows.value[s*11+o].fromArray(r))),e.petals.value=5+t[0]%4}tieAll(t){for(let e of this.strands)Object.assign(e,{at:t,to:t,speed:0})}settle(){this.group.position.copy(this.at),this.group.updateMatrixWorld();let t=this.anchor(new O);for(let e of this.tails)e.points.forEach((n,s)=>(n.copy(t),n.y-=e.long*s/(xr-1),e.last[s].copy(n)))}anchor(t){return this.group.localToWorld(t.set(0,(pn-.012)*Oe(.09,1,this.uniforms.open.value),ze*.955+.012))}step(t,e){if(!this.isShown||t<=0)return;let n=Re?.35:1,{uniforms:s}=this;this.group.position.set(this.at.x,this.at.y+Math.sin(e*.9+this.beat)*.008*n,this.at.z),this.group.rotation.set(this.tilt.x+Math.sin(e*.62+this.beat)*.016*n,this.turn+Math.sin(e*.41+this.beat*2)*.05*n,this.tilt.y+Math.sin(e*.77+this.beat)*.014*n),this.group.updateMatrixWorld(),s.power.value=this.light*(1+(Math.sin(e*9.1+this.beat)*.018+Math.sin(e*23.7)*.012+Math.sin(e*3.3+2)*.02)*n),s.change.value<1&&(s.change.value=Math.min(1,s.change.value+t/.62));let r=this.knot.material.uniforms,o=0;this.strands.forEach((d,f)=>{d.speed+=((d.to-d.at)*90-d.speed*13)*t,d.at+=d.speed*t,r.tie.value[f]=Ne(d.at,0,1.04),o+=Ne(d.at)/Va}),this.tie=s.tied.value=o,r.pulse.value<2&&(r.pulse.value+=t*1.5);let a=this.anchor(new O),c=new O(1,0,0).applyQuaternion(this.group.quaternion),l=t/2,h=Math.exp(-l*2.6),u=new O;this.tails.forEach((d,f)=>{let g=f===0&&this.hold,_=d.long/(xr-1)*(g?Math.max(1,this.hold.distanceTo(a)/d.long):1),p=d.points.at(-1);for(let m=0;m<2;m++){d.points.forEach((y,w)=>{if(w===0)return void y.copy(a).addScaledVector(c,d.side*.3);let[M,T,S]=[y.x-d.last[w].x,y.y-d.last[w].y,y.z-d.last[w].z];d.last[w].copy(y);let v=Math.sin(e*1.3+w*.4+f)*.05*n;y.set(y.x+M*h+v*l*l*9,y.y+T*h-6.9*l*l,y.z+S*h+v*l*l*5)});for(let y=0;y<14;y++){g&&p.copy(this.hold);for(let w=1;w<xr;w++){let[M,T]=[d.points[w-1],d.points[w]],S=u.subVectors(T,M).length()||1e-6,v=(S-_)/S;w===1?T.addScaledVector(u,-v):(M.addScaledVector(u,v*.5),T.addScaledVector(u,-v*.5))}}g&&p.copy(this.hold)}}),this.bead.position.copy(this.tails[0].points.at(-1)),r.sway.value.set(Ne((this.tails[0].points[6].x-a.x)*.8,-.1,.1),0)}};var vr=256,Dh=340,[_r,Nh]=[8,6],sf=_r*Nh,Uh=Object.assign(document.createElement("canvas"),{width:vr*_r,height:Dh*Nh}),hn=Uh.getContext("2d");hn.fillStyle="#000";hn.fillRect(0,0,Uh.width,Uh.height);var Bh=new sr(Uh);Bh.minFilter=Gn;Bh.anisotropy=8;function Km(i,{cells:t,hand:e,by:n,sig:s}){let[r,o]=[i%_r*vr,Math.floor(i/_r)*Dh];hn.save(),hn.beginPath(),hn.rect(r,o,vr,Dh),hn.clip(),hn.translate(r,o),hn.globalCompositeOperation="source-over",hn.fillStyle="#000",hn.fillRect(0,0,vr,Dh),hn.globalCompositeOperation="lighter",hn.fillStyle="#f00";let a=e==="Plex Mono",c=ef(hn,t,{hand:e,size:vr,middle:.47,wide:226,high:160,most:a?27:52,spread:a?1.25:.98});nf(hn,t,c,e),hn.font=n.startsWith("npub")?'11px "Plex Mono"':`17px "${e}", serif`,hn.fillText(n,(vr-hn.measureText(n).width)/2,226),Bm(hn,xh(s),vr/2,293,49,["#0b0","#0f0"],1.9),hn.restore(),Bh.needsUpdate=!0}var yw=[Lh(28,14),Lh(12,7)],Zm=260,zs=0,xs,ks,vo={uniforms:{...$e,paper:{value:Wa},pages:{value:Bh},wave:{value:-1},from:{value:new O},breath:{value:new Qt(0,0,0,-99)}},count:0},Jm=`
uniform float wave; uniform vec3 from; uniform vec4 breath;
attribute vec4 spot; attribute vec4 more; // place and size; voice, turn, beat, number
vec3 drift(out float lit_){
  float b = more.z;
  vec3 p = spot.xyz + vec3(sin(time * .13 + b) * .5, sin(time * .21 + b * 1.7) * .22, cos(time * .11 + b * 2.3) * .5) * min(spot.w, 1.);
  float away = distance(spot.xz, from.xz);
  // The light runs out over the bay: whatever it reaches wakes, and rises the last metre.
  lit_ = smoothstep(0., 1., (wave - away) / (7. + away * .10));
  p.y -= (1. - lit_) * .6;
  float ring = time - breath.w; float r = distance(p, breath.xyz);
  p.y += .28 * exp(-sq((r - ring * 16.) * .22)) * exp(-ring * .5) * step(0., ring);
  return p;
}
float power(float lit_){
  float ring = time - breath.w; float r = distance(spot.xyz, breath.xyz);
  return lit_ * (.86 + .14 * sin(time * (.7 + fract(more.z) * .9) + more.z * 7.) + 1.1 * exp(-sq((r - ring * 16.) * .16)) * exp(-ring * .45) * step(0., ring));
}`;function jm(i,{many:t=1500,seed:e=11,free:n=[]}={}){xs&&(xn.remove(xs,ks),xs.children.forEach(p=>p.geometry.dispose()),ks.geometry.dispose());let s=gs(e),r=new Ke(i.fov,i.aspect,.1,1e3);r.position.copy(i.position),r.lookAt(i.target),r.updateMatrixWorld();let o=[],a=[],c=new O;for(let p=0;p<t*9;p++){let m=p/(t*9);if(o.length>t*m+1)continue;let y=m<.012?5.2+s()*4:9*Math.exp(Math.pow(m,.42)*4.1)*(.75+s()*.5),[w,M]=[(s()*2-1)*1.12,(s()*2-1)*1.1];c.set(w,M,.5).unproject(r).sub(r.position).normalize().multiplyScalar(y).add(r.position);let T=m<.2?1:1+s()*.25;if(c.y<.05){if(c.y<-y*.2)continue;c.y=.03}if(c.y>4+y*.62)continue;let S=.5/y;a.every(E=>Math.hypot((E.x-w)*i.aspect,E.y-M)>(E.wide+S)*(y<30?3.6:1.5)||Math.min(E.far,y)>60)&&(y>16&&Math.sin(w*2.9+Math.sin(M*2.6+.6)*1.5+.9)*.5+.5<s()*.92||y<24&&Math.abs(w)<Math.max(.3/i.aspect,.16)&&M>-.8&&M<.16||y<15&&n.some(([E,L,U,F])=>w>E&&w<L&&M>U&&M<F)||y<18&&Math.abs(w)<.5&&M>-1.02&&M<-.62||(a.push({x:w,y:M,wide:S,far:y}),o.push({at:c.clone(),size:T,far:y})))}zs=o.length;let[l,h]=[new Float32Array(zs*4),new Float32Array(zs*4)],u=Array.from({length:sf},(p,m)=>m);o.forEach((p,m)=>{m%sf===0&&u.sort(()=>s()-.5);let y=Math.atan2(r.position.x-p.at.x,r.position.z-p.at.z);Object.assign(p,{voice:u[m%sf],turn:y+(s()-.5)*(p.far<14?.5:1.3),beat:s()*40}),l.set([p.at.x,p.at.y,p.at.z,p.size],m*4),h.set([p.voice,p.turn,p.beat,m],m*4)}),vo.count=zs;let[d,f]=[new Kn(l,4),new Kn(h,4)],g=new xe({side:Qe,uniforms:vo.uniforms,vertexShader:`attribute vec2 place; varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform float time;
float sq(float x){ return x * x; }
${Jm}
void main(){
  float lit_; vec3 p = drift(lit_);
  local_ = position; place_ = place;
  float a = more.y + sin(time * .17 + more.z) * .16, c = cos(a), s = sin(a);
  float tip = sin(time * .5 + more.z) * .04;
  mat3 m = mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(cos(tip), sin(tip), 0., -sin(tip), cos(tip), 0., 0., 0., 1.);
  float seen = smoothstep(.0, .05, lit_);
  at_ = p + m * position * spot.w * seen; n_ = m * normal;
  it_ = vec4(more.x, power(lit_), distance(p, cameraPosition), more.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform sampler2D paper, pages;
${ln}
${tf}
void main(){
  ${Cn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); bool isIn = !gl_FrontFacing; if (isIn) n = -n;
  vec3 fibre = texture2D(paper, mix(place_, local_.xz, smoothstep(.7, .84, local_.y)) * 1.15 + it_.w).rgb;
  float edge = rim(n, v, 1.6);
  vec3 c = glow(local_, it_.y) * clamp(.30 + 1.25 * fibre.r - .5 * fibre.g, .1, 1.5) * mix(1., .55, edge) * (isIn ? 1.9 : 1.);
  if (abs(local_.z) > .18 && !isIn) {
    vec2 page = vec2(local_.x * sign(local_.z) / ${(vn.half*2).toFixed(3)} + .5, clamp((local_.y - .10) / .76, 0., 1.));
    float which = floor(it_.x + .5); vec2 cell = vec2(mod(which, ${_r}.), ${Nh-1}. - floor((which + .5) / ${_r}.));
    vec4 t = texture2D(pages, (cell + clamp(page, .01, .99)) / vec2(${_r}., ${Nh}.));
    float o = length(vec2(local_.x, local_.y - ${pn.toFixed(3)})) / .128;
    c *= exp(-smoothstep(1.03, .93, o) * vec3(4.2, 2.8, 1.1) * .95);
    c *= exp(-t.r * vec3(3.4, 5., 6.4));
    c = mix(c, vec3(1.05,.60,.16) * (.25 + it_.y * .55), min(t.g * 1.25, 1.) * step(o, 1.1));
  }
  c += mix(vec3(.72,.70,.66), vec3(.6,.52,.42), fibre.g * .6) * lit(at_, n) * .45;
  c += edge * skyAt(reflect(-v, n)) * .14;
  gl_FragColor = vec4(c, 1.);
}`});xs=new Be,yw.forEach((p,m)=>{let[y,w]=m?[Math.min(Zm,zs),zs]:[0,Math.min(Zm,zs)],M=new ls;M.setIndex(p.index);for(let S of["position","normal","place"])M.setAttribute(S,p.attributes[S]);M.setAttribute("spot",new Kn(l.subarray(y*4,w*4),4)),M.setAttribute("more",new Kn(h.subarray(y*4,w*4),4)),M.instanceCount=w-y;let T=new Jt(M,g);T.frustumCulled=!1,xs.add(T)});let _=new ls;_.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_.setIndex([0,1,2,0,2,3]),_.setAttribute("spot",d),_.setAttribute("more",f),_.instanceCount=zs,ks=new Jt(_,new xe({transparent:!0,depthWrite:!1,blending:vl,blendSrc:xa,blendDst:xa,uniforms:{...vo.uniforms,size:{value:new xt}},vertexShader:`uniform float time, isUnder; uniform vec2 size; varying vec2 on_; varying float power_; varying vec3 at_;
float sq(float x){ return x * x; }
${Jm}
void main(){
  float lit_; vec3 p = drift(lit_) + vec3(0., .36 * spot.w, 0.); at_ = p; on_ = position.xy;
  vec4 v = viewMatrix * vec4(p, 1.);
  v.xy += position.xy * spot.w * (1.05 + -v.z * .006);
  power_ = power(lit_);
  gl_Position = projectionMatrix * v;
}`,fragmentShader:`varying vec2 on_; varying float power_; varying vec3 at_; uniform float isUnder;
void main(){
  if (isUnder > .5 && at_.y < 0.) discard;
  float r = length(on_); float g = exp(-r * r * 7.) * .075 + exp(-r * r * 60.) * .06;
  gl_FragColor = vec4(vec3(1.,.42,.12) * g * power_ * smoothstep(1., .6, r), 1.);
}`})),ks.frustumCulled=!1,ks.renderOrder=5,xn.add(xs,ks),xs.visible=ks.visible=!1}function rf(i){xs&&(xs.visible=ks.visible=i)}var tg={en:{title:"Say Something",fake:"Your name, your picture, and a sentence that you never said. Today anybody can fake that in a minute.",trust:"Whether a post is really yours, only the platform knows. Everybody else has to believe it.",idea:"It would be better if every sentence carried its own proof.",stepOne:"You write something, and your device ties a knot around it. That knot is your signature. Only your secret key can tie it.",stepTwo:"Now somebody changes a single letter. And the knot no longer holds.",why:"Because every single letter is tied in. Change one, and the knot comes undone.",stepThree:"Anybody can check that on their own device. All it takes is your public name. No company has to be asked.",name:"There is already a network that works like this. It is called Nostr. It belongs to no company, and many different apps use it. If you leave one app, you take your name and your contacts along.",take:"Anybody can copy your photo. But without your key, nobody can sign as you.",next:"But do you have to give your key to every app for that?",s1:"Sign it",s2:"Any change shows",s3:"Anybody can check",sentence:{text:"I will not sell my boat.",at:9,to:"w",more:[11,"t"]},ago:"just now",stranger:"a stranger",record:"What the platform knows: somebody else wrote this.",replies:[["ida","Ida Holm","But you love that boat!"],["tomas","Tom\xE1s Rivera","I'll take it. How much?"]],proof:"the proof goes here",yours:"your sentence",signature:"your signature",device:"your device",secret:"your secret key",stays:"it stays on your device",tap:"Tap a letter to change it",fails:"The signature no longer fits.",devices:["Ida\u2019s device","Tom\xE1s\u2019s device","Amara\u2019s device"],fits:"Signed by Jonas. It fits.",changed:"Somebody changed this.",apps:["a chat app","a photo app","a music app"],who:"your name",contacts:"your contacts",key:"your key",give:"Your key, please?",holds:({text:i})=>`${i} The signature fits.`,broken:({text:i})=>`${i} The signature does not fit these words.`,truth:["The sentence on the lantern got a real fingerprint and a real signature, made on your device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.","The knot is drawn from the 64 bytes of that signature, which covers every single character. Whenever the knot came undone, the real check had just said no. The three copies in the boats were each checked for themselves.","The people and the post are invented. The threads from the letters and the two app windows are only drawn. The 48 sentences over the bay were each really signed here, with a key of its own.","One honest limit: a signature tells you which key has spoken. It does not tell you which person, and not whether it is true. And what is once out in the world, you can only ask to have deleted."]},de:{title:"Sag etwas",fake:"Dein Name, dein Bild und ein Satz, den du nie gesagt hast. So etwas f\xE4lscht heute jeder in einer Minute.",trust:"Ob ein Beitrag wirklich von dir ist, wei\xDF nur die Plattform. Alle anderen m\xFCssen es glauben.",idea:"Besser w\xE4re es, wenn jeder Satz seinen Beweis gleich mitbringt.",stepOne:"Du schreibst etwas, und dein Ger\xE4t kn\xFCpft einen Knoten darum. Dieser Knoten ist deine Unterschrift. Kn\xFCpfen kann ihn nur dein geheimer Schl\xFCssel.",stepTwo:"Jetzt \xE4ndert jemand einen einzigen Buchstaben. Und schon h\xE4lt der Knoten nicht mehr.",why:"Denn jeder einzelne Buchstabe ist mit eingekn\xFCpft. \xC4nderst du einen, geht der Knoten auf.",stepThree:"Nachpr\xFCfen kann das jeder, auf dem eigenen Ger\xE4t. Daf\xFCr reicht dein \xF6ffentlicher Name. Keine Firma muss gefragt werden.",name:"Ein Netz, das so funktioniert, gibt es schon. Es hei\xDFt Nostr. Es geh\xF6rt keiner Firma, und viele verschiedene Apps benutzen es. Verl\xE4sst du eine App, nimmst du deinen Namen und deine Kontakte einfach mit.",take:"Dein Foto kann jeder kopieren. Aber ohne deinen Schl\xFCssel kann niemand als du unterschreiben.",next:"Aber musst du daf\xFCr jeder App deinen Schl\xFCssel geben?",s1:"Unterschreiben",s2:"Jede \xC4nderung f\xE4llt auf",s3:"Jeder kann pr\xFCfen",sentence:{text:"Das ist kein Abschied.",at:8,to:"m",more:[0,"W"]},ago:"gerade eben",stranger:"ein Fremder",record:"Was die Plattform wei\xDF: Das hat jemand anderes geschrieben.",replies:[["ida","Ida Holm","Du gehst? Ach nein."],["tomas","Tom\xE1s Rivera","Mach\u2019s gut, Jonas!"]],proof:"hier kommt der Beweis hin",yours:"dein Satz",signature:"deine Unterschrift",device:"dein Ger\xE4t",secret:"dein geheimer Schl\xFCssel",stays:"er bleibt auf deinem Ger\xE4t",tap:"Tipp auf einen Buchstaben",fails:"Die Unterschrift passt nicht mehr.",devices:["Idas Ger\xE4t","Tom\xE1s\u2019 Ger\xE4t","Amaras Ger\xE4t"],fits:"Von Jonas unterschrieben. Passt.",changed:"Das hat jemand ver\xE4ndert.",apps:["eine Chat-App","eine Foto-App","eine Musik-App"],who:"dein Name",contacts:"deine Kontakte",key:"dein Schl\xFCssel",give:"Deinen Schl\xFCssel, bitte?",holds:({text:i})=>`${i} Die Unterschrift passt.`,broken:({text:i})=>`${i} Die Unterschrift passt nicht zu diesen Worten.`,truth:["Der Satz auf der Laterne hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Ger\xE4t und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schl\xFCssel ist weg, sobald du das hier schlie\xDFt.","Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet, und sie gilt f\xFCr jedes einzelne Zeichen. Immer wenn er aufging, hatte die echte Pr\xFCfung gerade Nein gesagt. Auch die drei Kopien in den Booten wurden jede f\xFCr sich gepr\xFCft.","Die Leute und der Beitrag sind erfunden. Die F\xE4den von den Buchstaben und die beiden App-Fenster sind nur gemalt. Die 48 S\xE4tze \xFCber der Bucht sind hier wirklich unterschrieben worden, jeder mit einem eigenen Schl\xFCssel.","Und ehrlich: Eine Unterschrift sagt dir, welcher Schl\xFCssel gesprochen hat. Sie sagt dir nicht, welcher Mensch, und auch nicht, ob es stimmt. Und was einmal drau\xDFen ist, kannst du nur noch zu l\xF6schen bitten."]}},Mw=[["Nora Lind","Shadows"],["Elif Ayd\u0131n","Handlee"],["Tom\xE1s Rivera","Grace"],["Amara Diallo","Sedgwick"],["Jonas Weidt","Nothing"],["Ida Holm","Aurore"],["Yuki Tanabe","Kurenaido"],["Plumb","Plex Mono"]],Qm=["Marck","Mansalva","Cedarville","Shadows","Kurenaido","Handlee","Nothing"],eg=["Marck","Aurore","Nothing","Shadows","Handlee","Grace","Sedgwick","Kurenaido","Mansalva","Cedarville","Plex Mono"],ww={en:`Eleven years I have been drawing this bridge.|Measure twice. Then ask somebody.|I still have the first sketch.
It holds. I did the sums four times.|Wind is only a number until you stand in it.|I miss the smell of my mother's kitchen.
The bread is out. Come while it's warm.|Who has my good knife?|The first loaf is for the early ones.
I'll sing again tomorrow.|Somebody hummed along. I heard you.|Quiet is a song too.
Forty years of other people's letters. This one is mine.|The light is on. It is always on.|Tea?
I remember the winter the bay froze over.|For my granddaughter, when she is old enough.|I danced here in 1961.
I only understood it when I built it.|Question of the day: why is the night dark?|My students know more than I do. Good.
Checked the drawings. Bolt 14 is loose.|Night shift. All quiet.|I am an agent. I sign with my own key.
It's a girl.|Day 100 without a cigarette.|Does anyone have a ladder?|I passed!|To whoever brought back my wallet: thank you.|The plums are ripe. Take some.
I was wrong about you.|Dad, your old radio works again.|Lost: grey cat. Answers to Captain.|We lost 4 to 0. Best day ever.|I'm learning to swim. I'm 58.|Look up. Right now.
The heron is back.|I quit today. So happy.|She said yes.|Free apples. Bring a bag.|Good night, everybody.|I wrote a poem. It doesn't rhyme.
Who else can't sleep?|Your song got me through the winter.|Found: grey cat.|I can show you guitar.|Rain at last.|First message. Hello, world.`,de:`Seit elf Jahren zeichne ich diese Br\xFCcke.|Zweimal messen. Dann jemanden fragen.|Die erste Skizze hab ich noch.
Sie h\xE4lt. Ich hab viermal gerechnet.|Wind ist nur eine Zahl, bis man drin steht.|Mir fehlt der Geruch von Mamas K\xFCche.
Das Brot ist raus. Kommt, solange es warm ist.|Wer hat mein gutes Messer?|Der erste Laib ist f\xFCr die Fr\xFChen.
Morgen singe ich wieder.|Da hat jemand mitgesummt. Ich hab dich geh\xF6rt.|Stille ist auch ein Lied.
Vierzig Jahre fremde Briefe. Der hier ist meiner.|Das Licht ist an. Es ist immer an.|Tee?
Ich wei\xDF noch, wie die Bucht zugefroren war.|F\xFCr meine Enkelin, wenn sie gro\xDF ist.|1961 hab ich hier getanzt.
Verstanden hab ich es erst beim Bauen.|Frage des Tages: Warum ist die Nacht dunkel?|Meine Sch\xFCler wissen mehr als ich. Gut so.
Zeichnungen gepr\xFCft. Schraube 14 ist locker.|Nachtschicht. Alles ruhig.|Ich bin ein Agent und unterschreibe mit eigenem Schl\xFCssel.
Es ist ein M\xE4dchen.|Tag 100 ohne Zigarette.|Hat jemand eine Leiter?|Bestanden!|Wer immer mein Portemonnaie gebracht hat: danke.|Die Pflaumen sind reif. Nehmt euch welche.
Ich hab mich in dir get\xE4uscht.|Papa, dein altes Radio l\xE4uft wieder.|Graue Katze entlaufen. H\xF6rt auf K\xE4pt'n.|0:4 verloren. Sch\xF6nster Tag.|Ich lerne schwimmen. Mit 58.|Schau nach oben. Jetzt.
Der Reiher ist wieder da.|Heute gek\xFCndigt. Bin so froh.|Sie hat Ja gesagt.|\xC4pfel zu verschenken. Tasche mitbringen.|Gute Nacht zusammen.|Ich hab ein Gedicht geschrieben. Es reimt sich nicht.
Wer kann auch nicht schlafen?|Dein Lied hat mich durch den Winter gebracht.|Graue Katze gefunden.|Ich zeig dir, wie man Gitarre spielt.|Endlich Regen.|Erste Nachricht. Hallo, Welt.`},ng=i=>ww[i].split(/[|\n]/).map((t,e)=>{let[n,s]=Mw[Math.floor(e/3)]??[];return{text:t,by:n,hand:s??Qm[e%Qm.length]}});function of(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function _o(i,t=""){if(!Number.isSafeInteger(i)||i<0){let e=t&&`"${t}" `;throw new Error(`${e}expected integer >= 0, got ${i}`)}}function nn(i,t,e=""){let n=of(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function af(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function sg(i,t){nn(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function qa(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function Oh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ti(i,t){return i<<32-t|i>>>t}var rg=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Sw=Array.from({length:256},(i,t)=>t.toString(16).padStart(2,"0"));function ui(i){if(nn(i),rg)return i.toHex();let t="";for(let e=0;e<i.length;e++)t+=Sw[i[e]];return t}var vs={_0:48,_9:57,A:65,F:70,a:97,f:102};function ig(i){if(i>=vs._0&&i<=vs._9)return i-vs._0;if(i>=vs.A&&i<=vs.F)return i-(vs.A-10);if(i>=vs.a&&i<=vs.f)return i-(vs.a-10)}function _n(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(rg)return Uint8Array.fromHex(i);let t=i.length,e=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(e);for(let s=0,r=0;s<e;s++,r+=2){let o=ig(i.charCodeAt(r)),a=ig(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function og(i){if(typeof i!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(i))}function Hs(...i){let t=0;for(let n=0;n<i.length;n++){let s=i[n];nn(s),t+=s.length}let e=new Uint8Array(t);for(let n=0,s=0;n<i.length;n++){let r=i[n];e.set(r,s),s+=r.length}return e}function ag(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}function Xa(i=32){let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return t.getRandomValues(new Uint8Array(i))}var cg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function lg(i,t,e){return i&t^~i&e}function hg(i,t,e){return i&t^i&e^t&e}var Fh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Oh(this.buffer)}update(t){af(this),nn(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=Oh(t);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){af(this),sg(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,qa(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)e[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Oh(t),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},_s=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Ew=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Vs=new Uint32Array(64),cf=class extends Fh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[t,e,n,s,r,o,a,c]}set(t,e,n,s,r,o,a,c){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(t,e){for(let u=0;u<16;u++,e+=4)Vs[u]=t.getUint32(e,!1);for(let u=16;u<64;u++){let d=Vs[u-15],f=Vs[u-2],g=Ti(d,7)^Ti(d,18)^d>>>3,_=Ti(f,17)^Ti(f,19)^f>>>10;Vs[u]=_+Vs[u-7]+g+Vs[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let d=Ti(a,6)^Ti(a,11)^Ti(a,25),f=h+d+lg(a,c,l)+Ew[u]+Vs[u]|0,_=(Ti(n,2)^Ti(n,13)^Ti(n,22))+hg(n,s,r)|0;h=l,l=c,c=a,a=o+f|0,o=r,r=s,s=n,n=f+_|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){qa(Vs)}destroy(){this.set(0,0,0,0,0,0,0,0),qa(this.buffer)}},lf=class extends cf{A=_s[0]|0;B=_s[1]|0;C=_s[2]|0;D=_s[3]|0;E=_s[4]|0;F=_s[5]|0;G=_s[6]|0;H=_s[7]|0;constructor(){super(32)}};var Ya=ag(()=>new lf,cg(1));var uf=BigInt(0),hf=BigInt(1);function df(i,t=""){if(typeof i!="boolean"){let e=t&&`"${t}" `;throw new Error(e+"expected boolean, got type="+typeof i)}return i}function Tw(i){if(typeof i=="bigint"){if(!Rw(i))throw new Error("positive bigint expected, got "+i)}else _o(i);return i}function ug(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?uf:BigInt("0x"+i)}function yo(i){return ug(ui(i))}function ff(i){return ug(ui(Aw(nn(i)).reverse()))}function zh(i,t){_o(t),i=Tw(i);let e=_n(i.toString(16).padStart(t*2,"0"));if(e.length!==t)throw new Error("number too large");return e}function pf(i,t){return zh(i,t).reverse()}function Aw(i){return Uint8Array.from(i)}function dg(i){return Uint8Array.from(i,(t,e)=>{let n=t.charCodeAt(0);if(t.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[e]}" with code ${n} at position ${e}`);return n})}var Rw=i=>typeof i=="bigint"&&uf<=i;function mf(i){let t;for(t=0;i>uf;i>>=hf,t+=1);return t}var kh=i=>(hf<<BigInt(i))-hf;function Hh(i,t={},e={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(t,!1),s(e,!0)}function gf(i){let t=new WeakMap;return(e,...n)=>{let s=t.get(e);if(s!==void 0)return s;let r=i(e,...n);return t.set(e,r),r}}var zn=BigInt(0),In=BigInt(1),yr=BigInt(2),mg=BigInt(3),gg=BigInt(4),xg=BigInt(5),Cw=BigInt(7),vg=BigInt(8),Iw=BigInt(9),_g=BigInt(16);function Ai(i,t){let e=i%t;return e>=zn?e:t+e}function ni(i,t,e){let n=i;for(;t-- >zn;)n*=n,n%=e;return n}function fg(i,t){if(i===zn)throw new Error("invert: expected non-zero number");if(t<=zn)throw new Error("invert: expected positive modulus, got "+t);let e=Ai(i,t),n=t,s=zn,r=In,o=In,a=zn;for(;e!==zn;){let l=n/e,h=n%e,u=s-o*l,d=r-a*l;n=e,e=h,s=o,r=a,o=u,a=d}if(n!==In)throw new Error("invert: does not exist");return Ai(s,t)}function vf(i,t,e){if(!i.eql(i.sqr(t),e))throw new Error("Cannot find square root")}function yg(i,t){let e=(i.ORDER+In)/gg,n=i.pow(t,e);return vf(i,n,t),n}function Lw(i,t){let e=(i.ORDER-xg)/vg,n=i.mul(t,yr),s=i.pow(n,e),r=i.mul(t,s),o=i.mul(i.mul(r,yr),s),a=i.mul(r,i.sub(o,i.ONE));return vf(i,a,t),a}function Pw(i){let t=bo(i),e=bg(i),n=e(t,t.neg(t.ONE)),s=e(t,n),r=e(t,t.neg(n)),o=(i+Cw)/_g;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),d=a.mul(l,r),f=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(d,u,g);let _=a.eql(a.sqr(h),c),p=a.cmov(l,h,_);return vf(a,p,c),p}}function bg(i){if(i<mg)throw new Error("sqrt is not defined for small field");let t=i-In,e=0;for(;t%yr===zn;)t/=yr,e++;let n=yr,s=bo(i);for(;pg(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(e===1)return yg;let r=s.pow(n,t),o=(t+In)/yr;return function(c,l){if(c.is0(l))return l;if(pg(c,l)!==1)throw new Error("Cannot find square root");let h=e,u=c.mul(c.ONE,r),d=c.pow(l,t),f=c.pow(l,o);for(;!c.eql(d,c.ONE);){if(c.is0(d))return c.ZERO;let g=1,_=c.sqr(d);for(;!c.eql(_,c.ONE);)if(g++,_=c.sqr(_),g===h)throw new Error("Cannot find square root");let p=In<<BigInt(h-g-1),m=c.pow(u,p);h=g,u=c.sqr(m),d=c.mul(d,u),f=c.mul(f,m)}return f}}function Dw(i){return i%gg===mg?yg:i%vg===xg?Lw:i%_g===Iw?Pw(i):bg(i)}var Nw=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mg(i){let t={ORDER:"bigint",BYTES:"number",BITS:"number"},e=Nw.reduce((n,s)=>(n[s]="function",n),t);return Hh(i,e),i}function Uw(i,t,e){if(e<zn)throw new Error("invalid exponent, negatives unsupported");if(e===zn)return i.ONE;if(e===In)return t;let n=i.ONE,s=t;for(;e>zn;)e&In&&(n=i.mul(n,s)),s=i.sqr(s),e>>=In;return n}function _f(i,t,e=!1){let n=new Array(t.length).fill(e?i.ZERO:void 0),s=t.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return t.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function pg(i,t){let e=(i.ORDER-In)/yr,n=i.pow(t,e),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function Bw(i,t){t!==void 0&&_o(t);let e=t!==void 0?t:i.toString(2).length,n=Math.ceil(e/8);return{nBitLength:e,nByteLength:n}}var xf=class{ORDER;BITS;BYTES;isLE;ZERO=zn;ONE=In;_lengths;_sqrt;_mod;constructor(t,e={}){if(t<=zn)throw new Error("invalid field: expected ORDER > 0, got "+t);let n;this.isLE=!1,e!=null&&typeof e=="object"&&(typeof e.BITS=="number"&&(n=e.BITS),typeof e.sqrt=="function"&&(this.sqrt=e.sqrt),typeof e.isLE=="boolean"&&(this.isLE=e.isLE),e.allowedLengths&&(this._lengths=e.allowedLengths?.slice()),typeof e.modFromBytes=="boolean"&&(this._mod=e.modFromBytes));let{nBitLength:s,nByteLength:r}=Bw(t,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(t){return Ai(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof t);return zn<=t&&t<this.ORDER}is0(t){return t===zn}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&In)===In}neg(t){return Ai(-t,this.ORDER)}eql(t,e){return t===e}sqr(t){return Ai(t*t,this.ORDER)}add(t,e){return Ai(t+e,this.ORDER)}sub(t,e){return Ai(t-e,this.ORDER)}mul(t,e){return Ai(t*e,this.ORDER)}pow(t,e){return Uw(this,t,e)}div(t,e){return Ai(t*fg(e,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,e){return t+e}subN(t,e){return t-e}mulN(t,e){return t*e}inv(t){return fg(t,this.ORDER)}sqrt(t){return this._sqrt||(this._sqrt=Dw(this.ORDER)),this._sqrt(this,t)}toBytes(t){return this.isLE?pf(t,this.BYTES):zh(t,this.BYTES)}fromBytes(t,e=!1){nn(t);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(t.length)||t.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let l=new Uint8Array(s);l.set(t,r?0:l.length-t.length),t=l}if(t.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+t.length);let c=r?ff(t):yo(t);if(a&&(c=Ai(c,o)),!e&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(t){return _f(this,t)}cmov(t,e,n){return n?e:t}};function bo(i,t={}){return new xf(i,t)}function wg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let t=i.toString(2).length;return Math.ceil(t/8)}function Ow(i){let t=wg(i);return t+Math.ceil(t/2)}function Sg(i,t,e=!1){nn(i);let n=i.length,s=wg(t),r=Ow(t);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=e?ff(i):yo(i),a=Ai(o,t-In)+In;return e?pf(a,s):zh(a,s)}var Mo=BigInt(0),br=BigInt(1);function $a(i,t){let e=t.negate();return i?e:t}function wf(i,t){let e=_f(i.Fp,t.map(n=>n.Z));return t.map((n,s)=>i.fromAffine(n.toAffine(e[s])))}function Rg(i,t){if(!Number.isSafeInteger(i)||i<=0||i>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+i)}function yf(i,t){Rg(i,t);let e=Math.ceil(t/i)+1,n=2**(i-1),s=2**i,r=kh(i),o=BigInt(i);return{windows:e,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Eg(i,t,e){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=e,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=br);let l=t*n,h=l+Math.abs(a)-1,u=a===0,d=a<0,f=t%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:d,isNegF:f,offsetF:l}}var bf=new WeakMap,Cg=new WeakMap;function Mf(i){return Cg.get(i)||1}function Tg(i){if(i!==Mo)throw new Error("invalid wNAF")}var Vh=class{BASE;ZERO;Fn;bits;constructor(t,e){this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=e}_unsafeLadder(t,e,n=this.ZERO){let s=t;for(;e>Mo;)e&br&&(n=n.add(s)),s=s.double(),e>>=br;return n}precomputeWindow(t,e){let{windows:n,windowSize:s}=yf(e,this.bits),r=[],o=t,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(t,e,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=yf(t,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:d,offsetF:f}=Eg(n,a,o);n=c,h?r=r.add($a(d,e[f])):s=s.add($a(u,e[l]))}return Tg(n),{p:s,f:r}}wNAFUnsafe(t,e,n,s=this.ZERO){let r=yf(t,this.bits);for(let o=0;o<r.windows&&n!==Mo;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Eg(n,o,r);if(n=a,!l){let u=e[c];s=s.add(h?u.negate():u)}}return Tg(n),s}getPrecomputes(t,e,n){let s=bf.get(e);return s||(s=this.precomputeWindow(e,t),t!==1&&(typeof n=="function"&&(s=n(s)),bf.set(e,s))),s}cached(t,e,n){let s=Mf(t);return this.wNAF(s,this.getPrecomputes(s,t,n),e)}unsafe(t,e,n,s){let r=Mf(t);return r===1?this._unsafeLadder(t,e,s):this.wNAFUnsafe(r,this.getPrecomputes(r,t,n),e,s)}createCache(t,e){Rg(e,this.bits),Cg.set(t,e),bf.delete(t)}hasCache(t){return Mf(t)!==1}};function Ig(i,t,e,n){let s=t,r=i.ZERO,o=i.ZERO;for(;e>Mo||n>Mo;)e&br&&(r=r.add(s)),n&br&&(o=o.add(s)),s=s.double(),e>>=br,n>>=br;return{p1:r,p2:o}}function Ag(i,t,e){if(t){if(t.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mg(t),t}else return bo(i,{isLE:e})}function Lg(i,t,e={},n){if(n===void 0&&(n=i==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=t[c];if(!(typeof l=="bigint"&&l>Mo))throw new Error(`CURVE.${c} must be positive bigint`)}let s=Ag(t.p,e.Fp,n),r=Ag(t.n,e.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(t[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:s,Fn:r}}function Sf(i,t){return function(n){let s=i(n);return{secretKey:s,publicKey:t(s)}}}var Pg=(i,t)=>(i+(i>=0?t:-t)/zw)/t;function Fw(i,t,e){let[[n,s],[r,o]]=t,a=Pg(o*i,e),c=Pg(-s*i,e),l=i-a*n-c*r,h=-a*s-c*o,u=l<Za,d=h<Za;u&&(l=-l),d&&(h=-h);let f=kh(Math.ceil(mf(e)/2))+Wh;if(l<Za||l>=f||h<Za||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:d,k2:h}}var Za=BigInt(0),Wh=BigInt(1),zw=BigInt(2),Gh=BigInt(3),kw=BigInt(4);function Dg(i,t={}){let e=Lg("weierstrass",i,t),{Fp:n,Fn:s}=e,r=e.CURVE,{h:o,n:a}=r;Hh(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=t;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Vw(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(V,C,D){let{x:z,y:J}=C.toAffine(),W=n.toBytes(z);if(df(D,"isCompressed"),D){h();let k=!n.isOdd(J);return Hs(Hw(k),W)}else return Hs(Uint8Array.of(4),W,n.toBytes(J))}function d(V){nn(V,void 0,"Point");let{publicKey:C,publicKeyUncompressed:D}=l,z=V.length,J=V[0],W=V.subarray(1);if(z===C&&(J===2||J===3)){let k=n.fromBytes(W);if(!n.isValid(k))throw new Error("bad point: is not on curve, wrong x");let G=_(k),Z;try{Z=n.sqrt(G)}catch(Dt){let tt=Dt instanceof Error?": "+Dt.message:"";throw new Error("bad point: is not on curve, sqrt error"+tt)}h();let ct=n.isOdd(Z);return(J&1)===1!==ct&&(Z=n.neg(Z)),{x:k,y:Z}}else if(z===D&&J===4){let k=n.BYTES,G=n.fromBytes(W.subarray(0,k)),Z=n.fromBytes(W.subarray(k,k*2));if(!p(G,Z))throw new Error("bad point: is not on curve");return{x:G,y:Z}}else throw new Error(`bad point: got length ${z}, expected compressed=${C} or uncompressed=${D}`)}let f=t.toBytes||u,g=t.fromBytes||d;function _(V){let C=n.sqr(V),D=n.mul(C,V);return n.add(n.add(D,n.mul(V,r.a)),r.b)}function p(V,C){let D=n.sqr(C),z=_(V);return n.eql(D,z)}if(!p(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let m=n.mul(n.pow(r.a,Gh),kw),y=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(m,y)))throw new Error("bad curve params: a or b");function w(V,C,D=!1){if(!n.isValid(C)||D&&n.is0(C))throw new Error(`bad point coordinate ${V}`);return C}function M(V){if(!(V instanceof L))throw new Error("Weierstrass Point expected")}function T(V){if(!c||!c.basises)throw new Error("no endo");return Fw(V,c.basises,s.ORDER)}let S=gf((V,C)=>{let{X:D,Y:z,Z:J}=V;if(n.eql(J,n.ONE))return{x:D,y:z};let W=V.is0();C==null&&(C=W?n.ONE:n.inv(J));let k=n.mul(D,C),G=n.mul(z,C),Z=n.mul(J,C);if(W)return{x:n.ZERO,y:n.ZERO};if(!n.eql(Z,n.ONE))throw new Error("invZ was invalid");return{x:k,y:G}}),v=gf(V=>{if(V.is0()){if(t.allowInfinityPoint&&!n.is0(V.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:D}=V.toAffine();if(!n.isValid(C)||!n.isValid(D))throw new Error("bad point: x or y not field elements");if(!p(C,D))throw new Error("bad point: equation left != right");if(!V.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function E(V,C,D,z,J){return D=new L(n.mul(D.X,V),D.Y,D.Z),C=$a(z,C),D=$a(J,D),C.add(D)}class L{static BASE=new L(r.Gx,r.Gy,n.ONE);static ZERO=new L(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,D,z){this.X=w("x",C),this.Y=w("y",D,!0),this.Z=w("z",z),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:D,y:z}=C||{};if(!C||!n.isValid(D)||!n.isValid(z))throw new Error("invalid affine point");if(C instanceof L)throw new Error("projective point not allowed");return n.is0(D)&&n.is0(z)?L.ZERO:new L(D,z,n.ONE)}static fromBytes(C){let D=L.fromAffine(g(nn(C,void 0,"point")));return D.assertValidity(),D}static fromHex(C){return L.fromBytes(_n(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,D=!0){return F.createCache(this,C),D||this.multiply(Gh),this}assertValidity(){v(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){M(C);let{X:D,Y:z,Z:J}=this,{X:W,Y:k,Z:G}=C,Z=n.eql(n.mul(D,G),n.mul(W,J)),ct=n.eql(n.mul(z,G),n.mul(k,J));return Z&&ct}negate(){return new L(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:D}=r,z=n.mul(D,Gh),{X:J,Y:W,Z:k}=this,G=n.ZERO,Z=n.ZERO,ct=n.ZERO,dt=n.mul(J,J),Dt=n.mul(W,W),tt=n.mul(k,k),ht=n.mul(J,W);return ht=n.add(ht,ht),ct=n.mul(J,k),ct=n.add(ct,ct),G=n.mul(C,ct),Z=n.mul(z,tt),Z=n.add(G,Z),G=n.sub(Dt,Z),Z=n.add(Dt,Z),Z=n.mul(G,Z),G=n.mul(ht,G),ct=n.mul(z,ct),tt=n.mul(C,tt),ht=n.sub(dt,tt),ht=n.mul(C,ht),ht=n.add(ht,ct),ct=n.add(dt,dt),dt=n.add(ct,dt),dt=n.add(dt,tt),dt=n.mul(dt,ht),Z=n.add(Z,dt),tt=n.mul(W,k),tt=n.add(tt,tt),dt=n.mul(tt,ht),G=n.sub(G,dt),ct=n.mul(tt,Dt),ct=n.add(ct,ct),ct=n.add(ct,ct),new L(G,Z,ct)}add(C){M(C);let{X:D,Y:z,Z:J}=this,{X:W,Y:k,Z:G}=C,Z=n.ZERO,ct=n.ZERO,dt=n.ZERO,Dt=r.a,tt=n.mul(r.b,Gh),ht=n.mul(D,W),_t=n.mul(z,k),Ct=n.mul(J,G),Mt=n.add(D,z),It=n.add(W,k);Mt=n.mul(Mt,It),It=n.add(ht,_t),Mt=n.sub(Mt,It),It=n.add(D,J);let pe=n.add(W,G);return It=n.mul(It,pe),pe=n.add(ht,Ct),It=n.sub(It,pe),pe=n.add(z,J),Z=n.add(k,G),pe=n.mul(pe,Z),Z=n.add(_t,Ct),pe=n.sub(pe,Z),dt=n.mul(Dt,It),Z=n.mul(tt,Ct),dt=n.add(Z,dt),Z=n.sub(_t,dt),dt=n.add(_t,dt),ct=n.mul(Z,dt),_t=n.add(ht,ht),_t=n.add(_t,ht),Ct=n.mul(Dt,Ct),It=n.mul(tt,It),_t=n.add(_t,Ct),Ct=n.sub(ht,Ct),Ct=n.mul(Dt,Ct),It=n.add(It,Ct),ht=n.mul(_t,It),ct=n.add(ct,ht),ht=n.mul(pe,It),Z=n.mul(Mt,Z),Z=n.sub(Z,ht),ht=n.mul(Mt,_t),dt=n.mul(pe,dt),dt=n.add(dt,ht),new L(Z,ct,dt)}subtract(C){return this.add(C.negate())}is0(){return this.equals(L.ZERO)}multiply(C){let{endo:D}=t;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let z,J,W=k=>F.cached(this,k,G=>wf(L,G));if(D){let{k1neg:k,k1:G,k2neg:Z,k2:ct}=T(C),{p:dt,f:Dt}=W(G),{p:tt,f:ht}=W(ct);J=Dt.add(ht),z=E(D.beta,dt,tt,k,Z)}else{let{p:k,f:G}=W(C);z=k,J=G}return wf(L,[z,J])[0]}multiplyUnsafe(C){let{endo:D}=t,z=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===Za||z.is0())return L.ZERO;if(C===Wh)return z;if(F.hasCache(this))return this.multiply(C);if(D){let{k1neg:J,k1:W,k2neg:k,k2:G}=T(C),{p1:Z,p2:ct}=Ig(L,z,W,G);return E(D.beta,Z,ct,J,k)}else return F.unsafe(z,C)}toAffine(C){return S(this,C)}isTorsionFree(){let{isTorsionFree:C}=t;return o===Wh?!0:C?C(L,this):F.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=t;return o===Wh?this:C?C(L,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return df(C,"isCompressed"),this.assertValidity(),f(L,this,C)}toHex(C=!0){return ui(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let U=s.BITS,F=new Vh(L,t.endo?Math.ceil(U/2):U);return L.BASE.precompute(8),L}function Hw(i){return Uint8Array.of(i?2:3)}function Vw(i,t){return{secretKey:t.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}var Yh={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Gw={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Ww=BigInt(0),Ef=BigInt(2);function qw(i){let t=Yh.p,e=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%t,h=l*l*i%t,u=ni(h,e,t)*h%t,d=ni(u,e,t)*h%t,f=ni(d,Ef,t)*l%t,g=ni(f,s,t)*f%t,_=ni(g,r,t)*g%t,p=ni(_,a,t)*_%t,m=ni(p,c,t)*p%t,y=ni(m,a,t)*_%t,w=ni(y,e,t)*h%t,M=ni(w,o,t)*g%t,T=ni(M,n,t)*l%t,S=ni(T,Ef,t);if(!qh.eql(qh.sqr(S),i))throw new Error("Cannot find square root");return S}var qh=bo(Yh.p,{sqrt:qw}),wo=Dg(Yh,{Fp:qh,endo:Gw});var Ng={};function Xh(i,...t){let e=Ng[i];if(e===void 0){let n=Ya(dg(i));e=Hs(n,n),Ng[i]=e}return Ya(Hs(e,...t))}var Af=i=>i.toBytes(!0).slice(1),Rf=i=>i%Ef===Ww;function Tf(i){let{Fn:t,BASE:e}=wo,n=t.fromBytes(i),s=e.multiply(n);return{scalar:Rf(s.y)?n:t.neg(n),bytes:Af(s)}}function Bg(i){let t=qh;if(!t.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let e=t.create(i*i),n=t.create(e*i+BigInt(7)),s=t.sqrt(n);Rf(s)||(s=t.neg(s));let r=wo.fromAffine({x:i,y:s});return r.assertValidity(),r}var Ja=yo;function Og(...i){return wo.Fn.create(Ja(Xh("BIP0340/challenge",...i)))}function Ug(i){return Tf(i).bytes}function Xw(i,t,e=Xa(32)){let{Fn:n}=wo,s=nn(i,void 0,"message"),{bytes:r,scalar:o}=Tf(t),a=nn(e,32,"auxRand"),c=n.toBytes(o^Ja(Xh("BIP0340/aux",a))),l=Xh("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=Tf(l),d=Og(h,r,s),f=new Uint8Array(64);if(f.set(h,0),f.set(n.toBytes(n.create(u+d*o)),32),!Fg(f,s,r))throw new Error("sign: Invalid signature produced");return f}function Fg(i,t,e){let{Fp:n,Fn:s,BASE:r}=wo,o=nn(i,64,"signature"),a=nn(t,void 0,"message"),c=nn(e,32,"publicKey");try{let l=Bg(Ja(c)),h=Ja(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=Ja(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let d=Og(s.toBytes(h),Af(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(d))),{x:g,y:_}=f.toAffine();return!(f.is0()||!Rf(_)||g!==h)}catch{return!1}}var Ka=(()=>{let e=(n=Xa(48))=>Sg(n,Yh.n);return{keygen:Sf(e,Ug),getPublicKey:Ug,sign:Xw,verify:Fg,Point:wo,utils:{randomSecretKey:e,taggedHash:Xh,lift_x:Bg,pointToBytes:Af},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();function Cf(){let i=Ka.utils.randomSecretKey();return{secret:i,pubkey:ui(Ka.getPublicKey(i))}}var zg=({pubkey:i,created_at:t,kind:e,tags:n,content:s})=>ui(Ya(og(JSON.stringify([0,i,t,e,n,s]))));function If(i,t){let e={pubkey:i.pubkey,created_at:Math.floor(Date.now()/1e3),kind:1,tags:[],content:t},n=zg(e);return{...e,id:n,sig:ui(Ka.sign(_n(n),i.secret))}}function kg(i,t=i.content){return Ka.verify(_n(i.sig),_n(zg({...i,content:t})),_n(i.pubkey))}function Hg(i){let t="qpzry9x8gf2tvdw0s3jn54khce6mua7l",e=[],n=0,s=0;for(let c of _n(i)){for(n=n<<8|c,s+=8;s>=5;s-=5)e.push(n>>s-5&31);n&=(1<<s)-1}s&&e.push(n<<5-s&31);let r=c=>c.reduce((l,h)=>[996825010,642813549,513874426,1027748829,705979059].reduce((u,d,f)=>l>>>25>>f&1?u^d:u,(l&33554431)<<5^h),1),o=[..."npub"].map(c=>c.charCodeAt(0)),a=r([...o.map(c=>c>>5),0,...o.map(c=>c&31),...e,0,0,0,0,0,0])^1;return`npub1${[...e,...Array.from({length:6},(c,l)=>a>>>5*(5-l)&31)].map(c=>t[c]).join("")}`}var he=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),vt=(i,t,e)=>i+(t-i)*e,Ws=i=>(i=he(i))*i*(3-2*i),bt=(i,t,e)=>Ws((e-i)/(t-i)),te=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Ve=Math.PI*2;function tc(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Q=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),l3=Object.keys(Q).length,Yg=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ft=Object.fromEntries(Yg.map((i,t)=>[i,t])),Yw={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},$w={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Zw={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},Jw=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Lf=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Kw=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],jw=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Wi=(i,t)=>i[Math.floor(t*i.length)%i.length];function Qw(i,t){let e=tc(i+11),n=Wi(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Wi(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,o={skin:Wi(Jw,e()),coat:Wi(Lf,e()),legs:Wi(Kw,e()),accent:Wi(Lf,e()),hair:r?"#e9e2d6":Wi(jw,e()),trim:Wi(Lf,e()),shoe:Wi(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:vt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":Wi(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function tS({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?Zw[i]:Qw(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let c={...Yw,...a,...s,child:e};return n&&(c.height=n),o||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...$w,...a.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=t+(i?i.length*13+i.charCodeAt(0):0),c}function eS(i){let t=i.height,e=i.child?he((1.5-t)/.5):0,n=vt(.136,.121,e),s=t-n*2,r=s*vt(.606,.575,e),o=s*vt(.958,.945,e),a=t/1.68,c=vt(.158,.142,e)*i.wide*vt(1,a,.8),l=(o-r)*vt(.55,.6,e),h=l*.86,u=1+i.belly*.1,d=[c+l*.16*u,o-.03-l*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],g=([w,M,T])=>[-w,M,T],_=.078*vt(1,a,.7)*(1+i.belly*.2),p=.07*vt(1,a,.6),m=vt(p,r,.515),y=[];y[Q.pelvis]=[0,r+.03*a,0],y[Q.spine]=[0,vt(r,o,.3),-.01],y[Q.chest]=[0,vt(r,o,.62),-.015],y[Q.neck]=[0,o+.01,-.012],y[Q.head]=[0,s+.03*a,0],y[Q.armL]=[c,o-.03,-.012],y[Q.foreL]=d,y[Q.handL]=f,y[Q.armR]=g(y[Q.armL]),y[Q.foreR]=g(d),y[Q.handR]=g(f),y[Q.legL]=[_,r,0],y[Q.shinL]=[_,m,.012],y[Q.footL]=[_,p,-.01],y[Q.legR]=g(y[Q.legL]),y[Q.shinR]=g(y[Q.shinL]),y[Q.footR]=g(y[Q.footL]);for(let w of["skirtF","skirtB","skirtL","skirtR"])y[Q[w]]=[0,r+.03*a,0];return y[Q.skirtF2]=[0,m,.09],y[Q.skirtB2]=[0,m,-.09],y[Q.tail]=[.05*a,o+.02,.1*a],y[Q.tail2]=[.06*a,o-.17*a,.13*a],y[Q.lamp]=[0,0,0],y[Q.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:c,arm:l,fore:h,hx:_,ankle:p,knee:m,thigh:r-m,shin:m-p,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Uf=class{constructor(t,e){this.detail=t,this.random=tc(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:c=.0016,from:l=0,to:h=Ve}){let u=Array.isArray(e)?e:Array.from({length:e+1},(w,M)=>M/e),d=a?t+1:t,f=this.points.length/3,g=[];for(let w of u)for(let M=0;M<d;M++)g.push(n(l+(h-l)*M/t,w,M,t));let _=[];for(let w=0;w+1<u.length;w++)for(let M=0;M<t;M++){let T=w*d+M,S=w*d+(M+1)%d,v=T+d,E=S+d,L=(M+w)%2?[T,S,v,S,E,v]:[T,S,E,T,E,v];_.push(...o?L.reverse():L)}let p=()=>{let w=g.map(()=>[0,0,0]);for(let M=0;M<_.length;M+=3){let[T,S,v]=[g[_[M]],g[_[M+1]],g[_[M+2]]],[E,L,U,F,V,C]=[S[0]-T[0],S[1]-T[1],S[2]-T[2],v[0]-T[0],v[1]-T[1],v[2]-T[2]],D=[L*C-U*V,U*F-E*C,E*V-L*F];for(let z=0;z<3;z++)for(let J=0;J<3;J++)w[_[M+z]][J]+=D[J]}for(let M of w){let T=Math.hypot(...M)||1;for(let S=0;S<3;S++)M[S]/=T}return w},m=p();c>0&&(g.forEach((w,M)=>{let T=g[M+(M%d===d-1?-1:1)],S=(this.random()-.5)*2*c*he(Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2])/.009);for(let v=0;v<3;v++)w[v]+=m[M][v]*S}),m=p());let y=0;for(let w of u)for(let M=0;M<d;M++,y++){let T=l+(h-l)*M/t,[S,v=1,E=0]=s(T,w,g[y]);this.points.push(...g[y]),this.normals.push(...m[y]),this.slots.push(S),this.shades.push(v),this.warms.push(E);let L=r(g[y],T,w).filter(([,F])=>F>.004).sort((F,V)=>V[1]-F[1]).slice(0,4),U=L.reduce((F,[,V])=>F+V,0)||1;for(let F=0;F<4;F++)this.bones.push(L[F]?.[0]??0),this.weights.push((L[F]?.[1]??0)/U)}for(let w of _)this.index.push(f+w)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:c}){let l=a?new rn().setFromEuler(new ci(...a)):void 0,h=new O;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:c,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*e[0],-Math.cos(f)*e[1],Math.cos(u)*Math.sin(f)*e[2]),l&&h.applyQuaternion(l),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:c,inside:l=!1}){let h=Ri(t.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[u,d,f,g,_]=[new O,new O,new O,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!l,at:(p,m)=>{h(m,g),h(Math.min(1,m+.01),_);let y=h(Math.max(0,m-.01),[]);u.set(_[0]-y[0],_[1]-y[1],_[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let w=g[3],M=c?c(p,m):1,[T,S]=[Math.sin(p)*w*M,Math.cos(p)*w*g[4]*o*M];return[g[0]+d.x*T+f.x*S,g[1]+d.y*T+f.y*S,g[2]+d.z*T+f.z*S]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:c=6,paint:l,bind:h,round:u=0}){let[d,f]=[this.count(a,2)+2,this.count(c,2)+2],g=.01,_=(m,y)=>he((m-1)/(y-2)),p=(m,y,w)=>{let M=vt(e,n,m),T=vt(s,r,y);u&&(M=vt(M,(e+n)/2,u*(1-y)**4));let S=t(M,T),[v,E]=[t(M+g,T),t(M,T+g)],[L,U,F,V,C,D]=[v[0]-S[0],v[1]-S[1],v[2]-S[2],E[0]-S[0],E[1]-S[1],E[2]-S[2]],z=[U*D-F*C,F*V-L*D,L*C-U*V],J=Math.hypot(...z)||1;return S.map((W,k)=>W+z[k]/J*w)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(m,y)=>{let[w,M]=[Math.round(m*d),Math.round(y*f)],T=w===0||M===0||w===d||M===f;return p(_(w,d),_(M,f),T?-.004:o)}})}};function Ri(i){let t=i.length-1;return(e,n=[])=>{let s=he(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o*o*o);return n}}function nS(i,t){let e=new Uf(t,i.seed),n=eS(i),{at:s,k:r,hip:o,shoulder:a,knee:c,ankle:l,top:h,skull:u,sw:d,arm:f,fore:g}=n,_=t>.6,p=tc(i.seed+3),m=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",y=vt(1,r,.75)*vt(1,i.wide,.7),w=(B,b=1,x=0)=>()=>[B,b,x],M=(...B)=>()=>B.map(b=>[b,1/B.length]),T=Math.max(.03,i.hem*o),S=vt(o,a,.7),v=vt(o,a,.36),E=i.belly,L=i.hunch,U=i.garment==="dress"?.93:1,F=i.flare*(m?1.6:1),V=[o+.02,.158+E*.035+F*.35,.122+E*.07+F*.25,.128+E*.02+F*.3,.2],C=[...m?[[T,.165+F,.15+F*.8,.155+F,1],[vt(T,o,.45),.162+F*.75+E*.02,.14+F*.6+E*.035,.148+F*.7,.75]]:[[T,.163+F+E*.03,.128+F+E*.06,.132+F+E*.02,.35]],V,[v,(.138+E*.066)*U,.108+E*.105,.098+E*.01+L*.02,.05],[S,.158+E*.022,.118+E*.05-L*.01,.112+L*.055,0],[a-.045,.172,.092+E*.02,.112+L*.045,0],[a-.004,.148,.072,.092+L*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([B,b,x,R,P])=>[B,b*y*(B>S-.01?d/(.158*y):1),x*y,R*y,P]),D=Ri(C),z=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],J=B=>.55*Math.sin(z[0]*B+z[2])+.45*Math.sin(z[1]*B+z[3]+Math.sin(B)*1.3),W=[],k=(B,b,x=1)=>{D(b,W);let[R,P,N,H,j]=W,[q,K]=[Math.sin(B),Math.cos(B)],rt=.86,lt=x*(1+j*(i.garment==="dress"?.1:m?.07:.05)*J(B));return[Math.sign(q)*Math.abs(q)**rt*P*lt,R+(m?j*.012*J(B+.4):0),Math.sign(K)*Math.abs(K)**rt*(K>0?N:H)*lt-.006-L*.012*bt(v,S,R)]},G=B=>{let[b,x]=[0,1];for(let R=0;R<18;R++)D((b+x)/2,W)[0]<B?b=(b+x)/2:x=(b+x)/2;return b},Z=(B,b)=>{let x=B[1],R=bt(vt(o,a,.42),vt(o,a,.75),x),P=bt(o+.02,vt(o,a,.36),x)-R,N=bt(a-.005,a+.05,x)*.7,H=bt(o+.07*r,o-.1*r,x)*(m?1:.8),j=bt(c+.1*r,c-.07*r,x),[q,K]=[Math.sin(b)**2,Math.cos(b)],rt=K>0?K*K:0,lt=K<0?K*K:0;return[[Q.neck,N],[Q.chest,R-N],[Q.spine,P],[Q.pelvis,Math.max(0,1-R-P)*(1-H)],[Q.skirtF,H*rt*(1-j)],[Q.skirtB,H*lt*(1-j)],[ct(b)?Q.skirtL:Q.skirtR,H*q*(1-j*.88)],[Q.skirtF2,H*j*(rt+(K>0?q*.88:0))],[Q.skirtB2,H*j*(lt+(K>0?0:q*.88))]]},ct=B=>Math.sin(B)>=0,dt=(B,b)=>1-.2*Math.abs(Math.sin(B))**3*bt(o-.1,o+.1,b)*bt(a,S,b),Dt=C.length,tt=ft.coat,ht=i.belt?[G(v-.022*r),G(v+.022*r)]:[2,2],_t=B=>{if(!i.bands)return!1;let b=(B-T)/r;return b>.045&&b<.075||b>.095&&b<.16||b>.18&&b<.195},Ct=[];if(i.bands)for(let B of[.045,.075,.095,.16,.18,.195])Ct.push(G(T+B*r)-.002,G(T+B*r)+.002);if(i.piping)for(let B of[.018,.038])Ct.push(G(T+B*r)-.002,G(T+B*r)+.002);let Mt=Array.from({length:e.count(m?26:20,8)+1},(B,b,x)=>b/e.count(m?26:20,8)),It=[...new Set([...Mt,..._?Ct:[]])].filter(B=>B>=0&&B<=1).sort((B,b)=>B-b);e.net({cols:e.count(44,9),rows:It,at:(B,b)=>k(B,b),bind:Z,rough:.0022*r,paint:(B,b,x)=>{let R=x[1],P=dt(B,R)*(.8+.2*bt(T,T+.45*r,R))*(1-.3*pe(J(B))*bt(o+.05,T,R));if(_t(R-(m?.012*J(B+.4):0)))return[ft.trim,P];let N=R-T-.012*J(B+.4)*(m?1:0);return i.piping&&N>.018*r&&N<.038*r?[ft.trim,P]:[tt,P]}});function pe(B){return he(-B)}t>.15&&e.net({cols:e.count(28,8),rows:_?2:1,flip:!0,rough:0,at:(B,b)=>{let x=k(B,b*.16,.965);return b===0?k(B,0,1):x},bind:Z,paint:(B,b)=>[ft.lining,.9-b*.5]});let kt=(B,b,x,R,P)=>e.patch(k,[x,R],[G(B),G(b)],{bind:Z,...P});if((_||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:Z,at:(B,b)=>k(B,vt(ht[0],ht[1],b),b===0||b===1?.99:_?1.085:1.12),paint:w(i.garment==="dress"?ft.accent:ft.trim,.95)}),_){if(i.garment==="coat"||i.garment==="jacket"){kt(T+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:w(ft.coat,1.06)});for(let B=0;B<(i.buttons?5:4);B++){let b=k(.085,G(vt(o-.02,a-.07*r,B/(i.buttons?4:3))));e.ball([b[0],b[1],b[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(b,.05),paint:w(i.buttons?ft.metal:ft.trim,1.1)})}if(i.buttons)for(let B=0;B<5;B++){let b=k(-.42,G(vt(o-.02,a-.07*r,B/4)));e.ball([b[0],b[1],b[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(b,-.4),paint:w(ft.metal,1.1)})}}if(i.pockets){for(let B of[1,-1]){let b=m?o-.1*r:o-.075*r;kt(b-.02*r,b+.095*r,B*.42,B*1,{lift:.009,paint:(x,R)=>[ft.coat,R>.8?.8:1.05],round:.12}),kt(b+.075*r,b+.1*r,B*.4,B*1.02,{lift:.013,rows:2,paint:w(ft.trim,1)})}m||kt(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:w(ft.coat,1.06)})}}if(i.apron){let B=m?Math.max(T+.1,o*.35):o*.56,b=m?k:(N,H)=>{let j=vt(B,a-.08*r,H),q=k(N,G(Math.max(j,T))),K=he((o+.06-j)/(o*.5));return[q[0]*(1+K*.06),j,q[2]+.012+K*.012*(1+Math.sin(N*7))-K*K*.03]},x=(N,H)=>vt(.52,1.18,bt(.78,.66,H))*(N*2-1),R=e.count(16,4)+2,P=e.count(20,5)+2;if(e.net({cols:R,rows:P,open:!0,from:0,to:1,rough:.001,bind:(N,H,j)=>Z(N,x(H,j)),at:(N,H)=>{let[j,q]=[he((N*R-1)/(R-2)),he((H*P-1)/(P-2))],K=N===0||N===1||H===0||H===1,rt=b(x(j,q),m?vt(G(B),G(S+.02),q):q),lt=Math.hypot(rt[0],rt[2])||1,I=K?-.004:.012;return[rt[0]+rt[0]/lt*I,rt[1],rt[2]+rt[2]/lt*I]},paint:(N,H)=>[ft.apron,(.9+.12*H)*(Math.abs(N-.5)>.47?.92:1)]}),_){m||e.net({cols:30,rows:[0,.3,.7,1],bind:Z,at:(N,H)=>{let j=k(N,G(v+(H-.5)*.028*r+.005),H===0||H===1?1:1.075);return[j[0],j[1],j[2]+.004]},paint:w(ft.apron,.82)});for(let N of[1,-1])e.tube([0,.35,.7,1].map(H=>{let j=vt(a-.09*r,a+.03*r,H),q=k(N*vt(.5,1.7,H),G(j));return[q[0]*1.03,q[1]+.006,q[2]+.012*(1-H),.0085,.6]}),{cols:6,bind:oe(Q.chest),paint:w(ft.apron,.85)})}}function oe(B){return()=>[[B,1]]}let be=.062*y*(1+E*.25),se=i.garment==="dress";for(let B of[1,-1]){let[b,x,R]=B>0?[Q.legL,Q.shinL,Q.footL]:[Q.legR,Q.shinR,Q.footR],P=n.hx*B,N=rt=>{let lt=bt(c+.05*r,c-.05*r,rt[1]);return[[b,1-lt],[x,lt]]},H=se?.7:1;e.tube([[P,o-.01,0,be*1.12],[P,vt(o,c,.5),.004,be*1.02*H],[P,c,.012,be*.9*H],[P,vt(c,l,.5),-.004,be*.86*H],[P,l+.01,-.012,be*(se?.6:.88)]],{cols:13,rows:e.count(12,5),bind:N,paint:(rt,lt)=>[ft.legs,.72+.28*lt-(lt>.97?.3:0)],rough:.002});let j=.95*vt(1,r,.85),q=Ri([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),K=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[R,1]],rough:.001,flip:!0,at:(rt,lt)=>{q(lt,K);let[I,$]=[Math.sin(rt),Math.cos(rt)],ot=lt>.4?.008*bt(.4,1,lt):0;return[P+I*K[1]*j*($<0?1.04:.95)+B*.012*bt(.3,1,lt),($>0?K[2]*$**.8*j+.02:.02+$*.02)+ot,(K[0]+.004)*j]},paint:(rt,lt,I)=>[ft.shoe,I[1]<.016?.55:.95+.12*te(lt,.85,.12)]}),e.tube([[P,l+.045*r,-.012,.045*j],[P,l+.01,-.01,.043*j],[P,.03,-.004,.036*j]],{cols:11,rows:_?3:[0,1],bind:()=>[[R,1]],paint:w(ft.shoe,.9)})}let Ue=i.sleeves==="rolled",Se=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let B of[1,-1]){let[b,x,R]=B>0?[Q.armL,Q.foreL,Q.handL]:[Q.armR,Q.foreR,Q.handR],[P,N,H]=[s[b],s[x],s[R]],j=.05*y*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),q=(mt,gt,Ft)=>mt.map((ut,$t)=>vt(ut,gt[$t],Ft)),K=mt=>{let gt=bt(N[1]+.045*r,N[1]-.045*r,mt[1]);return[[b,1-gt],[x,gt]]},lt=[[...[P[0]-B*.05*r,P[1]+.014*r,P[2]],.004],[P[0]-B*.026*r,P[1]-.004*r,P[2],j*.86,1.2],[...q(P,N,.13),j*1.12,1.16],[...q(P,N,.55),j*1.04,1.08],[...N,j*.96],...Ue?[[...q(N,H,.1),j*1.08]]:[[...q(N,H,.5),j*vt(.92,1.1,Se),vt(1,1.25,Se)],[...q(N,H,.93),j*vt(.84,1.25,Se),vt(1,1.6,Se)]]];e.tube(lt,{cols:13,rows:e.count(18,6),bind:K,rough:.002,paint:(mt,gt)=>[ft.coat,(.86+.16*bt(0,.4,gt))*(Math.sin(mt)*B<-.3?.82:1)*(Ue&&gt>.93?1.12:1)]});let I=lt[lt.length-1];if(_){let mt=Ue?q(N,H,.02):q(N,H,.78),gt=i.cuffs||i.piping||i.bands?ft.trim:ft.coat;(!Se||i.bands)&&e.tube([[...mt,I[3]*.985],[...q(mt,I.slice(0,3),.1),I[3]*1.1],[...q(mt,I.slice(0,3),.95),I[3]*1.1],[...q(mt,I.slice(0,3),1.04),I[3]*.9]].map(Ft=>[...Ft,I[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:K,paint:w(Ue?ft.coat:gt,1.05),rough:8e-4}),e.tube([[...I.slice(0,3),I[3]*.98,I[4]??1],[...q(I.slice(0,3),N,.06),I[3]*.8,I[4]??1],[...q(I.slice(0,3),N,.2),.002]],{cols:13,rows:3,bind:K,paint:w(ft.lining,.8),rough:0,inside:!0})}e.tube([[...q(N,H,Ue?.02:.6),.034*y*(Ue?1.05:1)],[...q(N,H,.6),.032*y],[...H,.0235*y],[H[0],H[1]-.014,H[2]+.002,.024*y]],{cols:10,rows:_?4:[0,1],bind:oe(x),paint:w(ft.skin,.96)});let $=1*vt(1,r,.75),ot=-B,pt=[[H[0],H[1]+.012,H[2],.021*$,1.05],[H[0],H[1]-.024*$,H[2]+.004,.0205*$,1.75],[H[0]+ot*.002,H[1]-.06*$,H[2]+.008,.019*$,2.05],[H[0]+ot*.012*$,H[1]-.094*$,H[2]+.012,.0165*$,2],[H[0]+ot*.028*$,H[1]-.122*$,H[2]+.012,.0125*$,1.95],[H[0]+ot*.036*$,H[1]-.132*$,H[2]+.012,.003,1.6]];e.tube(pt,{cols:14,rows:e.count(12,4),bind:oe(R),rough:8e-4,paint:(mt,gt)=>[ft.skin,1-.1*bt(.5,1,gt)*(.5+.5*Math.cos(Math.cos(mt)*9)),.25*bt(.6,1,gt)]}),_&&e.tube([[H[0]+ot*.004,H[1]-.018*$,H[2]+.02*$,.012*$],[H[0]+ot*.012*$,H[1]-.045*$,H[2]+.041*$,.0125*$],[H[0]+ot*.022*$,H[1]-.072*$,H[2]+.047*$,.01*$],[H[0]+ot*.026*$,H[1]-.082*$,H[2]+.046*$,.002]],{cols:8,rows:7,bind:oe(R),paint:w(ft.skin,.98),rough:5e-4})}let Wt=[0,h+u*.98,.012*r],de=u*.76,me=u*.86,ee=oe(Q.head),yn=i.child,Vn=["scarf","hood","wrap"].includes(i.head),We=(B,b,x=0,R=1)=>{let P=Math.sqrt(Math.max(0,1-Math.abs(b)**2.25)),N=Math.cos(B),H=Math.sin(B),j=Math.atan2(H,N),q=vt(yn?.86:.74,1,bt(-1,.05,b)),K=H*de*P*q,rt=N*me*P*(N>0?vt(.93,1,bt(-1,-.2,b)):vt(.72,1.06,bt(-.9,.2,b)));if(R&&N>0){let I=te(j,0,.17)*(b<-.16?bt(-.27,-.16,b):bt(.3,-.16,b))*u*(yn?.13:.235),$=(te(j,.4,.2)+te(j,-.4,.2))*te(b,.02,.12)*u*.014,ot=te(j,0,.75)*te(b,.27,.09)*u*.045,pt=te(j,0,.3)*(te(b,-.43,.05)-.8*te(b,-.5,.03)+te(b,-.56,.05))*u*.028,mt=te(j,0,.4)*te(b,-.8,.16)*u*.07,gt=(te(j,.72,.3)+te(j,-.72,.3))*te(b,-.2,.2)*u*.03;rt+=I+ot+mt+pt-$+gt*.6,K+=Math.sign(H)*gt}let lt=Math.hypot(K/de,rt/me,b)||1;return[Wt[0]+K+K/de/lt*x,Wt[1]+b*u+b/lt*x,Wt[2]+rt+rt/me/lt*x]},Y=B=>B-.6*Math.sin(B),bn=(B,b=1)=>Array.from({length:B+1},(x,R)=>-Math.cos((.02+R/B*(1-.03))*Math.PI)*b);if(e.net({cols:e.count(48,9),rows:bn(_?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ee,at:(B,b)=>We(Y(B),b),paint:(B,b)=>{let x=Y(B),R=Math.atan2(Math.sin(x),Math.cos(x)),P=(te(R,.4,.17)+te(R,-.4,.17))*te(b,.075,.075),N=_?te(R,0,.19)*te(b,-.5,.03):0,H=(te(R,.62,.28)+te(R,-.62,.28))*te(b,-.2,.17);return[ft.skin,1-P*.2-N*.4-.22*bt(-.6,-1,b),H*.62+P*.3+.1+te(R,0,.16)*te(b,-.14,.1)*.5+N*.7]}}),_)for(let B of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,R,P])=>[...We(B*x,R,3e-4),.0021*P*u/.13]),{cols:6,rows:10,bind:ee,paint:w(ft.skin,.2),rough:0});let b=i.moustache||i.beard?1.7:1;(!i.glasses||b>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,R,P])=>[...We(B*x,R,5e-4),.0031*b*P*u/.13,1.2]),{cols:6,rows:9,bind:ee,paint:w(Vn?ft.lining:ft.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:_?4:[0,1],bind:B=>[[Q.neck,.6],[B[1]>a+.05?Q.head:Q.chest,.4]],paint:(B,b)=>[ft.skin,.72+.1*b]}),_&&!["scarf","hood"].includes(i.head)&&!["bob","long"].includes(i.hair))for(let B of[1,-1]){let b=We(B*1.62,0,.004);e.ball(b,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,B*-.35,B*.12],bind:ee,paint:(x,R)=>[ft.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([b[0]+B*.006,b[1]-u*.33,b[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ee,paint:w(ft.trim,1.15),rough:0})}let _e=(B,b,x,{rows:R=36,cols:P=56,paint:N,bind:H=ee,low:j=-1,move:q,rough:K=.0018}={})=>{let rt=e.count(R,8),lt=I=>_?I-.42*Math.sin(I):I;e.net({cols:e.count(P,9),rows:bn(rt).map(I=>Math.max(j,I)),rough:K*(_?1:.5),bind:H,at:(I,$)=>{I=lt(I);let ot=Math.atan2(Math.sin(I),Math.cos(I)),pt=B(ot,$),mt=We(I,$,vt(-.018,typeof b=="function"?b(ot,$):b,pt),0);return q?q(mt,ot,$):mt},paint:N?(I,$)=>(I=lt(I),N(Math.atan2(Math.sin(I),Math.cos(I)),$)):(I,$)=>[x,.86+.16*bt(-.2,.9,$)+.06*Math.sin(I*13)]})},Te=(B,b)=>{let x=Math.sin(B)*Math.sqrt(Math.max(0,1-b*b));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+b*2)},wt=(B,b=11)=>.0026*Math.sin(B*b+1.3*Math.sin(B*3))*(_?1:0);if(i.hair!=="none"||i.head==="none"){let B=i.hair==="none"?"short":i.hair,b=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(B==="short"&&_e((x,R)=>{let P=Math.abs(x),N=P<.95?.44+.1*Math.sin(x*1.5+.6):P<1.42?vt(.42,-.16,bt(.95,1.3,P)):P<1.85?.2:vt(0,-.62,bt(1.85,2.3,P));return bt(N-.05,N+.09,R)},(x,R)=>u*b*(.11+.12*bt(.2,.8,R)+.1*te(x,.45,.9)*te(R,.66,.26))+(_?.0042*Math.sin(x*7+R*6)*bt(.98,.7,R)*bt(.1,.5,R+Math.abs(x)*.3):0),ft.hair,{rows:42,move:(x,R,P)=>[x[0]+.01*bt(.3,1,P),x[1],x[2]],paint:(x,R)=>[ft.hair,.88+.1*bt(0,.9,R)+.12*Math.sin(x*7+R*6)*bt(.98,.7,R)]}),B==="bob"||B==="long"){let x=B==="bob"?-.72:-1;_e((R,P)=>{let N=Math.abs(R),H=N<.78?.36:vt(.36,-1.2,bt(.78,.98,N));return bt(H-.03,H+.07,P)},(R,P)=>u*(b*.12+.1*bt(.5,-.5,P)+.05)+wt(R,14),ft.hair,{rows:40,low:x,move:(R,P,N)=>{let H=bt(.55,.95,Math.abs(P)),j=bt(0,-1,N)*H,q=B==="bob"?.02:.85,K=Math.sqrt(Math.max(.02,1-Math.min(0,N)**2)),rt=vt(1,he(.95/K,1,B==="bob"?2.4:2.1),j);return[R[0]*rt,R[1]-j*u*q,(R[2]-Wt[2])*rt+Wt[2]-j*(B==="bob"?0:.012)]},paint:(R,P)=>[ft.hair,.9+.3*te(P,.42,.13)+.08*Math.sin(R*14)-(P<-.93?.4:0)]})}B==="bun"&&(_e((x,R)=>{let P=Math.abs(x),N=P<1.25?vt(.5,.2,bt(0,1.2,P)):vt(.1,-.5,bt(1.25,2.2,P));return bt(N-.05,N+.1,R)},(x,R)=>u*(.1+.05*te(R,.55,.3))*b+(_?.003*Te(x,R):0),ft.hair,{rows:44,rough:8e-4,paint:(x,R)=>[ft.hair,.9+.09*Te(x,R)]}),e.ball([0,Wt[1]+u*.62,Wt[2]-me*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ee,paint:(x,R)=>[ft.hair,.9+.12*Math.sin(x*3+R*9)]}),_&&e.tube([[-.05*r,Wt[1]+u*.8,Wt[2]-me*1.2,.002],[-.045*r,Wt[1]+u*.78,Wt[2]-me*1.2,.004],[.06*r,Wt[1]+u*.45,Wt[2]-me*1.12,.0035],[.066*r,Wt[1]+u*.43,Wt[2]-me*1.12,.002]],{cols:6,rows:5,bind:ee,paint:w(ft.trim,1),rough:0})),B==="curls"&&_e((x,R)=>{let P=Math.abs(x),N=P<.9?.42:vt(.42,-.55,bt(.9,1.3,P));return bt(N-.06,N+.12,R)},(x,R)=>u*(b<1?.03+.3*bt(.3,.05,R):1)*(.42+.05*Math.sin(x*7+R*5)+.05*Math.sin(R*13-x*4)),ft.hair,{rough:.006})}if(i.beard){let B=i.beard;_e((b,x)=>{let R=Math.abs(b),P=R<.36?-.4+.1*bt(0,.36,R):vt(-.3,.18,bt(.36,1.3,R)),N=te(b,0,.17)*te(x,-.5,.045);return bt(P+.06,P-.08,x)*bt(1.62,1.42,R)*(1-N*.9)},(b,x)=>u*(.1+.3*B*te(x,-.75,.4))+wt(b,17),ft.hair,{rows:40,move:(b,x,R)=>{let P=bt(-.4,-1,R)*bt(1.4,.5,Math.abs(x));return[b[0]*(1+.1*P),b[1]-P*u*.5*B,b[2]+P*u*.1]},paint:(b,x)=>[ft.hair,.94+.09*Math.sin(b*17+x*4)]})}if(i.moustache||i.beard)for(let B of[1,-1]){let b=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*b,-.42+(i.moustache?.03:-.05),.04,.012]].map(([x,R,P,N])=>[...We(x*B,R,P*u),N*u*b]),{cols:8,rows:e.count(8,3),bind:ee,paint:w(ft.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&_){let[B,b]=[We(1.45,.2,.008),We(2,.24,.02)].map(([P,N,H])=>[-P,N,H]),[x,R]=[B.map((P,N)=>P+(B[N]-b[N])*.62),B.map((P,N)=>P+(B[N]-b[N])*.84)];e.tube([[...b,.0045],[...B,.0045],[...x,.0045]],{cols:6,rows:3,bind:ee,paint:w(ft.trim,2.1),rough:0}),e.tube([[...x,.0045],[...R,8e-4]],{cols:6,rows:2,bind:ee,paint:(P,N)=>[N>.9?ft.lining:ft.paper,1],rough:0})}if(i.glasses)for(let B of[1,-1]){if(!_)break;let b=We(B*.42,.06,.018),[x,R]=[u*.235,B*.24];e.tube(Array.from({length:13},(N,H)=>{let j=H/12*Ve,q=Math.cos(j)*x;return[b[0]+q*Math.cos(R),b[1]+Math.sin(j)*x*.96,b[2]-q*Math.sin(R)+.004,.0034]}),{cols:6,rows:26,bind:ee,paint:w(ft.metal),rough:0});let P=[b[0]+B*x*Math.cos(R),b[1]+.008,b[2]-x*Math.abs(Math.sin(R))];e.tube([[...P,.003],[B*(de+.008),Wt[1]+.012,Wt[2]+.02,.003],[B*(de+.004),Wt[1]+.005,Wt[2]-.03,.002]],{cols:5,rows:4,bind:ee,paint:w(ft.metal),rough:0}),B>0&&e.tube([[-.016,b[1]+.006,b[2]+.004,.003],[0,b[1]+.012,b[2]+.01,.003],[.016,b[1]+.006,b[2]+.004,.003]],{cols:5,rows:4,bind:ee,paint:w(ft.metal),rough:0})}let ke=(B,b,x)=>{let[R,P]=[B[1]-Wt[1],B[2]-Wt[2]];return[B[0]+x*R,B[1]-b*P-x*B[0],B[2]+b*R]},Ot=(B,{cols:b=30,slot:x,bind:R=ee,turn:P=[0,0],squash:N=[1,1],paint:H,wave:j=()=>0,rows:q})=>{let K=Ri(B.map(([lt,I,$=0])=>[lt,I,$])),rt=[];e.net({cols:e.count(b,7),rows:q??e.count(B.length*3.2,B.length),bind:R,rough:.0014,at:(lt,I)=>{K(I,rt);let $=1+j(lt,I);return ke([Math.sin(lt)*rt[1]*u*N[0]*$,Wt[1]+rt[0]*u,Wt[2]+Math.cos(lt)*rt[1]*u*N[1]*$+rt[2]*u],...P)},paint:H??((lt,I)=>[x,.86+.2*I])})};if(i.head==="flat"){Ot([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ft.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(b,x)=>[ft.accent,.78+.26*x+.05*Math.sin(b*8)]});let B=e.count(14,5);for(let b of[0,1])e.net({cols:B,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!b,rough:6e-4,bind:ee,at:(x,R)=>[Math.sin(x)*u*.95,Wt[1]+u*(.52-R*.16-b*.05),Wt[2]+Math.cos(x)*u*(1+R*.4*Math.cos(x))],paint:w(ft.accent,b?.45:.9)})}if(i.head==="cap"){Ot([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ft.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(b,x)=>[ft.trim,.95]}),Ot([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ft.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(b,x)=>[ft.accent,.72+.4*x]});let B=e.count(16,6);for(let b of t>.15?[0,1]:[0])e.net({cols:B,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!b,rough:6e-4,bind:ee,at:(x,R)=>{let P=.92+R*.52*Math.cos(x*.9)**.7;return ke([Math.sin(x)*u*.95*(.92+R*.1),Wt[1]+u*(.42-R*.17-(1-Math.cos(x))*.05-b*.035),Wt[2]+Math.cos(x)*u*P*1.1],-.12,0)},paint:w(ft.lining,b?.6:1.5)});_&&e.ball(ke([0,Wt[1]+u*.86,Wt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ee,paint:w(ft.metal,1.1),rough:0})}if(i.head==="toque"&&(Ot([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ft.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(B,b)=>[ft.accent,.92]}),Ot([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ft.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(B,b)=>.05*Math.sin(B*9)*te(b,.35,.35),paint:(B,b)=>[ft.accent,.78+.26*b+.07*Math.sin(B*9)]})),i.head==="beanie"&&(Ot([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:B=>.012*Math.sin(B*24),paint:B=>[ft.accent,.85+.1*Math.sin(B*24)]}),Ot([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:B=>.012*Math.sin(B*16)}),e.ball([0,Wt[1]+u*1.36,Wt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ee,paint:w(ft.trim),rough:.004})),i.head==="hat"){let B=(b,x)=>x<.4?.03*Math.sin(b*2+1):0;Ot([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ft.accent,squash:[.95,1.08],turn:[-.14,.05],wave:B,paint:(b,x)=>x>.5&&x<.66?[ft.trim,.9]:[ft.accent,x<.2?.55:.95]})}if(i.head==="scarf"||i.head==="hood"){let B=i.head==="hood",b=B?ft.coat:ft.accent,x=u*(B?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(_?1:.4),bind:ee,at:(N,H)=>{let j=Math.cos(N),q=(j>0?vt(.86,B?.8:.62,j*j):vt(.86,1.2,j*j))+.02*Math.sin(N*2+1),K=he((H-.12)/.88),rt=q+(Math.PI-.02-q)*K**1.15-.07*Math.sin(he(H/.12)*Math.PI)*(H<.12?1:0),lt=vt(-.012,x,Math.sin(he(H/.12)*Math.PI*.5))+u*.035*te(H,.13,.05)+(B?0:u*.13*te(K,.75,.3)*Math.max(0,j+.3))+(_?.003*Math.sin(K*17+Math.sin(N*2+.6)*2.2)*bt(.02,.2,K)*bt(1,.7,K):0),[I,$,ot]=[Math.sin(N)*Math.sin(rt),j*Math.sin(rt),Math.cos(rt)],pt=vt(.84,1,bt(-1,.1,$)),mt=[I*de*pt,$*u,ot*me*(ot<0?1.04:1)].map((Ft,ut)=>Wt[ut]+Ft+[I,$,ot][ut]*lt);if(!B)return mt;let gt=bt(.45,1,$);return[mt[0]*(1-.22*gt),mt[1]+u*.2*gt,mt[2]-u*.3*gt-.008]},paint:(N,H)=>{let j=he((H-.12)/.88);return[b,H<.07?.55:.98-.14*te(H,.22,.05)+.07*Math.sin(j*17+Math.sin(N*2+.6)*2.2)*bt(.02,.2,j)]}});let R=Ri([[h+u*.62,de*1.02,me*.72,me*1],[h+u*.2,de*.98,me*.82,me*.98],[a+.045*r,de*1.06,me*.98,me*1.02],[a-0*r,d*.95,me*1.16,me*1.18],[a-.075*r,d*1.12,me*(1.34+E*.2),me*1.32],[a-.09*r,d*1.08,me*(1.26+E*.2),me*1.24]]),P=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(N,H)=>{R(H,P);let[j,q]=[Math.sin(N),Math.cos(N)],K=bt(.25,.8,H),rt=1+K*.045*Math.sin(N*6+1+H*3)+(B?0:.03*Math.sin(H*24+N*1.5)*te(H,.4,.25)),lt=K*(.07*r*Math.max(0,q)**3+.03*r*Math.max(0,-q)**3)*(B?.3:1);return[j*P[1]*rt,P[0]-lt,q*(q>0?P[2]:P[3])*rt-.004+0]},bind:N=>{let H=bt(a+0*r,h+u*.45,N[1]);return[[Q.head,H],[Q.neck,(1-H)*.35],[Q.chest,(1-H)*.65]]},paint:(N,H)=>[b,.78+.22*bt(.1,.6,H)+.07*Math.sin(N*6+1+H*3)]})}if(i.head==="wrap"){_e((R,P)=>{let N=Math.abs(R),H=N<1.3?vt(.42,.24,bt(0,1.3,N)):vt(.24,-.42,bt(1.3,2.3,N));return bt(H-.03,H+.06,P)},u*.13,ft.accent);let B=Ri([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),b=(R,P)=>R*2+P*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:ee,at:(R,P)=>{B(P,x);let H=(b(R,P)/Ve%1+1)%1,j=1+bt(0,.12,P)*bt(1,.88,P)*(.12*H**1.6*bt(1,.9,H)-.03+.012*Math.sin(R*9+P*20));return[Math.sin(R)*x[1]*j*u*.94,Wt[1]+u*(x[0]+.13*Math.max(0,Math.cos(R))*bt(.4,0,P)-.12*Math.max(0,-Math.cos(R))*bt(.4,0,P)),Wt[2]+u*(x[2]+Math.cos(R)*x[1]*j*1.03)]},paint:(R,P)=>{let N=(b(R,P)/Ve%1+1)%1;return _&&(N>.62&&N<.7||N>.76&&N<.8)?[ft.coat,.95]:[ft.accent,.72+.34*bt(0,.5,N)]}}),_)for(let R of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([P,N,H,j])=>[P*R*u,Wt[1]+N*u,Wt[2]+H*u*.92,j*u,.7]),{cols:9,rows:9,bind:ee,paint:w(ft.trim,1.02)})}if(i.collar&&_&&i.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:Ve-.3,rough:8e-4,bind:B=>[[Q.chest,.7],[Q.neck,.3]],at:(B,b)=>{let x=Math.min(B,Ve-B),R=te(x,.42,.28),P=Math.sin(b*Math.PI*.5),N=Math.sin(b*Math.PI)*.034*r;return[Math.sin(B)*(.06+P*.044)*y*1.02,a+.026*r+N-b*b*(.032+.045*R)*r,Math.cos(B)*(.056+P*(.032+.036*R))*y+.004]},paint:(B,b)=>[i.piping?ft.trim:ft.coat,.85+.22*b]}),i.scarf){let B=e.count(12,5),b=(j,q,K,rt,lt)=>e.net({cols:e.count(36,8),rows:B,rough:.0025,bind:I=>[[Q.neck,.45],[Q.chest,.4],[Q.head,.15]],at:(I,$)=>{let ot=$*Ve,pt=rt*(1+.1*Math.sin(I*5+lt)+.08*Math.sin(ot*3+I*4));return[Math.sin(I)*(q+Math.cos(ot)*pt)*1.05,K+Math.sin(ot)*pt*1.15+.012*r*Math.sin(I*2+lt)-.012*r*Math.cos(I),Math.cos(I)*(q+Math.cos(ot)*pt)*1.02-.004]},paint:(I,$)=>[ft.accent,.84+.14*Math.cos($*Ve)+.08*Math.sin(I*5+lt+$*12)]});b(0,.084*r,a+.02*r,.04*r,0),b(1,.074*r,a+.07*r,.034*r,2.2);let[x,R,P]=s[Q.tail],N=.4*r,H=.42;e.tube([[x-.01,R+.02,P-.02,.012*r,H],[x,R-.01,P+.004,.036*r,.62],[x+.006,R-N*.4,P+.03*r,.046*r,H],[x+.01,R-N*.8,P+.028*r,.05*r,H*.8],[x+.01,R-N*.99,P+.026*r,.05*r,H*.7],[x+.01,R-N,P+.026*r,.004*r,H]],{cols:12,rows:e.count(16,6),bind:j=>{let q=bt(R-.12*r,R-.24*r,j[1]);return[[Q.tail,1-q],[Q.tail2,q]]},shape:(j,q)=>1+.07*Math.sin(j*4+q*3),paint:(j,q)=>_&&(q>.74&&q<.79||q>.84&&q<.89)?[ft.paper,.98]:[ft.accent,.86+.14*q]})}if(i.shawl){let B=[],b=Ri([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[vt(a,o,.4),.262,.162,.185],[vt(a,o,.64),.272,.172,.19],[vt(a,o,.655),.262,.165,.18]].map(([x,...R])=>[x,...R.map(P=>P*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,R)=>{b(R,B);let[P,N]=[Math.sin(x),Math.cos(x)],H=bt(.3,1,R),j=H*(.24*r*Math.max(0,-N)**5+.13*r*te(Math.atan2(P,N),.16,.34)-.05*r*Math.abs(P)),q=1+H*.04*Math.sin(x*8+R*2)+.03*te(Math.atan2(P,N)+R*.3,.2,.2);return[P*B[1]*q,B[0]-j,N*(N>0?B[2]:B[3])*q-.012-L*.02*(1-H*.6)]},bind:(x,R)=>{let P=bt(vt(o,a,.3),vt(o,a,.66),x[1]),N=bt(.35,.8,Math.abs(Math.sin(R)))*bt(a+.03,a-.07,x[1])*.9;return[[Q.chest,P*(1-N)],[Q.spine,(1-P)*(1-N)],[ct(R)?Q.armL:Q.armR,N]]},paint:(x,R)=>{let P=_&&(R>.72&&R<.77||R>.81&&R<.9),N=Math.sin(x*24)>0;return P&&(R<.8||N)?[ft.trim,.97]:[ft.accent,.8+.2*bt(0,.5,R)+.05*Math.sin(x*8+R*2)]}}),_)for(let x=0;x<44;x++){let R=x/44*Ve,P=Math.cos(R);b(.97,B);let N=.24*r*Math.max(0,-P)**5+.13*r*te(Math.atan2(Math.sin(R),P),.16,.34)-.05*r*Math.abs(Math.sin(R)),H=[Math.sin(R)*B[1]*.985,B[0]-N,P*(P>0?B[2]:B[3])*.985-.014],j=bt(.35,.8,Math.abs(Math.sin(R)))*.9;e.tube([[...H,.0055],[H[0]*1.01,H[1]-.022*r,H[2]*1.01,.005],[H[0]*1.015,H[1]-.045*r,H[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[Q.spine,1-j],[ct(R)?Q.armL:Q.armR,j]],paint:w(ft.accent,.75)})}}if(i.garment==="cloak"){let B=[],b=Ri([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[v,.255,.165,.19],[vt(o,v,.1),.275,.185,.215],[vt(o,v,.07),.262,.175,.2]].map(([x,...R])=>[x,...R.map(P=>P*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,R)=>{b(R,B);let P=1+.05*bt(.3,1,R)*Math.sin(x*7+1);return[Math.sin(x)*B[1]*P,B[0],Math.cos(x)*(Math.cos(x)>0?B[2]:B[3])*P-.008]},bind:(x,R)=>{let P=bt(vt(o,a,.3),vt(o,a,.7),x[1]),N=Math.sin(R)**2*bt(a,a-.12,x[1])*.45;return[[Q.chest,P*(1-N)],[Q.spine,(1-P)*(1-N)],[ct(R)?Q.armL:Q.armR,N]]},paint:(x,R)=>[ft.coat,1.06-.12*R+.05*Math.sin(x*7+1)]})}if(i.satchel){let B=(.19+i.flare*.5)*y,b=o-.03*r,x=P=>[[Q.pelvis,.75],[Q.skirtL,.25]],R=(P,N,H,j,q,K,rt,lt,I=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:($,ot)=>{let pt=ot*Math.PI,[mt,gt]=[Math.sin($),Math.cos($)],Ft=Math.sin(pt)**I,ut=$t=>Math.sign($t)*Math.abs($t)**.4;return[P+ut(mt)*j*Ft,N-ut(Math.cos(pt))*q,H+ut(gt)*K*Ft]},paint:w(rt,lt)});R(B+.02*r,b-.03*r,.01,.036*r,.09*r,.12*r,ft.wood,.88),R(B+.032*r,b+.012*r,.01,.034*r,.052*r,.127*r,ft.wood,1.08),_&&e.ball([B+.068*r,b-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:w(ft.trim,2.2),rough:0});for(let[P,N,H]of[[1.25,-.75,1],[1.9,3.85,-1]]){let j=Array.from({length:9},(q,K)=>{let rt=K/8,lt=vt(b+.05*r,a+.012*r,rt),I=k(vt(P,N,rt),G(lt),1.05);return[I[0]+(rt<.15?.012:0),I[1]+.008*rt,I[2]+H*.004,.0125*r,.35]});e.tube(j,{cols:6,rows:e.count(20,8),rough:0,bind:q=>Z(q,0).filter(([K])=>![Q.neck,Q.skirtF,Q.skirtF2].includes(K)).concat([[Q.chest,.01]]),paint:w(ft.wood,.8)})}}if(i.roll){let B=d+.022*r,b=a-.155*r,x=P=>[B+.02*P,b+P*.1,P-.02],R=()=>[[Q.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:R,rough:8e-4,paint:(P,N)=>[ft.paper,.92+.08*Math.cos(P*1+1)]});for(let[P,N]of[[.34,-.05],[-.27,.05]])e.tube([[...x(P),.031*r],[...x(P+N*.1),.022*r],[...x(P+N),.012*r],[...x(P+N*1.1),.001]],{cols:14,rows:4,bind:R,rough:0,paint:(H,j)=>[j>.5?ft.lining:ft.paper,j>.3?.55:.8]});if(_)for(let P of[-.12,.2])e.tube([[...x(P),.034*r],[...x(P+.004),.037*r],[...x(P+.012),.037*r],[...x(P+.016),.034*r]],{cols:16,rows:3,bind:R,rough:0,paint:w(ft.trim,1.1)})}if(i.cup){let B=oe(Q.tool),b=Ri([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:B,rough:4e-4,at:(R,P)=>(b(P,x),[Math.sin(R)*x[1],x[0],Math.cos(R)*x[1]]),paint:(R,P)=>P>.86?[ft.wood,.7]:P>.45&&P<.72?[ft.accent,.95]:[ft.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:B,paint:w(ft.paper),rough:0})}if(i.stick){let B=o*.93,b=oe(Q.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-B*.5,-.01,.0115],[0,-B+.02,0,.01],[0,-B,0,.007]],{cols:8,rows:e.count(24,8),bind:b,paint:(x,R)=>[R>.96?ft.lining:ft.wood,1-.1*Math.sin(R*40)],rough:.0014})}{let B=i.child?.8:1,b=oe(Q.lamp),x=e.points.length/3,R=(P,N,H=16)=>{let j=Ri(P),q=[];e.net({cols:e.count(H,6),rows:e.count(P.length*2.4,P.length-1),bind:b,rough:4e-4,at:(K,rt)=>(j(rt,q),[Math.sin(K)*q[1]*B,q[0]*B,Math.cos(K)*q[1]*B]),paint:N})};if(_&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(P=>P.map(N=>N*B)),{cols:6,rows:18,bind:b,paint:w(ft.metal,.9),rough:0}),R([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(P,N)=>[ft.metal,.75+.5*N]),R([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ft.glass,1]),R([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(P,N)=>[ft.metal,.6+.4*N]),_)for(let P=0;P<4;P++){let N=P/4*Ve+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([H,j])=>[Math.sin(N)*j*B,H*B,Math.cos(N)*j*B,.0032*B]),{cols:5,rows:4,bind:b,paint:w(ft.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:n,stick:o*.93}}var Eo=new Yt("#ffb45c"),iS=`
uniform float uWrap, uRim, uCarve, uGrain, uLampLight, uLampSelf;
uniform vec3 uRimTint, uLampColor;
varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
float pHash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float pNoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(pHash(i), pHash(i + vec3(1,0,0)), f.x), mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x), mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 pSoft(vec3 n, vec3 l, vec3 v, vec3 light, vec3 paint) {
  float ndl = dot(n, l);
  float w = clamp((ndl + uWrap) / (1. + uWrap), 0., 1.);
  vec3 lit = light * w * mix(w, 1., .45);
  // Light that comes round the edge from behind, warmer than it came.
  float edge = pow(1. - clamp(dot(n, v), 0., 1.), 2.);
  float behind = clamp(.55 - .75 * dot(v, l), 0., 1.);
  float round = smoothstep(-.35, .35, ndl);
  return lit * paint + light * uRimTint * mix(paint, vec3(1.), .4) * edge * behind * round * uRim;
}
`,Vg=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function $g(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let c={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Yt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Eo.clone()},uLampAt:{value:new O},...a?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;a?h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${a.pars}`).replace("#include <beginnormal_vertex>",a.normal).replace("#include <begin_vertex>",a.position).replace("#include <color_vertex>",""):h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${o?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${o?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),a&&(h.vertexShader=h.vertexShader.replace("#include <common>",`#define USE_COLOR
${a.isRough?`#define ROUGH
`:""}#include <common>`)),h.fragmentShader=`${a?`#define USE_COLOR
`:""}${a?.isRough?`#define ROUGH
`:""}${h.fragmentShader}`.replace("#include <common>",`#include <common>
${iS}`).replace("#include <lights_physical_pars_fragment>",Vg(jt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Vg(jt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
        { float far = length(fwidth(vRest));
          float broad = pNoise(vRest * 9. + vSeed * 31.) - .5;
          #ifdef ROUGH
          float fine = 0., speck = 0.;
          #else
          float fine = (pNoise(vRest * vec3(150., 16., 150.) + vSeed * 7.) - .5) * smoothstep(.012, .002, far);
          float speck = (pNoise(vRest * 420.) - .5) * smoothstep(.004, .0008, far);
          #endif
          diffuseColor.rgb *= 1. + uGrain * (broad * .22 + fine * .2 + speck * .12);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .98, .84), clamp(.5 + broad * 1.6, 0., 1.) * uGrain * .7);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, .78, .7), vWear.y); }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        { vec3 cut = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); if (dot(cut, normal) > .2) normal = normalize(mix(normal, cut, uCarve)); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
          float hot = pow(face, 2.2);
          totalEmissiveRadiance += vWear.x * vLampOn * mix(uLampColor * vec3(1., .62, .35) * 1.5, vec3(1., .86, .56) * 4.6, hot); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += irradiance * uRimTint * mix(diffuseColor.rgb, vec3(1.), .3) * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.6) * .16 * uRim * RECIPROCAL_PI;
        if (vLampOn > .001) { vec3 toLamp = vLampAt + vViewPosition; float d2 = dot(toLamp, toLamp); vec3 l = toLamp / sqrt(d2 + 1e-5);
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var Mr;function Zg(){if(Mr)return Mr;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=he(1-n);t.set([255,255,255,255*he(s**3.2*.75+s**14)],e*4)}return Mr=new Mi(t,i,i),Mr.magFilter=Mr.minFilter=je,Mr.needsUpdate=!0,Mr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),So=Object.keys(at).length,sS=Array.from({length:So},(i,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),re=(i,t=1,e=0)=>Math.sin(i*t+e),qi=(i,t)=>(re(i,.61,t)+re(i,.37,t*2.3)+re(i,.173,t*1.7))/2.2,Hn=(i,t,e,n,s,r=0,o=0,a=0)=>{let c=t>0?at.Lx:at.Rx;i[c]=e,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=o,i[c+5]=a},Gs=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?at.fLx:at.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Pf=(i,t,e,...n)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=vt(i[s+o],n[o]??0,r)};function Gg(i,t,e){let{one:n}=t;n.roll&&Hn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Hn(i,-1,-.12,-.42+.012*re(e,.9),.55,-.15,.35,-.15),n.stick&&Hn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?at.Rx:at.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=vt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?at.Lx:at.Rx,c=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[a+l]=vt(i[a+l],c[l],o)}}var Bf={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=he(qi(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[at.hx]=.03*o,i[at.hy]=-.012-.006*Math.abs(o),i[at.pr]=.045*o,i[at.py]=-.05*o,i[at.sr]=-.06*o+.008*qi(e,s+4),i[at.sy]=.05*o+.03*qi(e*.7,s+2),i[at.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[at.pp]=n.hunch*.1;let a=qi(e*.8,s+9);i[at.ny]=.42*Math.sign(a)*Ws(Math.abs(a)*1.9-.25),i[at.np]=.05+.05*qi(e*.6,s+7)+n.hunch*.12,i[at.nr]=.05*qi(e*.5,s+5)-.02*o,i[at.breath]=Math.sin(e*1.45+s);for(let c of[1,-1]){let l=he(-o*c);Hn(i,c,.13+n.belly*.06+.012*re(e,.9,c+s),-.965,.07+.02*re(e,.7,c*2+s)+n.hunch*.12,0,.12,.05),Gs(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}Gg(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),c=he(a/1.2,.35,1.6),l=t.stride/s.hip,h=.61,u=Math.cos(Ve*(r-.03)),d=Math.sin(Ve*(r-.06));i[at.hx]=.026*o.sway*d,i[at.hy]=-.004-.009*o.bounce*c*Math.cos(Ve*2*(r-.045)),i[at.hz]=.008*Math.sin(Ve*2*r),i[at.py]=-.13*l*.8*u,i[at.pr]=.045*o.sway*d,i[at.pp]=.03+n.hunch*.1,i[at.sp]=.055*c+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(Ve*2*r),i[at.sy]=.24*l*.8*Math.cos(Ve*(r-.06)),i[at.sr]=-.05*o.sway*d,i[at.np]=.06+n.hunch*.1-.02*Math.cos(Ve*2*r-.6),i[at.ny]=.1*qi(e*.7,t.luck),i[at.nr]=.02*o.sway*d,i[at.breath]=Math.sin(e*2.2);for(let f of[1,-1]){let g=((f>0?r:r+.5)%1+1)%1,[_,p,m]=[0,0,0];if(g<h)_=l*(h/2-g),m=-.42*(1-bt(0,.09,g))+.8*bt(.36,h+.03,g)**1.3;else{let M=(g-h)/(1-h),T=-l*(1-h)*.8,[S,v]=[-l*h/2,l*h/2];_=(2*M**3-3*M*M+1)*S+(M**3-2*M*M+M)*T+(-2*M**3+3*M*M)*v+(M**3-M*M)*T,p=.055*o.bounce**.5*Math.sin(Math.PI*M)**1.2*(.6+.4*c),m=vt(.8,-.42,bt(0,.85,M))}Gs(i,f,-.018+.02*(o.sway-1),p,_+.015,m,.1);let y=-.52*o.swing*c**.6*Math.cos(Ve*((f>0?r:r+.5)-.045))+.06,w=.965-.12*he(y+.1)*c;Hn(i,f,.12+n.belly*.07-.1*he(y),-Math.cos(y)*w,Math.sin(y)*w+n.hunch*.1,0,.15,-.05-.2*y)}if(Gg(i,t,e),n.stick){let f=Math.cos(Ve*(r-.05));Hn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(Ve*(r-.05))),.48+.16*f,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(Ve*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[at.hx]*=.2,i[at.hy]=r+.09-1+.03,i[at.pr]*=.2,i[at.pp]=-.06,i[at.sp]=.1+s.hunch*.4+.02*qi(e*.6,t.luck),i[at.py]=0;let a=he(o+.085-r-.03,0,.6),c=Math.max(0,r-o-.1);for(let l of[1,-1])Gs(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*l,c?.25+.12*re(e,1.6,l):0,.12);for(let l of[1,-1])Pf(i,t,l,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Hn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[at.hz]+=.04,i[at.sp]+=.13-t.one.hunch*.26,i[at.sy]+=-n*.24,i[at.np]=.08,i[at.ny]=n*.05,Gs(i,n,.02,0,.12,0,.1),Gs(i,-n,.02,0,-.13,.12,.3),Hn(i,n,-.12,-.2+.012*re(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[at.sp]-=.06,i[at.sr]+=n*.05,i[at.np]=-.24,i[at.ny]=n*.22,i[at.hy]+=.006,Hn(i,n,.48+.02*re(e,.8),.42+.02*re(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[at.sp]-=.07,i[at.np]=-.42+.03*qi(e,t.luck),i[at.ny]=.22*qi(e*.5,t.luck+1),i[at.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=bt(0,.16,n)*(1-bt(.62,.98,n));i[at.sp]=t.one.hunch*.3-.02-.08*s,i[at.hx]=.03*re(e,.785),i[at.pr]=.04*re(e,.785),i[at.sr]=-.07*re(e,.785,-.3),i[at.np]=.02-.3*s,i[at.ny]=.16*re(e,.39),i[at.nr]=.07*re(e,.785,.6),i[at.breath]=2.2*s-.6;for(let r of[1,-1])Pf(i,t,r,vt(0,.52,s),vt(-.55,-.26,s),vt(.42,.62,s)+.04*re(e,1.1,r),.35,vt(.6,1.4,s),-.2)},write(i,t,e){i[at.sp]+=.12,i[at.np]=.42,i[at.ny]=-.08,Hn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=bt(.86,1,n);Hn(i,-1,vt(-.12,-.42,he(n/.86)*(1-s))+.012*re(e,17),-.4+.012*re(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[at.sp]-=.05;for(let n of[1,-1])Hn(i,n,-.1,-.5+.008*re(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=re(e,7.2);i[at.sr]+=n*.07,i[at.np]=-.08,i[at.nr]=-n*.09,Hn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[at.pp]=.42,i[at.sp]=.62,i[at.np]=.75,i[at.ny]=0,i[at.sy]=0,i[at.hz]=-.1,i[at.hy]-=.015,i[at.hx]=0,i[at.pr]=0;for(let e of[1,-1])Gs(i,e,0,0,0,0,.12),Pf(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[at.tip]=1,i[at.sp]=.3+.012*n,i[at.np]=.38,i[at.nr]=-.2,i[at.breath]=n*1.8,Gs(i,1,.02,0,.12,.5,0),Gs(i,-1,.02,0,0,.5,0),Hn(i,1,-.12,.1,.86,.1,.9,0),Hn(i,-1,-.3,-.36,.5,.2,.5,0)}},Jg=i=>Array.from({length:i},()=>new O),[Ze,fe,Ln,wr,ja,Df,Wg]=Jg(7),[bs,qn,Qa]=[new rn,new rn,new rn],rS=new Kt,oS=new ci,kn=(i,t,e,n,s="YXZ")=>i.setFromEuler(oS.set(t,e,n,s));function ys(i,t,e){return ja.copy(t).negate().normalize(),Df.copy(e).addScaledVector(ja,-e.dot(ja)).normalize(),Wg.crossVectors(ja,Df),i.setFromRotationMatrix(rS.makeBasis(Wg,ja,Df))}var Of=class{constructor(t,e){this.one=t,this.J=e,this.luck=tc(t.seed+77)()*40,this.group=new Be,this.bones=e.at.map((s,r)=>{let o=new ro;return o.name=Object.keys(Q)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new O(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[Q.armL,Q.foreL,Q.handL,1],[Q.armR,Q.foreR,Q.handR,-1],[Q.legL,Q.shinL,Q.footL,1],[Q.legR,Q.shinR,Q.footR,-1]].map(([s,r,o,a],c)=>{let[l,h]=[n(s,r),n(r,o)],u=new O(0,0,1);return{a:s,b:r,c:o,side:a,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:ys(new rn,l,u).invert(),lq:ys(new rn,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(So),this.one1=new Float32Array(So),this.still=new Float32Array(So),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?Ws(this.lampK):0,Ws(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*he(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Bf.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=he(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let c=Ws(a.w)*a.k;if(c<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<So;h++)e[h]=vt(e[h],s[h],Ws(a.w));continue}let l=o===this.above;n.set(l?e:s),Bf[a.name](n,this,r);for(let h=0;h<So;h++)e[h]=vt(e[h],n[h],c*(l?sS[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(c=>c.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,c=(p,m,y)=>{n[p].position.copy(m),n[p].quaternion.copy(y)},l=(p,m)=>Ze.copy(r[p]).sub(r[m]).applyQuaternion(n[m].quaternion).add(n[m].position),h=s[at.tip],u=this.tipQ??=new rn;if(kn(u,0,0,h*-Math.PI*.5),kn(bs,s[at.pp],s[at.py],s[at.pr]).premultiply(u),fe.set(s[at.hx]*a,r[Q.pelvis].y+s[at.hy]*a,s[at.hz]*a),h<.01){let p=1/0;for(let m of[this.limbs[2],this.limbs[3]]){this.ankle(m,Ln);let[y,w]=[Ln.x-(fe.x+r[m.a].x),Ln.z-fe.z],M=Ln.y+Math.sqrt(Math.max(.01,((m.u+m.l)*.994)**2-y*y-w*w));p=p===1/0?M:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-M/.008))}fe.y=Math.min(fe.y,p+r[Q.pelvis].y-r[Q.legL].y)}fe.y=vt(fe.y,.15*e.k*o.wide+.02,h),fe.x-=h*.3*e.k,c(Q.pelvis,fe,bs);let d=s[at.breath];kn(qn,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),n[Q.spine].quaternion.copy(bs).multiply(qn),n[Q.spine].position.copy(l(Q.spine,Q.pelvis)),kn(qn,s[at.sp]*.55-d*.011,s[at.sy]*.6,s[at.sr]*.5),n[Q.chest].quaternion.copy(n[Q.spine].quaternion).multiply(qn),n[Q.chest].position.copy(l(Q.chest,Q.spine)),n[Q.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[at.py]+s[at.sy],[g,_]=[s[at.np],s[at.ny]];this.eye.w>.001&&(_=vt(_,he(this.eye.yaw-f,-1.25,1.25),this.eye.w),g=vt(g,he(this.eye.pitch,-.85,.8),this.eye.w)),kn(qn,g,f+_,s[at.nr]+s[at.sr]*.3).premultiply(u),Qa.copy(n[Q.chest].quaternion).slerp(qn,.5),c(Q.neck,l(Q.neck,Q.chest),Qa),c(Q.head,l(Q.head,Q.neck),qn),kn(this.yawQ??=new rn,0,f,0).premultiply(u);for(let p of this.limbs){let{side:m}=p;if(p.isArm){let y=m>0?at.Lx:at.Rx;fe.set(s[y]*m,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let w=bt(-.4,.8,s[y+1]);l(p.a,Q.chest),Ze.y+=w*.035*e.k+d*.0022,Ze.addScaledVector(Ln.set(m,0,0).applyQuaternion(n[Q.chest].quaternion),-w*.022*e.k);let M=m>0?this.goalL:this.goalR;M&&M.w>.001&&fe.lerp(Ln.copy(M.at).sub(Ze),M.w),Ln.set(-m*.42-m*s[y+3],.3+1.4*he(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(p,Ze,fe,Ln),qn.copy(n[p.b].quaternion),n[p.c].quaternion.copy(qn).multiply(kn(Qa,-s[y+5],-m*s[y+4],0))}else{let y=m>0?at.fLx:at.fRx;this.ankle(p,fe),kn(qn,s[y+3],s[y+4]*m,0),l(p.a,Q.pelvis),h>0&&(wr.set(r[p.c].x+.01*m,-a*(m<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(u).add(Ze),m<0&&(wr.y=Math.max(wr.y,.05)),fe.lerp(wr,h),qn.slerp(kn(Qa,.5,0,0).premultiply(u),h)),fe.sub(Ze),Ln.set(m*(.12+s[y+4]*.6),.25,1).applyQuaternion(kn(Qa,0,s[at.py]*.5,0)).normalize(),h>0&&Ln.lerp(wr.set(0,.3,1).applyQuaternion(u),h),this.bend(p,Ze,fe,Ln),n[p.c].quaternion.copy(qn)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?at.fLx:at.fRx,c=s[a+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=o[e],[f,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[a]*r.hip*t,s[a+1]*r.hip+u*g+l*f,s[a+2]*r.hip+d+l-l*g+u*f)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,c=he(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),l=wr.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(o*o-a*a+c*c)/(2*c),d=Math.sqrt(Math.max(0,o*o-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let f=r[t.b].position.copy(e).addScaledVector(l,u).addScaledVector(h,d),g=r[t.c].position.copy(e).addScaledVector(l,c),_=new O().subVectors(f,e),p=new O().subVectors(g,f);ys(r[t.a].quaternion,_,h).multiply(t.uq),ys(r[t.b].quaternion,p,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(L,U)=>(Ze.copy(e[U].position).sub(e[L].position).applyQuaternion(bs.copy(this.tipQ).invert()),Math.atan2(Ze.z,-Ze.y)),[c,l,h,u]=[a(Q.legL,Q.shinL),a(Q.legR,Q.shinR),a(Q.shinL,Q.footL),a(Q.shinR,Q.footR)],d=(L,U,F=130,V=15)=>{let C=`v${L}`;if(!(t>0)||t>.2){n[L]=U,n[C]=0;return}let D=Math.ceil(t/.012);for(let z=0;z<D;z++)n[C]+=((U-n[L])*F-n[C]*V)*(t/D),n[L]+=n[C]*(t/D)},f=Math.max(c,l),g=bt(.8,1.3,f);d("f",Math.max(0,f)*vt(.9,.98,g)),d("f2",vt(he(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let _=Math.min(c,l);d("b",vt(Math.min(0,_)*.85,.2,g)),d("b2",vt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let p=.012*re(this.time,1.7,this.luck),m=(L,U,F,V=0)=>{let C=L===Q.skirtF2||L===Q.skirtB2?Ze.copy(s[L]).sub(s[U]).applyQuaternion(e[U].quaternion).add(e[U].position):Ze.copy(s[L]).sub(s[Q.pelvis]).applyQuaternion(e[Q.pelvis].quaternion).add(e[Q.pelvis].position);e[L].position.copy(C),kn(e[L].quaternion,-F,this.now[at.py]*.7,V).premultiply(this.tipQ)};m(Q.skirtF,Q.pelvis,n.f+p),m(Q.skirtB,Q.pelvis,n.b-p);let y=(c+l)/2;m(Q.skirtL,Q.pelvis,vt(c*.42+y*.1,f*.9,g),this.now[at.pr]*.5+g*.05),m(Q.skirtR,Q.pelvis,vt(l*.42+y*.1,f*.9,g),this.now[at.pr]*.5-g*.05),m(Q.skirtF2,Q.skirtF,n.f2+p*2),m(Q.skirtB2,Q.skirtB,n.b2-p*2);let w=this.group.matrixWorld,M=aS.copy(w).invert(),T=(L,U,F,V,C)=>{let D=fe.copy(U).applyMatrix4(w),z=this.swing[L];(!z||!(t>0)||t>.2||z.at.distanceTo(D)>F*4+.5)&&(z=this.swing[L]={at:D.clone().setY(D.y-F),v:new O});let J=Math.max(1,Math.ceil(t/.01)),W=t/J;for(let k=0;k<J&&W>0;k++)z.v.y-=9.8*W,z.v.x+=C*re(this.time,1.3,this.luck)*W,z.v.z+=C*re(this.time,.9,this.luck+1)*W,z.v.multiplyScalar(Math.exp(-V*W)),Ln.copy(z.at).addScaledVector(z.v,W).sub(D).setLength(F).add(D),z.v.subVectors(Ln,z.at).divideScalar(W),z.at.copy(Ln);return wr.copy(z.at).applyMatrix4(M).sub(U)},S=(L,U)=>{let F=L>0?Q.handL:Q.handR;return U.set(-L*.014,-.075*r.k,.018).applyQuaternion(e[F].quaternion).add(e[F].position)};this.palm=S;let v=S(-o.lampHand,e[Q.lamp].position),E=T("lamp",v,.34,3.4,.1);if(kn(bs,0,this.now[at.py]+this.now[at.sy],0),Ln.set(0,0,1).applyQuaternion(bs),ys(e[Q.lamp].quaternion,E,Ln),o.scarf){let L=e[Q.tail];L.position.copy(Ze.copy(s[Q.tail]).sub(s[Q.chest]).applyQuaternion(e[Q.chest].quaternion).add(e[Q.chest].position));let U=new O(0,0,1).applyQuaternion(e[Q.chest].quaternion),F=(W,k)=>{let G=W.dot(U);return G<k&&W.addScaledVector(U,k-G),W},V=s[Q.tail].distanceTo(s[Q.tail2]),C=F(T("tail",L.position,V,3,.7).clone(),.03*r.k+o.belly*.03),D=s[Q.tail2].clone().sub(s[Q.tail]);ys(L.quaternion,C,U).multiply(ys(qn,D,qg).invert());let z=e[Q.tail2];z.position.copy(Ze.copy(D).applyQuaternion(L.quaternion).add(L.position));let J=F(T("tail2",z.position,V,3,1.2).clone(),-.01);ys(z.quaternion,J,U).multiply(ys(qn,D.setX(0).setZ(0),qg).invert())}if(o.cup||o.stick){let L=e[Q.tool];S(-1,L.position);let U=[...this.layers,...this.above].reduce((F,V)=>["write","carry","sleep"].includes(V.name)?Math.max(F,Ws(V.w)*V.k):F,this.holdR);if(L.scale.setScalar(Math.max(1e-4,1-bt(.2,.6,U))),o.cup)L.position.add(Ze.set(.03,.03,.02).applyQuaternion(this.yawQ)),kn(L.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let F=r.hip*.93,V=this.layers.find(z=>z.name==="walk")?.w??0,C=Math.sin(Ve*(this.phase-.1))*.17*Ws(V)+.05;kn(L.quaternion,C,this.now[at.py]*.5,.05);let D=L.position.y-Math.cos(C)*F;(D<0||V<.5)&&(L.position.y-=D)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},aS=new Kt,qg=new O(0,0,1);function ec(i={}){if(i.who==="plumb")return cS(i);let{detail:t=1,pointLight:e=!1}=i,n=tS(i),{clay:s,J:r}=nS(n,t),o=new Of(n,r),{group:a,bones:c}=o;a.name=i.who??"somebody";let l=s.slots.length,h=new Ee,u=new Float32Array(l*3),d=new Float32Array(l*2),f=Yg.map(k=>new Yt(n.colors[k]));for(let k=0;k<l;k++){let G=f[s.slots[k]],Z=s.shades[k];u.set([G.r*Z,G.g*Z,G.b*Z],k*3),d.set([s.slots[k]===ft.glass?1:0,s.warms[k]],k*2)}h.setAttribute("position",new qt(s.points,3)),h.setAttribute("normal",new qt(s.normals,3)),h.setAttribute("color",new dn(u,3)),h.setAttribute("wear",new dn(d,2)),h.setAttribute("skinIndex",new Qo(s.bones,4)),h.setAttribute("skinWeight",new qt(s.weights,4));let g=s.index.findIndex(k=>k>=s.lampFrom);h.setIndex(s.index);let _=i.material??$g(new cr({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new ea(h,_);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let m=c.map(k=>new Kt().makeTranslation(k.position.clone().negate()));m[Q.lamp].identity(),m[Q.tool].identity(),a.add(p),p.bind(new na(c,m),new Kt);let y=new io(new ir({map:Zg(),color:Eo,blending:hs,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,c[Q.lamp].add(y),y.position.y=-.17;let w=e?new as(Eo,0,9,1.7):void 0;w&&(_.userData.dress&&(_.userData.dress.lampSelf.value=.3),c[Q.lamp].add(w),w.position.y=-.17);let M={left:new Be,right:new Be,both:new Be};a.add(M.left,M.right,M.both);let T={},S=!1,v=0,E,L,U,F,V=new O(1/0),C=0,D=tc(n.seed)()*90,z=(k,G)=>k.head?k.head(G):k.userData?.person?k.userData.person.head(G):k.isObject3D?k.getWorldPosition(G):G.copy(k),J={get light(){return v},set light(k){v=k,k>0&&(S=!0)},get visible(){return S},set visible(k){S=k,k||(v=0)},color:_.userData.dress?.lampColor.value??Eo.clone(),pointLight:w,position:(k=new O)=>c[Q.lamp].localToWorld(k.set(0,-.17,0))},W={who:i.who,group:a,mesh:p,material:_,lantern:J,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(k,G=1,{seconds:Z=.55,seat:ct}={}){if(!Bf[k])throw new Error(`No pose is called ${k}`);ct!==void 0&&(o.seat=ct);let dt=o.layers.at(-1);return dt.name===k?dt.goal=G:(k==="walk"&&(o.phase=.86),o.layers.push({name:k,w:0,k:G,goal:G,seconds:Z})),W},over(k,G=1,{seconds:Z=.5}={}){for(let dt of o.above)dt.leaves=dt.name!==k;if(!k)return W;let ct=o.above.find(dt=>dt.name===k);return ct?Object.assign(ct,{goal:G,seconds:Z}):o.above.push({name:k,w:0,k:G,goal:G,seconds:Z}),W},lookAt(k){return L=k??void 0,W},reachFor(k){return U=k??void 0,W},go(k,G,Z=1.1*Math.sqrt(r.hip/.86)){return F?.done(!1),new Promise(ct=>{F={x:k,z:G,speed:Z,v:0,done:ct},W.pose("walk")})},hold(k,G="right"){let Z=T[G];return Z&&M[G].remove(Z),T[G]=k??void 0,k&&M[G].add(k),Z},hand(k,G=new O){return a.localToWorld(o.palm(k==="left"?1:-1,G))},head(k=new O){return c[Q.head].localToWorld(k.set(0,r.skull*.75,0))},update(k){if(F){let[tt,ht]=[F.x-a.position.x,F.z-a.position.z],_t=Math.hypot(tt,ht);F.v+=he(Math.min(F.speed,.25+_t*1.6)-F.v,-k*2.4,k*2.4);let Ct=Math.min(_t,F.v*k);if(_t>.02){let It=(Math.atan2(tt,ht)-a.rotation.y+Math.PI*3)%Ve-Math.PI;a.rotation.y+=It*(1-Math.exp(-k*6)),a.position.x+=tt/_t*Ct,a.position.z+=ht/_t*Ct}else{let{done:Mt}=F;F=void 0,W.pose("stand",1,{seconds:.45}),Mt(!0)}}a.updateMatrixWorld();let G=Ze.setFromMatrixPosition(a.matrixWorld);if(k>0&&V.x!==1/0){let tt=Math.hypot(G.x-V.x,G.z-V.z)/k/a.scale.x;C=tt<12?vt(C,tt,1-Math.exp(-k*9)):C}V.copy(G),o.pace=W.speed??(C>.04?C:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((S?1:0)-o.lampK)*(1-Math.exp(-k*7));for(let[tt,ht]of[["holdL",T.left||T.both],["holdR",T.right||T.both],["holdBoth",T.both]])o[tt]+=((ht?1:0)-o[tt])*(1-Math.exp(-k*8));if(o.eye.w+=((L?1:0)-o.eye.w)*(1-Math.exp(-k*5)),L){z(L,fe),a.worldToLocal(fe).sub(c[Q.head].position),fe.y-=r.skull;let tt=1-Math.exp(-k*7);o.eye.yaw+=(Math.atan2(fe.x,fe.z)-o.eye.yaw)*tt,o.eye.pitch+=(-Math.atan2(fe.y,Math.hypot(fe.x,fe.z))-o.eye.pitch)*tt}let Z=[...o.layers,...o.above].find(tt=>["reach","lift","wave"].includes(tt.name)&&!tt.leaves),ct=!Z||Z.name==="reach"?o.giving:Z.name==="lift"?o.raises:o.waves;for(let[tt,ht]of[["goalL",1],["goalR",-1]]){let _t=o[tt]??={at:new O,w:0};_t.w+=((U&&Z&&ht===ct?Z.w*Z.k:0)-_t.w)*(1-Math.exp(-k*9)),U&&ht===ct&&(z(U,fe),a.worldToLocal(fe),fe.y+=.05,_t.w<.05?_t.at.copy(fe):_t.at.lerp(fe,1-Math.exp(-k*12)))}o.update(k),M.left.position.copy(o.palm(1,Ze)),M.right.position.copy(o.palm(-1,Ze)),M.both.position.copy(M.left.position).add(M.right.position).multiplyScalar(.5),kn(bs,0,o.now[at.py]+o.now[at.sy],0);for(let tt of Object.values(M))tt.quaternion.copy(bs);E!==S&&(E=S,h.setDrawRange(0,S?1/0:g));let dt=o.time*1+D,Dt=v*(1+.035*Math.sin(dt*11.3)*Math.sin(dt*7.1)+.03*Math.sin(dt*3.7));_.userData.dress&&(_.userData.dress.lampLight.value=Dt,c[Q.lamp].updateWorldMatrix(!1,!1),J.position(_.userData.dress.lampAt.value)),y.visible=Dt>.004,y.material.opacity=Math.min(1,Dt)*.6,w&&(w.intensity=Dt*1.5)},dispose(){h.dispose(),i.material||_.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function cS({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Be;n.name="plumb";let s=new Be;n.add(s);let r=i/.34,o=(D,z,J)=>{let W=Ri(D);return new la(Array.from({length:J+1},(k,G)=>{let[Z,ct]=W(G/J);return new xt(Math.max(0,ct)*r,Z*r)}),z)},a=new cr({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};a.onBeforeCompile=D=>{D.uniforms.uFire=c,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=$g(new cr({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new Jt(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new Jt(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new Jt(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new Jt(new or(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let D of s.children)D.castShadow=!0;let u=new io(new ir({map:Zg(),color:Eo,blending:hs,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new Jt(new jn(.0011*r,.0017*r,.34*r,5,8,!0),new bi({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:hs,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new qt(Array.from({length:f.count},(D,z)=>{let J=he(.5-f.getY(z)/(.34*r))**1.6;return[J,J,J]}).flat(),3)),d.position.y=.318*r,s.add(d);let g=e?new as(Eo,2,8,1.7):void 0;g&&s.add(g);let _=1,[p,m]=["stand",1],y,w,M=t*3.7,T,S=new O(1/0),[v,E,L,U]=Jg(4),F=new Be;s.add(F);let V=1.25,C={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return _},set light(D){_=D},visible:!0,pointLight:g,position:(D=new O)=>s.getWorldPosition(D)},speed:void 0,pose(D,z=1){return p=D,m=z,C},over(D,z=1){return D&&C.pose(D,z),C},lookAt(D){return y=D??void 0,C},reachFor(D){return w=D??void 0,C},go(D,z,J=1.2){return new Promise(W=>{T={x:D,z,v:J,done:W}})},hold(D){let z=F.children[0];return F.clear(),D&&F.add(D),z},hand:(D,z=new O)=>s.localToWorld(z.set(0,-.2*r,0)),head:(D=new O)=>s.getWorldPosition(D),update(D){M+=D;let z=M;if(T){let[ct,dt]=[T.x-n.position.x,T.z-n.position.z],Dt=Math.hypot(ct,dt),tt=Math.min(Dt,Math.min(T.v,Dt*2+.05)*D);if(Dt>.01)n.position.x+=ct/Dt*tt,n.position.z+=dt/Dt*tt;else{let{done:ht}=T;T=void 0,ht(!0)}}n.updateMatrixWorld(),Ze.setFromMatrixPosition(n.matrixWorld),D>0&&S.x!==1/0&&v.lerp(fe.subVectors(Ze,S).divideScalar(D).clampLength(0,6),1-Math.exp(-D*6)),S.copy(Ze),L.set(.05*re(z,.7),V+.05*re(z,1.3)+.02*re(z,2.9),.05*re(z,.9,1));let[J,W,k]=[.05*re(z,1.1),.05*re(z,.8,2),1];(p==="sleep"||p==="sit")&&(L.y=vt(V,p==="sleep"?.3:.75,m)+.02*re(z,.8),k=p==="sleep"?.35+.08*re(z,.9):1),p==="bow"&&(J=.75*m),p==="wave"&&(W=.45*m*re(z,7)),p==="look"&&(J=-.35*m),p==="lift"&&(L.y+=.5*m),p==="reach"&&(L.z+=.35*m),p==="sing"&&(L.y+=.08*re(z,1.57),k=1+.25*re(z,1.57)),p==="write"&&(L.x+=m*(.16*re(z,.8)+.02*re(z,9)),L.z+=.2+.03*re(z,7.3),L.y-=.12,W=.12*re(z,9)),w&&L.lerp(n.worldToLocal(Xg(w,U)).setY(U.y+.2*r),m),y&&(n.worldToLocal(Xg(y,U)).sub(L).normalize(),J+=.22*U.z,W-=.22*U.x),fe.copy(v).applyQuaternion(n.getWorldQuaternion(bs).invert()),J+=he(fe.z*.2,-.6,.6),W-=he(fe.x*.2,-.6,.6);let G=D>0?1-Math.exp(-D*5):1;s.position.lerp(L,G),E.x+=(J-E.x)*(D>0?1-Math.exp(-D*7):1),E.z+=(W-E.z)*(D>0?1-Math.exp(-D*7):1),s.rotation.set(E.x,z*.25,E.z);let Z=_*k*(1+.03*re(z,9));c.value=Z,u.material.opacity=he(Z)*.55,d.material.opacity=.7*he(Z),g&&(g.intensity=2.2*Z)},dispose(){s.traverse(D=>{D.geometry?.dispose(),D.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=C,C.update(0),C}var Xg=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Nf=4;var h3=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Nf-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Nf*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Nf.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${Q.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var we=(i,t="",e)=>{let n=Object.assign(document.createElement(i),{className:t});return e!==void 0&&(n.textContent=e),n};{let{data:i,width:t}=Wa.image,e=Object.assign(document.createElement("canvas"),{width:512,height:512}),n=e.getContext("2d"),s=n.createImageData(512,512);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let[a,c]=[(r*512+o)*4,(r*2*t+o*2)*4],l=.86+.2*(i[c]/255-.4)-.12*(i[c+1]/255);s.data.set([250*l,240*l,222*l,255],a)}n.putImageData(s,0,0),document.documentElement.style.setProperty("--paper",`url(${e.toDataURL("image/webp",.8)})`)}function Kg(i,t=288){let e=new nr,n=new Ns(16767408,2.9);n.position.set(.9,1.1,1.5);let s=new Ns(8825087,1.6);s.position.set(-1.2,.8,-1),e.add(new lr(12899583,6967360,1.5),n,s);let r=new Xe(t,t,{samples:4}),o=new Ke(24,1,.1,20),a=new Uint8Array(t*t*4),c={};for(let l of i){let h=ec({who:l,props:!1});h.pose("stand",1,{seconds:0}),e.add(h.group);for(let p=0;p<8;p++)h.update(.05);e.updateMatrixWorld(!0);let u=h.head(new O);o.position.set(u.x+.42,u.y+.03,u.z+1.5),o.lookAt(u.x,u.y-.05,u.z);let d=Le.getClearAlpha();Le.setClearColor(0,0),Le.setRenderTarget(r),Le.clear(),Le.render(e,o),Le.readRenderTargetPixels(r,0,0,t,t,a),Le.setRenderTarget(null),Le.setClearColor(0,d);let f=Object.assign(document.createElement("canvas"),{width:t,height:t}),g=f.getContext("2d"),_=g.createImageData(t,t);for(let p=0;p<t;p++)for(let m=0;m<t;m++){let[y,w]=[(p*t+m)*4,((t-1-p)*t+m)*4],M=a[w+3]/255,T=[Ff(232,158,p/t),Ff(206,176,p/t),Ff(170,186,p/t)];for(let S=0;S<3;S++)_.data[y+S]=255*(a[w+S]/255)**(1/2.2)*M+T[S]*(1-M);_.data[y+3]=255}g.putImageData(_,0,0),c[l]=f.toDataURL("image/webp",.88),e.remove(h.group),h.dispose()}return r.dispose(),c}var Ff=(i,t,e)=>i+(t-i)*e,lS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 14.6 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.6 12 20 12 20z"/></svg>',hS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10.5h-8L7 19.4v-3.9H5z"/></svg>',uS='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M3 2v21l5.4-4.6 3.5 8.2 3.9-1.7-3.5-8L19.600 16z"/></svg>',zf=i=>Object.assign(document.createElement("img"),{src:i,alt:"",draggable:!1});function jg(i){let t=we("article","post");document.body.append(t);let e=[];return{box:t,fill({text:n,ago:s,record:r,replies:o}){let a=we("header"),c=we("div","name");c.append(we("b","","Jonas Weidt"),we("small","",s));let l=we("span","face");l.append(zf(i.jonas)),a.append(l,c,we("i","dots"));let h=we("p","words");e=[...n].map(_=>we("span","",_)),h.append(...e);let u=we("footer");u.innerHTML=`${lS}<b>12</b>${hS}<b>0</b>`;let d=we("p","record",r),f=we("div","replies");for(let[_,p,m]of o){let y=we("p","reply"),w=we("span");w.append(we("b","",p),m),y.append(zf(i[_]),w),f.append(y)}let g=we("div","sheet");g.append(a,h,u),t.replaceChildren(d,g,f)},count(n,s){let[r,o]=t.querySelectorAll("footer b");[r.textContent,o.textContent]=[n,s]},part:n=>t.querySelector(n),spot(n){let s=e[n].getBoundingClientRect();return{x:s.x+s.width/2,y:s.y+s.height/2}},change(n,s){e[n].textContent=s,e[n].className="forged"}}}function Qg(){let i=we("div","pointer");i.innerHTML=uS;let t=we("span");i.append(t),document.body.append(i);let e={x:0,y:0};return{at:e,box:i,call:n=>t.textContent=n,put(n,s,r=0){Object.assign(e,{x:n,y:s}),i.style.transform=`translate(${n}px, ${s}px) scale(${1-r*.16})`},show:n=>i.classList.toggle("shown",n)}}function tx(){let i=we("div","device");return i.append(we("i","key")),document.body.append(i),i}function kf(i=""){let t=we("section",`app ${i}`),e=we("b");return t.append(e),document.body.append(t),{box:t,name:e}}function ex(i){let t=we("div","prints");for(let e=0;e<4;e++){let n=we("figure");n.append(zf(i),we("figcaption","","Jonas Weidt")),n.style.setProperty("--i",e),t.append(n)}return document.body.append(t),t}function Hf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=nx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=nx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function nx(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new dn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var dS=new Float64Array(1),x3=new Int32Array(dS.buffer);var Ms=(i,[t,e,n],s=0)=>{let r=i.index?i.toNonIndexed():i,o=r.attributes.position.count;return r.setAttribute("paint",new qt(Array.from({length:o},()=>[t,e,n,s]).flat(),4)),r.deleteAttribute("uv"),r},ix=new xe({side:Qe,uniforms:$e,vertexShader:"attribute vec4 paint; varying vec3 at_, n_, l_; varying vec4 paint_; void main(){ l_ = position; paint_ = paint; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_, n_, l_; varying vec4 paint_;
${ln}
void main(){
  ${Cn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); if (!gl_FrontFacing) n = -n;
  vec2 g = paint_.a < .5 ? vec2(l_.x * .35, (l_.y + l_.z) * 5.) : paint_.a < 1.5 ? vec2(l_.z * .35, (l_.y + l_.x) * 5.) : vec2(l_.y * .35, atan(l_.x, l_.z) * 1.3);
  float grain = n2(g) * .6 + n3(g * 2.7) * .4;
  vec3 c = paint_.rgb * (.45 + 1.1 * grain);
  // Wet and dark where the water reaches.
  float wet = smoothstep(.30, .02, at_.y + (n2(at_.xz * .7) - .5) * .12);
  c *= 1. - wet * .55;
  vec3 light = lit(at_ + n * .12, n);
  c *= light;
  float edge = rim(n, v, 4.);
  c += edge * skyAt(reflect(-v, n)) * (.10 + wet * .45) + pow(max(n.y, 0.), 3.) * skyAt(vec3(0., .5, -.8)) * .05;
  gl_FragColor = vec4(c, 1.);
}`}),fS=gs(5),Xn=(i,t)=>i+(t-i)*fS(),Vf=[.36,.3,.25],To={x:-1.55,y:.46,z:-2.2,turn:.36},qf=(()=>{let i=[];for(let s=0;s<58;s++){let r=Xn(.155,.18),o=Xn(.75,1.2),a=new li(r,.035,Xn(1.24,1.34),1,1,4);a.rotateX(Xn(-.012,.012)).rotateY(Xn(-.02,.02)).rotateZ(Xn(-.02,.02)),a.translate(-s*.19-.08,Xn(-.006,.006),Xn(-.03,.03)),i.push(Ms(a,Vf.map(c=>c*o),1))}for(let s of[-.5,.5])i.push(Ms(new li(11,.12,.09).translate(-11/2-.05,-.08,s),Vf.map(r=>r*.6),0));for(let s=0;s<6;s++)for(let r of[-.66,.66]){let o=s===0?r>0?.62:1.75:Xn(.05,.34),a=new jn(Xn(.055,.065),.075,o+1.2,12,6),c=a.attributes.position,[l,h]=[Xn(-.03,.03),Xn(-.03,.03)];for(let u=0;u<c.count;u++)c.setX(u,c.getX(u)+c.getY(u)*l+Math.sin(c.getY(u)*7+s)*.004),c.setZ(u,c.getZ(u)+c.getY(u)*h);if(a.computeVertexNormals(),i.push(Ms(a.translate(-.18-s*1.95,(o-1.2)/2,r),Vf.map(u=>u*Xn(.6,.85)),2)),s===0)for(let u=0;u<4;u++)i.push(Ms(new or(.068,.013,6,18).rotateX(Math.PI/2+Xn(-.1,.1)).translate(-.18,(r>0?.36:.5)+u*.024,r),[.62,.52,.36]))}i.push(Ms(new jn(.011,.011,.42,6).rotateZ(Math.PI/2).translate(0,1.7,-.66),[.12,.13,.15])),i.push(Ms(new jn(.004,.004,.16,5).translate(.18,1.62,-.66),[.12,.13,.15]));let e=new Jt(new jn(.075,.062,.19,20,6).translate(.18,1.45,-.66),new xe({uniforms:$e,vertexShader:"varying vec3 l_, n_, at_; void main(){ l_ = position; n_ = normalize(mat3(modelMatrix) * normal); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 l_, n_, at_; ${ln} void main(){ ${Cn} float y = (l_.y - 1.45) / .19; float rib = .72 + .28 * smoothstep(.0, .25, abs(fract(y * 7.) - .5)); vec3 c = mix(vec3(1.,.30,.07), vec3(1.,.66,.28), exp(-y * y * 9.)) * (1.25 * exp(-y * y * 4.)) * rib * (.96 + .04 * sin(time * 8.)); if (abs(y) > .485) c = vec3(.04); gl_FragColor = vec4(c, 1.); }`})),n=new Be;return n.add(new Jt(Hf(i),ix),e),n.position.set(To.x,To.y,To.z),n.rotation.y=To.turn,xn.add(n),n})();qf.updateMatrixWorld();$e.lightAt.value[2].copy(qf.localToWorld(new O(.18,1.42,-.62)));function pS(){let[i,t]=[40,16],e=[];for(let n of[0,1]){let s=[],r=[];for(let a=0;a<=i;a++){let c=a/i*2-1,l=.62*(1-Math.abs(c)**(c>0?2.6:3.8))**.8*(1-n*.06)+.012,h=.34+.16*Math.abs(c)**2.4+(c>0?.06*c:0),u=-.12+.13*Math.abs(c)**4+n*.04;for(let d=0;d<=t;d++){let f=d/t*Math.PI-Math.PI/2,g=Math.sin(f);s.push(c*1.75*(1+.05*Math.abs(g)),u+(h-u)*(1-Math.cos(f)**1.25)-n*.004*Math.abs(g),l*Math.sign(g)*Math.abs(g)**.72),a<i&&d<t&&r.push(a*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d,(a+1)*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d+1)}}let o=new Ee;o.setAttribute("position",new qt(s,3)),o.setIndex(r),o.computeVertexNormals(),e.push(Ms(o,n?[.4,.29,.2]:[.2,.26,.31],0))}for(let[n,s]of[[-.95,.95],[.05,1.18],[.95,.86]])e.push(Ms(new li(.24,.035,s).translate(n,.2,0),[.42,.31,.22],1));for(let n of[-1,1]){let s=new Oi(Array.from({length:24},(r,o)=>{let a=o/23*2-1;return new O(a*1.75*1.05,.35+.16*Math.abs(a)**2.4+(a>0?.06*a:0),n*(.62*Math.max(0,1-Math.abs(a)**(a>0?2.6:3.8))**.8+.018))}));e.push(Ms(new ar(s,48,.022,6),[.52,.39,.26],0))}return Hf(e.map(n=>(n.deleteAttribute("uv"),n)))}var mS=pS(),Gf=[];function sx(i,t,e,n){let s=new Jt(mS,ix);return s.position.set(i,0,t),s.rotation.y=e,xn.add(s),Gf.push({mesh:s,turn:e,beat:n,people:[]}),Gf.at(-1)}var gS=new lr(7314136,728112,1.15),rx=new Ns(14258052,.7);rx.position.set(-.3,.22,-.95);var Zh=new as(16751176,1.4,0,1.6),ox=new as(16752716,.7,0,1.8);ox.position.copy($e.lightAt.value[2]);xn.add(gS,rx,Zh,ox);var Xf=[];function xS(i,t,{seat:e=.2,...n}={}){let s=ec({who:i,...n});return s.pose("sit",1,{seat:e,seconds:0}),t.add(s.group),Xf.push(s),s}var Sr=xS("jonas",xn,{seat:To.y});{let i=qf.localToWorld(new O(-.3,0,.18));Sr.group.position.set(i.x,0,i.z),Sr.group.rotation.y=To.turn+Math.PI/2-.55}sx(-3.2,-.95,.5,0);var ax=[[15.2,-26.5,-.5,[["ida",.35,1],[{child:!0,seed:5},-.75,1]]],[2.5,-21,.7,[["tomas",0,1]]],[27,-34,.2,[["amara",.1,1]]],[9,-45,2.6,[["nora",-.8,1],["elif",.8,-1]]],[33,-19,-.9,[["yuki",0,1]]]].map(([i,t,e,n],s)=>{let r=sx(i,t,e,s*1.7+1);for(let[o,a,c]of n){let h=ec({...typeof o=="string"?{who:o}:o,detail:.7,props:!1});h.pose("sit",1,{seat:.22,seconds:0}),h.group.position.set(a,0,0),h.group.rotation.y=c*Math.PI/2,r.mesh.add(h.group),Xf.push(h),r.people.push(h)}return r}),Wf=[],vS=(i,t,e,n,s,{seed:r=3,heads:o=.22}={})=>{let a=gs(r);for(let c=0;c<e;c++){let[l,h]=[a()*6.283,Math.sqrt(a())*n];Wf.push([i+Math.cos(l)*h*1.5,t+Math.sin(l)*h*.7,s*(.62+.45*a()),a()*6.283,.12+.5*a()**2,a()<o?1:0])}};function cx(i){Wf.length=0;for(let r of i)vS(...r);let[t,e]=[[],[]];for(let r of Wf)(r[5]?e:t).push(r);let n=(r,o)=>{let[a,c]=[[],[]];for(let h=0;h<=r;h++)a.push(-o,h/r,0,0,h/r,o*.7,o,h/r,0);for(let h=0;h<r;h++)for(let u=0;u<2;u++)c.push(h*3+u,h*3+u+1,h*3+u+3,h*3+u+1,h*3+u+4,h*3+u+3);let l=new Ee;return l.setAttribute("position",new qt(a,3)),l.setIndex(c),l},s=(r,o,a)=>{let c=new ls;c.setAttribute("position",r.attributes.position),c.setIndex(r.index),c.setAttribute("root",new Kn(new Float32Array(o.flatMap(([h,u,d,f])=>[h,u,d,f])),4)),c.setAttribute("bend",new Kn(new Float32Array(o.map(h=>h[4]*(a?.35:1))),1)),c.instanceCount=o.length;let l=new Jt(c,new xe({side:Qe,uniforms:$e,vertexShader:`attribute vec4 root; attribute float bend; uniform float time; varying vec3 at_, n_; varying float up_;
void main(){
  float y = position.y, k = y * y;
  ${a?"float thick = y > .80 && y < .955 ? 3.4 * smoothstep(.80, .815, y) * smoothstep(.955, .94, y) + .35 : .35;":"float thick = pow(1. - y, .55) * (.6 + .6 * smoothstep(0., .2, y));"}
  vec3 p = vec3(position.x * thick, y * root.z, position.z * thick);
  float wind = sin(time * .8 + root.x * .9 + root.y * .6) * .030 + sin(time * 1.9 + root.x * 3.) * .010;
  float c = cos(root.w), s = sin(root.w);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  vec2 lean = vec2(c, s) * bend * k * root.z * .75 + vec2(wind, wind * .4) * k * root.z;
  p.xz += lean; p.y -= dot(lean, lean) * .42 / root.z;
  at_ = vec3(root.x, 0., root.y) + p; up_ = y;
  n_ = normalize(vec3(s, .25, c) + vec3(position.x * 60. * c, 0., 0.));
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying float up_;
${ln}
void main(){
  ${Cn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); if (dot(n, v) < 0.) n = -n;
  vec3 base = ${a?"up_ > .80 && up_ < .955 ? vec3(.24,.12,.065) * (.7 + .6 * n2(at_.xy * 6.)) :":""} mix(vec3(.10,.15,.09), vec3(.30,.32,.16), up_);
  // Light goes through a leaf as well.
  vec3 c = base * (lit(at_, n) + lit(at_, -n) * .7);
  c += rim(n, v, 3.) * skyAt(reflect(-v, n)) * .10;
  gl_FragColor = vec4(c, 1.);
}`}));return l.frustumCulled=!1,l};for(let r of $h.children.slice())$h.remove(r),r.geometry.dispose();$h.add(s(n(12,.0095),t,!1),s(n(40,.0062),e,!0))}var $h=new Be;xn.add($h);function lx(i,t){for(let{mesh:e,turn:n,beat:s}of Gf)e.position.y=.02+Math.sin(t*.8+s)*.012,e.rotation.set(Math.sin(t*.63+s)*.018,n+Math.sin(t*.21+s)*.03,Math.sin(t*.71+s*2)*.012);for(let e of Xf)e.update(i)}var yS=zt.bed({frequency:340,breath:.17,wet:.2}),bS=zt.bed({frequency:2600,type:"bandpass",q:.5,breath:.08,pan:.4}),MS=zt.bed({frequency:900,type:"bandpass",q:7,wet:.3}),[hx,ux]=[0,0],Ge={shore(i=hx,t=ux){[hx,ux]=[i,t],yS.set({loud:.085*i,frequency:240+180*i},1.2),bS.set({loud:.01*t},1.5)},letter(i,{late:t=0,loud:e=.1,pan:n=0,voice:s="paper"}={}){/\p{L}|\p{N}/u.test(i)&&zt.note(s,kd[7+i.toLowerCase().codePointAt(0)*5%9],{loud:e,late:t,pan:n,wet:.55})},pen:(i=0)=>zt.air({from:3200+Math.random()*1800,to:2300,seconds:.07+Math.random()*.05,loud:.016,q:1.4,late:i}),wipe(){zt.air({from:700,to:1700,seconds:.26,loud:.07,q:1.1}),zt.air({from:3600,to:2600,seconds:.09,loud:.02,late:.42})},touch:(i=.12)=>zt.note("wood",86,{loud:i,wet:.4}),drop(i=1,t=0){zt.note("glass",[74,78,81,86][Math.floor(Math.random()*4)],{loud:.045*i,pan:t,wet:.9}),zt.air({from:500,to:1500,seconds:.1,loud:.03*i,pan:t})},pull:(i,t)=>MS.set({loud:Math.min(.09,t*.05)*(.3+i),frequency:380+900*i},.04),strand:(i,t)=>zt.note(t?"pluck":"paper",t?[50,57,62,66,69,74][i]:[69,66,63,60,56,49][i],{loud:t?.2:.26,pan:(i-2.5)*.16,wet:.5}),closed(){zt.thump({note:38,loud:.5,seconds:1.1}),[62,69,74,78,81].forEach((i,t)=>zt.note("glass",i,{loud:.09,late:.05+t*.045,wet:.9,pan:(t-2)*.2})),zt.note("bell",62,{loud:.14,wet:.9})},out(){zt.air({from:900,to:110,seconds:.8,loud:.13,type:"lowpass"}),zt.thump({note:31,loud:.34,seconds:.9})},slip:(i=0)=>zt.air({from:1800,to:900,seconds:.18,loud:.035,late:i}),many(i){for(let t=0;t<90;t++){let e=(t/90)**.72;zt.note(t%3?"paper":"glass",kd[8+Math.floor(Math.random()*11)],{loud:(t%3?.12:.03)*(1-e*.55),late:e*i+Math.random()*.1,pan:(Math.random()*2-1)*(.3+e*.7),wet:.5+e*.5})}}};var Ao=40,wS=Ph(30,5,Ao);function dx(i){let t={...$e,from:{value:Array.from({length:Ao},()=>new xt(0,-9))},run:{value:new Float32Array(Ao)},isLoose:{value:0},shine:{value:1}},e=new Jt(wS,new xe({side:Qe,uniforms:t,vertexShader:`uniform vec2 from[${Ao}]; uniform float run[${Ao}]; uniform float isLoose, time; varying vec3 at_, n_; varying float k_;
vec3 way(float t, vec2 a, float s){
  vec2 knot = vec2(0., ${pn.toFixed(3)}), to = knot + normalize(a - knot) * .124;
  // Off the paper a little, so that the thread throws its shine over the letters and does not cross them out.
  vec3 p0 = vec3(a, ${(ze*1.012).toFixed(4)}), p2 = vec3(to, ${(ze+.012).toFixed(4)}), p1 = vec3(mix(a.x, to.x, .22), mix(a.y, to.y, .55), ${(ze+.075).toFixed(4)});
  p1.x += isLoose * .02 * sin(time * 9. + s);
  return mix(mix(p0, p1, t), mix(p1, p2, t), t);
}
void main(){
  int s = int(position.z + .5); float r = run[s];
  float low = mix(0., 1. - r, isLoose), t = mix(low, low + r, position.x);
  vec2 a = from[s];
  vec3 p = way(t, a, position.z), along = normalize(way(t + .01, a, position.z) - way(t - .01, a, position.z));
  vec3 u = normalize(cross(along, vec3(.02, .01, 1.))), w = cross(u, along);
  vec3 n = u * cos(position.y) + w * sin(position.y);
  p += n * .0019 * step(.002, r);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n); k_ = t * 300. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Ga}
void main(){ ${Cn} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .35, shine, at_) + vec3(1.10,.56,.13) * shine * (.55 + .45 * max(dot(normalize(n_), normalize(cameraPosition - at_)), 0.)), 1.); }`}));e.frustumCulled=!1,e.visible=!1,i.group.add(e);let n=[];return{lay(){n.length=0,t.from.value.forEach(s=>s.set(0,-9)),t.run.value.fill(0),i.cells.forEach((s,r)=>{if(s===" "||n.length===Ao)return;let{x:o,y:a,z:c}=i.boxOf(r);t.from.value[n.length].set(((o+c)/2-.5)*vn.half*2,vn.low+(a+.03)*vn.half*2),n.push(r)}),t.isLoose.value=0,e.visible=!0},run(s,r){n.forEach((o,a)=>{let c=t.run.value[a];t.run.value[a]=Ye(s*1.5-a/n.length*.5),c<.02&&t.run.value[a]>=.02&&r?.(a,o)})},tear(s,r){t.isLoose.value=1;let o=n.indexOf(r);n.forEach((a,c)=>t.run.value[c]=1-Ye(c===o?s*3.2:(s-.16-Math.min(.3,Math.abs(c-o)*.02))/.5)),s>=1&&(e.visible=!1)}}}var Jh={en:{fake:7.85,trust:5.7,idea:3.65,stepOne:7.95,stepTwo:5.06,why:6.66,stepThree:7.3,name:11.67,take:5.28,next:2.72},de:{fake:5.74,trust:5.43,idea:3.09,stepOne:7.79,stepTwo:4.53,why:5.03,stepThree:6.56,name:12.09,take:5,next:2.42}};var{camera:si,canvas:Qh,focus:fx,shift:px,touchWater:eu,world:Er}=Rh,oc=i=>document.getElementById(i),Je=(i,t,e)=>new O(i,t,e);await Promise.all(eg.map(i=>document.fonts.load(`40px "${i}"`,"A\xE4\u0151\xDF\xE9").catch(()=>[])));var it=Mm({step:OS,draw:i=>it.isBlind||jd(i),resize:FS}),Nn,xx,ue=Pm(it,zt,tg,i=>Nn&&Px(i)),$i=Im(it,zt,ue,Jh),tp=["s1","s2","s3"];function Zi(i,t){let e=it.time,n=ue.of(i),s=[0,...[...n.matchAll(/[.?!:] /g)].map(a=>a.index+2)],r=Jh[ue.language][i];return{done:$i.tell(i,t),at:(a,c=0)=>it.until(()=>it.time>=e+s[a]/n.length*r+c)}}var yt=new xo,Yn=[new xo,new xo],Jf=[yt,...Yn];for(let i of Yn)i.show(!1);yt.light=0;yt.uniforms.open.value=0;var Yf=dx(yt),vx=i=>[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i)].map(t=>t.segment),ES=Cf(),ri=new Map,ep=i=>{let{event:t,now:e}=ri.get(i);return kg(t,e.join(""))};function TS(i,t){i.strands.forEach((e,n)=>{it.wait(Re?0:n*(t?.045:.085)).then(()=>{i.isClosed===t&&(e.to=t?1:0,t||(e.speed-=5),Ge.strand(n,t))})})}function ac(i){let t=ep(i),{event:e,now:n}=ri.get(i);return it.checks=(it.checks??0)+1,t===i.isClosed||(i.isClosed=t,i.lead(_n(e.sig)),TS(i,t),t?it.wait(.3).then(()=>{i.isClosed&&(Ge.closed(),nu(i))}):it.wait(.42).then(()=>!i.isClosed&&Ge.out()),oc("told").textContent=ue.of(t?"holds":"broken")({text:n.join("")})),t}function nu(i){i.knot.material.uniforms.pulse.value=0,i.glow=1.55}var AS={a:"eou",e:"aio",i:"aou",o:"aeu",u:"aoi",\u00E4:"a\xFC",\u00F6:"o\xFC",\u00FC:"u\xF6",n:"mr",m:"nw",r:"tn",t:"wrd",l:"tk",s:"zr",d:"bt",b:"dh",h:"bk",g:"qj",w:"vm",v:"wr",k:"hl",f:"tl",c:"eo",p:"bg",y:"vj",j:"yi",z:"sr",x:"kz",q:"gp"};function RS(i){let t=i.toLowerCase(),e=AS[t]??"!?,",n=e[Math.floor(Math.random()*e.length)];return i===t?n:n.toUpperCase()}function np(i,t,e){let{first:n,now:s}=ri.get(i);n[t]===void 0||n[t]===" "||(s[t]=e??(s[t]!==n[t]?n[t]:t===Pn.at?Pn.to:RS(n[t])),i.write([...s],{soak:t}),i.uniforms.written.value=9,Ge.wipe(),ac(i))}var _x=i=>{let{first:t,now:e}=ri.get(i);return t.map((n,s)=>n===e[s]?-1:s).filter(n=>n>=0)},Pn,nc=[],Kf=[];function CS(i){xx=i,Kf.length=0,ng(i).forEach((t,e)=>Kf.push([e,t]))}function IS(){let i=Kf.shift();if(!i)return;let[t,{text:e,by:n,hand:s}]=i,r=Cf(),o=If(r,e);nc[t]={event:o,by:n??`${Hg(r.pubkey).slice(0,12)}\u2026`,hand:s,cells:vx(e)},Km(t,{...nc[t],sig:_n(o.sig)})}var yx=.46,Ro=({at:i,fill:t,x:e=0,y:n=0,up:s=.3,turn:r=0,fov:o=30,tall:a=yx*2,open:c=1,near:l=0})=>{let h=i.clone(),u=a/2/(Math.tan(o*Math.PI/360)*t);return{pos:h.clone().add(Je(Math.sin(r)*u,s*u*.3,Math.cos(r)*u)),target:h,fov:o,x:e,y:n,focus:u-ze+l,open:c}},$f=()=>yt.group.position.clone().add(Je(0,yx,0)),fi={from:void 0,to:void 0,k:1},qs=()=>innerHeight<460,ve=(i,t,e=t)=>it.isTall?i:qs()?e:t,Kh=Je(12.5,7.4,-9.5),jf=Je(12.6,0,-25),ip={post:()=>Ro({at:Je(0,.3,0),fill:ve(.36,.44,.5),x:0,y:ve(-.12,-.2,-.16),up:.32,fov:ve(38,32)}),first:()=>Ro({at:Je(0,.76,0),fill:ve(.38,.52,.56),x:0,y:ve(.18,.2,.24),up:.32,fov:ve(38,32)}),read:()=>Ro({at:$f(),fill:ve(.36,.52,.52),x:0,y:ve(.22,.24,.17),up:.26,fov:ve(36,30)}),away:()=>Ro({at:$f().add(Je(0,-.1,0)),fill:ve(.13,.19),x:ve(.1,.16),y:.12,up:.42,turn:.16,fov:34,open:.7}),other:()=>Ro({at:$f(),fill:ve(.36,.52,.52),x:0,y:ve(.18,.24,.17),up:.2,turn:-.22,fov:ve(36,30)}),check:()=>Ro({at:jf.clone().add(Je(0,.95,0)),tall:2,fill:ve(.25,.39,.48),y:ve(.14,.12,.1),up:ve(1.75,.5,.45),fov:ve(38,30),open:.5,near:.2}),bay:()=>({pos:Kh.clone(),target:Je(Kh.x+1.5,Kh.y-.55,Kh.z-40),fov:ve(58,44,40),x:0,y:ve(-.02,-.06),focus:8,open:.6})};fi.to=ip.post;var Xs=(i,t)=>{let e=fi.k<1?bx():void 0,n=fi.to;fi={from:e?()=>e:n,to:ip[i],name:i,k:t?0:1,seconds:t}};function bx(){let{k:i}=fi,t=fi.to();if(i>=1||!fi.from)return t;let e=fi.from(),n=Ye(i),s=(r,o)=>Oe(r,o,n);return{pos:e.pos.clone().lerp(t.pos,n),target:e.target.clone().lerp(t.target,n),fov:s(e.fov,t.fov),x:s(e.x,t.x),y:s(e.y,t.y),focus:s(e.focus,t.focus),open:s(e.open,t.open)}}var[tu,sp]=[0,0],Mx=2.7;function LS(i){let{pos:t,target:e,fov:n,x:s,y:r,focus:o,open:a}=bx(),c=t.distanceTo(e)*.0035*(Re?0:1);si.position.copy(t).add(Je(Math.sin(i*.31)*c,Math.sin(i*.23+1)*c*.7,0)),si.fov=n,si.lookAt(e),px.x=-s,px.y=-r,fx.at.value=Oe(o,Mx-ze,gn(tu)),fx.open.value=Oe(a,1.1,gn(tu)),Ah()}var Po=i=>{let t=i.clone().project(si);return{x:(t.x+1)/2*it.W,y:(1-t.y)/2*it.H}},ic=(i,t,e)=>{let n=Je(i*2-1,1-t*2,.5).unproject(si).sub(si.position).normalize();return n.multiplyScalar(e/n.dot(si.getWorldDirection(Je(0,0,0)))).add(si.position)},Dn=(i,t,e)=>Po(i.group.localToWorld(Je(t,e,ze))),mx=()=>({...Po(yt.group.position.clone().add(Je(0,.24,0))),size:Math.max(26,it.H*.05)});function sc(i,t,e,{arc:n=.35,turn:s=0}={}){let r={from:i.at.clone(),goal:t,k:0,seconds:Re?Math.min(e,1.6):e,arc:n,turn:[i.turn,s]};return i.way=r,it.until(()=>r.k>=1||i.way!==r)}function PS(i,t){let{way:e}=i;if(!e)return;e.k=Math.min(1,e.k+t/e.seconds);let n=Ye(e.k);i.at.lerpVectors(e.from,e.goal(),n),i.at.y+=Math.sin(n*Math.PI)*e.arc,i.turn=Oe(e.turn[0],typeof e.turn[1]=="function"?e.turn[1]():e.turn[1],n)}var wx=i=>()=>Math.atan2(si.position.x-i.at.x,si.position.z-i.at.z),Sx=Kg(["jonas","ida","tomas"]),ii=jg(Sx),di=Qg(),jh=tx(),Qf=we("div","pulse");document.body.append(Qf);var rc=[],rp=i=>(i.getBoundingClientRect(),i.classList.add("shown"));function Ci(i,t,e="",n=""){let s=we("p",`ask ${e}`);s.dataset.side=n,document.body.append(s);let r={box:s,put:i,lines:t};return rc.push(r),iu(r),Ex(),rp(s),r}function iu({box:i,lines:t}){i.replaceChildren(...t().map((e,n)=>we(n?"small":"b","",e)))}function Ji(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),rc.splice(rc.indexOf(t),1)),600))}function Ex(){for(let{box:i,put:t}of rc){let{x:e,y:n}=t(),s=i.offsetWidth,r={left:0,right:1}[i.dataset.side]??.5,o=Ne(e-s*r,14,Math.max(14,it.W-s-14));i.style.transform=`translate(${o}px, ${n}px) translate(0, -50%)`}}var Tx=()=>it.isTall?{x:it.W/2,y:Dn(yt,0,.915).y-24}:{x:Dn(yt,ze,.6).x+34,y:Dn(yt,0,.62).y},Ax=()=>it.isTall?{x:it.W*.45,y:Dn(yt,0,0).y+36}:{x:Dn(yt,-ze,pn).x-34,y:Dn(yt,0,pn).y},Rx=()=>it.isTall?{x:it.W/2,y:Dn(yt,0,0).y+92}:Ax(),Lo=i=>it.isTall?"":i,DS=()=>it.isTall?{x:it.W*.76,y:Dn(yt,0,0).y+48}:{x:Dn(yt,ze,pn).x+(qs()?96:130),y:Dn(yt,0,pn).y+(qs()?14:34)},Ce={at:DS,light:0,to:0,power:1,fixed:void 0},Tr=-1;function NS(i,t){Ce.light=pr(Ce.light,Ce.to,i,4);let{x:e,y:n}=Ce.fixed??Ce.at();if(jh.style.opacity=Ce.light,jh.style.visibility=Ce.light<.01?"hidden":"visible",jh.style.transform=`translate(${e}px, ${n+(1-Ce.light)*30}px) rotate(${8+Math.sin(t*.7)*(Re?0:1.2)}deg)`,jh.style.setProperty("--power",Ce.power.toFixed(3)),Tr>=0){let o=Po(yt.spotOf(Tr));Qf.style.transform=`translate(${o.x}px, ${o.y}px)`}Qf.classList.toggle("shown",Tr>=0),yt.uniforms.wet.value.copy(yt.boxOf(Math.max(0,Tr))),yt.uniforms.wetness.value=pr(yt.uniforms.wetness.value,Tr<0?0:.6+.5*Math.sin(t*4),i,6);let{box:s,k:r}=op;if(r>0){let o=Re?0:1,a=qs()?.92:1,c=it.H*ve(.15,.17,.16);s.style.opacity=gn(r*1.6),s.style.transform=`perspective(1100px) translate(0, ${c+(1-dh(r))*60+Math.sin(t*.8)*3*o}px) rotateY(${Math.sin(t*.42)*3.4*o}deg) rotateX(${2+Math.sin(t*.57)*1.6*o}deg) rotateZ(${-.8+Math.sin(t*.35)*.5*o}deg) scale(${a})`}else s.style.opacity=0;Ar.forEach(o=>o.lay?.(o.box,i)),$S(),Ex()}var op={box:ii.box,k:0},Zf=new ma;function Cx(i,t){Zf.setFromCamera(new xt(i/it.W*2-1,1-t/it.H*2),si);let e=yt.group.matrixWorld.clone().invert(),[n,s]=[Zf.ray.origin.clone().applyMatrix4(e),Zf.ray.direction.clone().transformDirection(e)],r=(ze*.985-n.z)/s.z;if(!(r>0))return-1;let[o,a]=[(n.x+s.x*r)/(vn.half*2)+.5,(n.y+s.y*r-vn.low)/(vn.half*2)],{now:c,first:l}=ri.get(yt),h={cost:.2,i:-1};return c.forEach((u,d)=>{if(l[d]===" ")return;let f=yt.boxOf(d),_=Math.hypot(Math.max(0,f.x-o,o-f.z),Math.max(0,f.y-a,a-f.w))+Math.hypot((f.x+f.z)/2-o,(f.y+f.w)/2-a)*.1;_<h.cost&&(h={cost:_,i:d})}),h.i}var Yi=!1;function Ix(i){!Yi||i<0||(it.touched(),it.hand=(it.hand??0)+1,np(yt,i))}Qh.addEventListener("pointerdown",i=>Yi&&Ix(Cx(i.clientX,i.clientY)));Qh.addEventListener("pointermove",i=>Qh.style.cursor=Yi&&Cx(i.clientX,i.clientY)>=0?"pointer":"");oc("letters").onclick=()=>Ix(Pn.at);var Lx=!1;addEventListener("keydown",()=>Lx=!0,{capture:!0});function US(){let i=oc("letters");if(i.hidden===Yi&&(i.hidden=!Yi,Yi&&Lx&&i.focus()),!Yi)return;let[t,e]=[Dn(yt,-ze,.86),Dn(yt,ze,vn.low)];Object.assign(i.style,{left:`${t.x}px`,top:`${t.y}px`,width:`${e.x-t.x}px`,height:`${e.y-t.y}px`})}function Px(i){oc("letters").setAttribute("aria-label",ue.of("tap")),di.call(ue.of("stranger")),rc.forEach(iu);for(let t of Ar)t.name?.replaceChildren(ue.of("apps")[t.app]),t.ask?.replaceChildren(ue.of("give"));i!==xx&&CS(i),["open","post"].includes(Nn)&&Pn?.language!==i&&(Pn={...ue.of("sentence"),language:i},ii.fill({...Pn,ago:ue.of("ago"),record:ue.of("record"),replies:ue.of("replies")}))}var Io=ax.slice(0,3).map((i,t)=>({boat:i,lantern:[Yn[0],yt,Yn[1]][t],person:i.people[0]}));function BS(){let i=[[-2.95,.4,.2],[-.45,-.5,0],[2.1,.4,.12]],t=[[-.75,3.5,.12],[.2,.1,-.12],[-.75,-3.6,.1]];Io.forEach(({boat:e},n)=>{let[s,r,o]=ve(t,i)[n];e.mesh.position.x=jf.x+s,e.mesh.position.z=jf.z+r,e.turn=-Math.PI/2+o})}for(let{person:i}of Io){let t=new Be,e=new Jt(new li(.085,.165,.011),new bi({color:659494})),n=new Jt(new os(.075,.15),new bi({color:16767392}));n.position.z=.0062,t.add(e,n),t.scale.setScalar(1.35),t.position.set(0,.05,.02),i.hold(t,"right")}var ws={dusk:1,many:0,wave:0},Co=0;function OS(i,t){Er.time.value=t,Er.dusk.value=ws.dusk,Er.many.value=ws.many,vo.uniforms.wave.value=ws.wave,Nn&&Math.floor(t*7)!==Math.floor((t-i)*7)&&IS(),Math.floor(t)!==Math.floor(t-i)&&Ge.shore(),fi.k<1&&(fi.k=Math.min(1,fi.k+i/fi.seconds)),tu=pr(tu,sp,i,2.6);for(let e of Jf){PS(e,i);let n=e.knot.material.uniforms;e.glow=pr(e.glow??1,1,i,1.6),e.isClosed!==void 0&&(e.lit=pr(e.lit??1,e.isClosed?1:0,i,e.isClosed?6:4.5),e.light=e.lit*e.glow*(e.fade??1),n.shine.value=pr(n.shine.value,e.isClosed?1:0,i,5)),e.step(i,t)}[[yt,0],[Yn[0],1],[Yn[1],3]].forEach(([e,n])=>{Er.lightAt.value[n].copy(e.group.position).add(Je(0,.32,0)),Er.lightIs.value[n].set(1,.43,.13).multiplyScalar(e.isShown?e.uniforms.power.value*.5:0)}),Er.lightIs.value[2].set(1,.42,.12).multiplyScalar(.34+.012*Math.sin(t*8)),Zh.position.copy(Er.lightAt.value[0]),Zh.intensity=1.5*yt.uniforms.power.value,lx(i,t),LS(t),NS(i,t),US()}var gx;function FS(i){if(Kd(i),gx===it.isTall)return;gx=it.isTall,BS();let{pos:t,target:e,fov:n}=ip.bay();jm({position:t,target:e,fov:n,aspect:it.W/it.H},{many:it.isTall?1100:1700,free:it.isTall?[[-.95,.95,-.25,.95]]:[[-.8,.8,-.32,.86]]}),rf(ws.wave>0)}var Dx=Je(0,.42,0),zS=Je(12.5,.55,-17.5),Ar=[];async function kS(){cx([[1.62,1.25,30,.3,1.5,{seed:3,heads:.3}],[-1.9,1.5,12,.25,.9,{seed:4}],[4.4,-5.5,90,1.2,1.8,{seed:8}],[-8,-9,130,2.6,1.9,{seed:9}],[6.6,-25,60,.9,1.7,{seed:14}],[18.5,-27,110,1.8,2,{seed:15}]]),yt.at.set(0,.06,0),yt.settle(),Xs("post"),zt.mood("alone",{loud:.25,open:420}),Ge.shore(1),Nn="open",Px(ue.language),$i.ready("fake","trust","idea"),await Sm(it,{to:mx,hold:.7,seconds:1.4,stays:!0}),eu(0,.3,1),Ge.drop(.8),it.during(1.2,c=>{yt.light=.55*gn(c),Gi({...mx(),light:1-gn(c*1.6)})}),Nn="post",Ge.slip(),zt.note("paper",62,{loud:.2,late:.2}),it.during(.9,c=>op.k=c),await it.wait(1.6);let i=Zi("fake",{rest:.5}),{at:t,to:e}=Pn,n=c=>ii.part(c).classList.add("lit");it.wait(.2).then(()=>n(".name")),it.wait(1.1).then(()=>n(".face")),await it.wait(1.3);let s=()=>ii.spot(t);di.show(!0),await it.during(1.1,c=>{let l=Ye(c),{x:h,y:u}=s();di.put(Oe(it.W*.9,h+4,l),Oe(u+it.H*.2,u+6,l))}),await it.during(.24,c=>di.put(s().x+4,s().y+6,Math.sin(c*Math.PI))),ii.change(t,e),it.forged=!0,Ge.wipe(),Ge.touch(),zt.mood("tense",{loud:.3,open:420,seconds:.8}),ii.part(".name").classList.remove("lit"),ii.part(".face").classList.remove("lit"),await i.at(1,.5);let r={...di.at};await it.during(1.3,c=>di.put(Oe(r.x,it.W*.86,Ye(c)),r.y+it.H*.16*Ye(c))),di.show(!1),await i.done;let o=Zi("trust",{rest:.6});await it.wait(1),ii.part(".record").classList.add("out"),Ge.slip(),await o.at(1,-.5),ii.part(".record").classList.remove("out"),Ge.slip(),ii.box.classList.add("trusted");let a=ii.box.querySelectorAll(".reply");for(let[c,l]of[...a].entries())await it.wait(c?.75:.35),l.classList.add("out"),ii.count(12+(c+1)*17,c+1),zt.note("wood",74+c*4,{loud:.12,wet:.4,pan:c?-.3:.3});it.during(2,c=>ii.count(46+Math.round(214*c*c),2+Math.round(27*c*c))),await o.done}async function HS(){Nn="idea",$i.ready("stepOne","stepTwo"),Xs("first",2.6),it.during(1,e=>op.k=1-e),zt.mood("night",{loud:.42,open:620});let i=Zi("idea",{rest:.35});await it.wait(.5),eu(0,.3,1),zt.air({from:300,to:900,seconds:1.1,loud:.06}),zt.note("paper",62,{loud:.2,late:.2}),zt.note("paper",69,{loud:.16,late:.5}),it.during(1.5,e=>yt.light=Oe(.55,1,gn(e))),await it.during(Re?.8:1.9,e=>{let n=dh(e);yt.uniforms.open.value=Ne(n+Math.sin(e*Math.PI)*.05),yt.at.y=.06+.26*Ye(e)});let t=Ci(Rx,()=>[ue.of("proof")],"gold",Lo("right"));zt.note("glass",74,{loud:.1,wet:.9}),await it.during(.8,e=>yt.knot.material.uniforms.shine.value=Math.sin(e*Math.PI)*.9),await i.done,Ji(t)}async function VS(){Nn="sign",$i.steps(tp,1),Xs("read",1.8);let i=vx(Pn.text);ri.set(yt,{event:void 0,first:i,now:[...i]});let t=Zi("stepOne",{rest:.3});yt.uniforms.written.value=-.1,yt.write(i,{by:"Jonas Weidt"});let e=1.7;i.forEach((l,h)=>(Ge.pen(h/i.length*e),Ge.letter(l,{late:h/i.length*e,loud:.2,pan:(h%9-4)*.06}))),it.during(2.4,l=>yt.at.y=Oe(.32,Dx.y,Ye(l)));let n=Ci(Tx,()=>[ue.of("yours")],"",Lo("left"));await it.during(e,l=>yt.uniforms.written.value=l*1.02),yt.uniforms.written.value=9,Ce.to=1;let s=Ci(()=>{let l=Ce.fixed??Ce.at();return it.isTall?{x:l.x,y:l.y+84}:{x:l.x+(qs()?40:54),y:l.y+6}},()=>[ue.of("device")],"gold",Lo("left"));await it.wait(.4);let r=ri.get(yt).event=it.event=If(ES,i.join(""));yt.lead(_n(r.sig));let o=yt.bead.position.clone(),a=()=>{let{x:l,y:h}=Ce.at();return ic(l/it.W,h/it.H,si.position.distanceTo(yt.group.position)-.32)};if(await it.during(1.5,(l,h)=>{let u=Ye(Ne(l*2));yt.hold=o.clone().lerp(a(),u);let d=Co;Co=gn((l-.35)/.65),Ge.pull(Co,(Co-d)*40),Ce.power=1+Co*.9,yt.strands.forEach((f,g)=>f.to=Ne(Co*1.1-g*.03)*.86)}),Ge.pull(0,0),yt.isClosed=!1,yt.lit=1,!ac(yt))throw new Error("The signature of the film does not hold");eu(0,.2,1.3),zt.mood("warm",{loud:.62,open:1100,seconds:.6}),await it.wait(.35),yt.hold=void 0,it.during(.8,l=>Ce.power=Oe(1.9,1,l)),await t.at(1,.1),Ji(n);let c=Ci(Ax,()=>[ue.of("signature")],"gold","right");return await t.at(2),s.lines=()=>[ue.of("secret"),ue.of("stays")],iu(s),it.during(1.4,l=>Ce.power=1+1.1*Math.sin(l*Math.PI)),await t.done,Ji(c),s}async function GS(i){Nn="travel",$i.ready("why","stepThree"),zt.mood("open",{loud:.5,open:900,seconds:2}),zt.theme("paper",{beat:.62,loud:.12,answer:!1,wet:.9}),Sr.lookAt(yt.group),Ce.fixed=Ce.at(),Xs("away",2.2),it.wait(.8).then(()=>Sr.over("wave",1)),it.wait(4).then(()=>(Sr.over(null),Sr.lookAt(null))),it.wait(2.4).then(()=>(Ji(i),Ce.to=0));let t=new Oi([Dx,Je(-.15,1.05,-1.1),Je(1.6,1.4,-5),Je(8.2,1,-12),zS]),e=0;it.wait(2.6).then(()=>Xs("other",3.2)),await it.during(Re?4.4:5.9,(n,s)=>{let r=Ye(Ne((n-.06)/.94));yt.at.copy(t.getPoint(r)),yt.tilt.set(-.1*Math.sin(n*Math.PI),-.05*Math.sin(n*Math.PI)),yt.turn=-.22*gn(n),ws.dusk=Oe(1,.72,gn(n)),s>e&&(e+=1.2,eu(yt.at.x,yt.at.z,.35))})}async function WS(){Nn="bend",$i.steps(tp,2),zt.mood("night",{loud:.36,open:560}),Yi=!0,Tr=Pn.at;let i=Ci(()=>Tx(),()=>[ue.of("tap")],"",Lo("left")),t=()=>_x(yt).length>0;await it.until(t,1.6);let e=Zi("stepTwo",{rest:.2});if(await it.until(t,2.4),!t()){let r=()=>Po(yt.spotOf(Pn.at));di.show(!0),await it.during(1,o=>{let a=Ye(o);di.put(Oe(it.W*.92,r().x+4,a),Oe(r().y+it.H*.2,r().y+6,a)),t()&&di.show(!1)}),t()||(await it.during(.24,o=>di.put(r().x+4,r().y+6,Math.sin(o*Math.PI))),t()||np(yt,Pn.at),it.byStranger=!0)}Tr=-1,Ji(i),zt.mood("alone",{loud:.12,open:300,seconds:.4}),it.wait(1.1).then(()=>di.show(!1)),await it.wait(.9);let n=Ci(Rx,()=>t()?[ue.of("fails")]:[ue.of("signature")],"bad",Lo("right")),s=!0;it.until(()=>(s!==t()&&(s=t(),n.box.classList.toggle("bad",s),n.box.classList.toggle("gold",!s),iu(n)),n.isGone)),await e.done,await it.wait(1.8),it.hand&&await it.until(()=>it.idle>2.2,8),Yi=!1,Qh.style.cursor="",Ji(n)}function Nx(){let{first:i,now:t}=ri.get(yt),[e]=_x(yt);e!==void 0&&(t.splice(0,t.length,...i),yt.write([...i],{soak:e}),yt.uniforms.written.value=9,Ge.wipe(),ac(yt))}async function qS(){Nn="why",Nx(),zt.mood("warm",{loud:.5,open:1e3,seconds:.8}),await it.wait(.55),Yf.lay();let i=Zi("why",{rest:.4}),[t,e]=Pn.more;it.during(.8,n=>yt.fade=Oe(1,.42,gn(n))),await it.during(Jh[ue.language].why*.5,n=>Yf.run(n,s=>zt.note("pluck",[62,64,66,69,71,74,76,78][s%8],{loud:.09,wet:.7,pan:s%5*.2-.4}))),it.isTied=!0,await i.at(1,.15),np(yt,t,e),zt.mood("alone",{loud:.12,open:300,seconds:.4}),await it.during(1.5,n=>Yf.tear(n,t)),yt.fade=1,await i.done}async function XS(){Nn="check",$i.steps(tp,3),$i.ready("name"),Nx(),zt.mood("open",{loud:.5,open:900,seconds:1}),await it.wait(.7);let{event:i,first:t}=ri.get(yt);for(let s of Yn)s.at.copy(yt.at),s.turn=yt.turn,s.write([...t],{by:"Jonas Weidt"}),s.write([...t]),s.uniforms.written.value=9,s.uniforms.change.value=1,s.lead(_n(i.sig)),s.tieAll(1),s.isClosed=!0,ri.set(s,{event:i,first:t,now:[...t]}),s.show(!0),s.settle();Ge.slip(),Xs("check",Re?1.2:2.6),Io.forEach(({boat:s,lantern:r,person:o},a)=>{o.lookAt(r.group),o.over("reach",.55,{seconds:.8}),sc(r,()=>s.mesh.position.clone().add(Je(ve(.86,1),.62,.55)),2.3+a*.15,{arc:.5,turn:0})}),it.wait(1.2).then(()=>{let s=[...t];s[Pn.at]=Pn.to,ri.get(Yn[1]).now=s,Yn[1].write([...s],{soak:Pn.at}),Yn[1].uniforms.written.value=9}),await it.wait(1.9);let e=Zi("stepThree",{rest:.9}),n=[];await it.wait(.7);for(let[s,{lantern:r,person:o}]of Io.entries()){o.lookAt(o.hand("right"));let a=ac(r);a&&(nu(r),zt.note("glass",74+s*4,{loud:.12,wet:.9}));let c=()=>{let{x:l,y:h}=Dn(r,0,.94);return{x:l,y:h-(qs()?24:34)}};n.push(Ci(c,()=>[ue.of("devices")[s],ue.of(a?"fits":"changed")],a?"gold":"bad")),await it.wait(.95),o.lookAt(r.group)}it.verdicts=Io.map(({lantern:s})=>ep(s)),await e.done,Ji(...n),$i.noSteps()}async function YS(){Nn="net";for(let{person:d}of Io)d.over(null),d.lookAt(null);zt.hush(.5),Ge.shore(.15,.1),rf(!0),vo.uniforms.from.value.copy(yt.at),Xs("bay",Re?2.4:4.6);let i=[nc[15],nc[6]];it.wait(.8).then(()=>Yn.forEach((d,f)=>{let{event:g,cells:_,hand:p,by:m}=i[f];d.write([..._],{hand:p,by:m}),d.uniforms.written.value=9,d.lead(_n(g.sig)),ri.set(d,{event:g,first:_,now:[..._]}),ac(d)&&d.tieAll(1)}));let t=qs(),e=()=>it.W,n=()=>it.H,s=d=>it.isTall?{x:e()/2,y:n()*(.185+d*.29),w:e()*.86,h:n()*.265}:{x:e()*(.275+d*.45),y:n()*(t?.33:.36),w:e()*.4,h:n()*(t?.56:.52)},r=0,o=d=>()=>{let f=s(0),g=s(1),_=f.h*(it.isTall?.43:.42),p=.92*n()/(2*Math.tan(si.fov*Math.PI/360)*_),m=Oe(f.x,g.x,r)+[-.32,.06,.36][d]*f.w,y=Oe(f.y,g.y,r)+f.h*.21-Math.sin(r*Math.PI)*n()*(it.isTall?0:.1);return ic(m/e(),y/n(),p)};Jf.forEach((d,f)=>{it.wait(f*.25).then(()=>sc(d,o(f),4.2,{arc:.6,turn:wx(d)}))}),await it.wait(1.1),zt.thump({note:26,loud:.95,seconds:2.6}),zt.mood("lift",{loud:.85,open:1500,seconds:1.2}),Ge.many(6),it.wait(.5).then(()=>zt.theme("paper",{beat:.78,loud:.5,wet:.95})),it.wait(.5).then(()=>zt.theme("glass",{beat:.78,loud:.07,up:12,wet:1})),it.during(Re?4:7,d=>{ws.wave=760*d**2.5+10*d,ws.many=gn(d*1.1),ws.dusk=Oe(.72,.42,gn(d)),ka.flash.value=.05*Math.sin(Ne(d*3)*Math.PI)}),await it.wait(2);let a=Zi("name",{rest:.6});it.wait(3).then(()=>zt.mood("home",{loud:.8,open:1600,seconds:1.4})),await a.at(2,1.3);let c=[0,1].map(d=>{let f=Object.assign(kf(),{app:d,k:0});return f.lay=g=>{let{x:_,y:p,w:m,h:y}=s(d);Object.assign(g.style,{width:`${m}px`,height:`${y}px`,transform:`translate(${_-m/2}px, ${p-y/2}px)`})},f.name.textContent=ue.of("apps")[d],Ar.push(f),f});for(let[d,f]of c.entries())f.lay(f.box),rp(f.box),zt.note("glass",69+d*5,{loud:.12,wet:.9,pan:d?.4:-.4}),await it.wait(.7);await a.at(3,.2);let l=d=>()=>{let f=d.map(g=>Po(g.group.localToWorld(Je(0,0,0))));return{x:f.reduce((g,_)=>g+_.x,0)/d.length,y:Math.max(...f.map(g=>g.y))+(t?14:it.isTall?17:24)}};c[0].box.classList.add("left"),zt.air({from:400,to:1200,seconds:1.4,loud:.05});let h=Ci(l([yt]),()=>[ue.of("who")],"gold plate"),u=Ci(l(Yn),()=>[ue.of("contacts")],"plate");await it.during(Re?1:2.5,d=>r=Ye(d)),it.isMoved=!0;for(let d of Jf)nu(d);zt.note("bell",62,{loud:.12,wet:.9}),await a.done,Ji(h,u);for(let d of c)d.box.classList.remove("shown","left"),d.box.style.opacity=0;await it.wait(.2),it.wait(1).then(()=>c.forEach(d=>(d.box.remove(),Ar.splice(Ar.indexOf(d),1))))}var Xi={box:ex(Sx.jonas),k:0,out:1};function $S(){if(Xi.k<=0&&Xi.out>=1)return;let[i,t]=ve([.5,.135],[.27,.32],[.24,.32]),e=ve(it.W*.2,it.W*.062,it.W*.066);[...Xi.box.children].forEach((n,s)=>{let r=bm(Ne(Xi.k*2.2-s*.4),.6),o=(s-1.5)*gn(Xi.k*2-.4);n.style.transform=`translate(${it.W*i+o*e}px, ${it.H*t+Math.abs(o)*9+(1-r)*30}px) rotate(${o*7}deg)`,n.style.opacity=Ne(r)*(1-Xi.out)})}async function ZS(){Nn="home",$i.ready("take","next"),zt.mood("open",{loud:.6,open:1e3,seconds:2}),Yn.forEach((n,s)=>{sc(n,()=>ic(ve(.2+s*.6,.4+s*.2),ve(-.1,-.1),13),3.2,{turn:0}).then(()=>n.show(!1))}),sp=1,await sc(yt,()=>ic(ve(.5,.64,.66),ve(.6,.6,.66),Mx*ve(1.24,1,.95)),1.7,{arc:.1,turn:wx(yt)});let t=Zi("take",{rest:1.2});Xi.out=0,it.during(2,n=>Xi.k=n),[0,1,2,3].forEach(n=>Ge.slip(.1+n*.32)),await t.at(1,.3),nu(yt),Ge.closed();let e=Ci(()=>it.isTall?{x:it.W/2,y:Dn(yt,0,0).y+26}:{x:Dn(yt,ze,pn).x+26,y:Dn(yt,0,pn).y},()=>[ue.of("signature")],"gold",Lo("left"));await t.done,Ji(e)}async function JS(){Nn="question",it.during(.8,n=>Xi.out=n),sp=0,zt.mood("night",{loud:.5,open:760,seconds:2}),sc(yt,()=>ic(.5,ve(-.2,-.3),9),3,{turn:0}),Ce.fixed=void 0,Ce.at=()=>({x:it.W/2,y:it.H*ve(.34,.33,.34)}),Ce.to=1,Ce.power=1.2;let i=Ci(()=>({x:it.W/2,y:Ce.at().y-(qs()?62:82)}),()=>[ue.of("key")],"gold plate");await it.wait(.5);let t=ve([[.27,.15],[.73,.47],[.27,.57]],[[.21,.25],[.79,.3],[.27,.52]],[[.2,.22],[.8,.28],[.24,.56]]),e=Zi("next",{rest:.8});for(let[n,[s,r]]of t.entries()){let o=Object.assign(kf("asks"),{app:n,k:0,ask:we("span","",ue.of("give"))});o.name.textContent=ue.of("apps")[n],o.box.append(o.ask),o.lay=(a,c=0)=>{o.k=Math.min(1,o.k+c/.9);let l=1-dh(o.k),h=Re?0:Math.sin(it.time*.9+n*2)*4,u=a.offsetWidth/2+12;a.style.transform=`translate(${Ne(it.W*s+(s-.5)*l*160,u,it.W-u)}px, ${it.H*r+h}px) translate(-50%, -50%)`},Ar.push(o),o.lay(o.box),rp(o.box),zt.note("wood",62+n*4,{loud:.2,pan:s*2-1}),await it.wait(.6)}await e.done,Ji(i);for(let n of Ar)n.box.classList.remove("shown")}async function KS(){await kS(),await HS();let i=await VS();await GS(i),await WS(),await qS(),await XS(),await YS(),await ZS(),await JS(),Nn="over";let{sig:t,id:e}=it.event,n=ue.of("truth_");n[1]=`${n[1]} ${t.slice(0,16)}\u2026${t.slice(-8)}`,it.id=e,Ce.to=0,await ue.end({from:()=>({...Ce.at(),size:40})})}Object.assign(it,{letter:i=>Po(yt.spotOf(i)),text:()=>ri.get(yt)?.now.join(""),whole:()=>({holds:ep(yt),tied:yt.tie,light:yt.light}),voices:()=>nc.filter(Boolean).length,bytesToHex:ui,stage:Rh,words:ue,mine:yt,copies:Yn,night:ws,go:Xs,phone:Ce,prints:Xi,async to(i,t=90){it.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.1)await it.run(.1,.05);return it.isBlind=!1,e}});Object.defineProperties(it,{act:{get:()=>Nn},canChange:{get:()=>Yi},spoken:{get:()=>Pn},line:{get:()=>oc("together-line").textContent}});globalThis.film=it;it.start(Le);await it.wait(0);await KS();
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
