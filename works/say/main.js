await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var kx=Object.defineProperty;var Hx=(i,t)=>{for(var e in t)kx(i,e,{get:t[e],enumerable:!0})};var s0=0,Wu=1,r0=2;var ga=1,o0=2,lo=3,Us=0,gn=1,Ke=2,hr=0,ho=1,ls=2,qu=3,Xu=4,_l=5;var ur=100,a0=101,c0=102,l0=103,h0=104,u0=200,xa=201,d0=202,f0=203,Yu=204,$u=205,p0=206,m0=207,g0=208,x0=209,v0=210,_0=211,y0=212,b0=213,M0=214,Vc=0,Gc=1,Wc=2,Yr=3,qc=4,Xc=5,Yc=6,$c=7,Zu=0,w0=1,S0=2,Fi=0,Ju=1,Ku=2,ju=3,Qu=4,td=5,ed=6,nd=7,Nu="attached",E0="detached",id=300,hs=301,Bs=302,va=303,_a=304,ns=1e3,Pi=1001,Zc=1002,ke=1003,yl=1004;var sd=1005;var Je=1006,T0=1007;var Gn=1008;var Wn=1009,rd=1010,od=1011,uo=1012,bl=1013,ti=1014,An=1015,on=1016,Ml=1017,wl=1018,dr=1020,ad=35902,cd=35899,ld=1021,hd=1022,ei=1023,Ni=1026,Oi=1027,ud=1028,Sl=1029,Fs=1030,El=1031;var Tl=1033,ya=33776,ba=33777,Ma=33778,wa=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Ll=36196,Pl=37492,Dl=37496,Nl=37488,Ul=37489,Sa=37490,Bl=37491,Fl=37808,Ol=37809,zl=37810,kl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,th=36283,eh=36284,Ea=36285,nh=36286;var Yo=2300,Jc=2301,kc=2302,Uu=2303,Bu=2400,Fu=2401,Ou=2402;var A0=3200;var ih=0,R0=1,us="",Jn="srgb",er="srgb-linear",$o="linear",ye="srgb";var Hc=7680;var C0=519,I0=512,L0=513,P0=514,dd=515,D0=516,N0=517,fd=518,pd=519,md=35044;var gd="300 es",ai=2e3,$r=2001;function Vx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gx.Float16Array=Float16Array);function Wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=Zo("canvas");return i.style.display="block",i}var vp={},Zr=null;function Jo(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function B0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=B0(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=B0(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in vp||(vp[t]=!0,Vt(...i))}function F0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var O0={[Vc]:Vc,[Wc]:Yc,[qc]:qc,[Yr]:Xc,[Gc]:Gc,[Yc]:Wc,[$c]:$c,[Xc]:Yr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Go=Math.PI/180,Jr=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function qx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xx(i,t,e){return i!==t?(e-i)/(t-i):0}function Wo(i,t,e){return(1-e)*i+e*t}function Yx(i,t,e,n){return Wo(i,t,1-Math.exp(-e*n))}function $x(i,t=1){return t-Math.abs(xd(i,t*2)-t)}function Zx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jx(i,t){return i+Math.random()*(t-i)}function Qx(i){return i*(.5-Math.random())}function tv(i){i!==void 0&&(_p=i);let t=_p+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ev(i){return i*Go}function nv(i){return i*Jr}function iv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ta(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rv(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Aa={DEG2RAD:Go,RAD2DEG:Jr,generateUUID:ds,clamp:ee,euclideanModulo:xd,mapLinear:qx,inverseLerp:Xx,lerp:Wo,damp:Yx,pingpong:$x,smoothstep:Zx,smootherstep:Jx,randInt:Kx,randFloat:jx,randFloatSpread:Qx,seededRandom:tv,degToRad:ev,radToDeg:nv,isPowerOfTwo:iv,ceilPowerOfTwo:sv,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:rv,normalize:_d,denormalize:vd},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,a=Math.sin(a*y)/w,c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+_*a}else{c=c*m+d*a,l=l*m+f*a,h=h*m+g*a,u=u*m+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new B,yp=new rn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],w=s[4],b=s[7],T=s[2],S=s[5],v=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*p+a*w+c*S,r[6]=o*m+a*b+c*v,r[1]=l*_+h*y+u*T,r[4]=l*p+h*w+u*S,r[7]=l*m+h*b+u*v,r[2]=d*_+f*y+g*T,r[5]=d*p+f*w+g*S,r[8]=d*m+f*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(au.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(au.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},au=new Yt,bp=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ov(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:bp,fromXYZ:Mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:bp,fromXYZ:Mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var le=ov();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Kc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Zo("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},av=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var cv=0,lu=new B,On=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Je,o=Gn,a=ei,c=Wn,l=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ds(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=id;On.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(f+1)/2,T=(m+1)/2,S=(h+d)/4,v=(u+_)/4,E=(g+p)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lv,t,hv)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Es.crossVectors(n,$n),Es.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Es.crossVectors(n,$n)),Es.normalize(),uc.crossVectors($n,Es),s[0]=Es.x,s[4]=uc.x,s[8]=$n.x,s[1]=Es.y,s[5]=uc.y,s[9]=$n.y,s[2]=Es.z,s[6]=uc.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],w=n[7],b=n[11],T=n[15],S=s[0],v=s[4],E=s[8],I=s[12],D=s[1],F=s[5],V=s[9],C=s[13],P=s[2],O=s[6],$=s[10],W=s[14],k=s[3],G=s[7],Y=s[11],lt=s[15];return r[0]=o*S+a*D+c*P+l*k,r[4]=o*v+a*F+c*O+l*G,r[8]=o*E+a*V+c*$+l*Y,r[12]=o*I+a*C+c*W+l*lt,r[1]=h*S+u*D+d*P+f*k,r[5]=h*v+u*F+d*O+f*G,r[9]=h*E+u*V+d*$+f*Y,r[13]=h*I+u*C+d*W+f*lt,r[2]=g*S+_*D+p*P+m*k,r[6]=g*v+_*F+p*O+m*G,r[10]=g*E+_*V+p*$+m*Y,r[14]=g*I+_*C+p*W+m*lt,r[3]=y*S+w*D+b*P+T*k,r[7]=y*v+w*F+b*O+T*G,r[11]=y*E+w*V+b*$+T*Y,r[15]=y*I+w*C+b*W+T*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=c*f-l*d,w=a*f-l*u,b=a*d-c*u,T=o*f-l*h,S=o*d-c*h,v=o*u-a*h;return e*(_*y-p*w+m*b)-n*(g*y-p*T+m*S)+s*(g*w-_*T+m*v)-r*(g*b-_*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*a-n*o,w=e*c-s*o,b=e*l-r*o,T=n*c-s*a,S=n*l-r*a,v=s*l-r*c,E=h*_-u*g,I=h*p-d*g,D=h*m-f*g,F=u*p-d*_,V=u*m-f*_,C=d*m-f*p,P=y*C-w*V+b*F+T*D-S*I+v*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*C-c*V+l*F)*O,t[1]=(s*V-n*C-r*F)*O,t[2]=(_*v-p*S+m*T)*O,t[3]=(d*S-u*v-f*T)*O,t[4]=(c*D-o*C-l*I)*O,t[5]=(e*C-s*D+r*I)*O,t[6]=(p*b-g*v-m*w)*O,t[7]=(h*v-d*b+f*w)*O,t[8]=(o*V-a*D+l*E)*O,t[9]=(n*D-e*V-r*E)*O,t[10]=(g*S-_*b+m*y)*O,t[11]=(u*b-h*S-f*y)*O,t[12]=(a*I-o*F-c*E)*O,t[13]=(e*F-n*I+s*E)*O,t[14]=(_*w-g*T-p*y)*O,t[15]=(h*T-u*w+d*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=c*l,w=c*h,b=c*u,T=n.x,S=n.y,v=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+b)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+m))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(p-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let l=1/o,h=1/a,u=1/c;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$r)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===ai)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===$r)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new B,xi=new Jt,lv=new B(0,0,0),hv=new B(1,1,1),Es=new B,uc=new B,$n=new B,wp=new Jt,Sp=new rn,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uv=0,Ep=new B,Lr=new rn,Ji=new Jt,dc=new B,No=new B,dv=new B,fv=new rn,Tp=new B(1,0,0),Ap=new B(0,1,0),Rp=new B(0,0,1),Cp={type:"added"},pv={type:"removed"},Pr={type:"childadded",child:null},hu={type:"childremoved",child:null},uu=!0,du=!0,Tn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ci,n=new rn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=uu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Rp,t)}translateOnAxis(t,e){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dc.copy(t):dc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(No,dc,this.up):Ji.lookAt(dc,No,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pv),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,dv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,fv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=t}};Tn.DEFAULT_UP=new B(0,1,0);var Fe=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mv={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function fu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=xd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fu(o,r,t+1/3),this.g=fu(o,r,t),this.b=fu(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return le.workingToColorSpace(En.copy(this),t),Math.round(ee(En.r*255,0,255))*65536+Math.round(ee(En.g*255,0,255))*256+Math.round(ee(En.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Jn){le.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Js),vi.s===0&&(vi.h=Js.h),Js.s===0&&(Js.h=vi.h);let n=Wo(vi.h,Js.h,e),s=Wo(vi.s,Js.s,e),r=Wo(vi.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Xt;Xt.NAMES=z0;var nr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new B,Ki=new B,pu=new B,ji=new B,Dr=new B,Nr=new B,Ip=new B,mu=new B,gu=new B,xu=new B,vu=new jt,_u=new jt,yu=new jt,to=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Ki.subVectors(n,e),pu.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Ki),c=_i.dot(pu),l=Ki.dot(Ki),h=Ki.dot(pu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vu.setScalar(0),_u.setScalar(0),yu.setScalar(0),vu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,n),yu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Ki.subVectors(t,e),_i.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Nr.subVectors(r,n),mu.subVectors(t,n);let c=Dr.dot(mu),l=Nr.dot(mu);if(c<=0&&l<=0)return e.copy(n);gu.subVectors(t,s);let h=Dr.dot(gu),u=Nr.dot(gu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Dr,o);xu.subVectors(t,r);let f=Dr.dot(xu),g=Nr.dot(xu);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Nr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ip.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ip,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Dr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},is=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)),fc.applyMatrix4(t.matrixWorld),this.union(fc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Uo),pc.subVectors(this.max,Uo),Ur.subVectors(t.a,Uo),Br.subVectors(t.b,Uo),Fr.subVectors(t.c,Uo),!bu(gv,Ur,Br,Fr,pc)))return!1;Ts.subVectors(Br,Ur),As.subVectors(Fr,Br),Ks.subVectors(Ur,Fr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Ks.z,Ks.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Ks.z,0,-Ks.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Ks.y,Ks.x,0];return bu(e,Ur,Br,Fr,pc)?(mc.crossVectors(Ts,As),e=[mc.x,mc.y,mc.z],bu(e,Ur,Br,Fr,pc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new B,new B,new B,new B,new B,new B,new B,new B],yi=new B,fc=new is,Ur=new B,Br=new B,Fr=new B,Ts=new B,As=new B,Ks=new B,Uo=new B,pc=new B,mc=new B,js=new B,gv=[1,0,0,0,1,0,0,0,1];function bu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),h=n.dot(js);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var en=new B,gc=new xt,xv=0,fn=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gc.fromBufferAttribute(this,e),gc.applyMatrix3(t),this.setXY(e,gc.x,gc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var Qo=class extends fn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var eo=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vv=new is,Bo=new B,Mu=new B,Cs=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);let e=Bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(Mu)),this.expandByPoint(Bo.copy(t.center).sub(Mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_v=0,oi=new Jt,wu=new Tn,Or=new B,Zn=new is,Fo=new is,Ii=new B,xc=new B,vc=new B,Se=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vx(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,Zn.min),vc.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(xc.addVectors(Zn.min,Fo.min),vc.addVectors(Zn.max,Fo.max),Zn.expandByPoint(xc),Zn.expandByPoint(vc)):(Zn.expandByPoint(Fo.min),Zn.expandByPoint(Fo.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ii.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(t,l),Ii.add(Or)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new B,c[I]=new B;let h=new B,u=new B,d=new B,f=new xt,g=new xt,_=new xt,p=new B,m=new B;function y(I,D,F){l[I]=l[D]=l[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(V),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(V),a[I].add(p),a[D].add(p),a[F].add(p),c[I].add(m),c[D].add(m),c[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,D=w.length;I<D;++I){let F=w[I],V=F.start,C=F.count;for(let P=V,O=Math.min(t.count,V+C);P<O;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new B,T=new B,S=new B,v=new B;function E(I){S.fromBufferAttribute(s,I),v.copy(S);let D=a[I];b.copy(D),b.sub(S.multiplyScalar(S.dot(D))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,D);let V=T.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,V)}for(let I=0,D=n.count;I<D;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new fn(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=md,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new B,io=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?sh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.data.array)}},Su=new B,yv=new B,bv=new Yt,bi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Su.subVectors(n,e).cross(yv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bv.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mv=0,ss=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=ho,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ir=class extends ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,Oo=new B,kr=new B,Hr=new B,Vr=new xt,zo=new xt,k0=new Jt,_c=new B,ko=new B,yc=new B,Pp=new xt,Eu=new xt,Dp=new xt,so=class extends Tn{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new io(n,3,0,!1)),zr.setAttribute("uv",new io(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),k0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bc(_c.set(-.5,-.5,0),Hr,o,kr,s,r),bc(ko.set(.5,-.5,0),Hr,o,kr,s,r),bc(yc.set(.5,.5,0),Hr,o,kr,s,r),Pp.set(0,0),Eu.set(1,0),Dp.set(1,1);let a=t.ray.intersectTriangle(_c,ko,yc,!1,Oo);if(a===null&&(bc(ko.set(-.5,.5,0),Hr,o,kr,s,r),Eu.set(0,1),a=t.ray.intersectTriangle(_c,yc,ko,!1,Oo),a===null))return;let c=t.ray.origin.distanceTo(Oo);c<t.near||c>t.far||e.push({distance:c,point:Oo.clone(),uv:to.getInterpolation(Oo,_c,ko,yc,Pp,Eu,Dp,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function bc(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zo.x=r*Vr.x-s*Vr.y,zo.y=s*Vr.x+r*Vr.y):zo.copy(Vr),i.copy(t),i.x+=zo.x,i.y+=zo.y,i.applyMatrix4(k0)}var ts=new B,Tu=new B,Mc=new B,wc=new B,ro=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tu.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),wc.copy(this.origin).sub(Tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mc),a=wc.dot(this.direction),c=-wc.dot(Mc),l=wc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tu).addScaledVector(Mc,d),f}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,w=n.z-o.z,b=Math.abs(c),T=Math.abs(l),S=Math.abs(h),v,E,I,D,F,V,C,P,O,$,W,k;if(b>=T&&b>=S?(I=c,V=u,O=g,k=m,c>=0?(v=l,E=h,D=d,F=f,C=_,P=p,$=y,W=w):(v=h,E=l,D=f,F=d,C=p,P=_,$=w,W=y)):T>=S?(I=l,V=d,O=_,k=y,l>=0?(v=h,E=c,D=f,F=u,C=p,P=g,$=w,W=m):(v=c,E=h,D=u,F=f,C=g,P=p,$=m,W=w)):(I=h,V=f,O=p,k=w,h>=0?(v=c,E=l,D=u,F=d,C=g,P=_,$=m,W=y):(v=l,E=c,D=d,F=u,C=_,P=g,$=y,W=m)),I===0)return null;let G=v/I,Y=E/I,lt=1/I,dt=D-G*V,Ut=F-Y*V,j=C-G*O,ht=P-Y*O,vt=$-G*k,Ct=W-Y*k,yt=vt*ht-Ct*j,Pt=dt*Ct-Ut*vt,de=j*Ut-ht*dt;if(s){if(yt<0||Pt<0||de<0)return null}else if((yt<0||Pt<0||de<0)&&(yt>0||Pt>0||de>0))return null;let kt=yt+Pt+de;if(kt===0)return null;let se=lt*(yt*V+Pt*O+de*k);return(kt>0?se<0:se>0)?null:this.at(se/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Np=new Jt,Qs=new ro,Sc=new Cs,Up=new B,Ec=new B,Tc=new B,Ac=new B,Bp=new B,Fp=new B,Op=new B,Rc=new xt,Cc=new xt,Ic=new xt,Au=new jt,Lc=new jt,zp=new B,Pc=new B,$t=class extends Tn{constructor(t=new Se,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Lc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Au.fromBufferAttribute(o[l],e),a?Lc.addScaledVector(Au,u):Lc.addScaledVector(Au.sub(n),u))}n.add(Lc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Sc.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Sc,Up)===null||Qs.origin.distanceToSquared(Up)>(t.far-t.near)**2))&&(Np.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Np),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,T=w;b<T;b+=3){let S=a.getX(b),v=a.getX(b+1),E=a.getX(b+2);s=Dc(this,m,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=Dc(this,o,t,n,l,h,u,y,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,T=w;b<T;b+=3){let S=b,v=b+1,E=b+2;s=Dc(this,m,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,b=p+2;s=Dc(this,o,t,n,l,h,u,y,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function wv(i,t,e,n,s,r,o,a){let c;if(t.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Us,a),c===null)return null;Pc.copy(a),Pc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pc);return l<e.near||l>e.far?null:{distance:l,point:Pc.clone(),object:i}}function Dc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ec),i.getVertexAttribute("position",c,Tc),i.getVertexAttribute("position",l,Ac);let h=wv(i,t,e,n,Ec,Tc,Ac,zp);if(h){let u=new B;to.getBarycoord(zp,Ec,Tc,Ac,u),s&&(i.getVertexAttribute("uv",a,Rc),i.getVertexAttribute("uv",c,Cc),i.getVertexAttribute("uv",l,Ic),h.uv=new xt().addScaledVector(Rc,u.x).addScaledVector(Cc,u.y).addScaledVector(Ic,u.z)),r&&(i.getVertexAttribute("uv1",a,Rc),i.getVertexAttribute("uv1",c,Cc),i.getVertexAttribute("uv1",l,Ic),h.uv1=new xt().addScaledVector(Rc,u.x).addScaledVector(Cc,u.y).addScaledVector(Ic,u.z)),o&&(i.getVertexAttribute("normal",a,Bp),i.getVertexAttribute("normal",c,Fp),i.getVertexAttribute("normal",l,Op),h.normal=new B().addScaledVector(Bp,u.x).addScaledVector(Fp,u.y).addScaledVector(Op,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};to.getNormal(Ec,Tc,Ac,d.normal),h.face=d,h.barycoord=u}return h}var Ho=new jt,kp=new jt,Hp=new jt,Vp=new jt,Vo=new jt,Nc=new B,Ru=new Cs,Gp=new Jt,Cu=new ro,ea=class extends $t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new is),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nc),this.boundingBox.expandByPoint(Nc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nc),this.boundingSphere.expandByPoint(Nc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),t.ray.intersectsSphere(Ru)!==!1&&(Gp.copy(s).invert(),Cu.copy(t.ray).applyMatrix4(Gp),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Cu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Vo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Vo),n.x=Vo.x,n.y=Vo.y,n.z=Vo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===E0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;kp.fromBufferAttribute(s.attributes.skinIndex,t),Hp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ho.copy(e),e.set(0,0,0,0)):(Ho.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hp.getComponent(r);if(o!==0){let a=kp.getComponent(r);Vp.copy(Ho).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Vp,o)}}return e.isVector4&&(e.w=Ho.w),e.applyMatrix4(this.bindMatrixInverse)}},oo=class extends Tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends On{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wp=new Jt,Sv=new Jt,na=class i{constructor(t=[],e=[]){this.uuid=ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Sv;Wp.multiplyMatrices(a,e[r]),Wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wi(e,t,t,ei,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Vt("Skeleton: No bone found with UUID:",r),o=new oo),this.bones.push(o),this.boneInverses.push(new Jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Kn=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var tr=new Cs,Ev=new xt(.5,.5),Uc=new B,Is=class{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,m-g,T-y).normalize(),s[1].setComponents(l+o,f+h,m+g,T+y).normalize(),s[2].setComponents(l+a,f+u,m+_,T+w).normalize(),s[3].setComponents(l-a,f-u,m-_,T-w).normalize(),n)s[4].setComponents(c,d,p,b).normalize(),s[5].setComponents(l-c,f-d,m-p,T-b).normalize();else if(s[4].setComponents(l-c,f-d,m-p,T-b).normalize(),e===ai)s[5].setComponents(l+c,f+d,m+p,T+b).normalize();else if(e===$r)s[5].setComponents(c,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=Ev.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uc.x=s.normal.x>0?t.max.x:t.min.x,Uc.y=s.normal.y>0?t.max.y:t.min.y,Uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new Jt,Qc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(qp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ia=class extends On{constructor(t=[],e=hs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends On{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends On{constructor(t,e,n=ti,s,r,o,a=ke,c=ke,l,h=Ni,u=1){if(h!==Ni&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Si{constructor(t,e=ti,n=hs,s,r,o=ke,a=ke,c,l=Ni){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(_,p,m,y,w,b,T,S,v,E,I){let D=b/v,F=T/E,V=b/2,C=T/2,P=S/2,O=v+1,$=E+1,W=0,k=0,G=new B;for(let Y=0;Y<$;Y++){let lt=Y*F-C;for(let dt=0;dt<O;dt++){let Ut=dt*D-V;G[_]=Ut*y,G[p]=lt*w,G[m]=P,l.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(dt/v),u.push(1-Y/E),W+=1}}for(let Y=0;Y<E;Y++)for(let lt=0;lt<v;lt++){let dt=d+lt+O*Y,Ut=d+lt+O*(Y+1),j=d+(lt+1)+O*(Y+1),ht=d+(lt+1)+O*Y;c.push(dt,Ut,ht),c.push(Ut,j,ht),k+=6}a.addGroup(f,k,I),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function y(){let b=new B,T=new B,S=0,v=(e-t)/n;for(let E=0;E<=r;E++){let I=[],D=E/r,F=D*(e-t)+t;for(let V=0;V<=s;V++){let C=V/s,P=C*c+a,O=Math.sin(P),$=Math.cos(P);T.x=F*O,T.y=-D*n+p,T.z=F*$,u.push(T.x,T.y,T.z),b.set(O,v,$).normalize(),d.push(b.x,b.y,b.z),f.push(C,1-D),I.push(g++)}_.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let D=_[I][E],F=_[I+1][E],V=_[I+1][E+1],C=_[I][E+1];(t>0||I!==0)&&(h.push(D,F,C),S+=3),(e>0||I!==r-1)&&(h.push(F,V,C),S+=3)}l.addGroup(m,S,0),m+=S}function w(b){let T=g,S=new xt,v=new B,E=0,I=b===!0?t:e,D=b===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),g++;let F=g;for(let V=0;V<=s;V++){let P=V/s*c+a,O=Math.cos(P),$=Math.sin(P);v.x=I*$,v.y=p*D,v.z=I*O,u.push(v.x,v.y,v.z),d.push(0,D,0),S.x=O*.5+.5,S.y=$*.5*D+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let C=T+V,P=F+V;b===!0?h.push(P,P+1,C):h.push(P+1,P,C),E+=3}l.addGroup(m,E,b===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new Jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends aa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xp=new B,Yp=new B,Iu=new yd,Lu=new yd,Pu=new yd,Bi=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yp.subVectors(s[0],s[1]).add(s[0]),l=Yp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Iu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,p),Lu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,p),Pu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Lu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Pu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Iu.calc(c),Lu.calc(c),Pu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $p(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Tv(i,t){let e=1-i;return e*e*t}function Av(i,t){return 2*(1-i)*i*t}function Rv(i,t){return i*i*t}function qo(i,t,e,n){return Tv(i,t)+Av(i,e)+Rv(i,n)}function Cv(i,t){let e=1-i;return e*e*e*t}function Iv(i,t){let e=1-i;return 3*e*e*i*t}function Lv(i,t){return 3*(1-i)*i*i*t}function Pv(i,t){return i*i*i*t}function Xo(i,t,e,n,s){return Cv(i,t)+Iv(i,e)+Lv(i,n)+Pv(i,s)}var el=class extends hi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends hi{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y),Xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends hi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends hi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends hi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends hi{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y),qo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($p(a,c.x,l.x,h.x,u.x),$p(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Dv=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:Bi,CubicBezierCurve:el,CubicBezierCurve3:nl,EllipseCurve:aa,LineCurve:il,LineCurve3:sl,QuadraticBezierCurve:rl,QuadraticBezierCurve3:ca,SplineCurve:ol});var la=class i extends Se{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,d=new xt,f=new B,g=new B,_=new B,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let w=n+y*h*s,b=Math.sin(w),T=Math.cos(w);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let v=c[3*S+0]*b,E=c[3*S+1],I=c[3*S+0]*T;l.push(v,E,I)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let b=w+y*t.length,T=b,S=b+t.length,v=b+t.length+1,E=b+1;r.push(T,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rs=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let w=0;w<l;w++){let b=w*u-r;g.push(b,-y,0),_.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let w=y+l*m,b=y+l*(m+1),T=y+1+l*(m+1),S=y+1+l*m;f.push(w,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],w=m/n,b=o+w*a,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let I=E/e,D=s+I*r;u.x=-S*Math.cos(D),u.y=T,u.z=S*Math.sin(D),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(I+v,1-w),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let w=h[m][y+1],b=h[m][y],T=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&f.push(w,b,S),(m!==n-1||c<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new B,f=new B,g=new B;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,b=(s+1)*_+p;c.push(m,y,b),c.push(y,w,b)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ar=class i extends Se{constructor(t=new ca(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new xt,h=new B,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),m()}function p(w){h=t.getPointAt(w/e,h);let b=o.normals[w],T=o.binormals[w];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,E=Math.sin(v),I=-Math.cos(v);c.x=I*b.x+E*T.x,c.y=I*b.y+E*T.y,c.z=I*b.z+E*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let T=(s+1)*(w-1)+(b-1),S=(s+1)*w+(b-1),v=(s+1)*w+b,E=(s+1)*(w-1)+b;g.push(T,S,E),g.push(S,v,E)}}function y(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)l.x=w/e,l.y=b/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zp(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Zp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ra={clone:fr,merge:Rn},Uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uv,this.fragmentShader=Bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Nv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cr=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ha=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*n-e;break;case Ou:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,b=f*p-f*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[l+T]+w*o[c+T]+b*o[u+T];return r}},ll=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},hl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[l+g],p=o[c+g],m=f*d+g*2,y=u[m],w=u[m+1],b=t*d+g*2,T=h[b],S=h[b+1],v=Ov(n,e,y,T,s);r[g]=H0(v,_,w,S,p)}return r}};function H0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ov(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=H0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Fv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bc(t.settings)&&(n.settings={inTangents:Gr(t.settings.inTangents,Array),outTangents:Gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case kc:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bc(this.settings)&&(Jp(this.settings.inTangents,t),Jp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bc(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Jc;var Ps=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";var fl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="number";var pl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(r,0,o,l-a,o,l,c);return r}},da=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Yo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V0=new gl,xl=class{constructor(t){this.manager=t!==void 0?t:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lr=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Du=new Jt,jp=new B,Qp=new B,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(jp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Du,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fc=new B,Oc=new rn,Li=new B,pa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,Oc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fc,Oc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new B,t0=new xt,e0=new xt,Ze=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,t0,e0),e.subVectors(e0,t0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zu=class extends fa{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},os=class extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},as=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends fa{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wr=-90,qr=1,co=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Wr,qr,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Wr,qr,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Wr,qr,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Wr,qr,t,e);a.layers=this.layers,this.add(a);let c=new Ze(Wr,qr,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Wr,qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",zv=new RegExp("["+Md+"]","g"),wd="[^"+Md+"]",kv="[^"+Md.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",wd),Vv=/(WCOD+)?/.source.replace("WCOD",kv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),qv=new RegExp("^"+Hv+Vv+Gv+Wv+"$"),Xv=["material","materials","bones","map"],zc=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zv,"")}static parseTrackName(t){let e=qv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zc.includes(n)||zc.includes(e.objectIndex)||zc.includes(s)||zc.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Hu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);var n0=new Jt,ma=class{constructor(t,e,n=0,s=1/0){this.ray=new ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return n0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(i0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vu(t[s],this,n,e);return n.sort(i0),n}};function i0(i,t){return i.distance-t.distance}function Vu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vu(r[o],t,e,!0)}}var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sd(i,t,e,n){let s=Yv(n);switch(e){case ld:return i*t;case ud:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case El:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Tl:return i*t*4/s.components*s.byteLength;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Pl:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Sa:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yv(i){switch(i){case Wn:case rd:return{byteLength:1,components:1};case uo:case od:case on:return{byteLength:2,components:1};case Ml:case wl:return{byteLength:2,components:4};case ti:case bl:case An:return{byteLength:4,components:1};case ad:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e_(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var n_=`#ifdef USE_ALPHAHASH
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,Kt={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:o_,alphatest_pars_fragment:a_,aomap_fragment:c_,aomap_pars_fragment:l_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:d_,beginnormal_vertex:f_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:__,clipping_planes_vertex:y_,color_fragment:b_,color_pars_fragment:M_,color_pars_vertex:w_,color_vertex:S_,common:E_,defaultnormal_vertex:T_,displacementmap_pars_vertex:A_,displacementmap_vertex:R_,emissivemap_fragment:C_,emissivemap_pars_fragment:I_,colorspace_fragment:L_,colorspace_pars_fragment:P_,envmap_fragment:D_,envmap_common_pars_fragment:N_,envmap_pars_fragment:U_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:Y_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:z_,fog_fragment:k_,fog_pars_fragment:H_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:G_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:q_,lights_pars_begin:X_,lights_toon_fragment:$_,lights_toon_pars_fragment:Z_,lights_phong_fragment:J_,lights_phong_pars_fragment:K_,lights_physical_fragment:j_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:cy,map_pars_fragment:ly,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:fy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:vy,normal_fragment_begin:_y,normal_fragment_maps:yy,normal_pars_fragment:by,normal_pars_vertex:My,normal_vertex:wy,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Iy,premultiplied_alpha_fragment:Ly,project_vertex:Py,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:Oy,shadowmap_vertex:zy,shadowmask_pars_fragment:ky,skinbase_vertex:Hy,skinning_pars_vertex:Vy,skinning_vertex:Gy,skinnormal_vertex:Wy,specularmap_fragment:qy,specularmap_pars_fragment:Xy,tonemapping_fragment:Yy,tonemapping_pars_fragment:$y,transmission_fragment:Zy,transmission_pars_fragment:Jy,uv_pars_fragment:Ky,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:t1,background_vert:e1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:c1,distance_vert:l1,distance_frag:h1,equirect_vert:u1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:y1,meshnormal_vert:b1,meshnormal_frag:M1,meshphong_vert:w1,meshphong_frag:S1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:I1,shadow_vert:L1,shadow_frag:P1,sprite_vert:D1,sprite_frag:N1},La=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:hr});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Je),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ah=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new co(1,10,null),this._boxMesh=new $t(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ch(i,t,e){return new La(i,{minFilter:Gn,generateMipmaps:t,type:on,colorSpace:er,depthBuffer:e})}function po(i,t,e){return new pe({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:gn,blending:hr,depthTest:!1,depthWrite:!1})}function G0(i){return po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(i){return po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U1=256,q0=256,B1=512,Ad=class{constructor(t){this._cubeMapGenerator=new ah(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ta(6/r),16),U1),a=Math.min(2*o,q0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ch(o,!1,!1),n.texture.minFilter=Je);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=F1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ta(s),q0),B1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function F1(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ki={basic:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Rn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Rn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Rn([At.points,At.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Rn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Rn([At.common,At.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Rn([At.sprite,At.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:Rn([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:Rn([At.lights,At.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ki.physical={uniforms:Rn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var rh={r:0,b:0,g:0},O1=new Jt,um=new Yt;um.set(-1,0,0,0,1,0,0,0,1);function z1(i,t,e,n,s,r){let o=new Xt(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===hs||v===Bs||v===va||v===_a)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=t.get(S)}return S}function p(T){let S=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let E=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==E){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Ad(i)),v.renderTarget=g.fromTexture(S,E,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function m(T){let S=!1,v=_(T);v===null?w(o,a):v&&v.isColor&&(w(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let v=_(S);v&&v.isCubeTexture?(l===void 0&&(l=new $t(new li(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:fr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(um),l.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new $t(new rs(2,2),new pe({name:"BackgroundMaterial",uniforms:fr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,S){T.getRGB(rh,bd(i)),e.buffers.color.setClear(rh.r,rh.g,rh.b,S,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:m,addToRenderList:y,dispose:b}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,V,C,P,O){let $=!1,W=u(F,P,C,V);r!==W&&(r=W,l(r.object)),$=f(F,P,C,O),$&&g(F,P,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(F,V,C,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,V,C,P){let O=P.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let W=F.isInstancedMesh===!0?F.id:0,k=$[W];k===void 0&&(k={},$[W]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let Y=G[O];return Y===void 0&&(Y=d(c()),G[O]=Y),Y}function d(F){let V=[],C=[],P=[];for(let O=0;O<e;O++)V[O]=0,C[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,V,C,P){let O=r.attributes,$=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let lt=O[G],dt=$[G];if(dt===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),lt===void 0||lt.attribute!==dt||dt&&lt.data!==dt.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function g(F,V,C,P){let O={},$=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let lt=$[G];lt===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(lt=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(lt=F.instanceColor));let dt={};dt.attribute=lt,lt&&lt.data&&(dt.data=lt.data),O[G]=dt,W++}r.attributes=O,r.attributesNum=W,r.index=P}function _(){let F=r.newAttributes;for(let V=0,C=F.length;V<C;V++)F[V]=0}function p(F){m(F,0)}function m(F,V){let C=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;C[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),O[F]!==V&&(i.vertexAttribDivisor(F,V),O[F]=V)}function y(){let F=r.newAttributes,V=r.enabledAttributes;for(let C=0,P=V.length;C<P;C++)V[C]!==F[C]&&(i.disableVertexAttribArray(C),V[C]=0)}function w(F,V,C,P,O,$,W){W===!0?i.vertexAttribIPointer(F,V,C,O,$):i.vertexAttribPointer(F,V,C,P,O,$)}function b(F,V,C,P){_();let O=P.attributes,$=C.getAttributes(),W=V.defaultAttributeValues;for(let k in $){let G=$[k];if(G.location>=0){let Y=O[k];if(Y===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),Y!==void 0){let lt=Y.normalized,dt=Y.itemSize,Ut=t.get(Y);if(Ut===void 0)continue;let j=Ut.buffer,ht=Ut.type,vt=Ut.bytesPerElement,Ct=ht===i.INT||ht===i.UNSIGNED_INT||Y.gpuType===bl;if(Y.isInterleavedBufferAttribute){let yt=Y.data,Pt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,de=Y.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt,yt.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let kt=0;kt<G.locationSize;kt++)p(G.location+kt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let kt=0;kt<G.locationSize;kt++)w(G.location+kt,dt/G.locationSize,ht,lt,Pt*vt,(de+dt/G.locationSize*kt)*vt,Ct)}else{if(Y.isInstancedBufferAttribute){for(let yt=0;yt<G.locationSize;yt++)m(G.location+yt,Y.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<G.locationSize;yt++)p(G.location+yt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let yt=0;yt<G.locationSize;yt++)w(G.location+yt,dt/G.locationSize,ht,lt,dt*vt,dt/G.locationSize*yt*vt,Ct)}}else if(W!==void 0){let lt=W[k];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(G.location,lt);break;case 3:i.vertexAttrib3fv(G.location,lt);break;case 4:i.vertexAttrib4fv(G.location,lt);break;default:i.vertexAttrib1fv(G.location,lt)}}}}y()}function T(){I();for(let F in n){let V=n[F];for(let C in V){let P=V[C];for(let O in P){let $=P[O];for(let W in $)h($[W].object),delete $[W];delete P[O]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let V=n[F.id];for(let C in V){let P=V[C];for(let O in P){let $=P[O];for(let W in $)h($[W].object),delete $[W];delete P[O]}}delete n[F.id]}function v(F){for(let V in n){let C=n[V];for(let P in C){let O=C[P];if(O[F.id]===void 0)continue;let $=O[F.id];for(let W in $)h($[W].object),delete $[W];delete O[F.id]}}}function E(F){for(let V in n){let C=n[V],P=F.isInstancedMesh===!0?F.id:0,O=C[P];if(O!==void 0){for(let $ in O){let W=O[$];for(let k in W)h(W[k].object),delete W[k];delete O[$]}delete C[P],Object.keys(C).length===0&&delete n[V]}}}function I(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function H1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ei&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Wn&&v!==An&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bi,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,w=y*4,b=m.clippingState||null;c.value=b,b=h(g,d,w,f);for(let T=0;T!==w;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,b=f;w!==_;++w,b+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var X0=256,W1=3,q1=20,dm=256,fm=16,X1=3,Y1=new B,$1=new Xt,lh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Y1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor($1));let p=new co(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(X0,Ta(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Bs?this._setSize(t.image.length===0?X0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ch(t,!1,!1),n=Math.log2(t)-W1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ch(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=J1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Z1(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function J1(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function K1(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function j1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===va||f===_a)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new La(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===va||f===_a,_=f===hs||f===Bs;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new lh(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new lh(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===va?d.mapping=hs:f===_a&&(d.mapping=Bs),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function tb(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=p.count>=65535?no:eo,b=new w(Math.ceil(y/3)*6,1),T=b.array;if(_!==null){let v=_.array;m=_.version;for(let E=0,I=0;E<y;E+=3){let D=v[E+0],F=v[E+1],V=v[E+2];T[I++]=D,T[I++]=F,T[I++]=F,T[I++]=V,T[I++]=V,T[I++]=D}}else{m=p.version;for(let v=0,E=0;v<y;v+=3){let I=v+0,D=v+1,F=v+2;T[E++]=I,T[E++]=D,T[E++]=D,T[E++]=F,T[E++]=F,T[E++]=I}}b.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function eb(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function nb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ib(i,t,e){let n=new WeakMap,s=new jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let b=a.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*u),v=new Ko(S,b,T,u);v.type=An,v.needsUpdate=!0;let E=w*4;for(let D=0;D<u;D++){let F=p[D],V=m[D],C=y[D],P=b*T*4*D;for(let O=0;O<F.count;O++){let $=O*E;f===!0&&(s.fromBufferAttribute(F,O),S[P+$+0]=s.x,S[P+$+1]=s.y,S[P+$+2]=s.z,S[P+$+3]=0),g===!0&&(s.fromBufferAttribute(V,O),S[P+$+4]=s.x,S[P+$+5]=s.y,S[P+$+6]=s.z,S[P+$+7]=0),_===!0&&(s.fromBufferAttribute(C,O),S[P+$+8]=s.x,S[P+$+9]=s.y,S[P+$+10]=s.z,S[P+$+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new xt(b,T)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sb(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var rb={[Ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function ob(i,t,e,n,s,r){let o=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Se;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(h,u),f=new as(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],b=!1,T=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),c!==null&&c.setSize(S,v);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let v=o.width,E=o.height;w.length>0&&a===null&&(a=new We(v,E,{type:on,depthBuffer:!1,stencilBuffer:!1}),c=new We(v,E,{type:on,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(D=>D.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Si(v,E),r===!0&&(l.format=Oi,l.type=dr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let D=0;D<w.length;D++){let F=w[D];F.setSize&&F.setSize(v,E),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,v){if(p||S.toneMapping===Fi&&w.length===0)return!1;if(y=v,v!==null){let E=v.width,I=v.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return b===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,p=!0;let v=performance.now(),E=(v-T)/1e3;T=v;let I=o,D=a;for(let F=0;F<w.length;F++){let V=w[F];V.enabled!==!1&&(V.render(S,D,I,E),V.needsSwap!==!1&&(I=D,D=D===a?c:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},le.getTransfer(g)===ye&&(u.defines.SRGB_TRANSFER="");let F=rb[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var pm=new On,mm=new Si(1,1),gm=new sa(1),xm=new Ko,vm=new jo,_m=new ia,Y0=[],$0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uh(i,t){let e=$0[t];e===void 0&&(e=new Int32Array(t),$0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ab(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;K0.set(n),i.uniformMatrix2fv(this.addr,!1,K0),cn(e,n)}}function db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),cn(e,n)}}function fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),cn(e,n)}}function pb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function vb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function dh(i){return i.version===0&&(i.compareFunction=pd,i.needsUpdate=!0),i}function Mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(mm):r=pm,e.setTexture2D(t||r,s)}function wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function Sb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(gm):r=_m,e.setTextureCube(t||r,s)}function Eb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xm,s)}function Tb(i){switch(i){case 5126:return ab;case 35664:return cb;case 35665:return lb;case 35666:return hb;case 35674:return ub;case 35675:return db;case 35676:return fb;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return vb;case 36294:return _b;case 36295:return yb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Eb}}function Ab(i,t){i.uniform1fv(this.addr,t)}function Rb(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function Cb(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function Ib(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function Lb(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pb(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Db(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nb(i,t){i.uniform1iv(this.addr,t)}function Ub(i,t){i.uniform2iv(this.addr,t)}function Bb(i,t){i.uniform3iv(this.addr,t)}function Fb(i,t){i.uniform4iv(this.addr,t)}function Ob(i,t){i.uniform1uiv(this.addr,t)}function zb(i,t){i.uniform2uiv(this.addr,t)}function kb(i,t){i.uniform3uiv(this.addr,t)}function Hb(i,t){i.uniform4uiv(this.addr,t)}function Vb(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(mm):o=pm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Gb(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function Wb(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(gm):o=_m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qb(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function Xb(i){switch(i){case 5126:return Ab;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Lb;case 35675:return Pb;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Bb;case 35669:case 35673:return Fb;case 5125:return Ob;case 36294:return zb;case 36295:return kb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}var Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tb(e.type)}},Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xb(e.type)}},Id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function j0(i,t){i.seq.push(t),i.map[t.id]=t}function Yb(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){j0(e,l===void 0?new Rd(a,i,t):new Cd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Id(a),j0(e,u)),e=u}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Yb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Q0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $b=37297,Zb=0;function Jb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tm=new Yt;function Kb(i){le._getMatrix(tm,le.workingColorSpace,i);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jb(i.getShaderSource(t),a)}else return r}function jb(i,t){let e=Kb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qb={[Ju]:"Linear",[Ku]:"Reinhard",[ju]:"Cineon",[Qu]:"ACESFilmic",[ed]:"AgX",[nd]:"Neutral",[td]:"Custom"};function tM(i,t){let e=Qb[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oh=new B;function eM(){le.getLuminanceCoefficients(oh);let i=oh.x.toFixed(4),t=oh.y.toFixed(4),e=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ia(i){return i!==""}function nm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(rM,oM)}function oM(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ld(e)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(i){return i.replace(aM,cM)}function cM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var lM={[ga]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function hM(i){return lM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[Bs]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[S0]:"ENVMAP_BLENDING_ADD"};function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=hM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(e),u=pM(e),d=nM(e),f=iM(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(_=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,jb("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ld(o),o=nm(o,e),o=im(o,e),a=Ld(a),a=nm(a,e),a=im(a,e),o=sm(o),a=sm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,w=m+p+a,b=Q0(s,s.VERTEX_SHADER,y),T=Q0(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(T)||"",P=F.trim(),O=V.trim(),$=C.trim(),W=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let G=em(s,b,"vertex"),Y=em(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?Vt("WebGLProgram: Program Info Log:",P):(O===""||$==="")&&(k=!1);k&&(D.diagnostics={runnable:W,programLog:P,vertexShader:{log:O,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(T),v=new fo(s,g),E=sM(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,$b)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var gM=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function xM(i){return i===Fs||i===Sa||i===Ea}function vM(i,t,e,n,s,r){let o=new jr,a=new Pd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,E,I,D,F,V){let C=D.fog,P=F.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||O,$),k=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Vt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,lt=Y!==void 0?Y.length:0,dt=0;P.morphAttributes.position!==void 0&&(dt=1),P.morphAttributes.normal!==void 0&&(dt=2),P.morphAttributes.color!==void 0&&(dt=3);let Ut,j,ht,vt;if(k){let Tt=ki[k];Ut=Tt.vertexShader,j=Tt.fragmentShader}else{Ut=v.vertexShader,j=v.fragmentShader;let Tt=a.getVertexShaderStage(v),te=a.getFragmentShaderStage(v);a.update(v,Tt,te),ht=Tt.id,vt=te.id}let Ct=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,kt=!!v.map,se=!!v.matcap,ve=!!W,ne=ve&&W.isPMREMTexture===!0,Be=!!v.aoMap,Me=!!v.lightMap,Zt=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,Qe=!!v.displacementMap,ae=!!v.emissiveMap,bn=!!v.metalnessMap,Ve=!!v.roughnessMap,Un=v.anisotropy>0,X=v.clearcoat>0,un=v.diffuseRoughness>0,Ee=v.dispersion>0,Te=v.retroreflectivity>0,bt=v.iridescence>0,we=v.sheen>0,N=v.transmission>0,U=Un&&!!v.anisotropyMap,M=X&&!!v.clearcoatMap,x=X&&!!v.clearcoatNormalMap,R=X&&!!v.clearcoatRoughnessMap,H=un&&!!v.diffuseRoughnessMap,z=bt&&!!v.iridescenceMap,Q=bt&&!!v.iridescenceThicknessMap,nt=we&&!!v.sheenColorMap,Z=we&&!!v.sheenRoughnessMap,J=!!v.specularMap,ot=!!v.specularColorMap,at=!!v.specularIntensityMap,L=N&&!!v.transmissionMap,it=N&&!!v.thicknessMap,ut=!!v.gradientMap,ft=!!v.alphaMap,gt=v.alphaTest>0,wt=!!v.alphaHash,zt=!!v.extensions,pt=Fi;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Qt=ne?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ft={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:j,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:de,batchingColor:de&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:se,envMap:ve,envMapMode:ve&&W.mapping,envMapPMREM:ne,envMapMaxLod:ne?Qt.length-1:null,envMapSize:ne?Qt[0].width:null,aoMap:Be,lightMap:Me,bumpMap:Zt,normalMap:_e,displacementMap:Qe,emissiveMap:ae,normalMapObjectSpace:_e&&v.normalMapType===R0,normalMapTangentSpace:_e&&v.normalMapType===ih,packedNormalMap:_e&&v.normalMapType===ih&&xM(v.normalMap.format),metalnessMap:bn,roughnessMap:Ve,anisotropy:Un,anisotropyMap:U,clearcoat:X,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:un,diffuseRoughnessMap:H,dispersion:Ee,retroreflection:Te,iridescence:bt,iridescenceMap:z,iridescenceThicknessMap:Q,sheen:we,sheenColorMap:nt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ot,specularIntensityMap:at,transmission:N,transmissionMap:L,thicknessMap:it,gradientMap:ut,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:gt,alphaHash:wt,combine:v.combine,mapUv:kt&&f(v.map.channel),aoMapUv:Be&&f(v.aoMap.channel),lightMapUv:Me&&f(v.lightMap.channel),bumpMapUv:Zt&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:Qe&&f(v.displacementMap.channel),emissiveMapUv:ae&&f(v.emissiveMap.channel),metalnessMapUv:bn&&f(v.metalnessMap.channel),roughnessMapUv:Ve&&f(v.roughnessMap.channel),anisotropyMapUv:U&&f(v.anisotropyMap.channel),clearcoatMapUv:M&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:z&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ot&&f(v.specularColorMap.channel),specularIntensityMapUv:at&&f(v.specularIntensityMap.channel),transmissionMapUv:L&&f(v.transmissionMap.channel),thicknessMapUv:it&&f(v.thicknessMap.channel),alphaMapUv:ft&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||Un),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(kt||ft),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:ae&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&v.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function _(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)E.push(I),E.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(E,v),m(E,v)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let E=d[v.type],I;if(E){let D=ki[E];I=Ra.clone(D.uniforms)}else I=v.uniforms;return I}function w(v,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new mM(i,E,v,s),l.push(I),h.set(E,I)),I}function b(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:S}}function _M(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,p,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function c(d,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=a(d,f,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(d,f,g,_,p,m){let y=a(d,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||yM),n.length>1&&n.sort(f||om),s.length>1&&s.sort(f||om)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new am,i.set(n,[o])):s>=r.length?(o=new am,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function MM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Xt};break;case"SpotLight":e={position:new B,direction:new B,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var SM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function TM(i){let t=new MM,e=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Jt,o=new Jt;function a(l){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,y=0,w=0,b=0,T=0,S=0,v=0,E=0,I=0;l.sort(EM);for(let F=0,V=l.length;F<V;F++){let C=l[F],P=C.color,O=C.intensity,$=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fs?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*O,u+=P.g*O,d+=P.b*O;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Y=e.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=W;let lt=G.getViewportCount();for(let dt=0;dt<lt;dt++)n.sunShadowMatrix[_+dt]=G.getMatrix(dt),n.sunShadowCascade[_+dt]=G._cascadeData[dt];_+=lt,g++}n.sun[f]=k,f++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Y=e.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(O),k.distance=$,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;let G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[y]=G.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=W,v++}y++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(P).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=k,w++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,Y=e.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[b]=k,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=E,n.version=SM++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let b=l[y];if(b.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function cm(i){let t=new TM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function AM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var RM=`void main() {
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
}`,IM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],LM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],lm=new Jt,Ca=new B,Td=new B;function PM(i,t,e){let n=new Is,s=new xt,r=new xt,o=new jt,a=new ha,c=new ua,l={},h=e.maxTextureSize,u={[Us]:gn,[gn]:Us,[Ke]:Ke},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let m=this.type;this.render=function(S,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===o0&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let I=i.getRenderTarget(),D=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(hr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=S.length;P<O;P++){let $=S[P],W=$.shadow;if(W===void 0){Vt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===lo){if($.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new We(s.x,s.y,{format:Fs,type:on,minFilter:Je,magFilter:Je,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Si(s.x,s.y,An),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Ni,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke}else $.isPointLight?(W.map=new La(s.x),W.map.depthTexture=new sa(s.x,ti)):(W.map=new We(s.x,s.y),W.map.depthTexture=new Si(s.x,s.y,ti)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Ni,this.type===ga?(W.map.depthTexture.compareFunction=G?fd:dd,W.map.depthTexture.minFilter=Je,W.map.depthTexture.magFilter=Je):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,E);let lt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let dt=0;dt<Y;dt++){let Ut=W.getCamera(dt);if($.isPointLight){let j=W.camera,ht=W.matrix,vt=$.distance||j.far;vt!==j.far&&(j.far=vt,j.updateProjectionMatrix()),Ca.setFromMatrixPosition($.matrixWorld),j.position.copy(Ca),Td.copy(j.position),Td.add(IM[dt]),j.up.copy(LM[dt]),j.lookAt(Td),j.updateMatrixWorld(),ht.makeTranslation(-Ca.x,-Ca.y,-Ca.z),lm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(lm,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(W.map),i.clear());let j=W.getViewport(dt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),V.viewport(o)}n=W.getFrustum(dt),b(v,E,Ut,$,lt,this.type)}W.isPointLightShadow!==!0&&this.type===lo&&y(W,E),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,D,F)};function y(S,v){let E=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new We(s.x,s.y,{format:Fs,type:on}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,E,f,_,null)}function w(S,v,E,I){let D=null,F=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)D=F;else if(D=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=D.uuid,C=v.uuid,P=l[V];P===void 0&&(P={},l[V]=P);let O=P[C];O===void 0&&(O=D.clone(),P[C]=O,v.addEventListener("dispose",T)),D=O}if(D.visible=v.visible,D.wireframe=v.wireframe,I===lo?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:u[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=E}return D}function b(S,v,E,I,D,F){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===lo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let P=t.update(S),O=S.material;if(Array.isArray(O)){let $=P.groups;for(let W=0,k=$.length;W<k;W++){let G=$[W],Y=O[G.materialIndex];if(Y&&Y.visible){let lt=w(S,Y,I,F);S.onBeforeShadow(i,S,v,E,P,lt,G),i.renderBufferDirect(E,null,P,lt,S,G),S.onAfterShadow(i,S,v,E,P,lt,G)}}}else if(O.visible){let $=w(S,O,I,F);S.onBeforeShadow(i,S,v,E,P,$,null),i.renderBufferDirect(E,null,P,$,S,null),S.onAfterShadow(i,S,v,E,P,$,null)}}let C=S.children;for(let P=0,O=C.length;P<O;P++)b(C[P],v,E,I,D,F)}function T(S){S.target.removeEventListener("dispose",T);for(let E in l){let I=l[E],D=S.target.uuid;D in I&&(I[D].dispose(),delete I[D])}}}function DM(i,t){function e(){let L=!1,it=new jt,ut=null,ft=new jt(0,0,0,0);return{setMask:function(gt){ut!==gt&&!L&&(i.colorMask(gt,gt,gt,gt),ut=gt)},setLocked:function(gt){L=gt},setClear:function(gt,wt,zt,pt,Qt){Qt===!0&&(gt*=pt,wt*=pt,zt*=pt),it.set(gt,wt,zt,pt),ft.equals(it)===!1&&(i.clearColor(gt,wt,zt,pt),ft.copy(it))},reset:function(){L=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,it=!1,ut=null,ft=null,gt=null;return{setReversed:function(wt){if(it!==wt){let zt=t.get("EXT_clip_control");wt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),it=wt;let pt=gt;gt=null,this.setClear(pt)}},getReversed:function(){return it},setTest:function(wt){wt?yt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(wt){ut!==wt&&!L&&(i.depthMask(wt),ut=wt)},setFunc:function(wt){if(it&&(wt=O0[wt]),ft!==wt){switch(wt){case Vc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=wt}},setLocked:function(wt){L=wt},setClear:function(wt){gt!==wt&&(gt=wt,it&&(wt=1-wt),i.clearDepth(wt))},reset:function(){L=!1,ut=null,ft=null,gt=null,it=!1}}}function s(){let L=!1,it=null,ut=null,ft=null,gt=null,wt=null,zt=null,pt=null,Qt=null;return{setTest:function(Ft){L||(Ft?yt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Ft){it!==Ft&&!L&&(i.stencilMask(Ft),it=Ft)},setFunc:function(Ft,Tt,te){(ut!==Ft||ft!==Tt||gt!==te)&&(i.stencilFunc(Ft,Tt,te),ut=Ft,ft=Tt,gt=te)},setOp:function(Ft,Tt,te){(wt!==Ft||zt!==Tt||pt!==te)&&(i.stencilOp(Ft,Tt,te),wt=Ft,zt=Tt,pt=te)},setLocked:function(Ft){L=Ft},setClear:function(Ft){Qt!==Ft&&(i.clearStencil(Ft),Qt=Ft)},reset:function(){L=!1,it=null,ut=null,ft=null,gt=null,wt=null,zt=null,pt=null,Qt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,b=null,T=null,S=null,v=null,E=new Xt(0,0,0),I=0,D=!1,F=null,V=null,C=null,P=null,O=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=k>=2);let Y=null,lt={},dt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),j=new jt().fromArray(dt),ht=new jt().fromArray(Ut);function vt(L,it,ut,ft){let gt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<ut;zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(it+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return wt}let Ct={};Ct[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Yr),_e(!1),Qe(Wu),yt(i.CULL_FACE),Me(hr);function yt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Pt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function de(L,it){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===it&&d[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),d[i.DRAW_FRAMEBUFFER]=it,d[i.READ_FRAMEBUFFER]=it,!0):d[L]===it?!1:(i.bindFramebuffer(L,it),d[L]=it,!0)}function kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function se(L,it){let ut=g,ft=!1;if(L){ut=f.get(it),ut===void 0&&(ut=[],f.set(it,ut));let gt=L.textures;if(ut.length!==gt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,zt=gt.length;wt<zt;wt++)ut[wt]=i.COLOR_ATTACHMENT0+wt;ut.length=gt.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function ve(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ne={[ur]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};ne[l0]=i.MIN,ne[h0]=i.MAX;let Be={[u0]:i.ZERO,[xa]:i.ONE,[d0]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[M0]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(L,it,ut,ft,gt,wt,zt,pt,Qt,Ft){if(L===hr){p===!0&&(Pt(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),L!==_l){if(L!==m||Ft!==D){if((y!==ur||T!==ur)&&(i.blendEquation(i.FUNC_ADD),y=ur,T=ur),Ft)switch(L){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}w=null,b=null,S=null,v=null,E.set(0,0,0),I=0,m=L,D=Ft}return}gt=gt||it,wt=wt||ut,zt=zt||ft,(it!==y||gt!==T)&&(i.blendEquationSeparate(ne[it],ne[gt]),y=it,T=gt),(ut!==w||ft!==b||wt!==S||zt!==v)&&(i.blendFuncSeparate(Be[ut],Be[ft],Be[wt],Be[zt]),w=ut,b=ft,S=wt,v=zt),(pt.equals(E)===!1||Qt!==I)&&(i.blendColor(pt.r,pt.g,pt.b,Qt),E.copy(pt),I=Qt),m=L,D=!1}function Zt(L,it){L.side===Ke?Pt(i.CULL_FACE):yt(i.CULL_FACE);let ut=L.side===gn;it&&(ut=!ut),_e(ut),L.blending===ho&&L.transparent===!1?Me(hr):Me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;a.setTest(ft),ft&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function Qe(L){L!==s0?(yt(i.CULL_FACE),L!==V&&(L===Wu?i.cullFace(i.BACK):L===r0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),V=L}function ae(L){L!==C&&(W&&i.lineWidth(L),C=L)}function bn(L,it,ut){L?(yt(i.POLYGON_OFFSET_FILL),(P!==it||O!==ut)&&(P=it,O=ut,o.getReversed()&&(it=-it,ut=-ut),i.polygonOffset(it,ut))):Pt(i.POLYGON_OFFSET_FILL)}function Ve(L){L?yt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Un(L){L===void 0&&(L=i.TEXTURE0+$-1),Y!==L&&(i.activeTexture(L),Y=L)}function X(L,it,ut){ut===void 0&&(Y===null?ut=i.TEXTURE0+$-1:ut=Y);let ft=lt[ut];ft===void 0&&(ft={type:void 0,texture:void 0},lt[ut]=ft),(ft.type!==L||ft.texture!==it)&&(Y!==ut&&(i.activeTexture(ut),Y=ut),i.bindTexture(L,it||Ct[L]),ft.type=L,ft.texture=it)}function un(){let L=lt[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function bt(){try{i.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function we(){try{i.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function U(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function M(){try{i.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function R(){try{i.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function z(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Q(L,it){u[L]!==it&&(i.pixelStorei(L,it),u[L]=it)}function nt(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Z(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function J(L,it){let ut=l.get(it);ut===void 0&&(ut=new WeakMap,l.set(it,ut));let ft=ut.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(it,L.name),i.uniformBlockBinding(it,ft,ft),ut.set(L,ft))}function ot(L,it,ut){let gt=l.get(it).get(L);c[gt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,ut),c[gt]=ut)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,lt={},d={},c={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,b=null,T=null,S=null,v=null,E=new Xt(0,0,0),I=0,D=!1,F=null,V=null,C=null,P=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Pt,bindFramebuffer:de,getBoundFramebuffer:kt,drawBuffers:se,useProgram:ve,setBlending:Me,setMaterial:Zt,setFlipSided:_e,setCullFace:Qe,setLineWidth:ae,setPolygonOffset:bn,setScissorTest:Ve,activeTexture:Un,bindTexture:X,unbindTexture:un,compressedTexImage2D:Ee,compressedTexImage3D:Te,texImage2D:R,texImage3D:H,pixelStorei:Q,getParameter:z,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:M,texStorage3D:x,texSubImage2D:bt,texSubImage3D:we,compressedTexSubImage2D:N,compressedTexSubImage3D:U,scissor:nt,viewport:Z,reset:at}}function NM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(M=>g.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,x){return p?new OffscreenCanvas(M,x):Zo("canvas")}function y(M,x,R){let H=1,z=U(M);if((z.width>R||z.height>R)&&(H=R/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Q=Math.floor(H*z.width),nt=Math.floor(H*z.height);d===void 0&&(d=m(Q,nt));let Z=x?m(Q,nt):d;return Z.width=Q,Z.height=nt,Z.getContext("2d").drawImage(M,0,0,Q,nt),Vt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Q+"x"+nt+")."),Z}else return"data"in M&&Vt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),M;return M}function w(M){return M.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){i.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(M,x,R,H,z,Q=!1){if(M!==null){if(i[M]!==void 0)return i[M];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let nt;H&&(nt=t.get("EXT_texture_norm16"),nt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(R===i.FLOAT&&(Z=i.R32F),R===i.HALF_FLOAT&&(Z=i.R16F),R===i.UNSIGNED_BYTE&&(Z=i.R8),R===i.UNSIGNED_SHORT&&nt&&(Z=nt.R16_EXT),R===i.SHORT&&nt&&(Z=nt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.R8UI),R===i.UNSIGNED_SHORT&&(Z=i.R16UI),R===i.UNSIGNED_INT&&(Z=i.R32UI),R===i.BYTE&&(Z=i.R8I),R===i.SHORT&&(Z=i.R16I),R===i.INT&&(Z=i.R32I)),x===i.RG&&(R===i.FLOAT&&(Z=i.RG32F),R===i.HALF_FLOAT&&(Z=i.RG16F),R===i.UNSIGNED_BYTE&&(Z=i.RG8),R===i.UNSIGNED_SHORT&&nt&&(Z=nt.RG16_EXT),R===i.SHORT&&nt&&(Z=nt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RG8UI),R===i.UNSIGNED_SHORT&&(Z=i.RG16UI),R===i.UNSIGNED_INT&&(Z=i.RG32UI),R===i.BYTE&&(Z=i.RG8I),R===i.SHORT&&(Z=i.RG16I),R===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),R===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),R===i.UNSIGNED_INT&&(Z=i.RGB32UI),R===i.BYTE&&(Z=i.RGB8I),R===i.SHORT&&(Z=i.RGB16I),R===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),R===i.UNSIGNED_INT&&(Z=i.RGBA32UI),R===i.BYTE&&(Z=i.RGBA8I),R===i.SHORT&&(Z=i.RGBA16I),R===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_SHORT&&nt&&(Z=nt.RGB16_EXT),R===i.SHORT&&nt&&(Z=nt.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let J=Q?$o:le.getTransfer(z);R===i.FLOAT&&(Z=i.RGBA32F),R===i.HALF_FLOAT&&(Z=i.RGBA16F),R===i.UNSIGNED_BYTE&&(Z=J===ye?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&nt&&(Z=nt.RGBA16_EXT),R===i.SHORT&&nt&&(Z=nt.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(M,x){let R;return M?x===null||x===ti||x===dr?R=i.DEPTH24_STENCIL8:x===An?R=i.DEPTH32F_STENCIL8:x===uo&&(R=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===dr?R=i.DEPTH_COMPONENT24:x===An?R=i.DEPTH_COMPONENT32F:x===uo&&(R=i.DEPTH_COMPONENT16),R}function E(M,x){return w(M)===!0||M.isFramebufferTexture&&M.minFilter!==ke&&M.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function I(M){let x=new WeakRef(M);n.get(M).__ref=x,g.add(x),_.register(M,x,x)}function D(M){let x=n.get(M).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function F(M){C(M.target)}function V(M){P(M.target)}function C(M){M.removeEventListener("dispose",F),D(M),$(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function P(M){M.removeEventListener("dispose",V),D(M),k(M)}function O(){for(let M of g){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):C(x))}g.clear(),u.clear()}function $(M){let x=n.get(M);if(x.__webglInit===void 0)return;let R=M.source,H=f.get(R);if(H){let z=H[x.__cacheKey];z.usedTimes--,z.usedTimes===0&&W(M),Object.keys(H).length===0&&f.delete(R)}n.remove(M)}function W(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let R=M.source,H=f.get(R);delete H[x.__cacheKey],o.memory.textures--}function k(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=M.depthTexture;if(R&&R.renderTarget===M&&C(R),M.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let Q=0;Q<x.__webglFramebuffer[z].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[z][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)i.deleteFramebuffer(x.__webglFramebuffer[z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=M.textures;for(let z=0,Q=H.length;z<Q;z++){let nt=n.get(H[z]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(H[z])}n.remove(M)}let G=0;function Y(){G=0}function lt(){return G}function dt(M){G=M}function Ut(){let M=G;return M>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,M}function j(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function ht(M,x){let R=n.get(M);if(M.isVideoTexture&&we(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&R.__version!==M.version){let H=M.image;if(H===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(R,M,x);return}}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function vt(M,x){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){Me(R,M,x);return}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function Ct(M,x){let R=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){Me(R,M,x);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function yt(M,x){let R=n.get(M);if(M.version>0&&R.__version!==M.version){Zt(R,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let Pt={[ns]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},de={[ke]:i.NEAREST,[yl]:i.NEAREST_MIPMAP_NEAREST,[sd]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[T0]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},kt={[I0]:i.NEVER,[pd]:i.ALWAYS,[L0]:i.LESS,[dd]:i.LEQUAL,[P0]:i.EQUAL,[fd]:i.GEQUAL,[D0]:i.GREATER,[N0]:i.NOTEQUAL};function se(M,x){let R=x.magFilter,H=x.minFilter;if(x.type===An&&x.format!==Ni&&x.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((R!==ke||H!==ke&&H!==yl)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=ke,H=H!==ke&&H!==Je&&x.mipmaps.length>0?yl:ke),i.texParameteri(M,i.TEXTURE_WRAP_S,Pt[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Pt[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Pt[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,de[R]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,de[H]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==sd&&x.minFilter!==Gn||x.type===An&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ve(M,x){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",F),I(x));let H=x.source,z=f.get(H);z===void 0&&(z={},f.set(H,z));let Q=j(x);if(Q!==M.__cacheKey){z[Q]===void 0&&(z[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),z[Q].usedTimes++;let nt=z[M.__cacheKey];nt!==void 0&&(z[M.__cacheKey].usedTimes--,nt.usedTimes===0&&W(x)),M.__cacheKey=Q,M.__webglTexture=z[Q].texture}return R}function ne(M,x,R){return Math.floor(Math.floor(M/R)/x)}function Be(M,x,R,H){let Q=M.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,H,x.data);else{Q.sort((at,L)=>at.start-L.start);let nt=0;for(let at=1;at<Q.length;at++){let L=Q[nt],it=Q[at],ut=L.start+L.count,ft=ne(it.start,x.width,4),gt=ne(L.start,x.width,4);it.start<=ut+1&&ft===gt&&ne(it.start+it.count-1,x.width,4)===ft?L.count=Math.max(L.count,it.start+it.count-L.start):(++nt,Q[nt]=it)}Q.length=nt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let at=0,L=Q.length;at<L;at++){let it=Q[at],ut=Math.floor(it.start/4),ft=Math.ceil(it.count/4),gt=ut%x.width,wt=Math.floor(ut/x.width),zt=ft,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,gt,wt,zt,pt,R,H,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Me(M,x,R){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let z=ve(M,x),Q=x.source;e.bindTexture(H,M.__webglTexture,i.TEXTURE0+R);let nt=n.get(Q);if(Q.version!==nt.__version||z===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let pt=le.getPrimaries(le.workingColorSpace),Qt=x.colorSpace===us?null:le.getPrimaries(x.colorSpace),Ft=x.colorSpace===us||pt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=y(x.image,!1,s.maxTextureSize);J=N(x,J);let ot=r.convert(x.format,x.colorSpace),at=r.convert(x.type),L=S(x.internalFormat,ot,at,x.normalized,x.colorSpace,x.isVideoTexture);se(H,x);let it,ut=x.mipmaps,ft=x.isVideoTexture!==!0,gt=nt.__version===void 0||z===!0,wt=Q.dataReady,zt=E(x,J);if(x.isDepthTexture)L=v(x.format===Oi,x.type),gt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ot,at,null));else if(x.isDataTexture)if(ut.length>0){ft&&gt&&e.texStorage2D(i.TEXTURE_2D,zt,L,ut[0].width,ut[0].height);for(let pt=0,Qt=ut.length;pt<Qt;pt++)it=ut[pt],ft?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,it.width,it.height,ot,at,it.data):e.texImage2D(i.TEXTURE_2D,pt,L,it.width,it.height,0,ot,at,it.data);x.generateMipmaps=!1}else ft?(gt&&e.texStorage2D(i.TEXTURE_2D,zt,L,J.width,J.height),wt&&Be(x,J,ot,at)):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,ot,at,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ft&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,ut[0].width,ut[0].height,J.depth);for(let pt=0,Qt=ut.length;pt<Qt;pt++)if(it=ut[pt],x.format!==ei)if(ot!==null)if(ft){if(wt)if(x.layerUpdates.size>0){let Ft=Sd(it.width,it.height,x.format,x.type);for(let Tt of x.layerUpdates){let te=it.data.subarray(Tt*Ft/it.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Tt,it.width,it.height,1,ot,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,J.depth,ot,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,L,it.width,it.height,J.depth,0,it.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,it.width,it.height,J.depth,ot,at,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,L,it.width,it.height,J.depth,0,ot,at,it.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ft&&gt&&e.texStorage2D(i.TEXTURE_2D,zt,L,ut[0].width,ut[0].height);for(let pt=0,Qt=ut.length;pt<Qt;pt++)it=ut[pt],x.format!==ei?ot!==null?ft?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,it.width,it.height,ot,it.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,L,it.width,it.height,0,it.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,it.width,it.height,ot,at,it.data):e.texImage2D(i.TEXTURE_2D,pt,L,it.width,it.height,0,ot,at,it.data)}else if(x.isDataArrayTexture)if(ft){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,L,J.width,J.height,J.depth),wt)if(x.layerUpdates.size>0){let pt=Sd(J.width,J.height,x.format,x.type);for(let Qt of x.layerUpdates){let Ft=J.data.subarray(Qt*pt/J.data.BYTES_PER_ELEMENT,(Qt+1)*pt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,J.width,J.height,1,ot,at,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,at,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ot,at,J.data);else if(x.isData3DTexture)ft?(gt&&e.texStorage3D(i.TEXTURE_3D,zt,L,J.width,J.height,J.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,at,J.data)):e.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ot,at,J.data);else if(x.isFramebufferTexture){if(gt)if(ft)e.texStorage2D(i.TEXTURE_2D,zt,L,J.width,J.height);else{let pt=J.width,Qt=J.height;for(let Ft=0;Ft<zt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,pt,Qt,0,ot,at,null),pt>>=1,Qt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==pt){pt.appendChild(J),u.add(x),pt.onpaint=te=>{let tn=te.changedElements;for(let mi of u)tn.includes(mi.image)&&(mi.needsUpdate=!0)},pt.requestPaint();return}let Qt;try{Qt=pt.getElementImageDefaultSize(J)}catch(te){if(te.name!=="InvalidStateError")throw te;pt.requestPaint();return}let Ft=Math.ceil(Qt.width),Tt=Math.ceil(Qt.height);if(Ft===0||Tt===0)return;(gt||M.__width!==Ft||M.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Ft,M.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ft,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&gt){let pt=U(ut[0]);e.texStorage2D(i.TEXTURE_2D,zt,L,pt.width,pt.height)}for(let pt=0,Qt=ut.length;pt<Qt;pt++)it=ut[pt],ft?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ot,at,it):e.texImage2D(i.TEXTURE_2D,pt,L,ot,at,it);x.generateMipmaps=!1}else if(ft){if(gt){let pt=U(J);e.texStorage2D(i.TEXTURE_2D,zt,L,pt.width,pt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,at,J)}else e.texImage2D(i.TEXTURE_2D,0,L,ot,at,J);w(x)&&x.mipmapsAutoUpdate===!0&&b(H),nt.__version=Q.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Zt(M,x,R){if(x.image.length!==6)return;let H=ve(M,x),z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+R);let Q=n.get(z);if(z.version!==Q.__version||H===!0){e.activeTexture(i.TEXTURE0+R);let nt=le.getPrimaries(le.workingColorSpace),Z=x.colorSpace===us?null:le.getPrimaries(x.colorSpace),J=x.colorSpace===us||nt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,L=[];for(let Tt=0;Tt<6;Tt++)!ot&&!at?L[Tt]=y(x.image[Tt],!0,s.maxCubemapSize):L[Tt]=at?x.image[Tt].image:x.image[Tt],L[Tt]=N(x,L[Tt]);let it=L[0],ut=r.convert(x.format,x.colorSpace),ft=r.convert(x.type),gt=S(x.internalFormat,ut,ft,x.normalized,x.colorSpace),wt=x.isVideoTexture!==!0,zt=Q.__version===void 0||H===!0,pt=z.dataReady,Qt=E(x,it);se(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(gt=v(x.format===Oi,x.type),zt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,it.width,it.height,0,ut,ft,null)}else if(ot){wt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,gt,it.width,it.height);for(let Tt=0;Tt<6;Tt++){Ft=L[Tt].mipmaps;for(let te=0;te<Ft.length;te++){let tn=Ft[te];x.format!==ei?ut!==null?wt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,tn.width,tn.height,ut,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,gt,tn.width,tn.height,0,tn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,tn.width,tn.height,ut,ft,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,gt,tn.width,tn.height,0,ut,ft,tn.data)}}}else{if(Ft=x.mipmaps,wt&&zt){Ft.length>0&&Qt++;let Tt=U(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,gt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(at){wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,L[Tt].width,L[Tt].height,ut,ft,L[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,L[Tt].width,L[Tt].height,0,ut,ft,L[Tt].data);for(let te=0;te<Ft.length;te++){let mi=Ft[te].image[Tt].image;wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,mi.width,mi.height,ut,ft,mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,gt,mi.width,mi.height,0,ut,ft,mi.data)}}else{wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ut,ft,L[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,ut,ft,L[Tt]);for(let te=0;te<Ft.length;te++){let tn=Ft[te];wt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,ut,ft,tn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,gt,ut,ft,tn.image[Tt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Q.__version=z.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function _e(M,x,R,H,z,Q){let nt=r.convert(R.format,R.colorSpace),Z=r.convert(R.type),J=S(R.internalFormat,nt,Z,R.normalized,R.colorSpace),ot=n.get(x),at=n.get(R);if(at.__renderTarget=x,!ot.__hasExternalTextures){let L=Math.max(1,x.width>>Q),it=Math.max(1,x.height>>Q);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,Q,J,L,it,x.depth,0,nt,Z,null):e.texImage2D(z,Q,J,L,it,0,nt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,z,at.__webglTexture,0,Te(x)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,z,at.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(M,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let H=x.depthTexture,z=H&&H.isDepthTexture?H.type:null,Q=v(x.stencilBuffer,z),nt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),Q,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,M)}else{let H=x.textures;for(let z=0;z<H.length;z++){let Q=H[z],nt=r.convert(Q.format,Q.colorSpace),Z=r.convert(Q.type),J=S(Q.internalFormat,nt,Z,Q.normalized,Q.colorSpace);bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(x),J,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(M,x,R){let H=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(x.depthTexture);z.__renderTarget=x;let Q=H?x.depthTexture.image[0]:x.depthTexture.image;(!z.__webglTexture||Q.width!==x.width||Q.height!==x.height)&&(Q.width=x.width,Q.height=x.height,x.depthTexture.needsUpdate=!0),H?yt(x.depthTexture,0):ht(x.depthTexture,0);let nt=z.__webglTexture,Z=Te(x),J=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,ot=x.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ni)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,nt,0);else if(x.depthTexture.format===Oi)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,J,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ot,J,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(M){let x=n.get(M),R=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let H=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),x.__depthDisposeCallback=z}x.__boundDepthTexture=H}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let H=0;H<6;H++)ae(x.__webglFramebuffer[H],M,H);else M.texture.mipmaps.length>0?ae(x.__webglFramebuffer[0],M,0):ae(x.__webglFramebuffer,M,0);else if(R){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Qe(x.__webglDepthbuffer[H],M,!1);else{let z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Q)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Qe(x.__webglDepthbuffer,M,!1);else{let z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(M,x,R){let H=n.get(M);x!==void 0&&_e(H.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&bn(M)}function Un(M){let x=M.texture,R=n.get(M),H=n.get(x);M.addEventListener("dispose",V),I(M);let z=M.textures,Q=M.isWebGLCubeRenderTarget===!0,nt=z.length>1;if(nt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,o.memory.textures++),Q){R.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){R.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)R.__webglFramebuffer[Z][J]=i.createFramebuffer()}else R.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)R.__webglFramebuffer[Z]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(nt)for(let Z=0,J=z.length;Z<J;Z++){let ot=n.get(z[Z]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&bt(M)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let Z=0;Z<z.length;Z++){let J=z[Z];R.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[Z]);let ot=r.convert(J.format,J.colorSpace),at=r.convert(J.type),L=S(J.internalFormat,ot,at,J.normalized,J.colorSpace,M.isXRRenderTarget===!0),it=Te(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,L,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,R.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(R.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),se(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)_e(R.__webglFramebuffer[Z][J],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _e(R.__webglFramebuffer[Z],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(nt){for(let Z=0,J=z.length;Z<J;Z++){let ot=z[Z],at=n.get(ot),L=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(L=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,at.__webglTexture),se(L,ot),_e(R.__webglFramebuffer,M,ot,i.COLOR_ATTACHMENT0+Z,L,0),w(ot)&&b(L)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Z=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,H.__webglTexture),se(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)_e(R.__webglFramebuffer[J],M,x,i.COLOR_ATTACHMENT0,Z,J);else _e(R.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,Z,0);w(x)?b(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&bn(M)}function X(M){let x=M.textures;for(let R=0,H=x.length;R<H;R++){let z=x[R];if(w(z)&&z.mipmapsAutoUpdate===!0){let Q=T(M),nt=n.get(z).__webglTexture;e.bindTexture(Q,nt),b(Q),e.unbindTexture()}}}let un=[];function Ee(M){if(M.samples>0){if(bt(M)===!1){let x=M.textures,R=M.width,H=M.height,z=i.COLOR_BUFFER_BIT,Q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(M),Z=x.length>1;if(Z)for(let ot=0;ot<x.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ot=0;ot<x.length;ot++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ot]);let at=n.get(x[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,R,H,0,0,R,H,z,i.NEAREST),c===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+ot),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&un.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ot=0;ot<x.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ot]);let at=n.get(x[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Te(M){return Math.min(s.maxSamples,M.samples)}function bt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function we(M){let x=o.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function N(M,x){let R=M.colorSpace,H=M.format,z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==er&&R!==us&&(le.getTransfer(R)===ye?(H!==ei||z!==Wn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",R)),x}function U(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=Y,this.getTextureUnits=lt,this.setTextureUnits=dt,this.setTexture2D=ht,this.setTexture2DArray=vt,this.setTexture3D=Ct,this.setTextureCube=yt,this.rebindTextures=Ve,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=bt,this.dispose=O}function UM(i,t){function e(n,s=us){let r,o=le.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return i.BYTE;if(n===od)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===hd)return i.RGB;if(n===ei)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===ud)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===ya||n===ba||n===Ma||n===wa)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Pl||n===Dl||n===Nl||n===Ul||n===Sa||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Pl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===eh||n===Ea||n===nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===th)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:BM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Nd,m={},y=e.getContextAttributes(),w=null,b=null,T=[],S=[],v=new xt,E=null,I=null,D=new Ze;D.viewport=new jt;let F=new Ze;F.viewport=new jt;let V=[D,F],C=new vl,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=T[j];return ht===void 0&&(ht=new Qr,T[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=T[j];return ht===void 0&&(ht=new Qr,T[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=T[j];return ht===void 0&&(ht=new Qr,T[j]=ht),ht.getHandSpace()};function $(j){let ht=S.indexOf(j.inputSource);if(ht===-1)return;let vt=T[ht];vt!==void 0&&(vt.update(j.inputSource,j.frame,l||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let j=0;j<T.length;j++){let ht=S[j];ht!==null&&(S[j]=null,T[j].disconnect(ht))}P=null,O=null,p.reset();for(let j in m)delete m[j];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,b=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ct=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?Oi:Ni,Ct=y.stencil?dr:ti);let Pt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new We(d.textureWidth,d.textureHeight,{format:ei,type:Wn,depthTexture:new Si(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new We(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(j){for(let ht=0;ht<j.removed.length;ht++){let vt=j.removed[ht],Ct=S.indexOf(vt);Ct>=0&&(S[Ct]=null,T[Ct].disconnect(vt))}for(let ht=0;ht<j.added.length;ht++){let vt=j.added[ht],Ct=S.indexOf(vt);if(Ct===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=S.length){S.push(vt),Ct=Pt;break}else if(S[Pt]===null){S[Pt]=vt,Ct=Pt;break}if(Ct===-1)break}let yt=T[Ct];yt&&yt.connect(vt)}}function G(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,vt=j.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),C.near=F.near=D.near=ht,C.far=F.far=D.far=vt,(P!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,O=C.far),C.layers.mask=j.layers.mask|6,D.layers.mask=C.layers.mask&-5,F.layers.mask=C.layers.mask&-3;let Ct=j.parent,yt=C.cameras;G(C,Ct);for(let Pt=0;Pt<yt.length;Pt++)G(yt[Pt],Ct);C.projectionMatrix.copy(D.projectionMatrix),C.projectionMatrixInverse.copy(D.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,C,Ct)};function Y(j,ht,vt){vt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Jr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(j){return m[j]};let lt=null;function dt(j,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ct=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,Ct=!0);for(let kt=0;kt<vt.length;kt++){let se=vt[kt],ve=null;if(f!==null)ve=f.getViewport(se);else{let Be=u.getViewSubImage(d,se);ve=Be.viewport,kt===0&&(t.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(b))}let ne=V[kt];ne===void 0&&(ne=new Ze,ne.layers.enable(kt),ne.viewport=new jt,V[kt]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),kt===0&&(C.matrix.copy(ne.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ct===!0&&C.cameras.push(ne)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let kt=u.getDepthInformation(vt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<vt.length;kt++){let se=vt[kt].camera;if(se){let ve=m[se];ve||(ve=new ra,m[se]=ve);let ne=u.getCameraImage(se);ve.sourceTexture=ne}}}}for(let vt=0;vt<T.length;vt++){let Ct=S[vt],yt=T[vt];Ct!==null&&yt!==void 0&&yt.update(Ct,ht,l||o)}lt&&lt(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Ut=new hm;Ut.setAnimationLoop(dt),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}},OM=new Jt,ym=new Yt;ym.set(-1,0,0,0,1,0,0,0,1);function zM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,b=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ym),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,t,e,n){let s={},r={};function o(y,w){let b=w.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(g(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let w=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,v=b.length;S<v;S++){let E=b[S];if(Array.isArray(E))for(let I=0,D=E.length;I<D;I++)h(E[I],S,I,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,b,T){if(d(y,w,b,T)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let I=0;I<v.length;I++){let D=v[I],F=_(D,!0);u(D,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,T){let S=y.value,v=w+"_"+b;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let E=T[v],I=!1;for(let D=0;D<S.length;D++)f(S[D],E,D)===!0&&(I=!0);return I}return f(S,T,v)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let T=w[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,b=0,T=16;for(let v=0,E=w.length;v<E;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let D=0,F=I.length;D<F;D++){let V=I[D],C=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(w[v])||Array.isArray(V.value),O=b;for(let W=0,k=C.length;W<k;W++){let G=C[W],Y=_(G,P),lt=b%T,dt=lt%Y.boundary,Ut=lt+dt;b+=dt,Ut!==0&&T-Ut<Y.storage&&(b+=T-Ut),W===0&&(O=b),b+=Y.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((b-O)/Float32Array.BYTES_PER_ELEMENT),V.__offset=O}}let S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function _(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function VM(){return zi===null&&(zi=new wi(HM,16,16,Fs,on),zi.name="DFG_LUT",zi.minFilter=Je,zi.magFilter=Je,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var hh=class{constructor(t={}){let{canvas:e=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,p=new Set([Tl,El,Sl]),m=new Set([Wn,ti,uo,dr,Ml,wl]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,V=null,C=null,P=null,O=null;this._outputColorSpace=Jn;let $=0,W=0,k=null,G=-1,Y=null,lt=new jt,dt=new jt,Ut=null,j=new Xt(0),ht=0,vt=e.width,Ct=e.height,yt=1,Pt=null,de=null,kt=new jt(0,0,vt,Ct),se=new jt(0,0,vt,Ct),ve=!1,ne=new Is,Be=new Qc,Me=!1,Zt=!1,_e=new Jt,Qe=new B,ae=new jt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Un(){return k===null?yt:1}let X=n;function un(A,q){return e.getContext(A,q)}let Ee,Te,bt,we,N,U,M,x,R,H,z,Q,nt,Z,J,ot,at,L,it,ut,ft,gt,wt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),X===null){let q="webgl2";if(X=un(q,A),X===null)throw un(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(A){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Gt("WebGLRenderer: "+A.message),A}function zt(){Ee=new Q1(X),Ee.init(),ft=new UM(X,Ee),Te=new V1(X,Ee,t,ft),bt=new DM(X,Ee),Te.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),C=X.createFramebuffer(),P=X.createFramebuffer(),O=X.createFramebuffer(),we=new nb(X),N=new _M,U=new NM(X,Ee,bt,N,Te,ft,we),M=new j1(D),x=new e_(X),gt=new k1(X,x),R=new tb(X,x,we,gt),H=new sb(X,R,x,gt,we),L=new ib(X,Te,U),J=new G1(N),z=new vM(D,M,Ee,Te,gt,J),Q=new zM(D,N),nt=new bM,Z=new AM(Ee),at=new z1(D,M,bt,H,g,c),ot=new PM(D,H,Te),wt=new kM(X,we,Te,bt),it=new H1(X,Ee,we),ut=new eb(X,Ee,we),we.programs=z.programs,D.capabilities=Te,D.extensions=Ee,D.properties=N,D.renderLists=nt,D.shadowMap=ot,D.state=bt,D.info=we}_!==Wn&&(I=new ob(_,e.width,e.height,a,s,r));let pt=new Ud(D,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A===void 0||A===yt||(yt=A,this.setSize(vt,Ct,!1))},this.getSize=function(A){return A.set(vt,Ct)},this.setSize=function(A,q,rt=!0){if(pt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=A,Ct=q,e.width=Math.floor(A*yt),e.height=Math.floor(q*yt),rt===!0&&(e.style.width=A+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(vt*yt,Ct*yt).floor()},this.setDrawingBufferSize=function(A,q,rt){vt=A,Ct=q,yt=rt,e.width=Math.floor(A*rt),e.height=Math.floor(q*rt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(_===Wn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(lt)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,q,rt,tt){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,q,rt,tt),bt.viewport(lt.copy(kt).multiplyScalar(Un()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,q,rt,tt){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,q,rt,tt),bt.scissor(dt.copy(se).multiplyScalar(Un()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){bt.setScissorTest(ve=A)},this.setOpaqueSort=function(A){Pt=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,rt=!0){let tt=0;if(A){let et=!1;if(k!==null){let St=k.texture.format;et=p.has(St)}if(et){let St=k.texture.type,Dt=m.has(St),Et=at.getClearColor(),Rt=at.getClearAlpha(),Ht=Et.r,qt=Et.g,ce=Et.b;Dt?(y[0]=Ht,y[1]=qt,y[2]=ce,y[3]=Rt,X.clearBufferuiv(X.COLOR,0,y)):(w[0]=Ht,w[1]=qt,w[2]=ce,w[3]=Rt,X.clearBufferiv(X.COLOR,0,w))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),at.dispose(),nt.dispose(),Z.dispose(),U.dispose(),N.dispose(),M.dispose(),H.dispose(),R.dispose(),gt.dispose(),wt.dispose(),z.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",cp),pt.removeEventListener("sessionend",lp),Ys.stop()};function Qt(A){A.preventDefault(),Jo("WebGLRenderer: Context Lost."),F=!0}function Ft(){Jo("WebGLRenderer: Context Restored."),F=!1;let A=we.autoReset,q=ot.enabled,rt=ot.autoUpdate,tt=ot.needsUpdate,et=ot.type;zt(),we.autoReset=A,ot.enabled=q,ot.autoUpdate=rt,ot.needsUpdate=tt,ot.type=et}function Tt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){let q=A.target;q.removeEventListener("dispose",te),tn(q)}function tn(A){mi(A),N.remove(A)}function mi(A){let q=N.get(A).programs;q!==void 0&&(q.forEach(function(rt){z.releaseProgram(rt)}),(A.isShaderMaterial||A.isNodeMaterial)&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,rt,tt,et,St){q===null&&(q=bn);let Dt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Et=Fx(A,q,rt,tt,et);bt.setMaterial(tt,Dt);let Rt=rt.index,Ht=1;if(tt.wireframe===!0){if(Rt=R.getWireframeAttribute(rt),Rt===void 0)return;Ht=2}let qt=rt.drawRange,ce=rt.attributes.position,Bt=qt.start*Ht,re=(qt.start+qt.count)*Ht;St!==null&&(Bt=Math.max(Bt,St.start*Ht),re=Math.min(re,(St.start+St.count)*Ht)),Rt!==null?(Bt=Math.max(Bt,0),re=Math.min(re,Rt.count)):ce!=null&&(Bt=Math.max(Bt,0),re=Math.min(re,ce.count));let Ge=re-Bt;if(Ge<0||Ge===1/0)return;gt.setup(et,tt,Et,rt,Rt);let Ie,Ae=it;if(Rt!==null&&(Ie=x.get(Rt),Ae=ut,Ae.setIndex(Ie)),et.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*Un()),Ae.setMode(X.LINES)):Ae.setMode(X.TRIANGLES);else if(et.isLine){let Mn=tt.linewidth;Mn===void 0&&(Mn=1),bt.setLineWidth(Mn*Un()),et.isLineSegments?Ae.setMode(X.LINES):et.isLineLoop?Ae.setMode(X.LINE_LOOP):Ae.setMode(X.LINE_STRIP)}else et.isPoints?Ae.setMode(X.POINTS):et.isSprite&&Ae.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ae.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Mn=et._multiDrawStarts,Nt=et._multiDrawCounts,Bn=et._multiDrawCount,xe=Rt?x.get(Rt).bytesPerElement:1,$s=N.get(tt).currentProgram.getUniforms();for(let wn=0;wn<Bn;wn++)$s.setValue(X,"_gl_DrawID",wn),Ae.render(Mn[wn]/xe,Nt[wn])}else if(et.isInstancedMesh)Ae.renderInstances(Bt,Ge,et.count);else if(rt.isInstancedBufferGeometry){let Mn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Nt=Math.min(rt.instanceCount,Mn);Ae.renderInstances(Bt,Ge,Nt)}else Ae.render(Bt,Ge)};function ap(A,q,rt,tt){V!==null&&A.isNodeMaterial&&V.setObject(tt,A),Me===!0&&J.setState(A,rt,!1),A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Do(A,q,tt),A.side=Us,A.needsUpdate=!0,Do(A,q,tt),A.side=Ke):Do(A,q,tt)}this.compile=function(A,q,rt=null){rt===null&&(rt=A),V!==null&&V.renderStart(A,q,rt),S=Z.get(rt),S.init(q),E.push(S),rt.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),A!==rt&&A.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(S.pushLight(et),et.castShadow&&S.pushShadow(et))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Zt=this.localClippingEnabled,Me=J.init(this.clippingPlanes,Zt),Me===!0&&J.setGlobalState(this.clippingPlanes,q),V!==null&&ot.render(S.state.shadowsArray,rt,q);let tt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let St=et.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Et=St[Dt];ap(Et,rt,q,et),tt.add(Et)}else ap(St,rt,q,et),tt.add(St)}),S=E.pop(),V!==null&&V.renderEnd(),tt},this.compileAsync=function(A,q,rt=null){let tt=this.compile(A,q,rt);return new Promise(et=>{function St(){if(tt.forEach(function(Dt){let Rt=N.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&tt.delete(Dt)}),tt.size===0){et(A);return}setTimeout(St,10)}Ee.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let su=null;function Ux(A){su&&su(A)}function cp(){Ys.stop()}function lp(){Ys.start()}let Ys=new hm;Ys.setAnimationLoop(Ux),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(A){su=A,pt.setAnimationLoop(A),A===null?Ys.stop():Ys.start()},pt.addEventListener("sessionstart",cp),pt.addEventListener("sessionend",lp),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(A,q);let rt=pt.enabled===!0&&pt.isPresenting===!0,tt=I!==null&&(k===null||rt)&&I.begin(D,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,q,k),S=Z.get(A,E.length),S.init(q),S.state.textureUnits=U.getTextureUnits(),E.push(S),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Be.setFromArrayCamera(q):ne.setFromProjectionMatrix(_e,ai,q.reversedDepth),Zt=this.localClippingEnabled,Me=J.init(this.clippingPlanes,Zt),T=nt.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Dt=D.xr.getDepthSensingMesh();Dt!==null&&ru(Dt,q,-1/0,D.sortObjects)}ru(A,q,0,D.sortObjects),T.finish(),V!==null&&V.updateLights(S.state.lightsArray),D.sortObjects===!0&&T.sort(Pt,de),Ve=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ve&&at.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Me===!0&&J.beginShadows();let et=S.state.shadowsArray;if(ot.render(et,A,q),Me===!0&&J.endShadows(),(tt&&I.hasRenderPass())===!1){let Dt=T.opaque,Et=T.transmissive;if(S.setupLights(),q.isArrayCamera){let Rt=q.cameras;if(Et.length>0)for(let Ht=0,qt=Rt.length;Ht<qt;Ht++){let ce=Rt[Ht];up(Dt,Et,A,ce)}Ve&&at.render(A);for(let Ht=0,qt=Rt.length;Ht<qt;Ht++){let ce=Rt[Ht];hp(T,A,ce,ce.viewport)}}else Et.length>0&&up(Dt,Et,A,q),Ve&&at.render(A),hp(T,A,q)}k!==null&&W===0&&(U.updateMultisampleRenderTarget(k),U.updateRenderTargetMipmap(k)),tt&&I.end(D),A.isScene===!0&&A.onAfterRender(D,A,q),gt.resetDefaultState(),G=-1,Y=null,E.pop(),E.length>0?(S=E[E.length-1],U.setTextureUnits(S.state.textureUnits),Me===!0&&J.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,V!==null&&V.renderEnd()};function ru(A,q,rt,tt){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Dt=q.isArrayCamera?Be:ne;if(!A.frustumCulled||A.intersectsFrustum(Dt)){tt&&ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let Et=H.update(A),Rt=A.material;Rt.visible&&T.push(A,Et,Rt,rt,ae.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=q.isArrayCamera?Be:ne;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let Et=H.update(A),Rt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ae.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ae.copy(Et.boundingSphere.center)),ae.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Rt)){let Ht=Et.groups;for(let qt=0,ce=Ht.length;qt<ce;qt++){let Bt=Ht[qt],re=Rt[Bt.materialIndex];re&&re.visible&&T.push(A,Et,re,rt,ae.z,Bt,q)}}else Rt.visible&&T.push(A,Et,Rt,rt,ae.z,null,q)}}}let St=A.children;for(let Dt=0,Et=St.length;Dt<Et;Dt++)ru(St[Dt],q,rt,tt)}function hp(A,q,rt,tt){let{opaque:et,transmissive:St,transparent:Dt}=A;S.setupLightsView(rt),Me===!0&&J.setGlobalState(D.clippingPlanes,rt),tt&&bt.viewport(lt.copy(tt)),et.length>0&&lc(et,q,rt),St.length>0&&lc(St,q,rt),Dt.length>0&&lc(Dt,q,rt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function up(A,q,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let Bt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new We(1,1,{generateMipmaps:!0,type:Bt?on:Wn,minFilter:Gn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let St=S.state.transmissionRenderTarget[tt.id],Dt=tt.viewport||lt;St.setSize(Dt.z*D.transmissionResolutionScale,Dt.w*D.transmissionResolutionScale);let Et=D.getRenderTarget(),Rt=D.getActiveCubeFace(),Ht=D.getActiveMipmapLevel();D.setRenderTarget(St),D.getClearColor(j),ht=D.getClearAlpha(),ht<1&&D.setClearColor(16777215,.5),D.clear(),Ve&&at.render(rt);let qt=D.toneMapping;D.toneMapping=Fi;let ce=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),Me===!0&&J.setGlobalState(D.clippingPlanes,tt),lc(A,rt,tt),U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let re=0,Ge=q.length;re<Ge;re++){let Ie=q[re],{object:Ae,geometry:Mn,material:Nt,group:Bn}=Ie;if(Nt.side===Ke&&Ae.layers.test(tt.layers)){let xe=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,dp(Ae,rt,tt,Mn,Nt,Bn),Nt.side=xe,Nt.needsUpdate=!0,Bt=!0}}Bt===!0&&(U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St))}D.setRenderTarget(Et,Rt,Ht),D.setClearColor(j,ht),ce!==void 0&&(tt.viewport=ce),D.toneMapping=qt}function lc(A,q,rt){let tt=q.isScene===!0?q.overrideMaterial:null;for(let et=0,St=A.length;et<St;et++){let Dt=A[et],{object:Et,geometry:Rt,group:Ht}=Dt,qt=Dt.material;qt.allowOverride===!0&&tt!==null&&(qt=tt),Et.layers.test(rt.layers)&&dp(Et,q,rt,Rt,qt,Ht)}}function dp(A,q,rt,tt,et,St){V!==null&&et.isNodeMaterial&&V.setObject(A,et),A.onBeforeRender(D,q,rt,tt,et,St),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(D,q,rt,tt,A,St),et.transparent===!0&&et.side===Ke&&et.forceSinglePass===!1?(et.side=gn,et.needsUpdate=!0,D.renderBufferDirect(rt,q,tt,et,A,St),et.side=Us,et.needsUpdate=!0,D.renderBufferDirect(rt,q,tt,et,A,St),et.side=Ke):D.renderBufferDirect(rt,q,tt,et,A,St),A.onAfterRender(D,q,rt,tt,et,St)}function fp(A){let q=0;for(let rt of A)rt.texture!==null&&q++;return q}function Do(A,q,rt){q.isScene!==!0&&(q=bn);let tt=N.get(A),et=S.state.lights,St=S.state.shadowsArray,Dt=et.state.version,Et=z.getParameters(A,et.state,St,q,rt,S.state.lightProbeGridArray),Rt=z.getProgramCacheKey(Et),Ht=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=M.get(A.envMap||tt.environment,qt),tt.envMapRotation=tt.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",te),Ht=new Map,tt.programs=Ht,tt.programVariants=new Map);let ce=Ht.get(Rt);if(ce!==void 0){if(tt.currentProgram===ce&&tt.lightsStateVersion===Dt)return mp(A,Et),ce}else Et.uniforms=z.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,rt,Et),A.onBeforeCompile(Et,D),ce=z.acquireProgram(Et,Rt),Ht.set(Rt,ce),tt.uniforms=Et.uniforms;let Bt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=J.uniform),mp(A,Et),tt.needsLights=zx(A),tt.lightsStateVersion=Dt,tt.needsLights&&(Bt.ambientLightColor.value=et.state.ambient,Bt.sunLights.value=et.state.sun,Bt.sunLightShadows.value=et.state.sunShadow,Bt.directionalLights.value=et.state.directional,Bt.directionalLightShadows.value=et.state.directionalShadow,Bt.spotLights.value=et.state.spot,Bt.spotLightShadows.value=et.state.spotShadow,Bt.rectAreaLights.value=et.state.rectArea,Bt.ltc_1.value=et.state.rectAreaLTC1,Bt.ltc_2.value=et.state.rectAreaLTC2,Bt.pointLights.value=et.state.point,Bt.pointLightShadows.value=et.state.pointShadow,Bt.hemisphereLights.value=et.state.hemi,Bt.sunShadowMatrix.value=et.state.sunShadowMatrix,Bt.sunShadowCascade.value=et.state.sunShadowCascade,Bt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Bt.spotLightMatrix.value=et.state.spotLightMatrix,Bt.spotLightMap.value=et.state.spotLightMap,Bt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=fp(S.state.lightProbeGridArray),tt.currentProgram=ce,tt.uniformsList=null,ce}function Bx(A,q,rt,tt,et){let St=N.get(A),Dt=St.currentProgram.id+","+tt+","+et,Et=St.programVariants.get(Dt);return Et===void 0?(Et=Do(A,q,rt),St.programVariants.set(Dt,Et)):(St.currentProgram=Et,St.uniformsList=null,St.outputColorSpace=tt,St.toneMapping=et),Et}function pp(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=fo.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function mp(A,q){let rt=N.get(A);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Fx(A,q,rt,tt,et){q.isScene!==!0&&(q=bn),U.resetTextureUnits();let St=q.fog,Dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Et=k===null?D.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:le.workingColorSpace,Rt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Ht=M.get(tt.envMap||Dt,Rt),qt=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ce=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!rt.morphAttributes.position,re=!!rt.morphAttributes.normal,Ge=!!rt.morphAttributes.color,Ie=Fi;tt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ie=D.toneMapping);let Ae=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Mn=Ae!==void 0?Ae.length:0,Nt=N.get(tt),Bn=S.state.lights;if(Me===!0&&(Zt===!0||A!==Y)){let De=A===Y&&tt.id===G;J.setState(tt,A,De)}let xe=!1,$s=!1;tt.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Bn.state.version||et.isBatchedMesh&&Nt.batching===!1||!et.isBatchedMesh&&Nt.batching===!0||et.isBatchedMesh&&Nt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Nt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Nt.instancing===!1||!et.isInstancedMesh&&Nt.instancing===!0||et.isSkinnedMesh&&Nt.skinning===!1||!et.isSkinnedMesh&&Nt.skinning===!0||et.isInstancedMesh&&Nt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Nt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Nt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Nt.instancingMorph===!1&&et.morphTexture!==null||Nt.envMap!==Ht||tt.fog===!0&&Nt.fog!==St||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==J.numPlanes||Nt.numIntersection!==J.numIntersection)||Nt.vertexAlphas!==qt||Nt.vertexTangents!==ce||Nt.morphTargets!==Bt||Nt.morphNormals!==re||Nt.morphColors!==Ge||Nt.morphTargetsCount!==Mn||Nt.numLightProbeGrids!==fp(S.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==Et||Nt.toneMapping!==Ie)&&($s=!0):(xe=!0,Nt.__version=tt.version);let wn=Nt.currentProgram;(xe===!0||$s===!0)&&(wn=$s===!0?Bx(tt,q,et,Et,Ie):Do(tt,q,et),V&&tt.isNodeMaterial&&V.onUpdateProgram(tt,wn,Nt));let hc=!1,Ss=!1,Zs=!1,fe=wn.getUniforms(),dn=Nt.uniforms;if(bt.useProgram(wn.program)&&(hc=!0,Ss=!0,Zs=!0),tt.id!==G&&(G=tt.id,Ss=!0),hc||Y!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(X,"projectionMatrix",A.projectionMatrix),fe.setValue(X,"viewMatrix",A.matrixWorldInverse);let sn=fe.map.cameraPosition;sn!==void 0&&sn.setValue(X,Qe.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&fe.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&fe.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Ss=!0,Zs=!0)}if(Nt.needsLights&&(Bn.state.sunShadowMap.length>0&&fe.setValue(X,"sunShadowMap",Bn.state.sunShadowMap,U),Bn.state.directionalShadowMap.length>0&&fe.setValue(X,"directionalShadowMap",Bn.state.directionalShadowMap,U),Bn.state.spotShadowMap.length>0&&fe.setValue(X,"spotShadowMap",Bn.state.spotShadowMap,U),Bn.state.pointShadowMap.length>0&&fe.setValue(X,"pointShadowMap",Bn.state.pointShadowMap,U)),et.isSkinnedMesh){fe.setOptional(X,et,"bindMatrix"),fe.setOptional(X,et,"bindMatrixInverse");let De=et.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),fe.setValue(X,"boneTexture",De.boneTexture,U))}et.isBatchedMesh&&(fe.setOptional(X,et,"batchingTexture"),fe.setValue(X,"batchingTexture",et._matricesTexture,U),fe.setOptional(X,et,"batchingIdTexture"),fe.setValue(X,"batchingIdTexture",et._indirectTexture,U),fe.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&fe.setValue(X,"batchingColorTexture",et._colorsTexture,U));let gi=rt.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&L.update(et,rt,wn),(Ss||Nt.receiveShadow!==et.receiveShadow)&&(Nt.receiveShadow=et.receiveShadow,fe.setValue(X,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(dn.envMapIntensity.value=q.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=VM()),Ss){if(fe.setValue(X,"toneMappingExposure",D.toneMappingExposure),Nt.needsLights&&Ox(dn,Zs),St&&tt.fog===!0&&Q.refreshFogUniforms(dn,St),Q.refreshMaterialUniforms(dn,tt,yt,Ct,S.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let De=b,sn=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(De.textures[sn]=Ci.texture,De.min[sn]=Ci.boundingBox.min,De.max[sn]=Ci.boundingBox.max,De.resolution[sn]=Ci.resolution,De.intensity[sn]=Ci.intensity,sn++);for(let Ci in De)De[Ci].length=sn;dn.probesSH.value=De.textures,dn.probesMin.value=De.min,dn.probesMax.value=De.max,dn.probesResolution.value=De.resolution,dn.probesIntensity.value=De.intensity}fo.upload(X,pp(Nt),dn,U)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(fo.upload(X,pp(Nt),dn,U),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&fe.setValue(X,"center",et.center),fe.setValue(X,"modelViewMatrix",et.modelViewMatrix),fe.setValue(X,"normalMatrix",et.normalMatrix),fe.setValue(X,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let De=tt.uniformsGroups;for(let sn=0,Ci=De.length;sn<Ci;sn++){let xp=De[sn];wt.update(xp,wn),wt.bind(xp,wn)}}return wn}function Ox(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function zx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,q,rt){let tt=N.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),N.get(A.texture).__webglTexture=q,N.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let rt=N.get(A);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,rt=0){k=A,$=q,W=rt;let tt=null,et=!1,St=!1;if(A){let Et=N.get(A);if(Et.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(X.FRAMEBUFFER,Et.__webglFramebuffer),lt.copy(A.viewport),dt.copy(A.scissor),Ut=A.scissorTest,bt.viewport(lt),bt.scissor(dt),bt.setScissorTest(Ut),G=-1;return}else if(Et.__webglFramebuffer===void 0)U.setupRenderTarget(A);else if(Et.__hasExternalTextures)U.rebindTextures(A,N.get(A.texture).__webglTexture,N.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qt=A.depthTexture;if(Et.__boundDepthTexture!==qt){if(qt!==null&&N.has(qt)&&(A.width!==qt.image.width||A.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(St=!0);let Ht=N.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[q])?tt=Ht[q][rt]:tt=Ht[q],et=!0):A.samples>0&&U.useMultisampledRTT(A)===!1?tt=N.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[rt]:tt=Ht,lt.copy(A.viewport),dt.copy(A.scissor),Ut=A.scissorTest}else lt.copy(kt).multiplyScalar(yt).round(),dt.copy(se).multiplyScalar(yt).round(),Ut=ve;if(rt!==0&&(tt=C),bt.bindFramebuffer(X.FRAMEBUFFER,tt)&&bt.drawBuffers(A,tt),bt.viewport(lt),bt.scissor(dt),bt.setScissorTest(Ut),et){let Et=N.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et.__webglTexture,rt)}else if(St){let Et=q;for(let Rt=0;Rt<A.textures.length;Rt++){let Ht=N.get(A.textures[Rt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Rt,Ht.__webglTexture,rt,Et)}}else if(A!==null&&rt!==0){let Et=N.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Et.__webglTexture,rt)}G=-1};function gp(A){let q=N.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=Te.textureFormatReadable(A.format),q.__typeReadable=Te.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,rt,tt,et,St,Dt,Et=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ht=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Rt);try{let qt=A.textures[Et],ce=qt.format,Bt=qt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et);let re=gp(qt);if(re.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-tt&&rt>=0&&rt<=A.height-et&&X.readPixels(q,rt,tt,et,ft.convert(ce),ft.convert(Bt),St)}finally{bt.bindFramebuffer(X.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,q,rt,tt,et,St,Dt,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(q>=0&&q<=A.width-tt&&rt>=0&&rt<=A.height-et){let Ht=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Rt);let qt=A.textures[Et],ce=qt.format,Bt=qt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et);let re=gp(qt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ge),X.bufferData(X.PIXEL_PACK_BUFFER,St.byteLength,X.STREAM_READ),X.readPixels(q,rt,tt,et,ft.convert(ce),ft.convert(Bt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(X.READ_FRAMEBUFFER,Ht);let Ie=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await F0(X,Ie,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ge),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,St),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ge),X.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,rt=0){let tt=Math.pow(2,-rt),et=Math.floor(A.image.width*tt),St=Math.floor(A.image.height*tt),Dt=q!==null?q.x:0,Et=q!==null?q.y:0;U.setTexture2D(A,0),bt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,rt,0,0,Dt,Et,et,St),bt.unbindTexture()},this.copyTextureToTexture=function(A,q,rt=null,tt=null,et=0,St=0){let Dt,Et,Rt,Ht,qt,ce,Bt,re,Ge,Ie=A.isCompressedTexture?A.mipmaps[St]:A.image;if(rt!==null)Dt=rt.max.x-rt.min.x,Et=rt.max.y-rt.min.y,Rt=rt.isBox3?rt.max.z-rt.min.z:1,Ht=rt.min.x,qt=rt.min.y,ce=rt.isBox3?rt.min.z:0;else{let fe=Math.pow(2,-et);Dt=Math.floor(A.width*fe),Et=Math.floor(A.height*fe),A.isDataArrayTexture?Rt=Ie.depth:A.isData3DTexture?Rt=Math.floor(Ie.depth*fe):Rt=1,Ht=0,qt=0,ce=0}tt!==null?(Bt=tt.x,re=tt.y,Ge=tt.z):(Bt=0,re=0,Ge=0);let Ae=ft.convert(q.format),Mn=ft.convert(q.type),Nt;q.isData3DTexture?(U.setTexture3D(q,0),Nt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(U.setTexture2DArray(q,0),Nt=X.TEXTURE_2D_ARRAY):(U.setTexture2D(q,0),Nt=X.TEXTURE_2D),bt.activeTexture(X.TEXTURE0),bt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),bt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),bt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Bn=bt.getParameter(X.UNPACK_ROW_LENGTH),xe=bt.getParameter(X.UNPACK_IMAGE_HEIGHT),$s=bt.getParameter(X.UNPACK_SKIP_PIXELS),wn=bt.getParameter(X.UNPACK_SKIP_ROWS),hc=bt.getParameter(X.UNPACK_SKIP_IMAGES);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Ie.width),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ie.height),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ht),bt.pixelStorei(X.UNPACK_SKIP_ROWS,qt),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,ce);let Ss=A.isDataArrayTexture||A.isData3DTexture,Zs=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let fe=N.get(A),dn=N.get(q),gi=N.get(fe.__renderTarget),De=N.get(dn.__renderTarget);bt.bindFramebuffer(X.READ_FRAMEBUFFER,gi.__webglFramebuffer),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let sn=0;sn<Rt;sn++)Ss&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,N.get(A).__webglTexture,et,ce+sn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,N.get(q).__webglTexture,St,Ge+sn)),X.blitFramebuffer(Ht,qt,Ht+Dt,qt+Et,Bt,re,Bt+Dt,re+Et,X.DEPTH_BUFFER_BIT,X.NEAREST);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||N.has(A)){let fe=N.get(A),dn=N.get(q);bt.bindFramebuffer(X.READ_FRAMEBUFFER,P),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let gi=0;gi<Rt;gi++)Ss?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,fe.__webglTexture,et,ce+gi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,fe.__webglTexture,et),Zs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dn.__webglTexture,St,Ge+gi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,dn.__webglTexture,St),et!==0?X.blitFramebuffer(Ht,qt,Ht+Dt,qt+Et,Bt,re,Bt+Dt,re+Et,X.COLOR_BUFFER_BIT,X.NEAREST):Zs?X.copyTexSubImage3D(Nt,St,Bt,re,Ge+gi,Ht,qt,Dt,Et):X.copyTexSubImage2D(Nt,St,Bt,re,Ht,qt,Dt,Et);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Zs?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Nt,St,Bt,re,Ge,Dt,Et,Rt,Ae,Mn,Ie.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Nt,St,Bt,re,Ge,Ie.width,Ie.height,Rt,Ae,Ie.data):X.texSubImage3D(Nt,St,Bt,re,Ge,Dt,Et,Rt,Ae,Mn,Ie):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,St,Bt,re,Dt,Et,Ae,Mn,Ie.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,St,Bt,re,Ie.width,Ie.height,Ae,Ie.data):X.texSubImage2D(X.TEXTURE_2D,St,Bt,re,Dt,Et,Ae,Mn,Ie);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Bn),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,xe),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,$s),bt.pixelStorei(X.UNPACK_SKIP_ROWS,wn),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,hc),St===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Nt),bt.unbindTexture()},this.initRenderTarget=function(A){N.get(A).__webglFramebuffer===void 0&&U.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?U.setTextureCube(A,0):A.isData3DTexture?U.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?U.setTexture2DArray(A,0):U.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){$=0,W=0,k=null,bt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Re=matchMedia("(prefers-reduced-motion: reduce)").matches,Ue=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Oe=(i,t,e)=>i+(t-i)*e,xn=i=>(i=Ue(i))*i*(3-2*i),qe=i=>(i=Ue(i))*i*i*(i*(i*6-15)+10),fh=i=>1-(1-Ue(i))**3,bm=(i,t=1.5)=>1+(t+1)*(Ue(i)-1)**3+t*(Ue(i)-1)**2,pr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function GM(){Bd>=3||(location.replace(`#gently-${Bd+1}`),location.reload())}function Mm({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Bd),o=[],a=!1,c,l=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(y,w=()=>{}){return new Promise(b=>o.push({t:0,seconds:y,fn:w,done:b}))},wait:y=>d.during(y),until(y,w=1/0){return new Promise(b=>o.push({t:0,seconds:w,test:y,done:b}))},async run(y,w=1/30){for(let b=0;b<y;b+=w){_(w);for(let T=0;T<4;T++)await null}t(w)},sharpen(y=2){a=!0,r=y,f()},async start(y){f(),addEventListener("resize",f),addEventListener("webglcontextlost",GM,{capture:!0});for(let w of["pointerdown","pointermove","keydown","wheel"])addEventListener(w,b=>(w!=="pointermove"||b.buttons||b.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});y&&await g(y),requestAnimationFrame(m)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}async function g(y){let{render:w,debug:b}=y;b.checkShaderErrors=!1,y.render=(S,v)=>y.compile(S,v);try{t(0)}finally{y.render=w,y.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!y.info.programs.every(S=>S.isReady());)await new Promise(S=>setTimeout(S,30))}function _(y){d.time+=y,d.idle+=y;let w=o;o=[];for(let b of w){if(b.t+=y,b.test){let T=!!b.test();T||b.t>=b.seconds?b.done(T):o.push(b);continue}b.fn(b.seconds>0?Ue(b.t/b.seconds):1,b.t),b.t>=b.seconds?b.done():o.push(b)}i(y,d.time)}function p(y){if(a||y>.4||(h+=y,l.push(y)<30&&(l.length<9||h<.8)))return;let w=l.sort((b,T)=>b-T)[l.length>>1];l=[],h=0,u&&w>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):w>.026&&r>s?(u={ratio:r,usual:w},r=Math.max(s,r*Ue(Math.sqrt(.018/w),.5,.85)),f()):u=void 0}function m(y){let w=c===void 0?0:(y-c)/1e3;c=y,w>0&&p(w);let b=Math.ceil(Math.min(.4,w)/.05)||1;for(let T=0;T<b;T++)_(Math.min(.4,w)/b);t(Math.min(.05,w)),requestAnimationFrame(m)}return d}var Pa=Object.assign(document.createElement("div"),{id:"together-night"}),ph=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Pa,ph);var Hi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Fd=document.querySelector("#together-wait");function WM(){let i=Fd;Fd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var fs={...Hi(),light:0,turn:0};function Vi(i){fs={...fs,...i},ph.style.transform=`translate(${fs.x}px, ${fs.y}px) rotate(${fs.turn}rad) scale(${Math.max(1e-4,fs.size/86)})`,ph.style.opacity=fs.light,ph.style.visibility=fs.light>.003?"visible":"hidden",Fd&&fs.light>.97&&WM()}Vi({});var wm=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:Oe(i.x,t.x,e)+s*(t.y-i.y)*.35,y:Oe(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function Sm(i,{to:t=Hi,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>Vi({...Hi(),light:a,turn:0,size:Hi().size*Oe(.86,1,qe(a))})),await i.during(e,a=>Vi({...Hi(),light:1,size:Hi().size*(1+Math.sin(a*Math.PI)*(Re?0:.05))})),await i.during(Re?.9:n,a=>{let c=qe(a);Vi({...wm(Hi(),o(),Re?a<.5?0:1:c,s),light:Re?Math.abs(a*2-1):1,turn:Re?0:c*Math.PI*.5}),Pa.style.opacity=1-qe(Ue((a-.25)/.75))}),Pa.style.opacity=0,r||await i.during(.5,a=>Vi({...o(),light:1-a}))}async function Em(i,{from:t=Hi,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>Vi({...s,light:qe(r),turn:0})),await i.during(Re?1:e,r=>{let o=qe(r);Vi({...wm(s,Hi(),Re?r<.5?0:1:o,n),light:Re?Math.abs(r*2-1):1,turn:Re?0:o*Math.PI*.5}),Pa.style.opacity=qe(Ue(r/.8))}),Vi({...Hi(),light:1,turn:0}),Pa.style.opacity=1}var Tm=[62,69,71,66],qM=[67,69,64,62],kd=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],XM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ps=i=>440*2**((i-69)/12),YM=1.8,[zd,$M]=[1.15,.72],Lt,Na,Rm,gh,Ba,Fa,mr,Ua=!1,Cm=[],ui={chord:"alone",loud:0,open:500},Od=new Map,Le=(i,t)=>{let e=new GainNode(Lt,{gain:i});return t&&e.connect(t),e};function ZM(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(Lt,{curve:t});return e.connect(i),Le(.5,e)}function JM(){Lt=new AudioContext({latencyHint:"interactive"}),Na=Le(Ua?0:1,ZM(Lt.destination));let i=new DynamicsCompressorNode(Lt,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(Na),Rm=Le(YM,i),gh=Le(zd,Na);let t=new DynamicsCompressorNode(Lt,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});t.connect(gh),Ba=Le(1,t);let e=Math.floor(Lt.sampleRate*4.6),n=Lt.createBuffer(2,e,Lt.sampleRate);mr=Lt.createBuffer(1,Lt.sampleRate*3,Lt.sampleRate);let s=mr.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let c=n.getChannelData(a),l=0;for(let h=0;h<e;h++){let u=h/Lt.sampleRate;u<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-u*1.5)),c[h]=l*Math.exp(-u*1.35)*(1-h/e))}}let r=new ConvolverNode(Lt,{buffer:n});Fa=Le(1,r),r.connect(Le(.9,t));for(let a=0;a<7;a++){let c=Le(0,Ba);c.connect(Le(.6,Fa));let l=new BiquadFilterNode(Lt,{type:"lowpass",frequency:500,Q:.3});l.connect(c);let h=[-6,5].map((u,d)=>{let f=new OscillatorNode(Lt,{type:d?"triangle":"sawtooth",frequency:110,detune:u});return f.connect(Le(d?.9:.42,l)),f.start(),f});Cm.push({loud:c,filter:l,tones:h})}let o=new AudioBufferSourceNode(Lt,{buffer:mr,loop:!0});o.connect(new BiquadFilterNode(Lt,{type:"lowpass",frequency:650,Q:.2})).connect(Le(.14,Na)),o.start(),mh(.05)}function mh(i){if(!Lt)return;let t=Array.isArray(ui.chord)?ui.chord:XM[ui.chord];Cm.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:ui.loud*.055/(1+n*.28),Lt.currentTime,i),e.filter.frequency.setTargetAtTime(ui.open,Lt.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(ps(s),Lt.currentTime,.35)})}function KM(i,t){let e=`${i}:${t}`;if(Od.has(e))return Od.get(e);let n=Lt.sampleRate,s=Math.round(n/ps(i)),r=Lt.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let c=0;c<s;c++)o[c]=a+=(Math.random()*2-1-a)*(1-t);for(let c=s;c<o.length;c++)o[c]=(o[c-s]*.5+o[c-s+1>=0?c-s+1:0]*.5)*.9965;return Od.set(e,r),r}var Am={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},jM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},QM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Da(i,t,e,n){let s=Le(t),r=new StereoPannerNode(Lt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(Ba),r.connect(Le(n,Fa)),s}var Ot={wake(){Lt||JM(),Lt.state!=="running"&&!document.hidden&&Lt.resume()},get isAwake(){return!!Lt&&Lt.state==="running"},get inside(){return Lt?{audio:Lt,out:Rm,dry:Ba,hall:Fa,noise:mr,gain:Le}:void 0},toggle(){return Ua=!Ua,Na?.gain.setTargetAtTime(Ua?0:1,Lt.currentTime,.08),!Ua},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){ui={chord:i,loud:t,open:e},mh(n)},duck(i=0){if(!gh)return;let{gain:t}=gh;t.cancelAndHoldAtTime?.(Lt.currentTime)??t.cancelScheduledValues(Lt.currentTime),i>0&&t.setTargetAtTime(zd*$M,Lt.currentTime,.3),t.setTargetAtTime(zd,Lt.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){ui={...ui,loud:ui.loud*.45},mh(i)},rest(){ui={...ui,loud:ui.loud*.35},mh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Lt||Lt.state!=="running")return;let c=Lt.currentTime+s;if(i in Am){let{partials:l,attack:h}=Am[i],u=Da(c,e,n,o);for(let[d,f,g]of l){let _=ps(t)*d;if(_>15e3)continue;let p=new OscillatorNode(Lt,{frequency:_}),m=Le(0,u),y=g*Math.min(1.4,(440/ps(t))**.35);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(f,c+h),m.gain.exponentialRampToValueAtTime(1e-4,c+h+y),p.connect(m),p.start(c),p.stop(c+h+y+.05)}}else if(i==="pluck"||i==="paper"){let l=Da(c,e*1.5,n,o),h=new AudioBufferSourceNode(Lt,{buffer:KM(t,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:jM[i],_=Da(c,e*(l?1.4:1),n,o),p=Le(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+d),p.gain.setValueAtTime(1,c+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let m=new BiquadFilterNode(Lt,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[w,b,T]of QM[a])m.connect(new BiquadFilterNode(Lt,{type:"bandpass",frequency:w,Q:T})).connect(Le(b,p));else m.connect(p);p.connect(_);let y=c+r+1.4;for(let[w,b,T]of h){let S=new OscillatorNode(Lt,{type:w,frequency:ps(t)*b});if(S.connect(Le(T,m)),f){let v=new OscillatorNode(Lt,{frequency:f}),E=Le(0,S.detune);E.gain.setValueAtTime(0,c),E.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),v.connect(E),v.start(c),v.stop(y)}S.start(c),S.stop(y)}if(g){let w=new AudioBufferSourceNode(Lt,{buffer:mr,loop:!0});w.connect(new BiquadFilterNode(Lt,{type:"bandpass",frequency:ps(t)*2,Q:4})).connect(Le(g,p)),w.start(c),w.stop(y)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let c=n?[...Tm,...qM]:Tm,l=c.map((h,u)=>u*t+(u>=4?t*.5:0));return c.forEach((h,u)=>Ot.note(i,h+s,{loud:e,pan:o,wet:a,late:r+l[u],long:u%4===3?t*2.2:t*1.05})),r+l.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:c="bandpass",wet:l=.35}={}){if(!Lt||Lt.state!=="running")return;let h=Lt.currentTime+r,u=Le(0,Da(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+e);let d=new BiquadFilterNode(Lt,{type:c,frequency:i,Q:o});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(t,h+a+e);let f=new AudioBufferSourceNode(Lt,{buffer:mr,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!Lt||Lt.state!=="running")return;let s=Lt.currentTime+n,r=Le(0,Da(s,Re?t*.5:t,0,.3)),o=new OscillatorNode(Lt,{frequency:ps(i)*2.4});o.frequency.setValueAtTime(ps(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(ps(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},c,l=()=>{if(c||!Lt)return;let h=new StereoPannerNode(Lt,{pan:o});h.connect(Ba),h.connect(Le(r,Fa));let u=Le(0,h),d=new BiquadFilterNode(Lt,{type:n,frequency:i,Q:e}),f=new AudioBufferSourceNode(Lt,{buffer:mr,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let g=new OscillatorNode(Lt,{frequency:s}),_=Le(1,h);u.disconnect(),u.connect(_),g.connect(Le(.45,_.gain)),g.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){a={...a,...h},l(),c&&(c.level.gain.setTargetAtTime(a.loud,Lt.currentTime,u),c.filter.frequency.setTargetAtTime(a.frequency,Lt.currentTime,u),c.side.pan.setTargetAtTime(a.pan,Lt.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Ot.wake(),{capture:!0});Ot.wake();document.addEventListener("visibilitychange",()=>Lt&&void(document.hidden?Lt.suspend():Lt.resume()));function Im(i,t,e,n){let s=new Map,r,o=0,a=(u,d)=>{let f=`voice/${u}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let g=await fetch(f);if(!g.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await g.arrayBuffer())})().catch(g=>console.warn(g.message))),s.get(f)},c=()=>{r?.stop(),r=void 0};async function l(u){let d=++o;c();let f=await a(e.language,u);if(d!==o||!f||!t.isAwake)return;let{audio:g,out:_,gain:p}=t.inside;r=new AudioBufferSourceNode(g,{buffer:f}),r.connect(p(.55,_)),r.start(),t.duck(f.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(d=>{a(e.language,d)}),async tell(u,{at:d,rest:f=.25,fill:g,isShown:_=!0}={}){let p=n[e.language]?.[u];if(!p)throw new Error(`Nobody has spoken the line ${u}`);l(u),await(_?e.say(u,{seconds:p+f,at:d,fill:g}):i.wait(p+f))},steps(u,d){h.hidden=!1,h.replaceChildren(...u.map((f,g)=>{let _=Object.assign(document.createElement("li"),{textContent:e.of(f)});return g+1===d?_.setAttribute("aria-current","step"):g+1<d&&(_.className="done"),_})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,c(),t.duck()}}}var Lm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},gr=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function Pm(i,t,e,n=()=>{}){let s=gr("p","together-line");s.setAttribute("aria-live","polite");let r=gr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Lm.en,...e.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},d=setInterval(()=>{!t.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),h=t.toggle(),u()};function f(_){let[p]=_.map(m=>m.slice(0,2).toLowerCase()).filter(m=>e[m]);o=p??"en",a={...Lm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",c&&(s.textContent=typeof a[c]=="function"?a[c](g.fill):a[c]),u(),n(o,a)}let g={fill:{},get language(){return o},of:_=>a[_],async say(_,{seconds:p,at:m="low",fill:y={}}={}){let w=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),w!==l))return;if(!(_ in a))throw new Error(`No line is called ${_}`);c=_,g.fill=y;let b=typeof a[_]=="function"?a[_](y):a[_];s.dataset.at=m,s.textContent=b,s.classList.add("shown");let T=p??Math.max(3.2,1.6+b.length*.062);T!==1/0&&(await i.wait(T),w===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:_,again:p=()=>location.reload()}={}){g.hush(),t.rest?.(),await Em(i,{from:_});let m=gr("div","together-end"),y=gr("button","together-ask",{type:"button",textContent:a.truth}),w=gr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),b=gr("dialog","together-truth"),T=gr("button","together-back",{type:"button",textContent:a.back}),S=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});b.append(S,...a.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),T),b.setAttribute("aria-label",a.truth),m.append(y,w),document.body.append(m,b),requestAnimationFrame(()=>m.classList.add("shown"));let v=!0;y.onclick=()=>{v=!1,b.showModal(),S.focus({preventScroll:!0}),b.scrollTop=0},T.onclick=()=>b.close(),b.oncancel=E=>E.stopPropagation(),b.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),b.close())),b.onclose=()=>v=!0,w.onclick=p,await i.wait(6.5),await i.until(()=>v),g.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),w.hidden=!1}};for(let _ of Object.values(e))_.truth_??=_.truth,delete _.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),g}var tw=[-1,1,-2,2,-3,3,-4,4,-5,5],Dm=[.32,.03,.01,0,0,0,0,0,0,0],ew=[.8,.24,.17,.07,.07,.035,.03,.018,.016,.012],Nm=(i,t)=>t?Nm(t,i%t):i;function xh(i){let t=5+i[0]%4;return[0,32].map((e,n)=>{let s=i.subarray(e,e+32),r=u=>s[u]/255,o=2+s[31]%3;for(;Nm(t,o)>1;)o++;let a=r(30)*Math.PI*2/t,c=[[1,0,o,0]];tw.forEach((u,d)=>{let f=Dm[d]+(ew[d]-Dm[d])*r(d*3),g=(s[d*3+1]*256+s[d*3+2])/65536*Math.PI*2;c.push([Math.cos(g)*f,Math.sin(g)*f,o+u*t,0])});let l=0;for(let u=0;u<720;u++)l=Math.max(l,Math.hypot(...Um(c,u/720*Math.PI*2)));let h=(n?.7:1)/l;return c.map(([u,d,f])=>[(u*Math.cos(a)-d*Math.sin(a))*h,(u*Math.sin(a)+d*Math.cos(a))*h,f,0])})}function Um(i,t){let[e,n]=[0,0];for(let[s,r,o]of i){let[a,c]=[Math.cos(o*t),Math.sin(o*t)];e+=s*a-r*c,n+=s*c+r*a}return[e,n]}function Bm(i,t,e,n,s,r,o){t.forEach((a,c)=>{i.beginPath();for(let l=0;l<=900;l++){let[h,u]=Um(a,l/900*Math.PI*2);i.lineTo(e+h*s,n-u*s)}i.closePath(),i.strokeStyle=r[c],i.lineWidth=o,i.lineJoin="round",i.stroke()})}var Rh={};Hx(Rh,{CLIP:()=>Cn,GLSL:()=>ln,LIGHTS:()=>xr,aim:()=>Ah,air:()=>Vm,camera:()=>pn,canvas:()=>zm,dice:()=>ms,draw:()=>jd,focus:()=>Gd,print:()=>Ha,renderer:()=>Pe,resize:()=>Kd,scene:()=>vn,shift:()=>Wd,touchWater:()=>aw,world:()=>Xe});var vh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nw=new as(-1,1,1,-1,0,1),Hd=class extends Se{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},iw=new Hd,_h=class{constructor(t){this._mesh=new $t(iw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class i extends vh{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new We(r,o,{type:on,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new We(r,o,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Fm;this.highPassUniforms=Ra.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ra.clone(yh.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:yh.vertexShader,fragmentShader:yh.fragmentShader,premultipliedAlpha:!0,blending:ls,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xt,this._oldClearAlpha=1,this._basic=new Mi,this._fsQuad=new _h(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new pe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};go.BlurDirectionX=new xt(1,0);go.BlurDirectionY=new xt(0,1);var zm=document.querySelector("#water"),Pe=new hh({canvas:zm,powerPreference:"high-performance",antialias:!1});Pe.outputColorSpace=er;Pe.autoClear=!1;Pe.setClearColor(0,1);var vn=new nr,pn=new Ze(34,1,.08,1500),zn=new Ze(34,1,.08,1500),ms=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sw=(i,t)=>{let e=new wi(i,t,t);return e.wrapS=e.wrapT=ns,e.magFilter=Je,e.minFilter=Gn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e},rw=(()=>{let t=ms(7),e=[0,1,2].map(()=>{let r=new Float32Array(65536);for(let c=6,l=1;c<=96;c*=2,l*=.5){let h=Float32Array.from({length:c*c},t);for(let u=0;u<256;u++)for(let d=0;d<256;d++){let[f,g]=[d/256*c,u/256*c],[_,p]=[Math.floor(f),Math.floor(g)],[m,y]=[f-_,g-p].map(b=>b*b*b*(b*(b*6-15)+10)),w=(b,T)=>h[T%c*c+b%c];r[u*256+d]+=l*((w(_,p)*(1-m)+w(_+1,p)*m)*(1-y)+(w(_,p+1)*(1-m)+w(_+1,p+1)*m)*y)}}let[o,a]=r.reduce(([c,l],h)=>[Math.min(c,h),Math.max(l,h)],[9,-9]);return r.map(c=>(c-o)/(a-o))}),n=new Uint8Array(256*256*4),s=e[2];for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=r*256+o,c=s[r*256+(o+1)%256]-s[r*256+(o+256-1)%256],l=s[(r+1)%256*256+o]-s[(r+256-1)%256*256+o];n.set([e[0][a]*255,e[1][a]*255,128+Aa.clamp(c*9,-1,1)*127,128+Aa.clamp(l*9,-1,1)*127],a*4)}return sw(n,256)})(),xr=5,Mh=8,Xe={time:{value:0},noise:{value:rw},dusk:{value:1},lightAt:{value:Array.from({length:xr},()=>new B(0,-90,0))},lightIs:{value:Array.from({length:xr},()=>new B)},many:{value:0},isUnder:{value:0}},ln=`
uniform float time, dusk, many, isUnder;
uniform sampler2D noise;
uniform vec3 lightAt[${xr}], lightIs[${xr}];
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
  for (int i = 0; i < ${xr}; i++) {
    vec3 v = lightAt[i] - p; float d = dot(v, v);
    c += lightIs[i] * (.12 + .88 * max(dot(n, v / sqrt(d + .001)), 0.)) / (.25 + d);
  }
  return c;
}`,Cn="if (isUnder > .5 && at_.y < -.002) discard;",qd=new $t(new rr(1200,48,32),new pe({side:gn,depthWrite:!1,uniforms:Xe,vertexShader:"varying vec3 to_; void main(){ to_ = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 to_;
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
}`}));qd.frustumCulled=!1;qd.renderOrder=-10;vn.add(qd);var Xd=new We(4,4,{type:on}),km=Array.from({length:Mh},()=>new jt(0,0,-99,0)),ow=0;function aw(i,t,e=1){km[ow++%Mh].set(i,t,Xe.time.value,e)}var Hm=new Jt,wh=new $t(new oa(690,96).rotateX(-Math.PI/2),new pe({uniforms:{...Xe,picture:{value:Xd.texture},mirrored:{value:Hm},rings:{value:km}},vertexShader:"varying vec3 at_; varying vec4 in_; uniform mat4 mirrored; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; in_ = mirrored * vec4(at_, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_; varying vec4 in_;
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
}`}));wh.renderOrder=-5;vn.add(wh);var Vd=new $t(new rs(2,2));Vd.frustumCulled=!1;var cw=new as(-1,1,1,-1,0,1),lw="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",Yd=i=>new We(4,4,{type:on,...i}),za=Yd({samples:4,depthTexture:new Si(4,4,ti)}),Eh=Yd({depthBuffer:!1}),[$d,Zd,Sh]=[0,1,2].map(()=>Yd({depthBuffer:!1})),ka=(i,t)=>new pe({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:lw,fragmentShader:t}),Vm={thick:{value:1}},Om=ka({...Xe,...Vm,picture:{value:za.texture},depth:{value:za.depthTexture},back:{value:new Jt}},`varying vec2 uv_;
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
  for (int i = 0; i < ${xr}; i++) {
    vec3 v = lightAt[i] - cameraPosition; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .10));
    c += lightIs[i] * ((atan((far - b) / q) + atan(b / q)) / q) * .0030 * thick;
  }
  gl_FragColor = vec4(c, 1.);
}`),Gd={at:{value:3},open:{value:1}},Th={depth:{value:za.depthTexture},at:Gd.at,open:Gd.open,planes:{value:new xt(pn.near,pn.far)},most:{value:12}},Jd=`varying vec2 uv_; uniform sampler2D picture, depth; uniform float at, open, most; uniform vec2 planes;
float away(vec2 uv){ float z = texture2D(depth, uv).r * 2. - 1.; return 2. * planes.x * planes.y / (planes.y + planes.x - z * (planes.y - planes.x)); }
float blurOf(float d){ return clamp(abs(1. / at - 1. / d) * open * 3.2, 0., 1.) * most; }`,hw=ka({...Th,picture:{value:Eh.texture}},`${Jd} void main(){ gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(14.)), away(uv_)); }`),Gm=ka({...Th,picture:{value:$d.texture},pixel:{value:new xt}},`${Jd} uniform vec2 pixel;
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
}`),uw=ka({...Th,picture:{value:Eh.texture},blurred:{value:Zd.texture}},`${Jd} uniform sampler2D blurred; void main(){ vec4 b = texture2D(blurred, uv_); float own = smoothstep(.35, 1.3, blurOf(away(uv_))); gl_FragColor = vec4(mix(texture2D(picture, uv_).rgb, b.rgb, max(b.a, own)), 1.); }`),Wm=new go(new xt(256,256),.3,.7,.85),Ha={picture:{value:Sh.texture},time:Xe.time,shape:{value:1},bright:{value:1.25},flash:{value:0},quiet:{value:0}},dw=ka(Ha,`varying vec2 uv_; uniform sampler2D picture; uniform float time, shape, bright, flash, quiet;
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
}`),Wd={x:0,y:0};function Kd({W:i,H:t,ratio:e}){Pe.setPixelRatio(e),Pe.setSize(i,t,!1);let[n,s]=[Math.max(2,Math.round(i*e)),Math.max(2,Math.round(t*e))];for(let a of[za,Eh,Sh])a.setSize(n,s);Xd.setSize(Math.round(n*.5),Math.round(s*.5)),Wm.setSize(n/2,s/2);let[r,o]=[Math.max(1,n>>1),Math.max(1,s>>1)];$d.setSize(r,o),Zd.setSize(r,o),Gm.uniforms.pixel.value.set(1/r,1/o),Th.most.value=Math.min(11,Math.max(3.5,Math.min(r,o)*.0165)),pn.aspect=i/t,Ha.shape.value=i/t}function Ah(){pn.updateProjectionMatrix(),pn.projectionMatrix.elements[8]+=Wd.x,pn.projectionMatrix.elements[9]+=Wd.y,pn.projectionMatrixInverse.copy(pn.projectionMatrix).invert(),pn.updateMatrixWorld()}var Oa=(i,t)=>{Vd.material=i,Pe.setRenderTarget(t),Pe.render(Vd,cw)},fw=new Jt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),bh=new B;function jd(i){Ah(),zn.position.copy(pn.position).setY(-pn.position.y),pn.getWorldDirection(bh),zn.up.set(0,1,0).applyQuaternion(pn.quaternion),zn.up.y*=-1,zn.lookAt(zn.position.x+bh.x,zn.position.y-bh.y,zn.position.z+bh.z),zn.projectionMatrix.copy(pn.projectionMatrix),zn.projectionMatrix.elements[8]*=-1,zn.projectionMatrixInverse.copy(zn.projectionMatrix).invert(),zn.updateMatrixWorld(),Hm.copy(fw).multiply(zn.projectionMatrix).multiply(zn.matrixWorldInverse),wh.visible=!1,Xe.isUnder.value=1,Pe.setRenderTarget(Xd),Pe.clear(),Pe.render(vn,zn),wh.visible=!0,Xe.isUnder.value=0,Pe.setRenderTarget(za),Pe.clear(),Pe.render(vn,pn),Om.uniforms.back.value.multiplyMatrices(pn.matrixWorld,pn.projectionMatrixInverse),Oa(Om,Eh),Oa(hw,$d),Oa(Gm,Zd),Oa(uw,Sh),Wm.render(Pe,null,Sh,i,!1),Oa(dw,null)}var ze=.31,mn=.205,pw=.112,_n={low:.31,half:.285},Ei=1024,Ga=6,mw=.2,qa=(()=>{let e=Object.assign(document.createElement("canvas"),{width:1024,height:1024}).getContext("2d",{willReadFrequently:!0}),n=ms(21),s=h=>(e.globalAlpha=1,e.fillStyle="#808080",e.fillRect(0,0,1024,1024),h(),e.getImageData(0,0,1024,1024).data),r=(h,u,d,f,g)=>{let[_,p,m]=[n()*1024,n()*1024,n()*Math.PI*2],[y,w]=[Math.cos(m)*h,Math.sin(m)*h],[b,T]=[(n()-.5)*g*h,(n()-.5)*g*h];e.strokeStyle=d,e.globalAlpha=f,e.lineWidth=u;for(let S of[-1024,0,1024])for(let v of[-1024,0,1024])Math.max(_+S,_+S+y)<-60||Math.min(_+S,_+S+y)>1084||Math.max(p+v,p+v+w)<-60||Math.min(p+v,p+v+w)>1084||(e.beginPath(),e.moveTo(_+S,p+v),e.bezierCurveTo(_+S+y*.3+b,p+v+w*.3+T,_+S+y*.7-T,p+v+w*.7+b,_+S+y,p+v+w),e.stroke())},o=s(()=>{for(let h=0;h<260;h++){let[u,d,f]=[n()*1024,n()*1024,20+n()*90],g=n()<.5?"255,255,255":"0,0,0";for(let _ of[-1024,0,1024])for(let p of[-1024,0,1024]){let m=e.createRadialGradient(u+_,d+p,0,u+_,d+p,f);m.addColorStop(0,`rgba(${g},.10)`),m.addColorStop(1,`rgba(${g},0)`),e.fillStyle=m,e.fillRect(u+_-f,d+p-f,f*2,f*2)}}for(let h=0;h<5200;h++)r(20+n()*60,.6+n()*.9,n()<.55?"#fff":"#000",.05+n()*.12,.5)}),a=s(()=>{e.fillStyle="#000",e.fillRect(0,0,1024,1024);for(let h=0;h<210;h++)r(60+n()*210,.7+n()*1.5,"#fff",.18+n()*.5,.75);for(let h=0;h<46;h++)r(8+n()*26,2+n()*3.4,"#fff",.25+n()*.3,.6)}),c=new Uint8Array(1024*1024*4);for(let h=0;h<1024*1024;h++)c.set([o[h*4],a[h*4],(o[h*4]+a[h*4])/2,255],h*4);let l=new wi(c,1024,1024);return l.wrapS=l.wrapT=ns,l.magFilter=Je,l.minFilter=Gn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l})(),Ym=i=>{let[t,e]=[Math.cos(i),Math.sin(i)],n=(Math.abs(t)**4.6+Math.abs(e)**4.6)**(-1/4.6);return[t*n,e*n]};function $m(i){if(i<.62){let e=i/.62*.7;return[e,.87+.13*Math.sin(Ue(e/.52)*Math.PI/2)-.02*xn((e-.5)/.2)]}let t=(i-.62)/.38*Math.PI/2;return[.7+.215*Math.sin(t),.98*Math.max(0,Math.cos(t))**.72]}function Lh(i,t){let[e,n,s]=[[],[],[]];for(let a=0;a<=t;a++){let[c,l]=$m(a/t),h=xn((c-.66)/.2);for(let u=0;u<=i;u++){let d=u/i*Math.PI*2-Math.PI*.75,[f,g]=Ym(d),_=1+h*.02*Math.cos(d*12+Math.sin(d*3)*1.4)+.006*Math.cos(d*7+c*9)+.004*Math.cos(d*17-c*15);if(e.push(f*l*ze*_,c+h*.008*Math.cos(d*5)*l,g*l*ze*_),n.push(u/i*2.2,c),u<i&&a<t){let p=a*(i+1)+u;s.push(p,p+i+1,p+1,p+1,p+i+1,p+i+2)}}}let r=new Se;r.setAttribute("position",new Wt(e,3)),r.setAttribute("place",new Wt(n,2)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<=t;a++){let[c,l]=[a*(i+1),a*(i+1)+i],h=new B(o.getX(c)+o.getX(l),o.getY(c)+o.getY(l),o.getZ(c)+o.getZ(l)).normalize();o.setXYZ(c,h.x,h.y,h.z),o.setXYZ(l,h.x,h.y,h.z)}return r}var gw=Lh(144,84),Qd=`uniform float open;
vec3 unfold(vec3 p){
  float k = 1. - open;
  p.xz *= 1. + k * .035 * sin(p.y * 105.) + k * .05;
  return vec3(p.x, p.y * mix(.09, 1., open), p.z);
}`,tf=`
vec3 glow(vec3 p, float power){
  vec3 q = p - vec3(0., ${mw.toFixed(2)}, 0.); q.y *= .70; q.xz *= .94;
  float near = .100 / (.012 + dot(q, q));
  vec3 c = mix(vec3(.62,.115,.012), vec3(1.05,.43,.095), smoothstep(.20, .62, near));
  c = mix(c, vec3(1.50,.88,.34), smoothstep(.60, 1.15, near));
  return c * (.085 + near * .60) * power;
}`,qm="varying vec3 local_, at_, n_; varying vec2 place_;",xw=()=>new pe({side:Ke,uniforms:{...Xe,paper:{value:qa},open:{value:1},tied:{value:0},power:{value:1},before:{value:null},after:{value:null},order:{value:null},change:{value:1},written:{value:9},wiped:{value:new jt},wet:{value:new jt},wetness:{value:0}},vertexShader:`attribute vec2 place; ${qm} uniform float tied; ${Qd}
void main(){
  vec3 p = position;
  float off = p.y - ${mn.toFixed(3)};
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
  vec2 page = vec2(local_.x / ${(_n.half*2).toFixed(3)} + .5, (local_.y - ${_n.low.toFixed(3)}) / ${(_n.half*2).toFixed(3)});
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
  float shadow = 1. - .42 * tied * exp(-sq((local_.y - ${(mn-.012).toFixed(3)}) / .010)) * (isIn ? 0. : 1.);
  float seam = 1. - .22 * exp(-sq(fract(place_.x / .55 + .5) - .5) * 9000.) * (1. - flatly);
  vec3 shine = glow(local_, power) * through * mix(1., .55, edge) * seam * shadow * (isIn ? 1.9 : 1.) * (1. + damp * .22);
  // Ink is no black hole: where the light is strong it shows its brown.
  shine *= exp(-ink * vec3(3.4, 5.0, 6.4)) * (1. - stain * .10);
  // The seal: a round of indigo, laid on with a wide brush. The golden knot lies on it.
  vec2 o = local_.xy - vec2(0., ${mn.toFixed(3)}); float round_ = length(o + run * 1.3) / .128 + (n2(vec2(atan(o.y, o.x) * .32, 2.)) - .5) * .07;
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
}`});function Ph(i,t,e=1){let[n,s]=[[],[]];for(let o=0;o<e;o++){let a=n.length/3;for(let c=0;c<=i;c++)for(let l=0;l<t;l++)n.push(c/i,l/t*Math.PI*2,o);for(let c=0;c<i;c++)for(let l=0;l<t;l++){let[h,u]=[a+c*t+l,a+c*t+(l+1)%t];s.push(h,h+t,u,u,h+t,u+t)}}let r=new Se;return r.setAttribute("position",new Wt(n,3)),r.setIndex(s),r}var vw=Ph(560,6,Ga),Wa=`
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
}`,_w=()=>new pe({side:Ke,uniforms:{...Xe,open:{value:1},arrows:{value:Array.from({length:22},()=>new jt)},tie:{value:new Float32Array(Ga)},petals:{value:5},sway:{value:new xt},shine:{value:0},pulse:{value:9},front:{value:ze*.955},thin:{value:.00235}},vertexShader:`uniform vec4 arrows[${22}]; uniform float tie[${Ga}]; uniform float petals, front, time, thin; uniform vec2 sway;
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
  vec3 tight = vec3(p * ${pw.toFixed(3)} + side * lane * thin * 2.05, .0045 + .0042 * sin(petals * t) + (s < 3 ? 0. : .0048));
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
  vec3 p = unfold(on + vec3(0., ${mn.toFixed(3)}, 0.)) + vec3(0., 0., front);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  it_ = vec4(position.x, position.y, s < 3 ? 0. : 1., k);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying vec4 it_; uniform float shine, pulse;
${ln}
${Wa}
void main(){
  ${Cn}
  float light = shine * smoothstep(.5, 1., it_.w) + exp(-sq((abs(it_.x - .5) * 2. - pulse) * 9.)) * 2.2;
  gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), it_.x * 1500. + it_.y, it_.z, light, at_), 1.);
}`}),Ch=(i,t,e)=>new pe({side:Ke,uniforms:{...Xe,...i},vertexShader:t,fragmentShader:e}),Xm=(i,t,e)=>{let[,n]=$m(i/.7*.62),s=Array.from({length:72},(r,o)=>{let[a,c]=Ym(o/72*Math.PI*2);return new B(a*n*ze*t,i,c*n*ze*t)});return new ar(new Bi(s,!0,"centripetal"),144,e,6,!0)},vr=12,yw=Ph(44,5),bw=`uniform vec3 points[${vr}]; varying vec3 at_, n_; varying float k_;
vec3 on(float t){
  float f = clamp(t, 0., .9999) * ${(vr-1).toFixed(1)}; int i = int(f); float k = f - float(i);
  vec3 a = points[max(i - 1, 0)], b = points[i], c = points[i + 1], d = points[min(i + 2, ${vr-1})];
  return .5 * (2. * b + (c - a) * k + (2. * a - 5. * b + 4. * c - d) * k * k + (3. * b - a - 3. * c + d) * k * k * k);
}
void main(){
  vec3 t = normalize(on(position.x + .01) - on(position.x - .01) + vec3(0., -1e-5, 0.)), u = normalize(cross(t, vec3(.03, .02, 1.))), w = cross(u, t);
  n_ = u * cos(position.y) + w * sin(position.y); at_ = on(position.x) + n_ * .0034; k_ = position.x * 260. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,Ih="Marck";function ef(i,t,{hand:e=Ih,most:n=190,wide:s=890,high:r=640,size:o=Ei,middle:a=.5,spread:c=.98,like:l}={}){let h=[];t.forEach((d,f)=>{if(d===" ")return void h.push(void 0);h.at(-1)||h.push({from:f,to:f}),h.at(-1).to=f+1});let u=h.filter(Boolean);for(let d=l?.size??n;;d*=.94){i.font=`${d}px "${e}", Fraunces, serif`;let f=(b,T)=>i.measureText(t.slice(b,T).join("")).width,g=i.measureText(" ").width*(e===Ih?.72:1.1),_=[],p=!1;for(let[b,T]of u.entries()){let S=f(T.from,T.to);S>s&&(p=!0);let v=_.at(-1);v&&(l?l.rows[b]===l.rows[b-1]:v.wide+g+S<=s)?(v.words.push(T),v.wide+=g+S):_.push({words:[T],wide:S})}let m=d*c;if(!l&&(p||_.length*m>r)&&d>24||!l&&_.length>1&&_.at(-1).wide<_[0].wide*.34&&d>n*.62)continue;let y=Array.from({length:t.length});_.forEach((b,T)=>{let S=o/2-b.wide/2,v=o*a+(T-(_.length-1)/2)*m+d*.3;for(let{from:E,to:I}of b.words){for(let D=E;D<I;D++){let F=f(E,D);y[D]={x:S+F,y:v,wide:Math.max(f(E,D+1)-F,d*.1)}}S+=f(E,I),I<t.length&&(y[I]={x:S,y:v,wide:g}),S+=g}});let w=_.at(-1);return{size:d,places:y,rows:_.flatMap((b,T)=>b.words.map(()=>T)),end:{x:o/2+(w?.wide??0)/2,y:o*a+(Math.max(1,_.length)-1)/2*m+d*.3}}}}function nf(i,t,e,n=Ih){i.font=`${e.size}px "${n}", Fraunces, serif`;let s=0;for(let r=0;r<=t.length;r++)r<t.length&&t[r]!==" "||(r>s&&e.places[s]&&i.fillText(t.slice(s,r).join(""),e.places[s].x,e.places[s].y),s=r+1)}var xo=class{constructor(){this.group=new Fe,this.skin=xw(),this.mesh=new $t(gw,this.skin),this.knot=new $t(vw,_w()),this.knot.frustumCulled=this.mesh.frustumCulled=!1,this.group.add(this.mesh,this.knot);let{open:t,power:e,tied:n}=this.skin.uniforms;this.knot.material.uniforms.open=t;let s=this.knot.material.uniforms.shine,r=l=>Ch({open:t,shine:s,tied:n},`varying vec3 at_, n_; varying float k_; uniform float tied; ${Qd} void main(){ k_ = uv.x * 900. + uv.y * 6.283; at_ = (modelMatrix * vec4(unfold(position * vec3(vec2(1. - .033 * tied * step(.1, position.y)), 1.).xzy), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }`,`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Wa} void main(){ ${Cn} vec3 v = normalize(cameraPosition - at_), n = normalize(n_); gl_FragColor = vec4(${l}, 1.); }`),o=r("gold(n, v, k_, .15, shine * .8, at_)");for(let l of[-.0052,0,.0052])this.group.add(new $t(Xm(mn+l,1.004,.0025),o));let a=r("vec3(.42,.27,.13) * lit(at_ + n * .2, n) * 1.4");this.group.add(new $t(Xm(.006,1.004,.0065),a));for(let l of[0,Math.PI/2])this.group.add(new $t(new jn(.0028,.0028,ze*1.72,5).rotateZ(Math.PI/2).rotateY(l).translate(0,.006,0),a));this.group.add(new $t(new jn(.034,.038,.05,16).translate(0,.03,0),Ch({power:e},"varying vec3 at_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_; uniform float power; ${ln} void main(){ ${Cn} gl_FragColor = vec4(vec3(1.,.5,.18) * (.03 + power * 1.3), 1.); }`))),this.tails=[0,1].map(l=>{let h=Array.from({length:vr},()=>new B),u=new $t(yw,Ch({shine:s,points:{value:h}},bw,`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Wa} void main(){ ${Cn} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .1, shine * .7, at_), 1.); }`));return u.frustumCulled=!1,vn.add(u),{points:h,last:h.map(d=>d.clone()),mesh:u,long:l?.2:.31,side:l?.03:-.012}}),this.bead=new $t(new rr(.0185,24,16),Ch({held:{value:0}},"varying vec3 at_, n_, l_; void main(){ l_ = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_, n_, l_; uniform float held; ${ln} void main(){ ${Cn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_);
  vec3 wood = mix(vec3(.62,.20,.10), vec3(.92,.40,.20), n2(vec2(l_.x * 9. + l_.y * 3., l_.y * 34.)));
  vec3 c = wood * lit(at_ + n * .15, n) * 1.5 + wood * (.05 + held * .32);
  c += pow(max(dot(reflect(-v, n), normalize(vec3(.1,.9,.4))), 0.), 24.) * vec3(.5,.5,.45);
  gl_FragColor = vec4(c + rim(n, v, 3.) * skyAt(n) * .5, 1.); }`)),vn.add(this.bead,this.group);let c=l=>{let h=Object.assign(document.createElement("canvas"),{width:l,height:l}),u=new sr(h);return u.minFilter=Gn,u.anisotropy=8,{canvas:h,context:h.getContext("2d"),texture:u}};this.pages=[c(Ei),c(Ei)],this.order=c(256),this.uniforms.order.value=this.order.texture,this.at=new B(0,1,0),this.turn=0,this.tilt=new xt,this.hold=void 0,this.light=1,this.tie=0,this.strands=Array.from({length:Ga},()=>({at:0,speed:0,to:0})),this.beat=Math.random()*9,this.isShown=!0,this.write([]),this.write([]),this.settle()}get uniforms(){return this.skin.uniforms}show(t){this.isShown=t;for(let e of[this.group,this.bead,...this.tails.map(n=>n.mesh)])e.visible=t}write(t,{hand:e=this.hand??Ih,by:n=this.by??"",soak:s}={}){Object.assign(this,{hand:e,by:n,cells:t}),this.pages.reverse();let[r,o]=this.pages,{context:a}=r;a.globalAlpha=1,a.fillStyle="#000",a.fillRect(0,0,Ei,Ei),a.fillStyle="#fff";let c=e==="Plex Mono";if(this.set=ef(a,t,{hand:e,high:n?560:640,middle:n?.5:.53,like:s===void 0?void 0:this.set,most:c?104:190,spread:c?1.25:.98}),nf(a,t,this.set,e),n){let u=n.startsWith("npub");a.font=u?'46px "Plex Mono"':`58px "${e}", serif`,a.globalAlpha=.8,a.fillText(n,(Ei-a.measureText(n).width)/2,905)}r.texture.needsUpdate=!0,this.uniforms.after.value=r.texture,this.uniforms.before.value=o.texture;let l=this.order.context;l.fillStyle="#f8f8f8",l.fillRect(0,0,256,256);let h=256/Ei;t.forEach((u,d)=>{let f=this.set.places[d];if(!f)return;let g=p=>`rgb(${Math.round((d+p)/t.length*240)},0,0)`,_=l.createLinearGradient(f.x*h,0,(f.x+f.wide)*h,0);_.addColorStop(0,g(0)),_.addColorStop(1,g(1)),l.fillStyle=_,l.fillRect((f.x-14)*h,(f.y-this.set.size*.85)*h,(f.wide+40)*h,this.set.size*1.22*h)}),this.order.texture.needsUpdate=!0,this.uniforms.change.value=s===void 0?1:0,s!==void 0&&this.uniforms.wiped.value.copy(this.boxOf(s))}boxOf(t){let{x:e,y:n,wide:s=20}=this.set.places[t]??this.set.end;return new jt(e/Ei-.012,1-(n+this.set.size*.3)/Ei,(e+s)/Ei+.012,1-(n-this.set.size*.72)/Ei)}spotOf(t,e=new B){let n=this.boxOf(t);return this.group.localToWorld(e.set(((n.x+n.z)/2-.5)*_n.half*2,_n.low+(n.y+n.w)/2*_n.half*2,ze*.985))}knotSpot(t=new B){return this.group.localToWorld(t.set(0,mn,ze))}lead(t){let e=this.knot.material.uniforms;xh(t).forEach((n,s)=>n.forEach((r,o)=>e.arrows.value[s*11+o].fromArray(r))),e.petals.value=5+t[0]%4}tieAll(t){for(let e of this.strands)Object.assign(e,{at:t,to:t,speed:0})}settle(){this.group.position.copy(this.at),this.group.updateMatrixWorld();let t=this.anchor(new B);for(let e of this.tails)e.points.forEach((n,s)=>(n.copy(t),n.y-=e.long*s/(vr-1),e.last[s].copy(n)))}anchor(t){return this.group.localToWorld(t.set(0,(mn-.012)*Oe(.09,1,this.uniforms.open.value),ze*.955+.012))}step(t,e){if(!this.isShown||t<=0)return;let n=Re?.35:1,{uniforms:s}=this;this.group.position.set(this.at.x,this.at.y+Math.sin(e*.9+this.beat)*.008*n,this.at.z),this.group.rotation.set(this.tilt.x+Math.sin(e*.62+this.beat)*.016*n,this.turn+Math.sin(e*.41+this.beat*2)*.05*n,this.tilt.y+Math.sin(e*.77+this.beat)*.014*n),this.group.updateMatrixWorld(),s.power.value=this.light*(1+(Math.sin(e*9.1+this.beat)*.018+Math.sin(e*23.7)*.012+Math.sin(e*3.3+2)*.02)*n),s.change.value<1&&(s.change.value=Math.min(1,s.change.value+t/.62));let r=this.knot.material.uniforms,o=0;this.strands.forEach((d,f)=>{d.speed+=((d.to-d.at)*90-d.speed*13)*t,d.at+=d.speed*t,r.tie.value[f]=Ue(d.at,0,1.04),o+=Ue(d.at)/Ga}),this.tie=s.tied.value=o,r.pulse.value<2&&(r.pulse.value+=t*1.5);let a=this.anchor(new B),c=new B(1,0,0).applyQuaternion(this.group.quaternion),l=t/2,h=Math.exp(-l*2.6),u=new B;this.tails.forEach((d,f)=>{let g=f===0&&this.hold,_=d.long/(vr-1)*(g?Math.max(1,this.hold.distanceTo(a)/d.long):1),p=d.points.at(-1);for(let m=0;m<2;m++){d.points.forEach((y,w)=>{if(w===0)return void y.copy(a).addScaledVector(c,d.side*.3);let[b,T,S]=[y.x-d.last[w].x,y.y-d.last[w].y,y.z-d.last[w].z];d.last[w].copy(y);let v=Math.sin(e*1.3+w*.4+f)*.05*n;y.set(y.x+b*h+v*l*l*9,y.y+T*h-6.9*l*l,y.z+S*h+v*l*l*5)});for(let y=0;y<14;y++){g&&p.copy(this.hold);for(let w=1;w<vr;w++){let[b,T]=[d.points[w-1],d.points[w]],S=u.subVectors(T,b).length()||1e-6,v=(S-_)/S;w===1?T.addScaledVector(u,-v):(b.addScaledVector(u,v*.5),T.addScaledVector(u,-v*.5))}}g&&p.copy(this.hold)}}),this.bead.position.copy(this.tails[0].points.at(-1)),r.sway.value.set(Ue((this.tails[0].points[6].x-a.x)*.8,-.1,.1),0)}};var _r=256,Dh=340,[yr,Nh]=[8,6],sf=yr*Nh,Uh=Object.assign(document.createElement("canvas"),{width:_r*yr,height:Dh*Nh}),hn=Uh.getContext("2d");hn.fillStyle="#000";hn.fillRect(0,0,Uh.width,Uh.height);var Bh=new sr(Uh);Bh.minFilter=Gn;Bh.anisotropy=8;function Km(i,{cells:t,hand:e,by:n,sig:s}){let[r,o]=[i%yr*_r,Math.floor(i/yr)*Dh];hn.save(),hn.beginPath(),hn.rect(r,o,_r,Dh),hn.clip(),hn.translate(r,o),hn.globalCompositeOperation="source-over",hn.fillStyle="#000",hn.fillRect(0,0,_r,Dh),hn.globalCompositeOperation="lighter",hn.fillStyle="#f00";let a=e==="Plex Mono",c=ef(hn,t,{hand:e,size:_r,middle:.47,wide:226,high:160,most:a?27:52,spread:a?1.25:.98});nf(hn,t,c,e),hn.font=n.startsWith("npub")?'11px "Plex Mono"':`17px "${e}", serif`,hn.fillText(n,(_r-hn.measureText(n).width)/2,226),Bm(hn,xh(s),_r/2,293,49,["#0b0","#0f0"],1.9),hn.restore(),Bh.needsUpdate=!0}var Mw=[Lh(28,14),Lh(12,7)],Zm=260,zs=0,gs,ks,vo={uniforms:{...Xe,paper:{value:qa},pages:{value:Bh},wave:{value:-1},from:{value:new B},breath:{value:new jt(0,0,0,-99)}},count:0},Jm=`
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
}`;function jm(i,{many:t=1500,seed:e=11,free:n=[]}={}){gs&&(vn.remove(gs,ks),gs.children.forEach(p=>p.geometry.dispose()),ks.geometry.dispose());let s=ms(e),r=new Ze(i.fov,i.aspect,.1,1e3);r.position.copy(i.position),r.lookAt(i.target),r.updateMatrixWorld();let o=[],a=[],c=new B;for(let p=0;p<t*9;p++){let m=p/(t*9);if(o.length>t*m+1)continue;let y=m<.012?5.2+s()*4:9*Math.exp(Math.pow(m,.42)*4.1)*(.75+s()*.5),[w,b]=[(s()*2-1)*1.12,(s()*2-1)*1.1];c.set(w,b,.5).unproject(r).sub(r.position).normalize().multiplyScalar(y).add(r.position);let T=m<.2?1:1+s()*.25;if(c.y<.05){if(c.y<-y*.2)continue;c.y=.03}if(c.y>4+y*.62)continue;let S=.5/y;a.every(E=>Math.hypot((E.x-w)*i.aspect,E.y-b)>(E.wide+S)*(y<30?3.6:1.5)||Math.min(E.far,y)>60)&&(y>16&&Math.sin(w*2.9+Math.sin(b*2.6+.6)*1.5+.9)*.5+.5<s()*.92||y<24&&Math.abs(w)<Math.max(.3/i.aspect,.16)&&b>-.8&&b<.16||y<15&&n.some(([E,I,D,F])=>w>E&&w<I&&b>D&&b<F)||y<18&&Math.abs(w)<.5&&b>-1.02&&b<-.62||(a.push({x:w,y:b,wide:S,far:y}),o.push({at:c.clone(),size:T,far:y})))}zs=o.length;let[l,h]=[new Float32Array(zs*4),new Float32Array(zs*4)],u=Array.from({length:sf},(p,m)=>m);o.forEach((p,m)=>{m%sf===0&&u.sort(()=>s()-.5);let y=Math.atan2(r.position.x-p.at.x,r.position.z-p.at.z);Object.assign(p,{voice:u[m%sf],turn:y+(s()-.5)*(p.far<14?.5:1.3),beat:s()*40}),l.set([p.at.x,p.at.y,p.at.z,p.size],m*4),h.set([p.voice,p.turn,p.beat,m],m*4)}),vo.count=zs;let[d,f]=[new Kn(l,4),new Kn(h,4)],g=new pe({side:Ke,uniforms:vo.uniforms,vertexShader:`attribute vec2 place; varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform float time;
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
    vec2 page = vec2(local_.x * sign(local_.z) / ${(_n.half*2).toFixed(3)} + .5, clamp((local_.y - .10) / .76, 0., 1.));
    float which = floor(it_.x + .5); vec2 cell = vec2(mod(which, ${yr}.), ${Nh-1}. - floor((which + .5) / ${yr}.));
    vec4 t = texture2D(pages, (cell + clamp(page, .01, .99)) / vec2(${yr}., ${Nh}.));
    float o = length(vec2(local_.x, local_.y - ${mn.toFixed(3)})) / .128;
    c *= exp(-smoothstep(1.03, .93, o) * vec3(4.2, 2.8, 1.1) * .95);
    c *= exp(-t.r * vec3(3.4, 5., 6.4));
    c = mix(c, vec3(1.05,.60,.16) * (.25 + it_.y * .55), min(t.g * 1.25, 1.) * step(o, 1.1));
  }
  c += mix(vec3(.72,.70,.66), vec3(.6,.52,.42), fibre.g * .6) * lit(at_, n) * .45;
  c += edge * skyAt(reflect(-v, n)) * .14;
  gl_FragColor = vec4(c, 1.);
}`});gs=new Fe,Mw.forEach((p,m)=>{let[y,w]=m?[Math.min(Zm,zs),zs]:[0,Math.min(Zm,zs)],b=new cs;b.setIndex(p.index);for(let S of["position","normal","place"])b.setAttribute(S,p.attributes[S]);b.setAttribute("spot",new Kn(l.subarray(y*4,w*4),4)),b.setAttribute("more",new Kn(h.subarray(y*4,w*4),4)),b.instanceCount=w-y;let T=new $t(b,g);T.frustumCulled=!1,gs.add(T)});let _=new cs;_.setAttribute("position",new Wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_.setIndex([0,1,2,0,2,3]),_.setAttribute("spot",d),_.setAttribute("more",f),_.instanceCount=zs,ks=new $t(_,new pe({transparent:!0,depthWrite:!1,blending:_l,blendSrc:xa,blendDst:xa,uniforms:{...vo.uniforms,size:{value:new xt}},vertexShader:`uniform float time, isUnder; uniform vec2 size; varying vec2 on_; varying float power_; varying vec3 at_;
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
}`})),ks.frustumCulled=!1,ks.renderOrder=5,vn.add(gs,ks),gs.visible=ks.visible=!1}function rf(i){gs&&(gs.visible=ks.visible=i)}var tg={en:{title:"Say Something",fake:"Your name, your picture, and a sentence that you never said. Today anybody can fake that in a minute.",trust:"Whether a post is really yours, only the platform knows. Everybody else has to believe it.",idea:"It would be better if every sentence carried its own proof.",stepOne:"You write something, and your device ties a knot around it. That knot is your signature. Only your secret key can tie it.",stepTwo:"Now somebody changes a single letter. And the knot no longer holds.",why:"Because every single letter is tied in. Change one, and the knot comes undone.",stepThree:"Anybody can check that on their own device. All it takes is your public name. No company has to be asked.",name:"There is already a network that works like this. It is called Nostr. It belongs to no company, and many different apps use it. If you leave one app, you take your name and your contacts along.",take:"Anybody can copy your photo. But without your key, nobody can sign as you.",next:"But do you have to give your key to every app for that?",s1:"Sign it",s2:"Any change shows",s3:"Anybody can check",sentence:{text:"I will not sell my boat.",at:9,to:"w",more:[11,"t"]},ago:"just now",stranger:"a stranger",record:"What the platform knows: somebody else wrote this.",replies:[["ida","Ida Holm","But you love that boat!"],["tomas","Tom\xE1s Rivera","I'll take it. How much?"]],proof:"the proof goes here",yours:"your sentence",signature:"your signature",device:"your device",secret:"your secret key",stays:"it stays on your device",tap:"Tap a letter to change it",fails:"The signature no longer fits.",devices:["Ida\u2019s device","Tom\xE1s\u2019s device","Amara\u2019s device"],fits:"Signed by Jonas. It fits.",changed:"Somebody changed this.",apps:["a chat app","a photo app","a music app"],who:"your name",contacts:"your contacts",key:"your key",give:"Your key, please?",holds:({text:i})=>`${i} The signature fits.`,broken:({text:i})=>`${i} The signature does not fit these words.`,truth:["The sentence on the lantern got a real fingerprint and a real signature, made on your device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.","The knot is drawn from the 64 bytes of that signature, which covers every single character. Whenever the knot came undone, the real check had just said no. The three copies in the boats were each checked for themselves.","The people and the post are invented. The threads from the letters and the two app windows are only drawn. The 48 sentences over the bay were each really signed here, with a key of its own.","One honest limit: a signature tells you which key has spoken. It does not tell you which person, and not whether it is true. And what is once out in the world, you can only ask to have deleted."]},de:{title:"Sag etwas",fake:"Dein Name, dein Bild und ein Satz, den du nie gesagt hast. So etwas f\xE4lscht heute jeder in einer Minute.",trust:"Ob ein Beitrag wirklich von dir ist, wei\xDF nur die Plattform. Alle anderen m\xFCssen es glauben.",idea:"Besser w\xE4re es, wenn jeder Satz seinen Beweis gleich mitbringt.",stepOne:"Du schreibst etwas, und dein Ger\xE4t kn\xFCpft einen Knoten darum. Dieser Knoten ist deine Unterschrift. Kn\xFCpfen kann ihn nur dein geheimer Schl\xFCssel.",stepTwo:"Jetzt \xE4ndert jemand einen einzigen Buchstaben. Und schon h\xE4lt der Knoten nicht mehr.",why:"Denn jeder einzelne Buchstabe ist mit eingekn\xFCpft. \xC4nderst du einen, geht der Knoten auf.",stepThree:"Nachpr\xFCfen kann das jeder, auf dem eigenen Ger\xE4t. Daf\xFCr reicht dein \xF6ffentlicher Name. Keine Firma muss gefragt werden.",name:"Ein Netz, das so funktioniert, gibt es schon. Es hei\xDFt Nostr. Es geh\xF6rt keiner Firma, und viele verschiedene Apps benutzen es. Verl\xE4sst du eine App, nimmst du deinen Namen und deine Kontakte einfach mit.",take:"Dein Foto kann jeder kopieren. Aber ohne deinen Schl\xFCssel kann niemand als du unterschreiben.",next:"Aber musst du daf\xFCr jeder App deinen Schl\xFCssel geben?",s1:"Unterschreiben",s2:"Jede \xC4nderung f\xE4llt auf",s3:"Jeder kann pr\xFCfen",sentence:{text:"Das ist kein Abschied.",at:8,to:"m",more:[0,"W"]},ago:"gerade eben",stranger:"ein Fremder",record:"Was die Plattform wei\xDF: Das hat jemand anderes geschrieben.",replies:[["ida","Ida Holm","Du gehst? Ach nein."],["tomas","Tom\xE1s Rivera","Mach\u2019s gut, Jonas!"]],proof:"hier kommt der Beweis hin",yours:"dein Satz",signature:"deine Unterschrift",device:"dein Ger\xE4t",secret:"dein geheimer Schl\xFCssel",stays:"er bleibt auf deinem Ger\xE4t",tap:"Tipp auf einen Buchstaben",fails:"Die Unterschrift passt nicht mehr.",devices:["Idas Ger\xE4t","Tom\xE1s\u2019 Ger\xE4t","Amaras Ger\xE4t"],fits:"Von Jonas unterschrieben. Passt.",changed:"Das hat jemand ver\xE4ndert.",apps:["eine Chat-App","eine Foto-App","eine Musik-App"],who:"dein Name",contacts:"deine Kontakte",key:"dein Schl\xFCssel",give:"Deinen Schl\xFCssel, bitte?",holds:({text:i})=>`${i} Die Unterschrift passt.`,broken:({text:i})=>`${i} Die Unterschrift passt nicht zu diesen Worten.`,truth:["Der Satz auf der Laterne hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Ger\xE4t und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schl\xFCssel ist weg, sobald du das hier schlie\xDFt.","Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet, und sie gilt f\xFCr jedes einzelne Zeichen. Immer wenn er aufging, hatte die echte Pr\xFCfung gerade Nein gesagt. Auch die drei Kopien in den Booten wurden jede f\xFCr sich gepr\xFCft.","Die Leute und der Beitrag sind erfunden. Die F\xE4den von den Buchstaben und die beiden App-Fenster sind nur gemalt. Die 48 S\xE4tze \xFCber der Bucht sind hier wirklich unterschrieben worden, jeder mit einem eigenen Schl\xFCssel.","Und ehrlich: Eine Unterschrift sagt dir, welcher Schl\xFCssel gesprochen hat. Sie sagt dir nicht, welcher Mensch, und auch nicht, ob es stimmt. Und was einmal drau\xDFen ist, kannst du nur noch zu l\xF6schen bitten."]}},Sw=[["Nora Lind","Shadows"],["Elif Ayd\u0131n","Handlee"],["Tom\xE1s Rivera","Grace"],["Amara Diallo","Sedgwick"],["Jonas Weidt","Nothing"],["Ida Holm","Aurore"],["Yuki Tanabe","Kurenaido"],["Plumb","Plex Mono"]],Qm=["Marck","Mansalva","Cedarville","Shadows","Kurenaido","Handlee","Nothing"],eg=["Marck","Aurore","Nothing","Shadows","Handlee","Grace","Sedgwick","Kurenaido","Mansalva","Cedarville","Plex Mono"],Ew={en:`Eleven years I have been drawing this bridge.|Measure twice. Then ask somebody.|I still have the first sketch.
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
Wer kann auch nicht schlafen?|Dein Lied hat mich durch den Winter gebracht.|Graue Katze gefunden.|Ich zeig dir, wie man Gitarre spielt.|Endlich Regen.|Erste Nachricht. Hallo, Welt.`},ng=i=>Ew[i].split(/[|\n]/).map((t,e)=>{let[n,s]=Sw[Math.floor(e/3)]??[];return{text:t,by:n,hand:s??Qm[e%Qm.length]}});function of(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function _o(i,t=""){if(!Number.isSafeInteger(i)||i<0){let e=t&&`"${t}" `;throw new Error(`${e}expected integer >= 0, got ${i}`)}}function nn(i,t,e=""){let n=of(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function af(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function sg(i,t){nn(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function Xa(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function Fh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ti(i,t){return i<<32-t|i>>>t}var rg=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Tw=Array.from({length:256},(i,t)=>t.toString(16).padStart(2,"0"));function di(i){if(nn(i),rg)return i.toHex();let t="";for(let e=0;e<i.length;e++)t+=Tw[i[e]];return t}var xs={_0:48,_9:57,A:65,F:70,a:97,f:102};function ig(i){if(i>=xs._0&&i<=xs._9)return i-xs._0;if(i>=xs.A&&i<=xs.F)return i-(xs.A-10);if(i>=xs.a&&i<=xs.f)return i-(xs.a-10)}function yn(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(rg)return Uint8Array.fromHex(i);let t=i.length,e=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(e);for(let s=0,r=0;s<e;s++,r+=2){let o=ig(i.charCodeAt(r)),a=ig(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function og(i){if(typeof i!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(i))}function Hs(...i){let t=0;for(let n=0;n<i.length;n++){let s=i[n];nn(s),t+=s.length}let e=new Uint8Array(t);for(let n=0,s=0;n<i.length;n++){let r=i[n];e.set(r,s),s+=r.length}return e}function ag(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}function Ya(i=32){let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return t.getRandomValues(new Uint8Array(i))}var cg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function lg(i,t,e){return i&t^~i&e}function hg(i,t,e){return i&t^i&e^t&e}var Oh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Fh(this.buffer)}update(t){af(this),nn(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=Fh(t);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){af(this),sg(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,Xa(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)e[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Fh(t),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},vs=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Aw=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Vs=new Uint32Array(64),cf=class extends Oh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[t,e,n,s,r,o,a,c]}set(t,e,n,s,r,o,a,c){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(t,e){for(let u=0;u<16;u++,e+=4)Vs[u]=t.getUint32(e,!1);for(let u=16;u<64;u++){let d=Vs[u-15],f=Vs[u-2],g=Ti(d,7)^Ti(d,18)^d>>>3,_=Ti(f,17)^Ti(f,19)^f>>>10;Vs[u]=_+Vs[u-7]+g+Vs[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let d=Ti(a,6)^Ti(a,11)^Ti(a,25),f=h+d+lg(a,c,l)+Aw[u]+Vs[u]|0,_=(Ti(n,2)^Ti(n,13)^Ti(n,22))+hg(n,s,r)|0;h=l,l=c,c=a,a=o+f|0,o=r,r=s,s=n,n=f+_|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){Xa(Vs)}destroy(){this.set(0,0,0,0,0,0,0,0),Xa(this.buffer)}},lf=class extends cf{A=vs[0]|0;B=vs[1]|0;C=vs[2]|0;D=vs[3]|0;E=vs[4]|0;F=vs[5]|0;G=vs[6]|0;H=vs[7]|0;constructor(){super(32)}};var $a=ag(()=>new lf,cg(1));var uf=BigInt(0),hf=BigInt(1);function df(i,t=""){if(typeof i!="boolean"){let e=t&&`"${t}" `;throw new Error(e+"expected boolean, got type="+typeof i)}return i}function Rw(i){if(typeof i=="bigint"){if(!Iw(i))throw new Error("positive bigint expected, got "+i)}else _o(i);return i}function ug(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?uf:BigInt("0x"+i)}function yo(i){return ug(di(i))}function ff(i){return ug(di(Cw(nn(i)).reverse()))}function zh(i,t){_o(t),i=Rw(i);let e=yn(i.toString(16).padStart(t*2,"0"));if(e.length!==t)throw new Error("number too large");return e}function pf(i,t){return zh(i,t).reverse()}function Cw(i){return Uint8Array.from(i)}function dg(i){return Uint8Array.from(i,(t,e)=>{let n=t.charCodeAt(0);if(t.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[e]}" with code ${n} at position ${e}`);return n})}var Iw=i=>typeof i=="bigint"&&uf<=i;function mf(i){let t;for(t=0;i>uf;i>>=hf,t+=1);return t}var kh=i=>(hf<<BigInt(i))-hf;function Hh(i,t={},e={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(t,!1),s(e,!0)}function gf(i){let t=new WeakMap;return(e,...n)=>{let s=t.get(e);if(s!==void 0)return s;let r=i(e,...n);return t.set(e,r),r}}var kn=BigInt(0),In=BigInt(1),br=BigInt(2),mg=BigInt(3),gg=BigInt(4),xg=BigInt(5),Lw=BigInt(7),vg=BigInt(8),Pw=BigInt(9),_g=BigInt(16);function Ai(i,t){let e=i%t;return e>=kn?e:t+e}function ni(i,t,e){let n=i;for(;t-- >kn;)n*=n,n%=e;return n}function fg(i,t){if(i===kn)throw new Error("invert: expected non-zero number");if(t<=kn)throw new Error("invert: expected positive modulus, got "+t);let e=Ai(i,t),n=t,s=kn,r=In,o=In,a=kn;for(;e!==kn;){let l=n/e,h=n%e,u=s-o*l,d=r-a*l;n=e,e=h,s=o,r=a,o=u,a=d}if(n!==In)throw new Error("invert: does not exist");return Ai(s,t)}function vf(i,t,e){if(!i.eql(i.sqr(t),e))throw new Error("Cannot find square root")}function yg(i,t){let e=(i.ORDER+In)/gg,n=i.pow(t,e);return vf(i,n,t),n}function Dw(i,t){let e=(i.ORDER-xg)/vg,n=i.mul(t,br),s=i.pow(n,e),r=i.mul(t,s),o=i.mul(i.mul(r,br),s),a=i.mul(r,i.sub(o,i.ONE));return vf(i,a,t),a}function Nw(i){let t=bo(i),e=bg(i),n=e(t,t.neg(t.ONE)),s=e(t,n),r=e(t,t.neg(n)),o=(i+Lw)/_g;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),d=a.mul(l,r),f=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(d,u,g);let _=a.eql(a.sqr(h),c),p=a.cmov(l,h,_);return vf(a,p,c),p}}function bg(i){if(i<mg)throw new Error("sqrt is not defined for small field");let t=i-In,e=0;for(;t%br===kn;)t/=br,e++;let n=br,s=bo(i);for(;pg(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(e===1)return yg;let r=s.pow(n,t),o=(t+In)/br;return function(c,l){if(c.is0(l))return l;if(pg(c,l)!==1)throw new Error("Cannot find square root");let h=e,u=c.mul(c.ONE,r),d=c.pow(l,t),f=c.pow(l,o);for(;!c.eql(d,c.ONE);){if(c.is0(d))return c.ZERO;let g=1,_=c.sqr(d);for(;!c.eql(_,c.ONE);)if(g++,_=c.sqr(_),g===h)throw new Error("Cannot find square root");let p=In<<BigInt(h-g-1),m=c.pow(u,p);h=g,u=c.sqr(m),d=c.mul(d,u),f=c.mul(f,m)}return f}}function Uw(i){return i%gg===mg?yg:i%vg===xg?Dw:i%_g===Pw?Nw(i):bg(i)}var Bw=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mg(i){let t={ORDER:"bigint",BYTES:"number",BITS:"number"},e=Bw.reduce((n,s)=>(n[s]="function",n),t);return Hh(i,e),i}function Fw(i,t,e){if(e<kn)throw new Error("invalid exponent, negatives unsupported");if(e===kn)return i.ONE;if(e===In)return t;let n=i.ONE,s=t;for(;e>kn;)e&In&&(n=i.mul(n,s)),s=i.sqr(s),e>>=In;return n}function _f(i,t,e=!1){let n=new Array(t.length).fill(e?i.ZERO:void 0),s=t.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return t.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function pg(i,t){let e=(i.ORDER-In)/br,n=i.pow(t,e),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function Ow(i,t){t!==void 0&&_o(t);let e=t!==void 0?t:i.toString(2).length,n=Math.ceil(e/8);return{nBitLength:e,nByteLength:n}}var xf=class{ORDER;BITS;BYTES;isLE;ZERO=kn;ONE=In;_lengths;_sqrt;_mod;constructor(t,e={}){if(t<=kn)throw new Error("invalid field: expected ORDER > 0, got "+t);let n;this.isLE=!1,e!=null&&typeof e=="object"&&(typeof e.BITS=="number"&&(n=e.BITS),typeof e.sqrt=="function"&&(this.sqrt=e.sqrt),typeof e.isLE=="boolean"&&(this.isLE=e.isLE),e.allowedLengths&&(this._lengths=e.allowedLengths?.slice()),typeof e.modFromBytes=="boolean"&&(this._mod=e.modFromBytes));let{nBitLength:s,nByteLength:r}=Ow(t,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(t){return Ai(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof t);return kn<=t&&t<this.ORDER}is0(t){return t===kn}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&In)===In}neg(t){return Ai(-t,this.ORDER)}eql(t,e){return t===e}sqr(t){return Ai(t*t,this.ORDER)}add(t,e){return Ai(t+e,this.ORDER)}sub(t,e){return Ai(t-e,this.ORDER)}mul(t,e){return Ai(t*e,this.ORDER)}pow(t,e){return Fw(this,t,e)}div(t,e){return Ai(t*fg(e,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,e){return t+e}subN(t,e){return t-e}mulN(t,e){return t*e}inv(t){return fg(t,this.ORDER)}sqrt(t){return this._sqrt||(this._sqrt=Uw(this.ORDER)),this._sqrt(this,t)}toBytes(t){return this.isLE?pf(t,this.BYTES):zh(t,this.BYTES)}fromBytes(t,e=!1){nn(t);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(t.length)||t.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let l=new Uint8Array(s);l.set(t,r?0:l.length-t.length),t=l}if(t.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+t.length);let c=r?ff(t):yo(t);if(a&&(c=Ai(c,o)),!e&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(t){return _f(this,t)}cmov(t,e,n){return n?e:t}};function bo(i,t={}){return new xf(i,t)}function wg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let t=i.toString(2).length;return Math.ceil(t/8)}function zw(i){let t=wg(i);return t+Math.ceil(t/2)}function Sg(i,t,e=!1){nn(i);let n=i.length,s=wg(t),r=zw(t);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=e?ff(i):yo(i),a=Ai(o,t-In)+In;return e?pf(a,s):zh(a,s)}var Mo=BigInt(0),Mr=BigInt(1);function Za(i,t){let e=t.negate();return i?e:t}function wf(i,t){let e=_f(i.Fp,t.map(n=>n.Z));return t.map((n,s)=>i.fromAffine(n.toAffine(e[s])))}function Rg(i,t){if(!Number.isSafeInteger(i)||i<=0||i>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+i)}function yf(i,t){Rg(i,t);let e=Math.ceil(t/i)+1,n=2**(i-1),s=2**i,r=kh(i),o=BigInt(i);return{windows:e,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Eg(i,t,e){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=e,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=Mr);let l=t*n,h=l+Math.abs(a)-1,u=a===0,d=a<0,f=t%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:d,isNegF:f,offsetF:l}}var bf=new WeakMap,Cg=new WeakMap;function Mf(i){return Cg.get(i)||1}function Tg(i){if(i!==Mo)throw new Error("invalid wNAF")}var Vh=class{BASE;ZERO;Fn;bits;constructor(t,e){this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=e}_unsafeLadder(t,e,n=this.ZERO){let s=t;for(;e>Mo;)e&Mr&&(n=n.add(s)),s=s.double(),e>>=Mr;return n}precomputeWindow(t,e){let{windows:n,windowSize:s}=yf(e,this.bits),r=[],o=t,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(t,e,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=yf(t,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:d,offsetF:f}=Eg(n,a,o);n=c,h?r=r.add(Za(d,e[f])):s=s.add(Za(u,e[l]))}return Tg(n),{p:s,f:r}}wNAFUnsafe(t,e,n,s=this.ZERO){let r=yf(t,this.bits);for(let o=0;o<r.windows&&n!==Mo;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Eg(n,o,r);if(n=a,!l){let u=e[c];s=s.add(h?u.negate():u)}}return Tg(n),s}getPrecomputes(t,e,n){let s=bf.get(e);return s||(s=this.precomputeWindow(e,t),t!==1&&(typeof n=="function"&&(s=n(s)),bf.set(e,s))),s}cached(t,e,n){let s=Mf(t);return this.wNAF(s,this.getPrecomputes(s,t,n),e)}unsafe(t,e,n,s){let r=Mf(t);return r===1?this._unsafeLadder(t,e,s):this.wNAFUnsafe(r,this.getPrecomputes(r,t,n),e,s)}createCache(t,e){Rg(e,this.bits),Cg.set(t,e),bf.delete(t)}hasCache(t){return Mf(t)!==1}};function Ig(i,t,e,n){let s=t,r=i.ZERO,o=i.ZERO;for(;e>Mo||n>Mo;)e&Mr&&(r=r.add(s)),n&Mr&&(o=o.add(s)),s=s.double(),e>>=Mr,n>>=Mr;return{p1:r,p2:o}}function Ag(i,t,e){if(t){if(t.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mg(t),t}else return bo(i,{isLE:e})}function Lg(i,t,e={},n){if(n===void 0&&(n=i==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=t[c];if(!(typeof l=="bigint"&&l>Mo))throw new Error(`CURVE.${c} must be positive bigint`)}let s=Ag(t.p,e.Fp,n),r=Ag(t.n,e.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(t[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:s,Fn:r}}function Sf(i,t){return function(n){let s=i(n);return{secretKey:s,publicKey:t(s)}}}var Pg=(i,t)=>(i+(i>=0?t:-t)/Hw)/t;function kw(i,t,e){let[[n,s],[r,o]]=t,a=Pg(o*i,e),c=Pg(-s*i,e),l=i-a*n-c*r,h=-a*s-c*o,u=l<Ja,d=h<Ja;u&&(l=-l),d&&(h=-h);let f=kh(Math.ceil(mf(e)/2))+Wh;if(l<Ja||l>=f||h<Ja||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:d,k2:h}}var Ja=BigInt(0),Wh=BigInt(1),Hw=BigInt(2),Gh=BigInt(3),Vw=BigInt(4);function Dg(i,t={}){let e=Lg("weierstrass",i,t),{Fp:n,Fn:s}=e,r=e.CURVE,{h:o,n:a}=r;Hh(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=t;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Ww(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(V,C,P){let{x:O,y:$}=C.toAffine(),W=n.toBytes(O);if(df(P,"isCompressed"),P){h();let k=!n.isOdd($);return Hs(Gw(k),W)}else return Hs(Uint8Array.of(4),W,n.toBytes($))}function d(V){nn(V,void 0,"Point");let{publicKey:C,publicKeyUncompressed:P}=l,O=V.length,$=V[0],W=V.subarray(1);if(O===C&&($===2||$===3)){let k=n.fromBytes(W);if(!n.isValid(k))throw new Error("bad point: is not on curve, wrong x");let G=_(k),Y;try{Y=n.sqrt(G)}catch(Ut){let j=Ut instanceof Error?": "+Ut.message:"";throw new Error("bad point: is not on curve, sqrt error"+j)}h();let lt=n.isOdd(Y);return($&1)===1!==lt&&(Y=n.neg(Y)),{x:k,y:Y}}else if(O===P&&$===4){let k=n.BYTES,G=n.fromBytes(W.subarray(0,k)),Y=n.fromBytes(W.subarray(k,k*2));if(!p(G,Y))throw new Error("bad point: is not on curve");return{x:G,y:Y}}else throw new Error(`bad point: got length ${O}, expected compressed=${C} or uncompressed=${P}`)}let f=t.toBytes||u,g=t.fromBytes||d;function _(V){let C=n.sqr(V),P=n.mul(C,V);return n.add(n.add(P,n.mul(V,r.a)),r.b)}function p(V,C){let P=n.sqr(C),O=_(V);return n.eql(P,O)}if(!p(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let m=n.mul(n.pow(r.a,Gh),Vw),y=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(m,y)))throw new Error("bad curve params: a or b");function w(V,C,P=!1){if(!n.isValid(C)||P&&n.is0(C))throw new Error(`bad point coordinate ${V}`);return C}function b(V){if(!(V instanceof I))throw new Error("Weierstrass Point expected")}function T(V){if(!c||!c.basises)throw new Error("no endo");return kw(V,c.basises,s.ORDER)}let S=gf((V,C)=>{let{X:P,Y:O,Z:$}=V;if(n.eql($,n.ONE))return{x:P,y:O};let W=V.is0();C==null&&(C=W?n.ONE:n.inv($));let k=n.mul(P,C),G=n.mul(O,C),Y=n.mul($,C);if(W)return{x:n.ZERO,y:n.ZERO};if(!n.eql(Y,n.ONE))throw new Error("invZ was invalid");return{x:k,y:G}}),v=gf(V=>{if(V.is0()){if(t.allowInfinityPoint&&!n.is0(V.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:P}=V.toAffine();if(!n.isValid(C)||!n.isValid(P))throw new Error("bad point: x or y not field elements");if(!p(C,P))throw new Error("bad point: equation left != right");if(!V.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function E(V,C,P,O,$){return P=new I(n.mul(P.X,V),P.Y,P.Z),C=Za(O,C),P=Za($,P),C.add(P)}class I{static BASE=new I(r.Gx,r.Gy,n.ONE);static ZERO=new I(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,P,O){this.X=w("x",C),this.Y=w("y",P,!0),this.Z=w("z",O),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:P,y:O}=C||{};if(!C||!n.isValid(P)||!n.isValid(O))throw new Error("invalid affine point");if(C instanceof I)throw new Error("projective point not allowed");return n.is0(P)&&n.is0(O)?I.ZERO:new I(P,O,n.ONE)}static fromBytes(C){let P=I.fromAffine(g(nn(C,void 0,"point")));return P.assertValidity(),P}static fromHex(C){return I.fromBytes(yn(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,P=!0){return F.createCache(this,C),P||this.multiply(Gh),this}assertValidity(){v(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){b(C);let{X:P,Y:O,Z:$}=this,{X:W,Y:k,Z:G}=C,Y=n.eql(n.mul(P,G),n.mul(W,$)),lt=n.eql(n.mul(O,G),n.mul(k,$));return Y&&lt}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:P}=r,O=n.mul(P,Gh),{X:$,Y:W,Z:k}=this,G=n.ZERO,Y=n.ZERO,lt=n.ZERO,dt=n.mul($,$),Ut=n.mul(W,W),j=n.mul(k,k),ht=n.mul($,W);return ht=n.add(ht,ht),lt=n.mul($,k),lt=n.add(lt,lt),G=n.mul(C,lt),Y=n.mul(O,j),Y=n.add(G,Y),G=n.sub(Ut,Y),Y=n.add(Ut,Y),Y=n.mul(G,Y),G=n.mul(ht,G),lt=n.mul(O,lt),j=n.mul(C,j),ht=n.sub(dt,j),ht=n.mul(C,ht),ht=n.add(ht,lt),lt=n.add(dt,dt),dt=n.add(lt,dt),dt=n.add(dt,j),dt=n.mul(dt,ht),Y=n.add(Y,dt),j=n.mul(W,k),j=n.add(j,j),dt=n.mul(j,ht),G=n.sub(G,dt),lt=n.mul(j,Ut),lt=n.add(lt,lt),lt=n.add(lt,lt),new I(G,Y,lt)}add(C){b(C);let{X:P,Y:O,Z:$}=this,{X:W,Y:k,Z:G}=C,Y=n.ZERO,lt=n.ZERO,dt=n.ZERO,Ut=r.a,j=n.mul(r.b,Gh),ht=n.mul(P,W),vt=n.mul(O,k),Ct=n.mul($,G),yt=n.add(P,O),Pt=n.add(W,k);yt=n.mul(yt,Pt),Pt=n.add(ht,vt),yt=n.sub(yt,Pt),Pt=n.add(P,$);let de=n.add(W,G);return Pt=n.mul(Pt,de),de=n.add(ht,Ct),Pt=n.sub(Pt,de),de=n.add(O,$),Y=n.add(k,G),de=n.mul(de,Y),Y=n.add(vt,Ct),de=n.sub(de,Y),dt=n.mul(Ut,Pt),Y=n.mul(j,Ct),dt=n.add(Y,dt),Y=n.sub(vt,dt),dt=n.add(vt,dt),lt=n.mul(Y,dt),vt=n.add(ht,ht),vt=n.add(vt,ht),Ct=n.mul(Ut,Ct),Pt=n.mul(j,Pt),vt=n.add(vt,Ct),Ct=n.sub(ht,Ct),Ct=n.mul(Ut,Ct),Pt=n.add(Pt,Ct),ht=n.mul(vt,Pt),lt=n.add(lt,ht),ht=n.mul(de,Pt),Y=n.mul(yt,Y),Y=n.sub(Y,ht),ht=n.mul(yt,vt),dt=n.mul(de,dt),dt=n.add(dt,ht),new I(Y,lt,dt)}subtract(C){return this.add(C.negate())}is0(){return this.equals(I.ZERO)}multiply(C){let{endo:P}=t;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let O,$,W=k=>F.cached(this,k,G=>wf(I,G));if(P){let{k1neg:k,k1:G,k2neg:Y,k2:lt}=T(C),{p:dt,f:Ut}=W(G),{p:j,f:ht}=W(lt);$=Ut.add(ht),O=E(P.beta,dt,j,k,Y)}else{let{p:k,f:G}=W(C);O=k,$=G}return wf(I,[O,$])[0]}multiplyUnsafe(C){let{endo:P}=t,O=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===Ja||O.is0())return I.ZERO;if(C===Wh)return O;if(F.hasCache(this))return this.multiply(C);if(P){let{k1neg:$,k1:W,k2neg:k,k2:G}=T(C),{p1:Y,p2:lt}=Ig(I,O,W,G);return E(P.beta,Y,lt,$,k)}else return F.unsafe(O,C)}toAffine(C){return S(this,C)}isTorsionFree(){let{isTorsionFree:C}=t;return o===Wh?!0:C?C(I,this):F.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=t;return o===Wh?this:C?C(I,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return df(C,"isCompressed"),this.assertValidity(),f(I,this,C)}toHex(C=!0){return di(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let D=s.BITS,F=new Vh(I,t.endo?Math.ceil(D/2):D);return I.BASE.precompute(8),I}function Gw(i){return Uint8Array.of(i?2:3)}function Ww(i,t){return{secretKey:t.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}var Yh={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},qw={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Xw=BigInt(0),Ef=BigInt(2);function Yw(i){let t=Yh.p,e=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%t,h=l*l*i%t,u=ni(h,e,t)*h%t,d=ni(u,e,t)*h%t,f=ni(d,Ef,t)*l%t,g=ni(f,s,t)*f%t,_=ni(g,r,t)*g%t,p=ni(_,a,t)*_%t,m=ni(p,c,t)*p%t,y=ni(m,a,t)*_%t,w=ni(y,e,t)*h%t,b=ni(w,o,t)*g%t,T=ni(b,n,t)*l%t,S=ni(T,Ef,t);if(!qh.eql(qh.sqr(S),i))throw new Error("Cannot find square root");return S}var qh=bo(Yh.p,{sqrt:Yw}),wo=Dg(Yh,{Fp:qh,endo:qw});var Ng={};function Xh(i,...t){let e=Ng[i];if(e===void 0){let n=$a(dg(i));e=Hs(n,n),Ng[i]=e}return $a(Hs(e,...t))}var Af=i=>i.toBytes(!0).slice(1),Rf=i=>i%Ef===Xw;function Tf(i){let{Fn:t,BASE:e}=wo,n=t.fromBytes(i),s=e.multiply(n);return{scalar:Rf(s.y)?n:t.neg(n),bytes:Af(s)}}function Bg(i){let t=qh;if(!t.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let e=t.create(i*i),n=t.create(e*i+BigInt(7)),s=t.sqrt(n);Rf(s)||(s=t.neg(s));let r=wo.fromAffine({x:i,y:s});return r.assertValidity(),r}var Ka=yo;function Fg(...i){return wo.Fn.create(Ka(Xh("BIP0340/challenge",...i)))}function Ug(i){return Tf(i).bytes}function $w(i,t,e=Ya(32)){let{Fn:n}=wo,s=nn(i,void 0,"message"),{bytes:r,scalar:o}=Tf(t),a=nn(e,32,"auxRand"),c=n.toBytes(o^Ka(Xh("BIP0340/aux",a))),l=Xh("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=Tf(l),d=Fg(h,r,s),f=new Uint8Array(64);if(f.set(h,0),f.set(n.toBytes(n.create(u+d*o)),32),!Og(f,s,r))throw new Error("sign: Invalid signature produced");return f}function Og(i,t,e){let{Fp:n,Fn:s,BASE:r}=wo,o=nn(i,64,"signature"),a=nn(t,void 0,"message"),c=nn(e,32,"publicKey");try{let l=Bg(Ka(c)),h=Ka(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=Ka(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let d=Fg(s.toBytes(h),Af(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(d))),{x:g,y:_}=f.toAffine();return!(f.is0()||!Rf(_)||g!==h)}catch{return!1}}var ja=(()=>{let e=(n=Ya(48))=>Sg(n,Yh.n);return{keygen:Sf(e,Ug),getPublicKey:Ug,sign:$w,verify:Og,Point:wo,utils:{randomSecretKey:e,taggedHash:Xh,lift_x:Bg,pointToBytes:Af},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();function Cf(){let i=ja.utils.randomSecretKey();return{secret:i,pubkey:di(ja.getPublicKey(i))}}var zg=({pubkey:i,created_at:t,kind:e,tags:n,content:s})=>di($a(og(JSON.stringify([0,i,t,e,n,s]))));function If(i,t){let e={pubkey:i.pubkey,created_at:Math.floor(Date.now()/1e3),kind:1,tags:[],content:t},n=zg(e);return{...e,id:n,sig:di(ja.sign(yn(n),i.secret))}}function kg(i,t=i.content){return ja.verify(yn(i.sig),yn(zg({...i,content:t})),yn(i.pubkey))}function Hg(i){let t="qpzry9x8gf2tvdw0s3jn54khce6mua7l",e=[],n=0,s=0;for(let c of yn(i)){for(n=n<<8|c,s+=8;s>=5;s-=5)e.push(n>>s-5&31);n&=(1<<s)-1}s&&e.push(n<<5-s&31);let r=c=>c.reduce((l,h)=>[996825010,642813549,513874426,1027748829,705979059].reduce((u,d,f)=>l>>>25>>f&1?u^d:u,(l&33554431)<<5^h),1),o=[..."npub"].map(c=>c.charCodeAt(0)),a=r([...o.map(c=>c>>5),0,...o.map(c=>c&31),...e,0,0,0,0,0,0])^1;return`npub1${[...e,...Array.from({length:6},(c,l)=>a>>>5*(5-l)&31)].map(c=>t[c]).join("")}`}var ge=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Mt=(i,t,e)=>i+(t-i)*e,Ws=i=>(i=ge(i))*i*(3-2*i),It=(i,t,e)=>Ws((e-i)/(t-i)),oe=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),je=Math.PI*2;function ec(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var K=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),u3=Object.keys(K).length,Yg=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],mt=Object.fromEntries(Yg.map((i,t)=>[i,t])),Zw={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Jw={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Kw={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},jw=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Lf=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Qw=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],tS=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Gi=(i,t)=>i[Math.floor(t*i.length)%i.length];function eS(i,t){let e=ec(i+11),n=Gi(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Gi(["none","none","flat","beanie","none","hat","flat","none","beanie"],e()),r=!t&&e()<.2,o={skin:Gi(jw,e()),coat:Gi(Lf,e()),legs:Gi(Qw,e()),accent:Gi(Lf,e()),hair:r?"#e9e2d6":Gi(tS,e()),trim:Gi(Lf,e()),shoe:Gi(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:Mt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:Gi(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&s!=="hat"&&e()<.3?.4+e()*.6:0,scarf:e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function nS({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?Kw[i]:eS(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let c={...Zw,...a,...s,child:e};return n&&(c.height=n),o||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...Jw,...a.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=t+(i?i.length*13+i.charCodeAt(0):0),c}function iS(i){let t=i.height,e=i.child?ge((1.5-t)/.5):0,n=Mt(.136,.121,e),s=t-n*2,r=s*Mt(.606,.575,e),o=s*Mt(.958,.945,e),a=t/1.68,c=Mt(.158,.142,e)*i.wide*Mt(1,a,.8),l=(o-r)*Mt(.55,.6,e),h=l*.86,u=1+i.belly*.1,d=[c+l*.16*u,o-.03-l*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],g=([w,b,T])=>[-w,b,T],_=.078*Mt(1,a,.7)*(1+i.belly*.2),p=.07*Mt(1,a,.6),m=Mt(p,r,.515),y=[];y[K.pelvis]=[0,r+.03*a,0],y[K.spine]=[0,Mt(r,o,.3),-.01],y[K.chest]=[0,Mt(r,o,.62),-.015],y[K.neck]=[0,o+.01,-.012],y[K.head]=[0,s+.03*a,0],y[K.armL]=[c,o-.03,-.012],y[K.foreL]=d,y[K.handL]=f,y[K.armR]=g(y[K.armL]),y[K.foreR]=g(d),y[K.handR]=g(f),y[K.legL]=[_,r,0],y[K.shinL]=[_,m,.012],y[K.footL]=[_,p,-.01],y[K.legR]=g(y[K.legL]),y[K.shinR]=g(y[K.shinL]),y[K.footR]=g(y[K.footL]);for(let w of["skirtF","skirtB","skirtL","skirtR"])y[K[w]]=[0,r+.03*a,0];return y[K.skirtF2]=[0,m,.09],y[K.skirtB2]=[0,m,-.09],y[K.tail]=[.05*a,o+.02,.1*a],y[K.tail2]=[.06*a,o-.17*a,.13*a],y[K.lamp]=[0,0,0],y[K.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:c,arm:l,fore:h,hx:_,ankle:p,knee:m,thigh:r-m,shin:m-p,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Uf=class{constructor(t,e){this.detail=t,this.random=ec(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:c=.0016,from:l=0,to:h=je}){let u=Array.isArray(e)?e:Array.from({length:e+1},(w,b)=>b/e),d=a?t+1:t,f=this.points.length/3,g=[];for(let w of u)for(let b=0;b<d;b++)g.push(n(l+(h-l)*b/t,w,b,t));let _=[];for(let w=0;w+1<u.length;w++)for(let b=0;b<t;b++){let T=w*d+b,S=w*d+(b+1)%d,v=T+d,E=S+d,I=(b+w)%2?[T,S,v,S,E,v]:[T,S,E,T,E,v];_.push(...o?I.reverse():I)}let p=()=>{let w=g.map(()=>[0,0,0]);for(let b=0;b<_.length;b+=3){let[T,S,v]=[g[_[b]],g[_[b+1]],g[_[b+2]]],[E,I,D,F,V,C]=[S[0]-T[0],S[1]-T[1],S[2]-T[2],v[0]-T[0],v[1]-T[1],v[2]-T[2]],P=[I*C-D*V,D*F-E*C,E*V-I*F];for(let O=0;O<3;O++)for(let $=0;$<3;$++)w[_[b+O]][$]+=P[$]}for(let b of w){let T=Math.hypot(...b)||1;for(let S=0;S<3;S++)b[S]/=T}return w},m=p();c>0&&(g.forEach((w,b)=>{let T=g[b+(b%d===d-1?-1:1)],S=(this.random()-.5)*2*c*ge(Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2])/.009);for(let v=0;v<3;v++)w[v]+=m[b][v]*S}),m=p());let y=0;for(let w of u)for(let b=0;b<d;b++,y++){let T=l+(h-l)*b/t,[S,v=1,E=0]=s(T,w,g[y]);this.points.push(...g[y]),this.normals.push(...m[y]),this.slots.push(S),this.shades.push(v),this.warms.push(E);let I=r(g[y],T,w).filter(([,F])=>F>.004).sort((F,V)=>V[1]-F[1]).slice(0,4),D=I.reduce((F,[,V])=>F+V,0)||1;for(let F=0;F<4;F++)this.bones.push(I[F]?.[0]??0),this.weights.push((I[F]?.[1]??0)/D)}for(let w of _)this.index.push(f+w)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:c}){let l=a?new rn().setFromEuler(new ci(...a)):void 0,h=new B;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:c,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*e[0],-Math.cos(f)*e[1],Math.cos(u)*Math.sin(f)*e[2]),l&&h.applyQuaternion(l),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:c,inside:l=!1}){let h=ys(t.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[u,d,f,g,_]=[new B,new B,new B,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!l,at:(p,m)=>{h(m,g),h(Math.min(1,m+.01),_);let y=h(Math.max(0,m-.01),[]);u.set(_[0]-y[0],_[1]-y[1],_[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let w=g[3],b=c?c(p,m):1,[T,S]=[Math.sin(p)*w*b,Math.cos(p)*w*g[4]*o*b];return[g[0]+d.x*T+f.x*S,g[1]+d.y*T+f.y*S,g[2]+d.z*T+f.z*S]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:c=6,paint:l,bind:h,round:u=0}){let[d,f]=[this.count(a,2)+2,this.count(c,2)+2],g=.01,_=(m,y)=>ge((m-1)/(y-2)),p=(m,y,w)=>{let b=Mt(e,n,m),T=Mt(s,r,y);u&&(b=Mt(b,(e+n)/2,u*(1-y)**4));let S=t(b,T),[v,E]=[t(b+g,T),t(b,T+g)],[I,D,F,V,C,P]=[v[0]-S[0],v[1]-S[1],v[2]-S[2],E[0]-S[0],E[1]-S[1],E[2]-S[2]],O=[D*P-F*C,F*V-I*P,I*C-D*V],$=Math.hypot(...O)||1;return S.map((W,k)=>W+O[k]/$*w)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(m,y)=>{let[w,b]=[Math.round(m*d),Math.round(y*f)],T=w===0||b===0||w===d||b===f;return p(_(w,d),_(b,f),T?-.004:o)}})}};function ys(i){let t=i.length-1;return(e,n=[])=>{let s=ge(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o*o*o);return n}}function sS(i,t){let e=new Uf(t,i.seed),n=iS(i),{at:s,k:r,hip:o,shoulder:a,knee:c,ankle:l,top:h,skull:u,sw:d,arm:f,fore:g}=n,_=t>.6,p=ec(i.seed+3),m=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",y=Mt(1,r,.75)*Mt(1,i.wide,.7),w=(N,U=1,M=0)=>()=>[N,U,M],b=(...N)=>()=>N.map(U=>[U,1/N.length]),T=Math.max(.03,i.hem*o),S=Mt(o,a,.7),v=Mt(o,a,.36),E=i.belly,I=i.hunch,D=i.garment==="dress"?.93:1,F=i.flare*(m?1.6:1),V=[o+.02,.158+E*.035+F*.35,.122+E*.07+F*.25,.128+E*.02+F*.3,.2],C=[...m?[[T,.165+F,.15+F*.8,.155+F,1],[Mt(T,o,.45),.162+F*.75+E*.02,.14+F*.6+E*.035,.148+F*.7,.75]]:[[T,.163+F+E*.03,.128+F+E*.06,.132+F+E*.02,.35]],V,[v,(.138+E*.066)*D,.108+E*.105,.098+E*.01+I*.02,.05],[S,.158+E*.022,.118+E*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+E*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([N,U,M,x,R])=>[N,U*y*(N>S-.01?d/(.158*y):1),M*y,x*y,R]),P=ys(C),O=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],$=N=>.55*Math.sin(O[0]*N+O[2])+.45*Math.sin(O[1]*N+O[3]+Math.sin(N)*1.3),W=[],k=(N,U,M=1)=>{P(U,W);let[x,R,H,z,Q]=W,[nt,Z]=[Math.sin(N),Math.cos(N)],J=.86,ot=M*(1+Q*(i.garment==="dress"?.1:m?.07:.05)*$(N));return[Math.sign(nt)*Math.abs(nt)**J*R*ot,x+(m?Q*.012*$(N+.4):0),Math.sign(Z)*Math.abs(Z)**J*(Z>0?H:z)*ot-.006-I*.012*It(v,S,x)]},G=N=>{let[U,M]=[0,1];for(let x=0;x<18;x++)P((U+M)/2,W)[0]<N?U=(U+M)/2:M=(U+M)/2;return U},Y=(N,U)=>{let M=N[1],x=It(Mt(o,a,.42),Mt(o,a,.75),M),R=It(o+.02,Mt(o,a,.36),M)-x,H=It(a-.005,a+.05,M)*.7,z=It(o+.07*r,o-.1*r,M)*(m?1:.8),Q=It(c+.1*r,c-.07*r,M),[nt,Z]=[Math.sin(U)**2,Math.cos(U)],J=Z>0?Z*Z:0,ot=Z<0?Z*Z:0;return[[K.neck,H],[K.chest,x-H],[K.spine,R],[K.pelvis,Math.max(0,1-x-R)*(1-z)],[K.skirtF,z*J*(1-Q)],[K.skirtB,z*ot*(1-Q)],[lt(U)?K.skirtL:K.skirtR,z*nt*(1-Q*.88)],[K.skirtF2,z*Q*(J+(Z>0?nt*.88:0))],[K.skirtB2,z*Q*(ot+(Z>0?0:nt*.88))]]},lt=N=>Math.sin(N)>=0,dt=(N,U)=>1-.2*Math.abs(Math.sin(N))**3*It(o-.1,o+.1,U)*It(a,S,U),Ut=C.length,j=mt.coat,ht=i.belt?[G(v-.022*r),G(v+.022*r)]:[2,2],vt=N=>{if(!i.bands)return!1;let U=(N-T)/r;return U>.045&&U<.075||U>.095&&U<.16||U>.18&&U<.195},Ct=[];if(i.bands)for(let N of[.045,.075,.095,.16,.18,.195])Ct.push(G(T+N*r)-.002,G(T+N*r)+.002);if(i.piping)for(let N of[.018,.038])Ct.push(G(T+N*r)-.002,G(T+N*r)+.002);let yt=Array.from({length:e.count(m?26:20,8)+1},(N,U,M)=>U/e.count(m?26:20,8)),Pt=[...new Set([...yt,..._?Ct:[]])].filter(N=>N>=0&&N<=1).sort((N,U)=>N-U);e.net({cols:e.count(44,9),rows:Pt,at:(N,U)=>k(N,U),bind:Y,rough:.0022*r,paint:(N,U,M)=>{let x=M[1],R=dt(N,x)*(.8+.2*It(T,T+.45*r,x))*(1-.3*de($(N))*It(o+.05,T,x));if(vt(x-(m?.012*$(N+.4):0)))return[mt.trim,R];let H=x-T-.012*$(N+.4)*(m?1:0);return i.piping&&H>.018*r&&H<.038*r?[mt.trim,R]:[j,R]}});function de(N){return ge(-N)}t>.15&&e.net({cols:e.count(28,8),rows:_?2:1,flip:!0,rough:0,at:(N,U)=>{let M=k(N,U*.16,.965);return U===0?k(N,0,1):M},bind:Y,paint:(N,U)=>[mt.lining,.9-U*.5]});let kt=(N,U,M,x,R)=>e.patch(k,[M,x],[G(N),G(U)],{bind:Y,...R});if((_||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:Y,at:(N,U)=>k(N,Mt(ht[0],ht[1],U),U===0||U===1?.99:_?1.085:1.12),paint:w(i.garment==="dress"?mt.accent:mt.trim,.95)}),_){if(i.garment==="coat"||i.garment==="jacket"){kt(T+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:w(mt.coat,1.06)});for(let N=0;N<(i.buttons?5:4);N++){let U=k(.085,G(Mt(o-.02,a-.07*r,N/(i.buttons?4:3))));e.ball([U[0],U[1],U[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Y(U,.05),paint:w(i.buttons?mt.metal:mt.trim,1.1)})}if(i.buttons)for(let N=0;N<5;N++){let U=k(-.42,G(Mt(o-.02,a-.07*r,N/4)));e.ball([U[0],U[1],U[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Y(U,-.4),paint:w(mt.metal,1.1)})}}if(i.pockets){for(let N of[1,-1]){let U=m?o-.1*r:o-.075*r;kt(U-.02*r,U+.095*r,N*.42,N*1,{lift:.009,paint:(M,x)=>[mt.coat,x>.8?.8:1.05],round:.12}),kt(U+.075*r,U+.1*r,N*.4,N*1.02,{lift:.013,rows:2,paint:w(mt.trim,1)})}m||kt(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:w(mt.coat,1.06)})}}if(i.apron){let N=m?Math.max(T+.1,o*.35):o*.56,U=m?k:(H,z)=>{let Q=Mt(N,a-.08*r,z),nt=k(H,G(Math.max(Q,T))),Z=ge((o+.06-Q)/(o*.5));return[nt[0]*(1+Z*.06),Q,nt[2]+.012+Z*.012*(1+Math.sin(H*7))-Z*Z*.03]},M=(H,z)=>Mt(.52,1.18,It(.78,.66,z))*(H*2-1),x=e.count(16,4)+2,R=e.count(20,5)+2;if(e.net({cols:x,rows:R,open:!0,from:0,to:1,rough:.001,bind:(H,z,Q)=>Y(H,M(z,Q)),at:(H,z)=>{let[Q,nt]=[ge((H*x-1)/(x-2)),ge((z*R-1)/(R-2))],Z=H===0||H===1||z===0||z===1,J=U(M(Q,nt),m?Mt(G(N),G(S+.02),nt):nt),ot=Math.hypot(J[0],J[2])||1,at=Z?-.004:.012;return[J[0]+J[0]/ot*at,J[1],J[2]+J[2]/ot*at]},paint:(H,z)=>[mt.apron,(.9+.12*z)*(Math.abs(H-.5)>.47?.92:1)]}),_){m||e.net({cols:30,rows:[0,.3,.7,1],bind:Y,at:(H,z)=>{let Q=k(H,G(v+(z-.5)*.028*r+.005),z===0||z===1?1:1.075);return[Q[0],Q[1],Q[2]+.004]},paint:w(mt.apron,.82)});for(let H of[1,-1])e.tube([0,.35,.7,1].map(z=>{let Q=Mt(a-.09*r,a+.03*r,z),nt=k(H*Mt(.5,1.7,z),G(Q));return[nt[0]*1.03,nt[1]+.006,nt[2]+.012*(1-z),.0085,.6]}),{cols:6,bind:se(K.chest),paint:w(mt.apron,.85)})}}function se(N){return()=>[[N,1]]}let ve=.062*y*(1+E*.25),ne=i.garment==="dress";for(let N of[1,-1]){let[U,M,x]=N>0?[K.legL,K.shinL,K.footL]:[K.legR,K.shinR,K.footR],R=n.hx*N,H=J=>{let ot=It(c+.05*r,c-.05*r,J[1]);return[[U,1-ot],[M,ot]]},z=ne?.7:1;e.tube([[R,o-.01,0,ve*1.12],[R,Mt(o,c,.5),.004,ve*1.02*z],[R,c,.012,ve*.9*z],[R,Mt(c,l,.5),-.004,ve*.86*z],[R,l+.01,-.012,ve*(ne?.6:.88)]],{cols:13,rows:e.count(12,5),bind:H,paint:(J,ot)=>[mt.legs,.72+.28*ot-(ot>.97?.3:0)],rough:.002});let Q=.95*Mt(1,r,.85),nt=ys([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[x,1]],rough:.001,flip:!0,at:(J,ot)=>{nt(ot,Z);let[at,L]=[Math.sin(J),Math.cos(J)],it=ot>.4?.008*It(.4,1,ot):0;return[R+at*Z[1]*Q*(L<0?1.04:.95)+N*.012*It(.3,1,ot),(L>0?Z[2]*L**.8*Q+.02:.02+L*.02)+it,(Z[0]+.004)*Q]},paint:(J,ot,at)=>[mt.shoe,at[1]<.016?.55:.95+.12*oe(ot,.85,.12)]}),e.tube([[R,l+.045*r,-.012,.045*Q],[R,l+.01,-.01,.043*Q],[R,.03,-.004,.036*Q]],{cols:11,rows:_?3:[0,1],bind:()=>[[x,1]],paint:w(mt.shoe,.9)})}let Be=i.sleeves==="rolled",Me=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let N of[1,-1]){let[U,M,x]=N>0?[K.armL,K.foreL,K.handL]:[K.armR,K.foreR,K.handR],[R,H,z]=[s[U],s[M],s[x]],Q=.05*y*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),nt=(ft,gt,wt)=>ft.map((zt,pt)=>Mt(zt,gt[pt],wt)),Z=ft=>{let gt=It(H[1]+.045*r,H[1]-.045*r,ft[1]);return[[U,1-gt],[M,gt]]},ot=[[...[R[0]-N*.05*r,R[1]+.014*r,R[2]],.004],[R[0]-N*.026*r,R[1]-.004*r,R[2],Q*.86,1.2],[...nt(R,H,.13),Q*1.12,1.16],[...nt(R,H,.55),Q*1.04,1.08],[...H,Q*.96],...Be?[[...nt(H,z,.1),Q*1.08]]:[[...nt(H,z,.5),Q*Mt(.92,1.1,Me),Mt(1,1.25,Me)],[...nt(H,z,.93),Q*Mt(.84,1.25,Me),Mt(1,1.6,Me)]]];e.tube(ot,{cols:13,rows:e.count(18,6),bind:Z,rough:.002,paint:(ft,gt)=>[mt.coat,(.86+.16*It(0,.4,gt))*(Math.sin(ft)*N<-.3?.82:1)*(Be&&gt>.93?1.12:1)]});let at=ot[ot.length-1];if(_){let ft=Be?nt(H,z,.02):nt(H,z,.78),gt=i.cuffs||i.piping||i.bands?mt.trim:mt.coat;(!Me||i.bands)&&e.tube([[...ft,at[3]*.985],[...nt(ft,at.slice(0,3),.1),at[3]*1.1],[...nt(ft,at.slice(0,3),.95),at[3]*1.1],[...nt(ft,at.slice(0,3),1.04),at[3]*.9]].map(wt=>[...wt,at[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:w(Be?mt.coat:gt,1.05),rough:8e-4}),e.tube([[...at.slice(0,3),at[3]*.98,at[4]??1],[...nt(at.slice(0,3),H,.06),at[3]*.8,at[4]??1],[...nt(at.slice(0,3),H,.2),.002]],{cols:13,rows:3,bind:Z,paint:w(mt.lining,.8),rough:0,inside:!0})}e.tube([[...nt(H,z,Be?.02:.6),.034*y*(Be?1.05:1)],[...nt(H,z,.6),.032*y],[...z,.0235*y],[z[0],z[1]-.014,z[2]+.002,.024*y]],{cols:10,rows:_?4:[0,1],bind:se(M),paint:w(mt.skin,.96)});let L=1*Mt(1,r,.75),it=-N,ut=[[z[0],z[1]+.012,z[2],.021*L,1.05],[z[0],z[1]-.024*L,z[2]+.004,.0205*L,1.75],[z[0]+it*.002,z[1]-.06*L,z[2]+.008,.019*L,2.05],[z[0]+it*.012*L,z[1]-.094*L,z[2]+.012,.0165*L,2],[z[0]+it*.028*L,z[1]-.122*L,z[2]+.012,.0125*L,1.95],[z[0]+it*.036*L,z[1]-.132*L,z[2]+.012,.003,1.6]];e.tube(ut,{cols:14,rows:e.count(12,4),bind:se(x),rough:8e-4,paint:(ft,gt)=>[mt.skin,1-.1*It(.5,1,gt)*(.5+.5*Math.cos(Math.cos(ft)*9)),.25*It(.6,1,gt)]}),_&&e.tube([[z[0]+it*.004,z[1]-.018*L,z[2]+.02*L,.012*L],[z[0]+it*.012*L,z[1]-.045*L,z[2]+.041*L,.0125*L],[z[0]+it*.022*L,z[1]-.072*L,z[2]+.047*L,.01*L],[z[0]+it*.026*L,z[1]-.082*L,z[2]+.046*L,.002]],{cols:8,rows:7,bind:se(x),paint:w(mt.skin,.98),rough:5e-4})}let Zt=[0,h+u*.98,.012*r],_e=u*.76,Qe=u*.86,ae=se(K.head),bn=i.child,Ve=(N,U,M=0,x=1)=>{let R=Math.sqrt(Math.max(0,1-Math.abs(U)**2.25)),H=Math.cos(N),z=Math.sin(N),Q=Math.atan2(z,H),nt=Mt(bn?.86:.74,1,It(-1,.05,U)),Z=z*_e*R*nt,J=H*Qe*R*(H>0?Mt(.93,1,It(-1,-.2,U)):Mt(.72,1.06,It(-.9,.2,U)));if(x&&H>0){let at=oe(Q,0,.17)*(U<-.16?It(-.27,-.16,U):It(.3,-.16,U))*u*(bn?.13:.235),L=(oe(Q,.4,.2)+oe(Q,-.4,.2))*oe(U,.02,.12)*u*.014,it=oe(Q,0,.75)*oe(U,.27,.09)*u*.045,ut=oe(Q,0,.3)*(oe(U,-.43,.05)-.8*oe(U,-.5,.03)+oe(U,-.56,.05))*u*.028,ft=oe(Q,0,.4)*oe(U,-.8,.16)*u*.07,gt=(oe(Q,.72,.3)+oe(Q,-.72,.3))*oe(U,-.2,.2)*u*.03;J+=at+it+ft+ut-L+gt*.6,Z+=Math.sign(z)*gt}let ot=Math.hypot(Z/_e,J/Qe,U)||1;return[Zt[0]+Z+Z/_e/ot*M,Zt[1]+U*u+U/ot*M,Zt[2]+J+J/Qe/ot*M]},Un=N=>N-.6*Math.sin(N),X=(N,U=1)=>Array.from({length:N+1},(M,x)=>-Math.cos((.02+x/N*(1-.03))*Math.PI)*U);if(e.net({cols:e.count(48,9),rows:X(_?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ae,at:(N,U)=>Ve(Un(N),U),paint:(N,U)=>{let M=Un(N),x=Math.atan2(Math.sin(M),Math.cos(M)),R=(oe(x,.4,.17)+oe(x,-.4,.17))*oe(U,.075,.075),H=_?oe(x,0,.19)*oe(U,-.5,.03):0,z=(oe(x,.62,.28)+oe(x,-.62,.28))*oe(U,-.2,.17);return[mt.skin,1-R*.2-H*.4-.22*It(-.6,-1,U),z*.62+R*.3+.1+oe(x,0,.16)*oe(U,-.14,.1)*.5+H*.7]}}),_)for(let N of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([M,x,R])=>[...Ve(N*M,x,3e-4),.0021*R*u/.13]),{cols:6,rows:10,bind:ae,paint:w(mt.skin,.2),rough:0});let U=i.moustache||i.beard?1.7:1;(!i.glasses||U>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([M,x,R])=>[...Ve(N*M,x,5e-4),.0031*U*R*u/.13,1.2]),{cols:6,rows:9,bind:ae,paint:w(mt.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:_?4:[0,1],bind:N=>[[K.neck,.6],[N[1]>a+.05?K.head:K.chest,.4]],paint:(N,U)=>[mt.skin,.72+.1*U]}),_&&!["bob","long"].includes(i.hair))for(let N of[1,-1]){let U=Ve(N*1.62,0,.004);e.ball(U,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,N*-.35,N*.12],bind:ae,paint:(M,x)=>[mt.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([U[0]+N*.006,U[1]-u*.33,U[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ae,paint:w(mt.trim,1.15),rough:0})}let un=(N,U,M,{rows:x=36,cols:R=56,paint:H,bind:z=ae,low:Q=-1,move:nt,rough:Z=.0018}={})=>{let J=e.count(x,8),ot=at=>_?at-.42*Math.sin(at):at;e.net({cols:e.count(R,9),rows:X(J).map(at=>Math.max(Q,at)),rough:Z*(_?1:.5),bind:z,at:(at,L)=>{at=ot(at);let it=Math.atan2(Math.sin(at),Math.cos(at)),ut=N(it,L),ft=Ve(at,L,Mt(-.018,typeof U=="function"?U(it,L):U,ut),0);return nt?nt(ft,it,L):ft},paint:H?(at,L)=>(at=ot(at),H(Math.atan2(Math.sin(at),Math.cos(at)),L)):(at,L)=>[M,.86+.16*It(-.2,.9,L)+.06*Math.sin(at*13)]})},Ee=(N,U)=>{let M=Math.sin(N)*Math.sqrt(Math.max(0,1-U*U));return Math.abs(M)<.035?-1.6:Math.sin(Math.abs(M)*34+U*2)},Te=(N,U=11)=>.0026*Math.sin(N*U+1.3*Math.sin(N*3))*(_?1:0);if(i.hair!=="none"||i.head==="none"){let N=i.hair==="none"?"short":i.hair,U=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(N==="short"&&un((M,x)=>{let R=Math.abs(M),H=R<.95?.44+.1*Math.sin(M*1.5+.6):R<1.42?Mt(.42,-.16,It(.95,1.3,R)):R<1.85?.2:Mt(0,-.62,It(1.85,2.3,R));return It(H-.05,H+.09,x)},(M,x)=>u*U*(.11+.12*It(.2,.8,x)+.1*oe(M,.45,.9)*oe(x,.66,.26))+(_?.0042*Math.sin(M*7+x*6)*It(.98,.7,x)*It(.1,.5,x+Math.abs(M)*.3):0),mt.hair,{rows:42,move:(M,x,R)=>[M[0]+.01*It(.3,1,R),M[1],M[2]],paint:(M,x)=>[mt.hair,.88+.1*It(0,.9,x)+.12*Math.sin(M*7+x*6)*It(.98,.7,x)]}),N==="bob"||N==="long"){let M=N==="bob"?-.72:-1;un((x,R)=>{let H=Math.abs(x),z=H<.78?.36:Mt(.36,-1.2,It(.78,.98,H));return It(z-.03,z+.07,R)},(x,R)=>u*(U*.12+.1*It(.5,-.5,R)+.05)+Te(x,14),mt.hair,{rows:40,low:M,move:(x,R,H)=>{let z=It(.55,.95,Math.abs(R)),Q=It(0,-1,H)*z,nt=N==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,H)**2)),J=Mt(1,ge(.95/Z,1,N==="bob"?2.4:2.1),Q);return[x[0]*J,x[1]-Q*u*nt,(x[2]-Zt[2])*J+Zt[2]-Q*(N==="bob"?0:.012)]},paint:(x,R)=>[mt.hair,.9+.3*oe(R,.42,.13)+.08*Math.sin(x*14)-(R<-.93?.4:0)]})}N==="bun"&&(un((M,x)=>{let R=Math.abs(M),H=R<1.25?Mt(.5,.2,It(0,1.2,R)):Mt(.1,-.5,It(1.25,2.2,R));return It(H-.05,H+.1,x)},(M,x)=>u*(.1+.05*oe(x,.55,.3))*U+(_?.003*Ee(M,x):0),mt.hair,{rows:44,rough:8e-4,paint:(M,x)=>[mt.hair,.9+.09*Ee(M,x)]}),e.ball([0,Zt[1]+u*.62,Zt[2]-Qe*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ae,paint:(M,x)=>[mt.hair,.9+.12*Math.sin(M*3+x*9)]}),_&&e.tube([[-.05*r,Zt[1]+u*.8,Zt[2]-Qe*1.2,.002],[-.045*r,Zt[1]+u*.78,Zt[2]-Qe*1.2,.004],[.06*r,Zt[1]+u*.45,Zt[2]-Qe*1.12,.0035],[.066*r,Zt[1]+u*.43,Zt[2]-Qe*1.12,.002]],{cols:6,rows:5,bind:ae,paint:w(mt.trim,1),rough:0})),N==="curls"&&un((M,x)=>{let R=Math.abs(M),H=R<.9?.42:Mt(.42,-.55,It(.9,1.3,R));return It(H-.06,H+.12,x)},(M,x)=>u*(U<1?.03+.3*It(.3,.05,x):1)*(.42+.05*Math.sin(M*7+x*5)+.05*Math.sin(x*13-M*4)),mt.hair,{rough:.006})}if(i.beard){let N=i.beard;un((U,M)=>{let x=Math.abs(U),R=x<.36?-.4+.1*It(0,.36,x):Mt(-.3,.18,It(.36,1.3,x)),H=oe(U,0,.17)*oe(M,-.5,.045);return It(R+.06,R-.08,M)*It(1.62,1.42,x)*(1-H*.9)},(U,M)=>u*(.1+.3*N*oe(M,-.75,.4))+Te(U,17),mt.hair,{rows:40,move:(U,M,x)=>{let R=It(-.4,-1,x)*It(1.4,.5,Math.abs(M));return[U[0]*(1+.1*R),U[1]-R*u*.5*N,U[2]+R*u*.1]},paint:(U,M)=>[mt.hair,.94+.09*Math.sin(U*17+M*4)]})}if(i.moustache||i.beard)for(let N of[1,-1]){let U=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*U,-.42+(i.moustache?.03:-.05),.04,.012]].map(([M,x,R,H])=>[...Ve(M*N,x,R*u),H*u*U]),{cols:8,rows:e.count(8,3),bind:ae,paint:w(mt.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&_){let[N,U]=[Ve(1.45,.2,.008),Ve(2,.24,.02)].map(([R,H,z])=>[-R,H,z]),[M,x]=[N.map((R,H)=>R+(N[H]-U[H])*.62),N.map((R,H)=>R+(N[H]-U[H])*.84)];e.tube([[...U,.0045],[...N,.0045],[...M,.0045]],{cols:6,rows:3,bind:ae,paint:w(mt.trim,2.1),rough:0}),e.tube([[...M,.0045],[...x,8e-4]],{cols:6,rows:2,bind:ae,paint:(R,H)=>[H>.9?mt.lining:mt.paper,1],rough:0})}if(i.glasses)for(let N of[1,-1]){if(!_)break;let U=Ve(N*.42,.06,.018),[M,x]=[u*.235,N*.24];e.tube(Array.from({length:13},(H,z)=>{let Q=z/12*je,nt=Math.cos(Q)*M;return[U[0]+nt*Math.cos(x),U[1]+Math.sin(Q)*M*.96,U[2]-nt*Math.sin(x)+.004,.0034]}),{cols:6,rows:26,bind:ae,paint:w(mt.metal),rough:0});let R=[U[0]+N*M*Math.cos(x),U[1]+.008,U[2]-M*Math.abs(Math.sin(x))];e.tube([[...R,.003],[N*(_e+.008),Zt[1]+.012,Zt[2]+.02,.003],[N*(_e+.004),Zt[1]+.005,Zt[2]-.03,.002]],{cols:5,rows:4,bind:ae,paint:w(mt.metal),rough:0}),N>0&&e.tube([[-.016,U[1]+.006,U[2]+.004,.003],[0,U[1]+.012,U[2]+.01,.003],[.016,U[1]+.006,U[2]+.004,.003]],{cols:5,rows:4,bind:ae,paint:w(mt.metal),rough:0})}let bt=(N,U,M)=>{let[x,R]=[N[1]-Zt[1],N[2]-Zt[2]];return[N[0]+M*x,N[1]-U*R-M*N[0],N[2]+U*x]},we=(N,{cols:U=30,slot:M,bind:x=ae,turn:R=[0,0],squash:H=[1,1],paint:z,wave:Q=()=>0,rows:nt})=>{let Z=ys(N.map(([ot,at,L=0])=>[ot,at,L])),J=[];e.net({cols:e.count(U,7),rows:nt??e.count(N.length*3.2,N.length),bind:x,rough:.0014,at:(ot,at)=>{Z(at,J);let L=1+Q(ot,at);return bt([Math.sin(ot)*J[1]*u*H[0]*L,Zt[1]+J[0]*u,Zt[2]+Math.cos(ot)*J[1]*u*H[1]*L+J[2]*u],...R)},paint:z??((ot,at)=>[M,.86+.2*at])})};if(i.head==="flat"){we([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:mt.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(U,M)=>[mt.accent,.78+.26*M+.05*Math.sin(U*8)]});let N=e.count(14,5);for(let U of[0,1])e.net({cols:N,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!U,rough:6e-4,bind:ae,at:(M,x)=>[Math.sin(M)*u*.95,Zt[1]+u*(.52-x*.16-U*.05),Zt[2]+Math.cos(M)*u*(1+x*.4*Math.cos(M))],paint:w(mt.accent,U?.45:.9)})}if(i.head==="cap"){we([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:mt.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(U,M)=>[mt.trim,.95]}),we([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:mt.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(U,M)=>[mt.accent,.72+.4*M]});let N=e.count(16,6);for(let U of t>.15?[0,1]:[0])e.net({cols:N,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!U,rough:6e-4,bind:ae,at:(M,x)=>{let R=.92+x*.52*Math.cos(M*.9)**.7;return bt([Math.sin(M)*u*.95*(.92+x*.1),Zt[1]+u*(.42-x*.17-(1-Math.cos(M))*.05-U*.035),Zt[2]+Math.cos(M)*u*R*1.1],-.12,0)},paint:w(mt.lining,U?.6:1.5)});_&&e.ball(bt([0,Zt[1]+u*.86,Zt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ae,paint:w(mt.metal,1.1),rough:0})}if(i.head==="toque"&&(we([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:mt.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(N,U)=>[mt.accent,.92]}),we([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:mt.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(N,U)=>.05*Math.sin(N*9)*oe(U,.35,.35),paint:(N,U)=>[mt.accent,.78+.26*U+.07*Math.sin(N*9)]})),i.head==="beanie"&&(we([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:mt.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*24),paint:N=>[mt.accent,.85+.1*Math.sin(N*24)]}),we([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:mt.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*16)}),e.ball([0,Zt[1]+u*1.36,Zt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ae,paint:w(mt.trim),rough:.004})),i.head==="hat"){let N=(U,M)=>M<.4?.03*Math.sin(U*2+1):0;we([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:mt.accent,squash:[.95,1.08],turn:[-.14,.05],wave:N,paint:(U,M)=>M>.5&&M<.66?[mt.trim,.9]:[mt.accent,M<.2?.55:.95]})}if(i.collar&&_&&e.net({cols:34,rows:7,open:!0,from:.3,to:je-.3,rough:8e-4,bind:N=>[[K.chest,.7],[K.neck,.3]],at:(N,U)=>{let M=Math.min(N,je-N),x=oe(M,.42,.28),R=Math.sin(U*Math.PI*.5),H=Math.sin(U*Math.PI)*.034*r;return[Math.sin(N)*(.06+R*.044)*y*1.02,a+.026*r+H-U*U*(.032+.045*x)*r,Math.cos(N)*(.056+R*(.032+.036*x))*y+.004]},paint:(N,U)=>[i.piping?mt.trim:mt.coat,.85+.22*U]}),i.scarf){let N=e.count(12,5),U=(Q,nt,Z,J,ot)=>e.net({cols:e.count(36,8),rows:N,rough:.0025,bind:at=>[[K.neck,.45],[K.chest,.4],[K.head,.15]],at:(at,L)=>{let it=L*je,ut=J*(1+.1*Math.sin(at*5+ot)+.08*Math.sin(it*3+at*4));return[Math.sin(at)*(nt+Math.cos(it)*ut)*1.05,Z+Math.sin(it)*ut*1.15+.012*r*Math.sin(at*2+ot)-.012*r*Math.cos(at),Math.cos(at)*(nt+Math.cos(it)*ut)*1.02-.004]},paint:(at,L)=>[mt.accent,.84+.14*Math.cos(L*je)+.08*Math.sin(at*5+ot+L*12)]});U(0,.084*r,a+.02*r,.04*r,0),U(1,.074*r,a+.07*r,.034*r,2.2);let[M,x,R]=s[K.tail],H=.4*r,z=.42;e.tube([[M-.01,x+.02,R-.02,.012*r,z],[M,x-.01,R+.004,.036*r,.62],[M+.006,x-H*.4,R+.03*r,.046*r,z],[M+.01,x-H*.8,R+.028*r,.05*r,z*.8],[M+.01,x-H*.99,R+.026*r,.05*r,z*.7],[M+.01,x-H,R+.026*r,.004*r,z]],{cols:12,rows:e.count(16,6),bind:Q=>{let nt=It(x-.12*r,x-.24*r,Q[1]);return[[K.tail,1-nt],[K.tail2,nt]]},shape:(Q,nt)=>1+.07*Math.sin(Q*4+nt*3),paint:(Q,nt)=>_&&(nt>.74&&nt<.79||nt>.84&&nt<.89)?[mt.paper,.98]:[mt.accent,.86+.14*nt]})}if(i.shawl){let N=[],U=ys([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[Mt(a,o,.4),.262,.162,.185],[Mt(a,o,.64),.272,.172,.19],[Mt(a,o,.655),.262,.165,.18]].map(([M,...x])=>[M,...x.map(R=>R*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(M,x)=>{U(x,N);let[R,H]=[Math.sin(M),Math.cos(M)],z=It(.3,1,x),Q=z*(.24*r*Math.max(0,-H)**5+.13*r*oe(Math.atan2(R,H),.16,.34)-.05*r*Math.abs(R)),nt=1+z*.04*Math.sin(M*8+x*2)+.03*oe(Math.atan2(R,H)+x*.3,.2,.2);return[R*N[1]*nt,N[0]-Q,H*(H>0?N[2]:N[3])*nt-.012-I*.02*(1-z*.6)]},bind:(M,x)=>{let R=It(Mt(o,a,.3),Mt(o,a,.66),M[1]),H=It(.35,.8,Math.abs(Math.sin(x)))*It(a+.03,a-.07,M[1])*.9;return[[K.chest,R*(1-H)],[K.spine,(1-R)*(1-H)],[lt(x)?K.armL:K.armR,H]]},paint:(M,x)=>{let R=_&&(x>.72&&x<.77||x>.81&&x<.9),H=Math.sin(M*24)>0;return R&&(x<.8||H)?[mt.trim,.97]:[mt.accent,.8+.2*It(0,.5,x)+.05*Math.sin(M*8+x*2)]}}),_)for(let M=0;M<44;M++){let x=M/44*je,R=Math.cos(x);U(.97,N);let H=.24*r*Math.max(0,-R)**5+.13*r*oe(Math.atan2(Math.sin(x),R),.16,.34)-.05*r*Math.abs(Math.sin(x)),z=[Math.sin(x)*N[1]*.985,N[0]-H,R*(R>0?N[2]:N[3])*.985-.014],Q=It(.35,.8,Math.abs(Math.sin(x)))*.9;e.tube([[...z,.0055],[z[0]*1.01,z[1]-.022*r,z[2]*1.01,.005],[z[0]*1.015,z[1]-.045*r,z[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[K.spine,1-Q],[lt(x)?K.armL:K.armR,Q]],paint:w(mt.accent,.75)})}}if(i.garment==="cloak"){let N=[],U=ys([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[v,.255,.165,.19],[Mt(o,v,.1),.275,.185,.215],[Mt(o,v,.07),.262,.175,.2]].map(([M,...x])=>[M,...x.map(R=>R*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(M,x)=>{U(x,N);let R=1+.05*It(.3,1,x)*Math.sin(M*7+1);return[Math.sin(M)*N[1]*R,N[0],Math.cos(M)*(Math.cos(M)>0?N[2]:N[3])*R-.008]},bind:(M,x)=>{let R=It(Mt(o,a,.3),Mt(o,a,.7),M[1]),H=Math.sin(x)**2*It(a,a-.12,M[1])*.45;return[[K.chest,R*(1-H)],[K.spine,(1-R)*(1-H)],[lt(x)?K.armL:K.armR,H]]},paint:(M,x)=>[mt.coat,1.06-.12*x+.05*Math.sin(M*7+1)]})}if(i.satchel){let N=(.19+i.flare*.5)*y,U=o-.03*r,M=R=>[[K.pelvis,.75],[K.skirtL,.25]],x=(R,H,z,Q,nt,Z,J,ot,at=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:M,at:(L,it)=>{let ut=it*Math.PI,[ft,gt]=[Math.sin(L),Math.cos(L)],wt=Math.sin(ut)**at,zt=pt=>Math.sign(pt)*Math.abs(pt)**.4;return[R+zt(ft)*Q*wt,H-zt(Math.cos(ut))*nt,z+zt(gt)*Z*wt]},paint:w(J,ot)});x(N+.02*r,U-.03*r,.01,.036*r,.09*r,.12*r,mt.wood,.88),x(N+.032*r,U+.012*r,.01,.034*r,.052*r,.127*r,mt.wood,1.08),_&&e.ball([N+.068*r,U-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:M,paint:w(mt.trim,2.2),rough:0});for(let[R,H,z]of[[1.25,-.75,1],[1.9,3.85,-1]]){let Q=Array.from({length:9},(nt,Z)=>{let J=Z/8,ot=Mt(U+.05*r,a+.012*r,J),at=k(Mt(R,H,J),G(ot),1.05);return[at[0]+(J<.15?.012:0),at[1]+.008*J,at[2]+z*.004,.0125*r,.35]});e.tube(Q,{cols:6,rows:e.count(20,8),rough:0,bind:nt=>Y(nt,0).filter(([Z])=>![K.neck,K.skirtF,K.skirtF2].includes(Z)).concat([[K.chest,.01]]),paint:w(mt.wood,.8)})}}if(i.roll){let N=d+.022*r,U=a-.155*r,M=R=>[N+.02*R,U+R*.1,R-.02],x=()=>[[K.chest,1]];e.tube([[...M(-.27),.03*r],[...M(-.26),.034*r],[...M(0),.0335*r],[...M(.33),.034*r],[...M(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:x,rough:8e-4,paint:(R,H)=>[mt.paper,.92+.08*Math.cos(R*1+1)]});for(let[R,H]of[[.34,-.05],[-.27,.05]])e.tube([[...M(R),.031*r],[...M(R+H*.1),.022*r],[...M(R+H),.012*r],[...M(R+H*1.1),.001]],{cols:14,rows:4,bind:x,rough:0,paint:(z,Q)=>[Q>.5?mt.lining:mt.paper,Q>.3?.55:.8]});if(_)for(let R of[-.12,.2])e.tube([[...M(R),.034*r],[...M(R+.004),.037*r],[...M(R+.012),.037*r],[...M(R+.016),.034*r]],{cols:16,rows:3,bind:x,rough:0,paint:w(mt.trim,1.1)})}if(i.cup){let N=se(K.tool),U=ys([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),M=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:N,rough:4e-4,at:(x,R)=>(U(R,M),[Math.sin(x)*M[1],M[0],Math.cos(x)*M[1]]),paint:(x,R)=>R>.86?[mt.wood,.7]:R>.45&&R<.72?[mt.accent,.95]:[mt.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:N,paint:w(mt.paper),rough:0})}if(i.stick){let N=o*.93,U=se(K.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-N*.5,-.01,.0115],[0,-N+.02,0,.01],[0,-N,0,.007]],{cols:8,rows:e.count(24,8),bind:U,paint:(M,x)=>[x>.96?mt.lining:mt.wood,1-.1*Math.sin(x*40)],rough:.0014})}{let N=i.child?.8:1,U=se(K.lamp),M=e.points.length/3,x=(R,H,z=16)=>{let Q=ys(R),nt=[];e.net({cols:e.count(z,6),rows:e.count(R.length*2.4,R.length-1),bind:U,rough:4e-4,at:(Z,J)=>(Q(J,nt),[Math.sin(Z)*nt[1]*N,nt[0]*N,Math.cos(Z)*nt[1]*N]),paint:H})};if(_&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(R=>R.map(H=>H*N)),{cols:6,rows:18,bind:U,paint:w(mt.metal,.9),rough:0}),x([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(R,H)=>[mt.metal,.75+.5*H]),x([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[mt.glass,1]),x([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(R,H)=>[mt.metal,.6+.4*H]),_)for(let R=0;R<4;R++){let H=R/4*je+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([z,Q])=>[Math.sin(H)*Q*N,z*N,Math.cos(H)*Q*N,.0032*N]),{cols:5,rows:4,bind:U,paint:w(mt.metal,.8),rough:0})}e.lampFrom=M}return{clay:e,J:n,stick:o*.93}}var Eo=new Xt("#ffb45c"),rS=`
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
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function $g(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let c={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Xt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Eo.clone()},uLampAt:{value:new B},...a?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${rS}`).replace("#include <lights_physical_pars_fragment>",Vg(Kt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Vg(Kt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var wr;function Zg(){if(wr)return wr;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=ge(1-n);t.set([255,255,255,255*ge(s**3.2*.75+s**14)],e*4)}return wr=new wi(t,i,i),wr.magFilter=wr.minFilter=Je,wr.needsUpdate=!0,wr}var ct=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),So=Object.keys(ct).length,oS=Array.from({length:So},(i,t)=>t>=ct.Lx&&t<=ct.Rb||t>=ct.np&&t<=ct.nr?1:t>=ct.sp&&t<=ct.sr?.6:0),ie=(i,t=1,e=0)=>Math.sin(i*t+e),Wi=(i,t)=>(ie(i,.61,t)+ie(i,.37,t*2.3)+ie(i,.173,t*1.7))/2.2,Vn=(i,t,e,n,s,r=0,o=0,a=0)=>{let c=t>0?ct.Lx:ct.Rx;i[c]=e,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=o,i[c+5]=a},Gs=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?ct.fLx:ct.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Pf=(i,t,e,...n)=>{let s=e>0?ct.Lx:ct.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=Mt(i[s+o],n[o]??0,r)};function Gg(i,t,e){let{one:n}=t;n.roll&&Vn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Vn(i,-1,-.12,-.42+.012*ie(e,.9),.55,-.15,.35,-.15),n.stick&&Vn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?ct.Rx:ct.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=Mt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?ct.Lx:ct.Rx,c=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[a+l]=Mt(i[a+l],c[l],o)}}var Bf={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=ge(Wi(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[ct.hx]=.03*o,i[ct.hy]=-.012-.006*Math.abs(o),i[ct.pr]=.045*o,i[ct.py]=-.05*o,i[ct.sr]=-.06*o+.008*Wi(e,s+4),i[ct.sy]=.05*o+.03*Wi(e*.7,s+2),i[ct.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[ct.pp]=n.hunch*.1;let a=Wi(e*.8,s+9);i[ct.ny]=.42*Math.sign(a)*Ws(Math.abs(a)*1.9-.25),i[ct.np]=.05+.05*Wi(e*.6,s+7)+n.hunch*.12,i[ct.nr]=.05*Wi(e*.5,s+5)-.02*o,i[ct.breath]=Math.sin(e*1.45+s);for(let c of[1,-1]){let l=ge(-o*c);Vn(i,c,.13+n.belly*.06+.012*ie(e,.9,c+s),-.965,.07+.02*ie(e,.7,c*2+s)+n.hunch*.12,0,.12,.05),Gs(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}Gg(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),c=ge(a/1.2,.35,1.6),l=t.stride/s.hip,h=.61,u=Math.cos(je*(r-.03)),d=Math.sin(je*(r-.06));i[ct.hx]=.026*o.sway*d,i[ct.hy]=-.004-.009*o.bounce*c*Math.cos(je*2*(r-.045)),i[ct.hz]=.008*Math.sin(je*2*r),i[ct.py]=-.13*l*.8*u,i[ct.pr]=.045*o.sway*d,i[ct.pp]=.03+n.hunch*.1,i[ct.sp]=.055*c+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(je*2*r),i[ct.sy]=.24*l*.8*Math.cos(je*(r-.06)),i[ct.sr]=-.05*o.sway*d,i[ct.np]=.06+n.hunch*.1-.02*Math.cos(je*2*r-.6),i[ct.ny]=.1*Wi(e*.7,t.luck),i[ct.nr]=.02*o.sway*d,i[ct.breath]=Math.sin(e*2.2);for(let f of[1,-1]){let g=((f>0?r:r+.5)%1+1)%1,[_,p,m]=[0,0,0];if(g<h)_=l*(h/2-g),m=-.42*(1-It(0,.09,g))+.8*It(.36,h+.03,g)**1.3;else{let b=(g-h)/(1-h),T=-l*(1-h)*.8,[S,v]=[-l*h/2,l*h/2];_=(2*b**3-3*b*b+1)*S+(b**3-2*b*b+b)*T+(-2*b**3+3*b*b)*v+(b**3-b*b)*T,p=.055*o.bounce**.5*Math.sin(Math.PI*b)**1.2*(.6+.4*c),m=Mt(.8,-.42,It(0,.85,b))}Gs(i,f,-.018+.02*(o.sway-1),p,_+.015,m,.1);let y=-.52*o.swing*c**.6*Math.cos(je*((f>0?r:r+.5)-.045))+.06,w=.965-.12*ge(y+.1)*c;Vn(i,f,.12+n.belly*.07-.1*ge(y),-Math.cos(y)*w,Math.sin(y)*w+n.hunch*.1,0,.15,-.05-.2*y)}if(Gg(i,t,e),n.stick){let f=Math.cos(je*(r-.05));Vn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(je*(r-.05))),.48+.16*f,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?ct.Rz:ct.Lz]+=.05*t.lampK*Math.cos(je*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[ct.hx]*=.2,i[ct.hy]=r+.09-1+.03,i[ct.pr]*=.2,i[ct.pp]=-.06,i[ct.sp]=.1+s.hunch*.4+.02*Wi(e*.6,t.luck),i[ct.py]=0;let a=ge(o+.085-r-.03,0,.6),c=Math.max(0,r-o-.1);for(let l of[1,-1])Gs(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*l,c?.25+.12*ie(e,1.6,l):0,.12);for(let l of[1,-1])Pf(i,t,l,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Vn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[ct.hz]+=.04,i[ct.sp]+=.13-t.one.hunch*.26,i[ct.sy]+=-n*.24,i[ct.np]=.08,i[ct.ny]=n*.05,Gs(i,n,.02,0,.12,0,.1),Gs(i,-n,.02,0,-.13,.12,.3),Vn(i,n,-.12,-.2+.012*ie(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[ct.sp]-=.06,i[ct.sr]+=n*.05,i[ct.np]=-.24,i[ct.ny]=n*.22,i[ct.hy]+=.006,Vn(i,n,.48+.02*ie(e,.8),.42+.02*ie(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[ct.sp]-=.07,i[ct.np]=-.42+.03*Wi(e,t.luck),i[ct.ny]=.22*Wi(e*.5,t.luck+1),i[ct.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=It(0,.16,n)*(1-It(.62,.98,n));i[ct.sp]=t.one.hunch*.3-.02-.08*s,i[ct.hx]=.03*ie(e,.785),i[ct.pr]=.04*ie(e,.785),i[ct.sr]=-.07*ie(e,.785,-.3),i[ct.np]=.02-.3*s,i[ct.ny]=.16*ie(e,.39),i[ct.nr]=.07*ie(e,.785,.6),i[ct.breath]=2.2*s-.6;for(let r of[1,-1])Pf(i,t,r,Mt(0,.52,s),Mt(-.55,-.26,s),Mt(.42,.62,s)+.04*ie(e,1.1,r),.35,Mt(.6,1.4,s),-.2)},write(i,t,e){i[ct.sp]+=.12,i[ct.np]=.42,i[ct.ny]=-.08,Vn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=It(.86,1,n);Vn(i,-1,Mt(-.12,-.42,ge(n/.86)*(1-s))+.012*ie(e,17),-.4+.012*ie(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[ct.sp]-=.05;for(let n of[1,-1])Vn(i,n,-.1,-.5+.008*ie(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=ie(e,7.2);i[ct.sr]+=n*.07,i[ct.np]=-.08,i[ct.nr]=-n*.09,Vn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[ct.pp]=.42,i[ct.sp]=.62,i[ct.np]=.75,i[ct.ny]=0,i[ct.sy]=0,i[ct.hz]=-.1,i[ct.hy]-=.015,i[ct.hx]=0,i[ct.pr]=0;for(let e of[1,-1])Gs(i,e,0,0,0,0,.12),Pf(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[ct.tip]=1,i[ct.sp]=.3+.012*n,i[ct.np]=.38,i[ct.nr]=-.2,i[ct.breath]=n*1.8,Gs(i,1,.02,0,.12,.5,0),Gs(i,-1,.02,0,0,.5,0),Vn(i,1,-.12,.1,.86,.1,.9,0),Vn(i,-1,-.3,-.36,.5,.2,.5,0)}},Jg=i=>Array.from({length:i},()=>new B),[Ye,ue,Ln,Sr,Qa,Df,Wg]=Jg(7),[bs,qn,tc]=[new rn,new rn,new rn],aS=new Jt,cS=new ci,Hn=(i,t,e,n,s="YXZ")=>i.setFromEuler(cS.set(t,e,n,s));function _s(i,t,e){return Qa.copy(t).negate().normalize(),Df.copy(e).addScaledVector(Qa,-e.dot(Qa)).normalize(),Wg.crossVectors(Qa,Df),i.setFromRotationMatrix(aS.makeBasis(Wg,Qa,Df))}var Ff=class{constructor(t,e){this.one=t,this.J=e,this.luck=ec(t.seed+77)()*40,this.group=new Fe,this.bones=e.at.map((s,r)=>{let o=new oo;return o.name=Object.keys(K)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new B(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[K.armL,K.foreL,K.handL,1],[K.armR,K.foreR,K.handR,-1],[K.legL,K.shinL,K.footL,1],[K.legR,K.shinR,K.footR,-1]].map(([s,r,o,a],c)=>{let[l,h]=[n(s,r),n(r,o)],u=new B(0,0,1);return{a:s,b:r,c:o,side:a,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:_s(new rn,l,u).invert(),lq:_s(new rn,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(So),this.one1=new Float32Array(So),this.still=new Float32Array(So),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?Ws(this.lampK):0,Ws(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*ge(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Bf.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=ge(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let c=Ws(a.w)*a.k;if(c<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<So;h++)e[h]=Mt(e[h],s[h],Ws(a.w));continue}let l=o===this.above;n.set(l?e:s),Bf[a.name](n,this,r);for(let h=0;h<So;h++)e[h]=Mt(e[h],n[h],c*(l?oS[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(c=>c.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,c=(p,m,y)=>{n[p].position.copy(m),n[p].quaternion.copy(y)},l=(p,m)=>Ye.copy(r[p]).sub(r[m]).applyQuaternion(n[m].quaternion).add(n[m].position),h=s[ct.tip],u=this.tipQ??=new rn;if(Hn(u,0,0,h*-Math.PI*.5),Hn(bs,s[ct.pp],s[ct.py],s[ct.pr]).premultiply(u),ue.set(s[ct.hx]*a,r[K.pelvis].y+s[ct.hy]*a,s[ct.hz]*a),h<.01){let p=1/0;for(let m of[this.limbs[2],this.limbs[3]]){this.ankle(m,Ln);let[y,w]=[Ln.x-(ue.x+r[m.a].x),Ln.z-ue.z],b=Ln.y+Math.sqrt(Math.max(.01,((m.u+m.l)*.994)**2-y*y-w*w));p=p===1/0?b:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-b/.008))}ue.y=Math.min(ue.y,p+r[K.pelvis].y-r[K.legL].y)}ue.y=Mt(ue.y,.15*e.k*o.wide+.02,h),ue.x-=h*.3*e.k,c(K.pelvis,ue,bs);let d=s[ct.breath];Hn(qn,s[ct.sp]*.45,s[ct.sy]*.4,s[ct.sr]*.5),n[K.spine].quaternion.copy(bs).multiply(qn),n[K.spine].position.copy(l(K.spine,K.pelvis)),Hn(qn,s[ct.sp]*.55-d*.011,s[ct.sy]*.6,s[ct.sr]*.5),n[K.chest].quaternion.copy(n[K.spine].quaternion).multiply(qn),n[K.chest].position.copy(l(K.chest,K.spine)),n[K.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[ct.py]+s[ct.sy],[g,_]=[s[ct.np],s[ct.ny]];this.eye.w>.001&&(_=Mt(_,ge(this.eye.yaw-f,-1.25,1.25),this.eye.w),g=Mt(g,ge(this.eye.pitch,-.85,.8),this.eye.w)),Hn(qn,g,f+_,s[ct.nr]+s[ct.sr]*.3).premultiply(u),tc.copy(n[K.chest].quaternion).slerp(qn,.5),c(K.neck,l(K.neck,K.chest),tc),c(K.head,l(K.head,K.neck),qn),Hn(this.yawQ??=new rn,0,f,0).premultiply(u);for(let p of this.limbs){let{side:m}=p;if(p.isArm){let y=m>0?ct.Lx:ct.Rx;ue.set(s[y]*m,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let w=It(-.4,.8,s[y+1]);l(p.a,K.chest),Ye.y+=w*.035*e.k+d*.0022,Ye.addScaledVector(Ln.set(m,0,0).applyQuaternion(n[K.chest].quaternion),-w*.022*e.k);let b=m>0?this.goalL:this.goalR;b&&b.w>.001&&ue.lerp(Ln.copy(b.at).sub(Ye),b.w),Ln.set(-m*.42-m*s[y+3],.3+1.4*ge(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(p,Ye,ue,Ln),qn.copy(n[p.b].quaternion),n[p.c].quaternion.copy(qn).multiply(Hn(tc,-s[y+5],-m*s[y+4],0))}else{let y=m>0?ct.fLx:ct.fRx;this.ankle(p,ue),Hn(qn,s[y+3],s[y+4]*m,0),l(p.a,K.pelvis),h>0&&(Sr.set(r[p.c].x+.01*m,-a*(m<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(u).add(Ye),m<0&&(Sr.y=Math.max(Sr.y,.05)),ue.lerp(Sr,h),qn.slerp(Hn(tc,.5,0,0).premultiply(u),h)),ue.sub(Ye),Ln.set(m*(.12+s[y+4]*.6),.25,1).applyQuaternion(Hn(tc,0,s[ct.py]*.5,0)).normalize(),h>0&&Ln.lerp(Sr.set(0,.3,1).applyQuaternion(u),h),this.bend(p,Ye,ue,Ln),n[p.c].quaternion.copy(qn)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?ct.fLx:ct.fRx,c=s[a+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=o[e],[f,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[a]*r.hip*t,s[a+1]*r.hip+u*g+l*f,s[a+2]*r.hip+d+l-l*g+u*f)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,c=ge(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),l=Sr.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(o*o-a*a+c*c)/(2*c),d=Math.sqrt(Math.max(0,o*o-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let f=r[t.b].position.copy(e).addScaledVector(l,u).addScaledVector(h,d),g=r[t.c].position.copy(e).addScaledVector(l,c),_=new B().subVectors(f,e),p=new B().subVectors(g,f);_s(r[t.a].quaternion,_,h).multiply(t.uq),_s(r[t.b].quaternion,p,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(I,D)=>(Ye.copy(e[D].position).sub(e[I].position).applyQuaternion(bs.copy(this.tipQ).invert()),Math.atan2(Ye.z,-Ye.y)),[c,l,h,u]=[a(K.legL,K.shinL),a(K.legR,K.shinR),a(K.shinL,K.footL),a(K.shinR,K.footR)],d=(I,D,F=130,V=15)=>{let C=`v${I}`;if(!(t>0)||t>.2){n[I]=D,n[C]=0;return}let P=Math.ceil(t/.012);for(let O=0;O<P;O++)n[C]+=((D-n[I])*F-n[C]*V)*(t/P),n[I]+=n[C]*(t/P)},f=Math.max(c,l),g=It(.8,1.3,f);d("f",Math.max(0,f)*Mt(.9,.98,g)),d("f2",Mt(ge(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let _=Math.min(c,l);d("b",Mt(Math.min(0,_)*.85,.2,g)),d("b2",Mt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let p=.012*ie(this.time,1.7,this.luck),m=(I,D,F,V=0)=>{let C=I===K.skirtF2||I===K.skirtB2?Ye.copy(s[I]).sub(s[D]).applyQuaternion(e[D].quaternion).add(e[D].position):Ye.copy(s[I]).sub(s[K.pelvis]).applyQuaternion(e[K.pelvis].quaternion).add(e[K.pelvis].position);e[I].position.copy(C),Hn(e[I].quaternion,-F,this.now[ct.py]*.7,V).premultiply(this.tipQ)};m(K.skirtF,K.pelvis,n.f+p),m(K.skirtB,K.pelvis,n.b-p);let y=(c+l)/2;m(K.skirtL,K.pelvis,Mt(c*.42+y*.1,f*.9,g),this.now[ct.pr]*.5+g*.05),m(K.skirtR,K.pelvis,Mt(l*.42+y*.1,f*.9,g),this.now[ct.pr]*.5-g*.05),m(K.skirtF2,K.skirtF,n.f2+p*2),m(K.skirtB2,K.skirtB,n.b2-p*2);let w=this.group.matrixWorld,b=lS.copy(w).invert(),T=(I,D,F,V,C)=>{let P=ue.copy(D).applyMatrix4(w),O=this.swing[I];(!O||!(t>0)||t>.2||O.at.distanceTo(P)>F*4+.5)&&(O=this.swing[I]={at:P.clone().setY(P.y-F),v:new B});let $=Math.max(1,Math.ceil(t/.01)),W=t/$;for(let k=0;k<$&&W>0;k++)O.v.y-=9.8*W,O.v.x+=C*ie(this.time,1.3,this.luck)*W,O.v.z+=C*ie(this.time,.9,this.luck+1)*W,O.v.multiplyScalar(Math.exp(-V*W)),Ln.copy(O.at).addScaledVector(O.v,W).sub(P).setLength(F).add(P),O.v.subVectors(Ln,O.at).divideScalar(W),O.at.copy(Ln);return Sr.copy(O.at).applyMatrix4(b).sub(D)},S=(I,D)=>{let F=I>0?K.handL:K.handR;return D.set(-I*.014,-.075*r.k,.018).applyQuaternion(e[F].quaternion).add(e[F].position)};this.palm=S;let v=S(-o.lampHand,e[K.lamp].position),E=T("lamp",v,.34,3.4,.1);if(Hn(bs,0,this.now[ct.py]+this.now[ct.sy],0),Ln.set(0,0,1).applyQuaternion(bs),_s(e[K.lamp].quaternion,E,Ln),o.scarf){let I=e[K.tail];I.position.copy(Ye.copy(s[K.tail]).sub(s[K.chest]).applyQuaternion(e[K.chest].quaternion).add(e[K.chest].position));let D=new B(0,0,1).applyQuaternion(e[K.chest].quaternion),F=(W,k)=>{let G=W.dot(D);return G<k&&W.addScaledVector(D,k-G),W},V=s[K.tail].distanceTo(s[K.tail2]),C=F(T("tail",I.position,V,3,.7).clone(),.03*r.k+o.belly*.03),P=s[K.tail2].clone().sub(s[K.tail]);_s(I.quaternion,C,D).multiply(_s(qn,P,qg).invert());let O=e[K.tail2];O.position.copy(Ye.copy(P).applyQuaternion(I.quaternion).add(I.position));let $=F(T("tail2",O.position,V,3,1.2).clone(),-.01);_s(O.quaternion,$,D).multiply(_s(qn,P.setX(0).setZ(0),qg).invert())}if(o.cup||o.stick){let I=e[K.tool];S(-1,I.position);let D=[...this.layers,...this.above].reduce((F,V)=>["write","carry","sleep"].includes(V.name)?Math.max(F,Ws(V.w)*V.k):F,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-It(.2,.6,D))),o.cup)I.position.add(Ye.set(.03,.03,.02).applyQuaternion(this.yawQ)),Hn(I.quaternion,0,this.now[ct.py]+this.now[ct.sy]-2.2,0);else{let F=r.hip*.93,V=this.layers.find(O=>O.name==="walk")?.w??0,C=Math.sin(je*(this.phase-.1))*.17*Ws(V)+.05;Hn(I.quaternion,C,this.now[ct.py]*.5,.05);let P=I.position.y-Math.cos(C)*F;(P<0||V<.5)&&(I.position.y-=P)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},lS=new Jt,qg=new B(0,0,1);function nc(i={}){if(i.who==="plumb")return hS(i);let{detail:t=1,pointLight:e=!1}=i,n=nS(i),{clay:s,J:r}=sS(n,t),o=new Ff(n,r),{group:a,bones:c}=o;a.name=i.who??"somebody";let l=s.slots.length,h=new Se,u=new Float32Array(l*3),d=new Float32Array(l*2),f=Yg.map(k=>new Xt(n.colors[k]));for(let k=0;k<l;k++){let G=f[s.slots[k]],Y=s.shades[k];u.set([G.r*Y,G.g*Y,G.b*Y],k*3),d.set([s.slots[k]===mt.glass?1:0,s.warms[k]],k*2)}h.setAttribute("position",new Wt(s.points,3)),h.setAttribute("normal",new Wt(s.normals,3)),h.setAttribute("color",new fn(u,3)),h.setAttribute("wear",new fn(d,2)),h.setAttribute("skinIndex",new Qo(s.bones,4)),h.setAttribute("skinWeight",new Wt(s.weights,4));let g=s.index.findIndex(k=>k>=s.lampFrom);h.setIndex(s.index);let _=i.material??$g(new cr({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new ea(h,_);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let m=c.map(k=>new Jt().makeTranslation(k.position.clone().negate()));m[K.lamp].identity(),m[K.tool].identity(),a.add(p),p.bind(new na(c,m),new Jt);let y=new so(new ir({map:Zg(),color:Eo,blending:ls,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,c[K.lamp].add(y),y.position.y=-.17;let w=e?new os(Eo,0,9,1.7):void 0;w&&(_.userData.dress&&(_.userData.dress.lampSelf.value=.3),c[K.lamp].add(w),w.position.y=-.17);let b={left:new Fe,right:new Fe,both:new Fe};a.add(b.left,b.right,b.both);let T={},S=!1,v=0,E,I,D,F,V=new B(1/0),C=0,P=ec(n.seed)()*90,O=(k,G)=>k.head?k.head(G):k.userData?.person?k.userData.person.head(G):k.isObject3D?k.getWorldPosition(G):G.copy(k),$={get light(){return v},set light(k){v=k,k>0&&(S=!0)},get visible(){return S},set visible(k){S=k,k||(v=0)},color:_.userData.dress?.lampColor.value??Eo.clone(),pointLight:w,position:(k=new B)=>c[K.lamp].localToWorld(k.set(0,-.17,0))},W={who:i.who,group:a,mesh:p,material:_,lantern:$,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(k,G=1,{seconds:Y=.55,seat:lt}={}){if(!Bf[k])throw new Error(`No pose is called ${k}`);lt!==void 0&&(o.seat=lt);let dt=o.layers.at(-1);return dt.name===k?dt.goal=G:(k==="walk"&&(o.phase=.86),o.layers.push({name:k,w:0,k:G,goal:G,seconds:Y})),W},over(k,G=1,{seconds:Y=.5}={}){for(let dt of o.above)dt.leaves=dt.name!==k;if(!k)return W;let lt=o.above.find(dt=>dt.name===k);return lt?Object.assign(lt,{goal:G,seconds:Y}):o.above.push({name:k,w:0,k:G,goal:G,seconds:Y}),W},lookAt(k){return I=k??void 0,W},reachFor(k){return D=k??void 0,W},go(k,G,Y=1.1*Math.sqrt(r.hip/.86)){return F?.done(!1),new Promise(lt=>{F={x:k,z:G,speed:Y,v:0,done:lt},W.pose("walk")})},hold(k,G="right"){let Y=T[G];return Y&&b[G].remove(Y),T[G]=k??void 0,k&&b[G].add(k),Y},hand(k,G=new B){return a.localToWorld(o.palm(k==="left"?1:-1,G))},head(k=new B){return c[K.head].localToWorld(k.set(0,r.skull*.75,0))},update(k){if(F){let[j,ht]=[F.x-a.position.x,F.z-a.position.z],vt=Math.hypot(j,ht);F.v+=ge(Math.min(F.speed,.25+vt*1.6)-F.v,-k*2.4,k*2.4);let Ct=Math.min(vt,F.v*k);if(vt>.02){let Pt=(Math.atan2(j,ht)-a.rotation.y+Math.PI*3)%je-Math.PI;a.rotation.y+=Pt*(1-Math.exp(-k*6)),a.position.x+=j/vt*Ct,a.position.z+=ht/vt*Ct}else{let{done:yt}=F;F=void 0,W.pose("stand",1,{seconds:.45}),yt(!0)}}a.updateMatrixWorld();let G=Ye.setFromMatrixPosition(a.matrixWorld);if(k>0&&V.x!==1/0){let j=Math.hypot(G.x-V.x,G.z-V.z)/k/a.scale.x;C=j<12?Mt(C,j,1-Math.exp(-k*9)):C}V.copy(G),o.pace=W.speed??(C>.04?C:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((S?1:0)-o.lampK)*(1-Math.exp(-k*7));for(let[j,ht]of[["holdL",T.left||T.both],["holdR",T.right||T.both],["holdBoth",T.both]])o[j]+=((ht?1:0)-o[j])*(1-Math.exp(-k*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-k*5)),I){O(I,ue),a.worldToLocal(ue).sub(c[K.head].position),ue.y-=r.skull;let j=1-Math.exp(-k*7);o.eye.yaw+=(Math.atan2(ue.x,ue.z)-o.eye.yaw)*j,o.eye.pitch+=(-Math.atan2(ue.y,Math.hypot(ue.x,ue.z))-o.eye.pitch)*j}let Y=[...o.layers,...o.above].find(j=>["reach","lift","wave"].includes(j.name)&&!j.leaves),lt=!Y||Y.name==="reach"?o.giving:Y.name==="lift"?o.raises:o.waves;for(let[j,ht]of[["goalL",1],["goalR",-1]]){let vt=o[j]??={at:new B,w:0};vt.w+=((D&&Y&&ht===lt?Y.w*Y.k:0)-vt.w)*(1-Math.exp(-k*9)),D&&ht===lt&&(O(D,ue),a.worldToLocal(ue),ue.y+=.05,vt.w<.05?vt.at.copy(ue):vt.at.lerp(ue,1-Math.exp(-k*12)))}o.update(k),b.left.position.copy(o.palm(1,Ye)),b.right.position.copy(o.palm(-1,Ye)),b.both.position.copy(b.left.position).add(b.right.position).multiplyScalar(.5),Hn(bs,0,o.now[ct.py]+o.now[ct.sy],0);for(let j of Object.values(b))j.quaternion.copy(bs);E!==S&&(E=S,h.setDrawRange(0,S?1/0:g));let dt=o.time*1+P,Ut=v*(1+.035*Math.sin(dt*11.3)*Math.sin(dt*7.1)+.03*Math.sin(dt*3.7));_.userData.dress&&(_.userData.dress.lampLight.value=Ut,c[K.lamp].updateWorldMatrix(!1,!1),$.position(_.userData.dress.lampAt.value)),y.visible=Ut>.004,y.material.opacity=Math.min(1,Ut)*.6,w&&(w.intensity=Ut*1.5)},dispose(){h.dispose(),i.material||_.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function hS({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Fe;n.name="plumb";let s=new Fe;n.add(s);let r=i/.34,o=(P,O,$)=>{let W=ys(P);return new la(Array.from({length:$+1},(k,G)=>{let[Y,lt]=W(G/$);return new xt(Math.max(0,lt)*r,Y*r)}),O)},a=new cr({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};a.onBeforeCompile=P=>{P.uniforms.uFire=c,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=$g(new cr({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new $t(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new $t(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new $t(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new $t(new or(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let P of s.children)P.castShadow=!0;let u=new so(new ir({map:Zg(),color:Eo,blending:ls,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new $t(new jn(.0011*r,.0017*r,.34*r,5,8,!0),new Mi({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:ls,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new Wt(Array.from({length:f.count},(P,O)=>{let $=ge(.5-f.getY(O)/(.34*r))**1.6;return[$,$,$]}).flat(),3)),d.position.y=.318*r,s.add(d);let g=e?new os(Eo,2,8,1.7):void 0;g&&s.add(g);let _=1,[p,m]=["stand",1],y,w,b=t*3.7,T,S=new B(1/0),[v,E,I,D]=Jg(4),F=new Fe;s.add(F);let V=1.25,C={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return _},set light(P){_=P},visible:!0,pointLight:g,position:(P=new B)=>s.getWorldPosition(P)},speed:void 0,pose(P,O=1){return p=P,m=O,C},over(P,O=1){return P&&C.pose(P,O),C},lookAt(P){return y=P??void 0,C},reachFor(P){return w=P??void 0,C},go(P,O,$=1.2){return new Promise(W=>{T={x:P,z:O,v:$,done:W}})},hold(P){let O=F.children[0];return F.clear(),P&&F.add(P),O},hand:(P,O=new B)=>s.localToWorld(O.set(0,-.2*r,0)),head:(P=new B)=>s.getWorldPosition(P),update(P){b+=P;let O=b;if(T){let[lt,dt]=[T.x-n.position.x,T.z-n.position.z],Ut=Math.hypot(lt,dt),j=Math.min(Ut,Math.min(T.v,Ut*2+.05)*P);if(Ut>.01)n.position.x+=lt/Ut*j,n.position.z+=dt/Ut*j;else{let{done:ht}=T;T=void 0,ht(!0)}}n.updateMatrixWorld(),Ye.setFromMatrixPosition(n.matrixWorld),P>0&&S.x!==1/0&&v.lerp(ue.subVectors(Ye,S).divideScalar(P).clampLength(0,6),1-Math.exp(-P*6)),S.copy(Ye),I.set(.05*ie(O,.7),V+.05*ie(O,1.3)+.02*ie(O,2.9),.05*ie(O,.9,1));let[$,W,k]=[.05*ie(O,1.1),.05*ie(O,.8,2),1];(p==="sleep"||p==="sit")&&(I.y=Mt(V,p==="sleep"?.3:.75,m)+.02*ie(O,.8),k=p==="sleep"?.35+.08*ie(O,.9):1),p==="bow"&&($=.75*m),p==="wave"&&(W=.45*m*ie(O,7)),p==="look"&&($=-.35*m),p==="lift"&&(I.y+=.5*m),p==="reach"&&(I.z+=.35*m),p==="sing"&&(I.y+=.08*ie(O,1.57),k=1+.25*ie(O,1.57)),p==="write"&&(I.x+=m*(.16*ie(O,.8)+.02*ie(O,9)),I.z+=.2+.03*ie(O,7.3),I.y-=.12,W=.12*ie(O,9)),w&&I.lerp(n.worldToLocal(Xg(w,D)).setY(D.y+.2*r),m),y&&(n.worldToLocal(Xg(y,D)).sub(I).normalize(),$+=.22*D.z,W-=.22*D.x),ue.copy(v).applyQuaternion(n.getWorldQuaternion(bs).invert()),$+=ge(ue.z*.2,-.6,.6),W-=ge(ue.x*.2,-.6,.6);let G=P>0?1-Math.exp(-P*5):1;s.position.lerp(I,G),E.x+=($-E.x)*(P>0?1-Math.exp(-P*7):1),E.z+=(W-E.z)*(P>0?1-Math.exp(-P*7):1),s.rotation.set(E.x,O*.25,E.z);let Y=_*k*(1+.03*ie(O,9));c.value=Y,u.material.opacity=ge(Y)*.55,d.material.opacity=.7*ge(Y),g&&(g.intensity=2.2*Y)},dispose(){s.traverse(P=>{P.geometry?.dispose(),P.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=C,C.update(0),C}var Xg=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Nf=4;var d3=`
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
vec3 lampNow() { return (boneNow(${K.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var be=(i,t="",e)=>{let n=Object.assign(document.createElement(i),{className:t});return e!==void 0&&(n.textContent=e),n};{let{data:i,width:t}=qa.image,e=Object.assign(document.createElement("canvas"),{width:512,height:512}),n=e.getContext("2d"),s=n.createImageData(512,512);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let[a,c]=[(r*512+o)*4,(r*2*t+o*2)*4],l=.86+.2*(i[c]/255-.4)-.12*(i[c+1]/255);s.data.set([250*l,240*l,222*l,255],a)}n.putImageData(s,0,0),document.documentElement.style.setProperty("--paper",`url(${e.toDataURL("image/webp",.8)})`)}function Kg(i,t=288){let e=new nr,n=new Ns(16767408,2.9);n.position.set(.9,1.1,1.5);let s=new Ns(8825087,1.6);s.position.set(-1.2,.8,-1),e.add(new lr(12899583,6967360,1.5),n,s);let r=new We(t,t,{samples:4}),o=new Ze(24,1,.1,20),a=new Uint8Array(t*t*4),c={};for(let l of i){let h=nc({who:l,props:!1});h.pose("stand",1,{seconds:0}),e.add(h.group);for(let p=0;p<8;p++)h.update(.05);e.updateMatrixWorld(!0);let u=h.head(new B);o.position.set(u.x+.42,u.y+.03,u.z+1.5),o.lookAt(u.x,u.y-.05,u.z);let d=Pe.getClearAlpha();Pe.setClearColor(0,0),Pe.setRenderTarget(r),Pe.clear(),Pe.render(e,o),Pe.readRenderTargetPixels(r,0,0,t,t,a),Pe.setRenderTarget(null),Pe.setClearColor(0,d);let f=Object.assign(document.createElement("canvas"),{width:t,height:t}),g=f.getContext("2d"),_=g.createImageData(t,t);for(let p=0;p<t;p++)for(let m=0;m<t;m++){let[y,w]=[(p*t+m)*4,((t-1-p)*t+m)*4],b=a[w+3]/255,T=[Of(232,158,p/t),Of(206,176,p/t),Of(170,186,p/t)];for(let S=0;S<3;S++)_.data[y+S]=255*(a[w+S]/255)**(1/2.2)*b+T[S]*(1-b);_.data[y+3]=255}g.putImageData(_,0,0),c[l]=f.toDataURL("image/webp",.88),e.remove(h.group),h.dispose()}return r.dispose(),c}var Of=(i,t,e)=>i+(t-i)*e,uS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 14.6 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.6 12 20 12 20z"/></svg>',dS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10.5h-8L7 19.4v-3.9H5z"/></svg>',fS='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M3 2v21l5.4-4.6 3.5 8.2 3.9-1.7-3.5-8L19.600 16z"/></svg>',zf=i=>Object.assign(document.createElement("img"),{src:i,alt:"",draggable:!1});function jg(i){let t=be("article","post");document.body.append(t);let e=[];return{box:t,fill({text:n,ago:s,record:r,replies:o}){let a=be("header"),c=be("div","name");c.append(be("b","","Jonas Weidt"),be("small","",s));let l=be("span","face");l.append(zf(i.jonas)),a.append(l,c,be("i","dots"));let h=be("p","words");e=[...n].map(_=>be("span","",_)),h.append(...e);let u=be("footer");u.innerHTML=`${uS}<b>12</b>${dS}<b>0</b>`;let d=be("p","record",r),f=be("div","replies");for(let[_,p,m]of o){let y=be("p","reply"),w=be("span");w.append(be("b","",p),m),y.append(zf(i[_]),w),f.append(y)}let g=be("div","sheet");g.append(a,h,u),t.replaceChildren(d,g,f)},count(n,s){let[r,o]=t.querySelectorAll("footer b");[r.textContent,o.textContent]=[n,s]},part:n=>t.querySelector(n),spot(n){let s=e[n].getBoundingClientRect();return{x:s.x+s.width/2,y:s.y+s.height/2}},change(n,s){e[n].textContent=s,e[n].className="forged"}}}function Qg(){let i=be("div","pointer");i.innerHTML=fS;let t=be("span");i.append(t),document.body.append(i);let e={x:0,y:0};return{at:e,box:i,call:n=>t.textContent=n,put(n,s,r=0){Object.assign(e,{x:n,y:s}),i.style.transform=`translate(${n}px, ${s}px) scale(${1-r*.16})`},show:n=>i.classList.toggle("shown",n)}}function tx(){let i=be("div","device");return i.append(be("i","key")),document.body.append(i),i}function kf(i=""){let t=be("section",`app ${i}`),e=be("b");return t.append(e),document.body.append(t),{box:t,name:e}}function ex(i){let t=be("div","prints");for(let e=0;e<4;e++){let n=be("figure");n.append(zf(i),be("figcaption","","Jonas Weidt")),n.style.setProperty("--i",e),t.append(n)}return document.body.append(t),t}function Hf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Se;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=nx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=nx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function nx(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var pS=new Float64Array(1),_3=new Int32Array(pS.buffer);var Ms=(i,[t,e,n],s=0)=>{let r=i.index?i.toNonIndexed():i,o=r.attributes.position.count;return r.setAttribute("paint",new Wt(Array.from({length:o},()=>[t,e,n,s]).flat(),4)),r.deleteAttribute("uv"),r},ix=new pe({side:Ke,uniforms:Xe,vertexShader:"attribute vec4 paint; varying vec3 at_, n_, l_; varying vec4 paint_; void main(){ l_ = position; paint_ = paint; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_, n_, l_; varying vec4 paint_;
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
}`}),mS=ms(5),Xn=(i,t)=>i+(t-i)*mS(),Vf=[.36,.3,.25],To={x:-1.55,y:.46,z:-2.2,turn:.36},qf=(()=>{let i=[];for(let s=0;s<58;s++){let r=Xn(.155,.18),o=Xn(.75,1.2),a=new li(r,.035,Xn(1.24,1.34),1,1,4);a.rotateX(Xn(-.012,.012)).rotateY(Xn(-.02,.02)).rotateZ(Xn(-.02,.02)),a.translate(-s*.19-.08,Xn(-.006,.006),Xn(-.03,.03)),i.push(Ms(a,Vf.map(c=>c*o),1))}for(let s of[-.5,.5])i.push(Ms(new li(11,.12,.09).translate(-11/2-.05,-.08,s),Vf.map(r=>r*.6),0));for(let s=0;s<6;s++)for(let r of[-.66,.66]){let o=s===0?r>0?.62:1.75:Xn(.05,.34),a=new jn(Xn(.055,.065),.075,o+1.2,12,6),c=a.attributes.position,[l,h]=[Xn(-.03,.03),Xn(-.03,.03)];for(let u=0;u<c.count;u++)c.setX(u,c.getX(u)+c.getY(u)*l+Math.sin(c.getY(u)*7+s)*.004),c.setZ(u,c.getZ(u)+c.getY(u)*h);if(a.computeVertexNormals(),i.push(Ms(a.translate(-.18-s*1.95,(o-1.2)/2,r),Vf.map(u=>u*Xn(.6,.85)),2)),s===0)for(let u=0;u<4;u++)i.push(Ms(new or(.068,.013,6,18).rotateX(Math.PI/2+Xn(-.1,.1)).translate(-.18,(r>0?.36:.5)+u*.024,r),[.62,.52,.36]))}i.push(Ms(new jn(.011,.011,.42,6).rotateZ(Math.PI/2).translate(0,1.7,-.66),[.12,.13,.15])),i.push(Ms(new jn(.004,.004,.16,5).translate(.18,1.62,-.66),[.12,.13,.15]));let e=new $t(new jn(.075,.062,.19,20,6).translate(.18,1.45,-.66),new pe({uniforms:Xe,vertexShader:"varying vec3 l_, n_, at_; void main(){ l_ = position; n_ = normalize(mat3(modelMatrix) * normal); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 l_, n_, at_; ${ln} void main(){ ${Cn} float y = (l_.y - 1.45) / .19; float rib = .72 + .28 * smoothstep(.0, .25, abs(fract(y * 7.) - .5)); vec3 c = mix(vec3(1.,.30,.07), vec3(1.,.66,.28), exp(-y * y * 9.)) * (1.25 * exp(-y * y * 4.)) * rib * (.96 + .04 * sin(time * 8.)); if (abs(y) > .485) c = vec3(.04); gl_FragColor = vec4(c, 1.); }`})),n=new Fe;return n.add(new $t(Hf(i),ix),e),n.position.set(To.x,To.y,To.z),n.rotation.y=To.turn,vn.add(n),n})();qf.updateMatrixWorld();Xe.lightAt.value[2].copy(qf.localToWorld(new B(.18,1.42,-.62)));function gS(){let[i,t]=[40,16],e=[];for(let n of[0,1]){let s=[],r=[];for(let a=0;a<=i;a++){let c=a/i*2-1,l=.62*(1-Math.abs(c)**(c>0?2.6:3.8))**.8*(1-n*.06)+.012,h=.34+.16*Math.abs(c)**2.4+(c>0?.06*c:0),u=-.12+.13*Math.abs(c)**4+n*.04;for(let d=0;d<=t;d++){let f=d/t*Math.PI-Math.PI/2,g=Math.sin(f);s.push(c*1.75*(1+.05*Math.abs(g)),u+(h-u)*(1-Math.cos(f)**1.25)-n*.004*Math.abs(g),l*Math.sign(g)*Math.abs(g)**.72),a<i&&d<t&&r.push(a*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d,(a+1)*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d+1)}}let o=new Se;o.setAttribute("position",new Wt(s,3)),o.setIndex(r),o.computeVertexNormals(),e.push(Ms(o,n?[.4,.29,.2]:[.2,.26,.31],0))}for(let[n,s]of[[-.95,.95],[.05,1.18],[.95,.86]])e.push(Ms(new li(.24,.035,s).translate(n,.2,0),[.42,.31,.22],1));for(let n of[-1,1]){let s=new Bi(Array.from({length:24},(r,o)=>{let a=o/23*2-1;return new B(a*1.75*1.05,.35+.16*Math.abs(a)**2.4+(a>0?.06*a:0),n*(.62*Math.max(0,1-Math.abs(a)**(a>0?2.6:3.8))**.8+.018))}));e.push(Ms(new ar(s,48,.022,6),[.52,.39,.26],0))}return Hf(e.map(n=>(n.deleteAttribute("uv"),n)))}var xS=gS(),Gf=[];function sx(i,t,e,n){let s=new $t(xS,ix);return s.position.set(i,0,t),s.rotation.y=e,vn.add(s),Gf.push({mesh:s,turn:e,beat:n,people:[]}),Gf.at(-1)}var vS=new lr(7314136,728112,1.15),rx=new Ns(14258052,.7);rx.position.set(-.3,.22,-.95);var Zh=new os(16751176,1.4,0,1.6),ox=new os(16752716,.7,0,1.8);ox.position.copy(Xe.lightAt.value[2]);vn.add(vS,rx,Zh,ox);var Xf=[];function _S(i,t,{seat:e=.2,...n}={}){let s=nc({who:i,...n});return s.pose("sit",1,{seat:e,seconds:0}),t.add(s.group),Xf.push(s),s}var Er=_S("jonas",vn,{seat:To.y});{let i=qf.localToWorld(new B(-.3,0,.18));Er.group.position.set(i.x,0,i.z),Er.group.rotation.y=To.turn+Math.PI/2-.55}sx(-3.2,-.95,.5,0);var ax=[[15.2,-26.5,-.5,[["ida",.35,1],[{child:!0,seed:5},-.75,1]]],[2.5,-21,.7,[["tomas",0,1]]],[27,-34,.2,[["amara",.1,1]]],[9,-45,2.6,[["nora",-.8,1],["elif",.8,-1]]],[33,-19,-.9,[["yuki",0,1]]]].map(([i,t,e,n],s)=>{let r=sx(i,t,e,s*1.7+1);for(let[o,a,c]of n){let h=nc({...typeof o=="string"?{who:o}:o,detail:.7,props:!1});h.pose("sit",1,{seat:.22,seconds:0}),h.group.position.set(a,0,0),h.group.rotation.y=c*Math.PI/2,r.mesh.add(h.group),Xf.push(h),r.people.push(h)}return r}),Wf=[],yS=(i,t,e,n,s,{seed:r=3,heads:o=.22}={})=>{let a=ms(r);for(let c=0;c<e;c++){let[l,h]=[a()*6.283,Math.sqrt(a())*n];Wf.push([i+Math.cos(l)*h*1.5,t+Math.sin(l)*h*.7,s*(.62+.45*a()),a()*6.283,.12+.5*a()**2,a()<o?1:0])}};function cx(i){Wf.length=0;for(let r of i)yS(...r);let[t,e]=[[],[]];for(let r of Wf)(r[5]?e:t).push(r);let n=(r,o)=>{let[a,c]=[[],[]];for(let h=0;h<=r;h++)a.push(-o,h/r,0,0,h/r,o*.7,o,h/r,0);for(let h=0;h<r;h++)for(let u=0;u<2;u++)c.push(h*3+u,h*3+u+1,h*3+u+3,h*3+u+1,h*3+u+4,h*3+u+3);let l=new Se;return l.setAttribute("position",new Wt(a,3)),l.setIndex(c),l},s=(r,o,a)=>{let c=new cs;c.setAttribute("position",r.attributes.position),c.setIndex(r.index),c.setAttribute("root",new Kn(new Float32Array(o.flatMap(([h,u,d,f])=>[h,u,d,f])),4)),c.setAttribute("bend",new Kn(new Float32Array(o.map(h=>h[4]*(a?.35:1))),1)),c.instanceCount=o.length;let l=new $t(c,new pe({side:Ke,uniforms:Xe,vertexShader:`attribute vec4 root; attribute float bend; uniform float time; varying vec3 at_, n_; varying float up_;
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
}`}));return l.frustumCulled=!1,l};for(let r of $h.children.slice())$h.remove(r),r.geometry.dispose();$h.add(s(n(12,.0095),t,!1),s(n(40,.0062),e,!0))}var $h=new Fe;vn.add($h);function lx(i,t){for(let{mesh:e,turn:n,beat:s}of Gf)e.position.y=.02+Math.sin(t*.8+s)*.012,e.rotation.set(Math.sin(t*.63+s)*.018,n+Math.sin(t*.21+s)*.03,Math.sin(t*.71+s*2)*.012);for(let e of Xf)e.update(i)}var MS=Ot.bed({frequency:340,breath:.17,wet:.2}),wS=Ot.bed({frequency:2600,type:"bandpass",q:.5,breath:.08,pan:.4}),SS=Ot.bed({frequency:900,type:"bandpass",q:7,wet:.3}),[hx,ux]=[0,0],He={shore(i=hx,t=ux){[hx,ux]=[i,t],MS.set({loud:.085*i,frequency:240+180*i},1.2),wS.set({loud:.01*t},1.5)},letter(i,{late:t=0,loud:e=.1,pan:n=0,voice:s="paper"}={}){/\p{L}|\p{N}/u.test(i)&&Ot.note(s,kd[7+i.toLowerCase().codePointAt(0)*5%9],{loud:e,late:t,pan:n,wet:.55})},pen:(i=0)=>Ot.air({from:3200+Math.random()*1800,to:2300,seconds:.07+Math.random()*.05,loud:.016,q:1.4,late:i}),wipe(){Ot.air({from:700,to:1700,seconds:.26,loud:.07,q:1.1}),Ot.air({from:3600,to:2600,seconds:.09,loud:.02,late:.42})},touch:(i=.12)=>Ot.note("wood",86,{loud:i,wet:.4}),drop(i=1,t=0){Ot.note("glass",[74,78,81,86][Math.floor(Math.random()*4)],{loud:.045*i,pan:t,wet:.9}),Ot.air({from:500,to:1500,seconds:.1,loud:.03*i,pan:t})},pull:(i,t)=>SS.set({loud:Math.min(.09,t*.05)*(.3+i),frequency:380+900*i},.04),strand:(i,t)=>Ot.note(t?"pluck":"paper",t?[50,57,62,66,69,74][i]:[69,66,63,60,56,49][i],{loud:t?.2:.26,pan:(i-2.5)*.16,wet:.5}),closed(){Ot.thump({note:38,loud:.5,seconds:1.1}),[62,69,74,78,81].forEach((i,t)=>Ot.note("glass",i,{loud:.09,late:.05+t*.045,wet:.9,pan:(t-2)*.2})),Ot.note("bell",62,{loud:.14,wet:.9})},out(){Ot.air({from:900,to:110,seconds:.8,loud:.13,type:"lowpass"}),Ot.thump({note:31,loud:.34,seconds:.9})},slip:(i=0)=>Ot.air({from:1800,to:900,seconds:.18,loud:.035,late:i}),many(i){for(let t=0;t<90;t++){let e=(t/90)**.72;Ot.note(t%3?"paper":"glass",kd[8+Math.floor(Math.random()*11)],{loud:(t%3?.12:.03)*(1-e*.55),late:e*i+Math.random()*.1,pan:(Math.random()*2-1)*(.3+e*.7),wet:.5+e*.5})}}};var Ao=40,ES=Ph(30,5,Ao);function dx(i){let t={...Xe,from:{value:Array.from({length:Ao},()=>new xt(0,-9))},run:{value:new Float32Array(Ao)},isLoose:{value:0},shine:{value:1}},e=new $t(ES,new pe({side:Ke,uniforms:t,vertexShader:`uniform vec2 from[${Ao}]; uniform float run[${Ao}]; uniform float isLoose, time; varying vec3 at_, n_; varying float k_;
vec3 way(float t, vec2 a, float s){
  vec2 knot = vec2(0., ${mn.toFixed(3)}), to = knot + normalize(a - knot) * .124;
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
}`,fragmentShader:`varying vec3 at_, n_; varying float k_; uniform float shine; ${ln} ${Wa}
void main(){ ${Cn} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .35, shine, at_) + vec3(1.10,.56,.13) * shine * (.55 + .45 * max(dot(normalize(n_), normalize(cameraPosition - at_)), 0.)), 1.); }`}));e.frustumCulled=!1,e.visible=!1,i.group.add(e);let n=[];return{lay(){n.length=0,t.from.value.forEach(s=>s.set(0,-9)),t.run.value.fill(0),i.cells.forEach((s,r)=>{if(s===" "||n.length===Ao)return;let{x:o,y:a,z:c}=i.boxOf(r);t.from.value[n.length].set(((o+c)/2-.5)*_n.half*2,_n.low+(a+.03)*_n.half*2),n.push(r)}),t.isLoose.value=0,e.visible=!0},run(s,r){n.forEach((o,a)=>{let c=t.run.value[a];t.run.value[a]=qe(s*1.5-a/n.length*.5),c<.02&&t.run.value[a]>=.02&&r?.(a,o)})},tear(s,r){t.isLoose.value=1;let o=n.indexOf(r);n.forEach((a,c)=>t.run.value[c]=1-qe(c===o?s*3.2:(s-.16-Math.min(.3,Math.abs(c-o)*.02))/.5)),s>=1&&(e.visible=!1)}}}var Jh={en:{fake:7.85,trust:5.7,idea:3.65,stepOne:7.95,stepTwo:5.06,why:6.66,stepThree:7.3,name:11.67,take:5.28,next:2.72},de:{fake:5.74,trust:5.43,idea:3.09,stepOne:7.79,stepTwo:4.53,why:5.03,stepThree:6.56,name:12.09,take:5,next:2.42}};var{camera:si,canvas:Qh,focus:fx,shift:px,touchWater:eu,world:Tr}=Rh,ac=i=>document.getElementById(i),$e=(i,t,e)=>new B(i,t,e);await Promise.all(eg.map(i=>document.fonts.load(`40px "${i}"`,"A\xE4\u0151\xDF\xE9").catch(()=>[])));var st=Mm({step:zS,draw:i=>st.isBlind||jd(i),resize:kS}),Nn,xx,he=Pm(st,Ot,tg,i=>Nn&&Px(i)),Yi=Im(st,Ot,he,Jh),tp=["s1","s2","s3"];function $i(i,t){let e=st.time,n=he.of(i),s=[0,...[...n.matchAll(/[.?!:] /g)].map(a=>a.index+2)],r=Jh[he.language][i];return{done:Yi.tell(i,t),at:(a,c=0)=>st.until(()=>st.time>=e+s[a]/n.length*r+c)}}var _t=new xo,Yn=[new xo,new xo],Jf=[_t,...Yn];for(let i of Yn)i.show(!1);_t.light=0;_t.uniforms.open.value=0;var Yf=dx(_t),vx=i=>[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i)].map(t=>t.segment),AS=Cf(),ri=new Map,ep=i=>{let{event:t,now:e}=ri.get(i);return kg(t,e.join(""))};function RS(i,t){i.strands.forEach((e,n)=>{st.wait(Re?0:n*(t?.045:.085)).then(()=>{i.isClosed===t&&(e.to=t?1:0,t||(e.speed-=5),He.strand(n,t))})})}function cc(i){let t=ep(i),{event:e,now:n}=ri.get(i);return st.checks=(st.checks??0)+1,t===i.isClosed||(i.isClosed=t,i.lead(yn(e.sig)),RS(i,t),t?st.wait(.3).then(()=>{i.isClosed&&(He.closed(),nu(i))}):st.wait(.42).then(()=>!i.isClosed&&He.out()),ac("told").textContent=he.of(t?"holds":"broken")({text:n.join("")})),t}function nu(i){i.knot.material.uniforms.pulse.value=0,i.glow=1.55}var CS={a:"eou",e:"aio",i:"aou",o:"aeu",u:"aoi",\u00E4:"a\xFC",\u00F6:"o\xFC",\u00FC:"u\xF6",n:"mr",m:"nw",r:"tn",t:"wrd",l:"tk",s:"zr",d:"bt",b:"dh",h:"bk",g:"qj",w:"vm",v:"wr",k:"hl",f:"tl",c:"eo",p:"bg",y:"vj",j:"yi",z:"sr",x:"kz",q:"gp"};function IS(i){let t=i.toLowerCase(),e=CS[t]??"!?,",n=e[Math.floor(Math.random()*e.length)];return i===t?n:n.toUpperCase()}function np(i,t,e){let{first:n,now:s}=ri.get(i);n[t]===void 0||n[t]===" "||(s[t]=e??(s[t]!==n[t]?n[t]:t===Pn.at?Pn.to:IS(n[t])),i.write([...s],{soak:t}),i.uniforms.written.value=9,He.wipe(),cc(i))}var _x=i=>{let{first:t,now:e}=ri.get(i);return t.map((n,s)=>n===e[s]?-1:s).filter(n=>n>=0)},Pn,ic=[],Kf=[];function LS(i){xx=i,Kf.length=0,ng(i).forEach((t,e)=>Kf.push([e,t]))}function PS(){let i=Kf.shift();if(!i)return;let[t,{text:e,by:n,hand:s}]=i,r=Cf(),o=If(r,e);ic[t]={event:o,by:n??`${Hg(r.pubkey).slice(0,12)}\u2026`,hand:s,cells:vx(e)},Km(t,{...ic[t],sig:yn(o.sig)})}var yx=.46,Ro=({at:i,fill:t,x:e=0,y:n=0,up:s=.3,turn:r=0,fov:o=30,tall:a=yx*2,open:c=1,near:l=0})=>{let h=i.clone(),u=a/2/(Math.tan(o*Math.PI/360)*t);return{pos:h.clone().add($e(Math.sin(r)*u,s*u*.3,Math.cos(r)*u)),target:h,fov:o,x:e,y:n,focus:u-ze+l,open:c}},$f=()=>_t.group.position.clone().add($e(0,yx,0)),pi={from:void 0,to:void 0,k:1},qs=()=>innerHeight<460,me=(i,t,e=t)=>st.isTall?i:qs()?e:t,Kh=$e(12.5,7.4,-9.5),jf=$e(12.6,0,-25),ip={post:()=>Ro({at:$e(0,.3,0),fill:me(.36,.44,.5),x:0,y:me(-.12,-.2,-.16),up:.32,fov:me(38,32)}),first:()=>Ro({at:$e(0,.76,0),fill:me(.38,.52,.56),x:0,y:me(.18,.2,.24),up:.32,fov:me(38,32)}),read:()=>Ro({at:$f(),fill:me(.36,.52,.52),x:0,y:me(.22,.24,.17),up:.26,fov:me(36,30)}),away:()=>Ro({at:$f().add($e(0,-.1,0)),fill:me(.13,.19),x:me(.1,.16),y:.12,up:.42,turn:.16,fov:34,open:.7}),other:()=>Ro({at:$f(),fill:me(.36,.52,.52),x:0,y:me(.18,.24,.17),up:.2,turn:-.22,fov:me(36,30)}),check:()=>Ro({at:jf.clone().add($e(0,.95,0)),tall:2,fill:me(.25,.39,.48),y:me(.14,.12,.1),up:me(1.75,.5,.45),fov:me(38,30),open:.5,near:.2}),bay:()=>({pos:Kh.clone(),target:$e(Kh.x+1.5,Kh.y-.55,Kh.z-40),fov:me(58,44,40),x:0,y:me(-.02,-.06),focus:8,open:.6})};pi.to=ip.post;var Xs=(i,t)=>{let e=pi.k<1?bx():void 0,n=pi.to;pi={from:e?()=>e:n,to:ip[i],name:i,k:t?0:1,seconds:t}};function bx(){let{k:i}=pi,t=pi.to();if(i>=1||!pi.from)return t;let e=pi.from(),n=qe(i),s=(r,o)=>Oe(r,o,n);return{pos:e.pos.clone().lerp(t.pos,n),target:e.target.clone().lerp(t.target,n),fov:s(e.fov,t.fov),x:s(e.x,t.x),y:s(e.y,t.y),focus:s(e.focus,t.focus),open:s(e.open,t.open)}}var[tu,sp]=[0,0],Mx=2.7;function DS(i){let{pos:t,target:e,fov:n,x:s,y:r,focus:o,open:a}=bx(),c=t.distanceTo(e)*.0035*(Re?0:1);si.position.copy(t).add($e(Math.sin(i*.31)*c,Math.sin(i*.23+1)*c*.7,0)),si.fov=n,si.lookAt(e),px.x=-s,px.y=-r,fx.at.value=Oe(o,Mx-ze,xn(tu)),fx.open.value=Oe(a,1.1,xn(tu)),Ah()}var Po=i=>{let t=i.clone().project(si);return{x:(t.x+1)/2*st.W,y:(1-t.y)/2*st.H}},sc=(i,t,e)=>{let n=$e(i*2-1,1-t*2,.5).unproject(si).sub(si.position).normalize();return n.multiplyScalar(e/n.dot(si.getWorldDirection($e(0,0,0)))).add(si.position)},Dn=(i,t,e)=>Po(i.group.localToWorld($e(t,e,ze))),mx=()=>({...Po(_t.group.position.clone().add($e(0,.24,0))),size:Math.max(26,st.H*.05)});function rc(i,t,e,{arc:n=.35,turn:s=0}={}){let r={from:i.at.clone(),goal:t,k:0,seconds:Re?Math.min(e,1.6):e,arc:n,turn:[i.turn,s]};return i.way=r,st.until(()=>r.k>=1||i.way!==r)}function NS(i,t){let{way:e}=i;if(!e)return;e.k=Math.min(1,e.k+t/e.seconds);let n=qe(e.k);i.at.lerpVectors(e.from,e.goal(),n),i.at.y+=Math.sin(n*Math.PI)*e.arc,i.turn=Oe(e.turn[0],typeof e.turn[1]=="function"?e.turn[1]():e.turn[1],n)}var wx=i=>()=>Math.atan2(si.position.x-i.at.x,si.position.z-i.at.z),Sx=Kg(["jonas","ida","tomas"]),ii=jg(Sx),fi=Qg(),jh=tx(),Qf=be("div","pulse");document.body.append(Qf);var oc=[],rp=i=>(i.getBoundingClientRect(),i.classList.add("shown"));function Ri(i,t,e="",n=""){let s=be("p",`ask ${e}`);s.dataset.side=n,document.body.append(s);let r={box:s,put:i,lines:t};return oc.push(r),iu(r),Ex(),rp(s),r}function iu({box:i,lines:t}){i.replaceChildren(...t().map((e,n)=>be(n?"small":"b","",e)))}function Zi(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),oc.splice(oc.indexOf(t),1)),600))}function Ex(){for(let{box:i,put:t}of oc){let{x:e,y:n}=t(),s=i.offsetWidth,r={left:0,right:1}[i.dataset.side]??.5,o=Ue(e-s*r,14,Math.max(14,st.W-s-14));i.style.transform=`translate(${o}px, ${n}px) translate(0, -50%)`}}var Tx=()=>st.isTall?{x:st.W/2,y:Dn(_t,0,.915).y-24}:{x:Dn(_t,ze,.6).x+34,y:Dn(_t,0,.62).y},Ax=()=>st.isTall?{x:st.W*.45,y:Dn(_t,0,0).y+36}:{x:Dn(_t,-ze,mn).x-34,y:Dn(_t,0,mn).y},Rx=()=>st.isTall?{x:st.W/2,y:Dn(_t,0,0).y+92}:Ax(),Lo=i=>st.isTall?"":i,US=()=>st.isTall?{x:st.W*.76,y:Dn(_t,0,0).y+48}:{x:Dn(_t,ze,mn).x+(qs()?96:130),y:Dn(_t,0,mn).y+(qs()?14:34)},Ce={at:US,light:0,to:0,power:1,fixed:void 0},Ar=-1;function BS(i,t){Ce.light=pr(Ce.light,Ce.to,i,4);let{x:e,y:n}=Ce.fixed??Ce.at();if(jh.style.opacity=Ce.light,jh.style.visibility=Ce.light<.01?"hidden":"visible",jh.style.transform=`translate(${e}px, ${n+(1-Ce.light)*30}px) rotate(${8+Math.sin(t*.7)*(Re?0:1.2)}deg)`,jh.style.setProperty("--power",Ce.power.toFixed(3)),Ar>=0){let o=Po(_t.spotOf(Ar));Qf.style.transform=`translate(${o.x}px, ${o.y}px)`}Qf.classList.toggle("shown",Ar>=0),_t.uniforms.wet.value.copy(_t.boxOf(Math.max(0,Ar))),_t.uniforms.wetness.value=pr(_t.uniforms.wetness.value,Ar<0?0:.6+.5*Math.sin(t*4),i,6);let{box:s,k:r}=op;if(r>0){let o=Re?0:1,a=qs()?.92:1,c=st.H*me(.15,.17,.16);s.style.opacity=xn(r*1.6),s.style.transform=`perspective(1100px) translate(0, ${c+(1-fh(r))*60+Math.sin(t*.8)*3*o}px) rotateY(${Math.sin(t*.42)*3.4*o}deg) rotateX(${2+Math.sin(t*.57)*1.6*o}deg) rotateZ(${-.8+Math.sin(t*.35)*.5*o}deg) scale(${a})`}else s.style.opacity=0;Rr.forEach(o=>o.lay?.(o.box,i)),JS(),Ex()}var op={box:ii.box,k:0},Zf=new ma;function Cx(i,t){Zf.setFromCamera(new xt(i/st.W*2-1,1-t/st.H*2),si);let e=_t.group.matrixWorld.clone().invert(),[n,s]=[Zf.ray.origin.clone().applyMatrix4(e),Zf.ray.direction.clone().transformDirection(e)],r=(ze*.985-n.z)/s.z;if(!(r>0))return-1;let[o,a]=[(n.x+s.x*r)/(_n.half*2)+.5,(n.y+s.y*r-_n.low)/(_n.half*2)],{now:c,first:l}=ri.get(_t),h={cost:.2,i:-1};return c.forEach((u,d)=>{if(l[d]===" ")return;let f=_t.boxOf(d),_=Math.hypot(Math.max(0,f.x-o,o-f.z),Math.max(0,f.y-a,a-f.w))+Math.hypot((f.x+f.z)/2-o,(f.y+f.w)/2-a)*.1;_<h.cost&&(h={cost:_,i:d})}),h.i}var Xi=!1;function Ix(i){!Xi||i<0||(st.touched(),st.hand=(st.hand??0)+1,np(_t,i))}Qh.addEventListener("pointerdown",i=>Xi&&Ix(Cx(i.clientX,i.clientY)));Qh.addEventListener("pointermove",i=>Qh.style.cursor=Xi&&Cx(i.clientX,i.clientY)>=0?"pointer":"");ac("letters").onclick=()=>Ix(Pn.at);var Lx=!1;addEventListener("keydown",()=>Lx=!0,{capture:!0});function FS(){let i=ac("letters");if(i.hidden===Xi&&(i.hidden=!Xi,Xi&&Lx&&i.focus()),!Xi)return;let[t,e]=[Dn(_t,-ze,.86),Dn(_t,ze,_n.low)];Object.assign(i.style,{left:`${t.x}px`,top:`${t.y}px`,width:`${e.x-t.x}px`,height:`${e.y-t.y}px`})}function Px(i){ac("letters").setAttribute("aria-label",he.of("tap")),fi.call(he.of("stranger")),oc.forEach(iu);for(let t of Rr)t.name?.replaceChildren(he.of("apps")[t.app]),t.ask?.replaceChildren(he.of("give"));i!==xx&&LS(i),["open","post"].includes(Nn)&&Pn?.language!==i&&(Pn={...he.of("sentence"),language:i},ii.fill({...Pn,ago:he.of("ago"),record:he.of("record"),replies:he.of("replies")}))}var Io=ax.slice(0,3).map((i,t)=>({boat:i,lantern:[Yn[0],_t,Yn[1]][t],person:i.people[0]}));function OS(){let i=[[-2.95,.4,.2],[-.45,-.5,0],[2.1,.4,.12]],t=[[-.75,3.5,.12],[.2,.1,-.12],[-.75,-3.6,.1]];Io.forEach(({boat:e},n)=>{let[s,r,o]=me(t,i)[n];e.mesh.position.x=jf.x+s,e.mesh.position.z=jf.z+r,e.turn=-Math.PI/2+o})}for(let{person:i}of Io){let t=new Fe,e=new $t(new li(.085,.165,.011),new Mi({color:659494})),n=new $t(new rs(.075,.15),new Mi({color:16767392}));n.position.z=.0062,t.add(e,n),t.scale.setScalar(1.35),t.position.set(0,.05,.02),i.hold(t,"right")}var ws={dusk:1,many:0,wave:0},Co=0;function zS(i,t){Tr.time.value=t,Tr.dusk.value=ws.dusk,Tr.many.value=ws.many,vo.uniforms.wave.value=ws.wave,Nn&&Math.floor(t*7)!==Math.floor((t-i)*7)&&PS(),Math.floor(t)!==Math.floor(t-i)&&He.shore(),pi.k<1&&(pi.k=Math.min(1,pi.k+i/pi.seconds)),tu=pr(tu,sp,i,2.6);for(let e of Jf){NS(e,i);let n=e.knot.material.uniforms;e.glow=pr(e.glow??1,1,i,1.6),e.isClosed!==void 0&&(e.lit=pr(e.lit??1,e.isClosed?1:0,i,e.isClosed?6:4.5),e.light=e.lit*e.glow*(e.fade??1),n.shine.value=pr(n.shine.value,e.isClosed?1:0,i,5)),e.step(i,t)}[[_t,0],[Yn[0],1],[Yn[1],3]].forEach(([e,n])=>{Tr.lightAt.value[n].copy(e.group.position).add($e(0,.32,0)),Tr.lightIs.value[n].set(1,.43,.13).multiplyScalar(e.isShown?e.uniforms.power.value*.5:0)}),Tr.lightIs.value[2].set(1,.42,.12).multiplyScalar(.34+.012*Math.sin(t*8)),Zh.position.copy(Tr.lightAt.value[0]),Zh.intensity=1.5*_t.uniforms.power.value,lx(i,t),DS(t),BS(i,t),FS()}var gx;function kS(i){if(Kd(i),gx===st.isTall)return;gx=st.isTall,OS();let{pos:t,target:e,fov:n}=ip.bay();jm({position:t,target:e,fov:n,aspect:st.W/st.H},{many:st.isTall?1100:1700,free:st.isTall?[[-.95,.95,-.25,.95]]:[[-.8,.8,-.32,.86]]}),rf(ws.wave>0)}var Dx=$e(0,.42,0),HS=$e(12.5,.55,-17.5),Rr=[];async function VS(){cx([[1.62,1.25,30,.3,1.5,{seed:3,heads:.3}],[-1.9,1.5,12,.25,.9,{seed:4}],[4.4,-5.5,90,1.2,1.8,{seed:8}],[-8,-9,130,2.6,1.9,{seed:9}],[6.6,-25,60,.9,1.7,{seed:14}],[18.5,-27,110,1.8,2,{seed:15}]]),_t.at.set(0,.06,0),_t.settle(),Xs("post"),Ot.mood("alone",{loud:.25,open:420}),He.shore(1),Nn="open",Px(he.language),Yi.ready("fake","trust","idea"),await Sm(st,{to:mx,hold:.7,seconds:1.4,stays:!0}),eu(0,.3,1),He.drop(.8),st.during(1.2,c=>{_t.light=.55*xn(c),Vi({...mx(),light:1-xn(c*1.6)})}),Nn="post",He.slip(),Ot.note("paper",62,{loud:.2,late:.2}),st.during(.9,c=>op.k=c),await st.wait(1.6);let i=$i("fake",{rest:.5}),{at:t,to:e}=Pn,n=c=>ii.part(c).classList.add("lit");st.wait(.2).then(()=>n(".name")),st.wait(1.1).then(()=>n(".face")),await st.wait(1.3);let s=()=>ii.spot(t);fi.show(!0),await st.during(1.1,c=>{let l=qe(c),{x:h,y:u}=s();fi.put(Oe(st.W*.9,h+4,l),Oe(u+st.H*.2,u+6,l))}),await st.during(.24,c=>fi.put(s().x+4,s().y+6,Math.sin(c*Math.PI))),ii.change(t,e),st.forged=!0,He.wipe(),He.touch(),Ot.mood("tense",{loud:.3,open:420,seconds:.8}),ii.part(".name").classList.remove("lit"),ii.part(".face").classList.remove("lit"),await i.at(1,.5);let r={...fi.at};await st.during(1.3,c=>fi.put(Oe(r.x,st.W*.86,qe(c)),r.y+st.H*.16*qe(c))),fi.show(!1),await i.done;let o=$i("trust",{rest:.6});await st.wait(1),ii.part(".record").classList.add("out"),He.slip(),await o.at(1,-.5),ii.part(".record").classList.remove("out"),He.slip(),ii.box.classList.add("trusted");let a=ii.box.querySelectorAll(".reply");for(let[c,l]of[...a].entries())await st.wait(c?.75:.35),l.classList.add("out"),ii.count(12+(c+1)*17,c+1),Ot.note("wood",74+c*4,{loud:.12,wet:.4,pan:c?-.3:.3});st.during(2,c=>ii.count(46+Math.round(214*c*c),2+Math.round(27*c*c))),await o.done}async function GS(){Nn="idea",Yi.ready("stepOne","stepTwo"),Xs("first",2.6),st.during(1,e=>op.k=1-e),Ot.mood("night",{loud:.42,open:620});let i=$i("idea",{rest:.35});await st.wait(.5),eu(0,.3,1),Ot.air({from:300,to:900,seconds:1.1,loud:.06}),Ot.note("paper",62,{loud:.2,late:.2}),Ot.note("paper",69,{loud:.16,late:.5}),st.during(1.5,e=>_t.light=Oe(.55,1,xn(e))),await st.during(Re?.8:1.9,e=>{let n=fh(e);_t.uniforms.open.value=Ue(n+Math.sin(e*Math.PI)*.05),_t.at.y=.06+.26*qe(e)});let t=Ri(Rx,()=>[he.of("proof")],"gold",Lo("right"));Ot.note("glass",74,{loud:.1,wet:.9}),await st.during(.8,e=>_t.knot.material.uniforms.shine.value=Math.sin(e*Math.PI)*.9),await i.done,Zi(t)}async function WS(){Nn="sign",Yi.steps(tp,1),Xs("read",1.8);let i=vx(Pn.text);ri.set(_t,{event:void 0,first:i,now:[...i]});let t=$i("stepOne",{rest:.3});_t.uniforms.written.value=-.1,_t.write(i,{by:"Jonas Weidt"});let e=1.7;i.forEach((l,h)=>(He.pen(h/i.length*e),He.letter(l,{late:h/i.length*e,loud:.2,pan:(h%9-4)*.06}))),st.during(2.4,l=>_t.at.y=Oe(.32,Dx.y,qe(l)));let n=Ri(Tx,()=>[he.of("yours")],"",Lo("left"));await st.during(e,l=>_t.uniforms.written.value=l*1.02),_t.uniforms.written.value=9,Ce.to=1;let s=Ri(()=>{let l=Ce.fixed??Ce.at();return st.isTall?{x:l.x,y:l.y+84}:{x:l.x+(qs()?40:54),y:l.y+6}},()=>[he.of("device")],"gold",Lo("left"));await st.wait(.4);let r=ri.get(_t).event=st.event=If(AS,i.join(""));_t.lead(yn(r.sig));let o=_t.bead.position.clone(),a=()=>{let{x:l,y:h}=Ce.at();return sc(l/st.W,h/st.H,si.position.distanceTo(_t.group.position)-.32)};if(await st.during(1.5,(l,h)=>{let u=qe(Ue(l*2));_t.hold=o.clone().lerp(a(),u);let d=Co;Co=xn((l-.35)/.65),He.pull(Co,(Co-d)*40),Ce.power=1+Co*.9,_t.strands.forEach((f,g)=>f.to=Ue(Co*1.1-g*.03)*.86)}),He.pull(0,0),_t.isClosed=!1,_t.lit=1,!cc(_t))throw new Error("The signature of the film does not hold");eu(0,.2,1.3),Ot.mood("warm",{loud:.62,open:1100,seconds:.6}),await st.wait(.35),_t.hold=void 0,st.during(.8,l=>Ce.power=Oe(1.9,1,l)),await t.at(1,.1),Zi(n);let c=Ri(Ax,()=>[he.of("signature")],"gold","right");return await t.at(2),s.lines=()=>[he.of("secret"),he.of("stays")],iu(s),st.during(1.4,l=>Ce.power=1+1.1*Math.sin(l*Math.PI)),await t.done,Zi(c),s}async function qS(i){Nn="travel",Yi.ready("why","stepThree"),Ot.mood("open",{loud:.5,open:900,seconds:2}),Ot.theme("paper",{beat:.62,loud:.12,answer:!1,wet:.9}),Er.lookAt(_t.group),Ce.fixed=Ce.at(),Xs("away",2.2),st.wait(.8).then(()=>Er.over("wave",1)),st.wait(4).then(()=>(Er.over(null),Er.lookAt(null))),st.wait(2.4).then(()=>(Zi(i),Ce.to=0));let t=new Bi([Dx,$e(-.15,1.05,-1.1),$e(1.6,1.4,-5),$e(8.2,1,-12),HS]),e=0;st.wait(2.6).then(()=>Xs("other",3.2)),await st.during(Re?4.4:5.9,(n,s)=>{let r=qe(Ue((n-.06)/.94));_t.at.copy(t.getPoint(r)),_t.tilt.set(-.1*Math.sin(n*Math.PI),-.05*Math.sin(n*Math.PI)),_t.turn=-.22*xn(n),ws.dusk=Oe(1,.72,xn(n)),s>e&&(e+=1.2,eu(_t.at.x,_t.at.z,.35))})}async function XS(){Nn="bend",Yi.steps(tp,2),Ot.mood("night",{loud:.36,open:560}),Xi=!0,Ar=Pn.at;let i=Ri(()=>Tx(),()=>[he.of("tap")],"",Lo("left")),t=()=>_x(_t).length>0;await st.until(t,1.6);let e=$i("stepTwo",{rest:.2});if(await st.until(t,2.4),!t()){let r=()=>Po(_t.spotOf(Pn.at));fi.show(!0),await st.during(1,o=>{let a=qe(o);fi.put(Oe(st.W*.92,r().x+4,a),Oe(r().y+st.H*.2,r().y+6,a)),t()&&fi.show(!1)}),t()||(await st.during(.24,o=>fi.put(r().x+4,r().y+6,Math.sin(o*Math.PI))),t()||np(_t,Pn.at),st.byStranger=!0)}Ar=-1,Zi(i),Ot.mood("alone",{loud:.12,open:300,seconds:.4}),st.wait(1.1).then(()=>fi.show(!1)),await st.wait(.9);let n=Ri(Rx,()=>t()?[he.of("fails")]:[he.of("signature")],"bad",Lo("right")),s=!0;st.until(()=>(s!==t()&&(s=t(),n.box.classList.toggle("bad",s),n.box.classList.toggle("gold",!s),iu(n)),n.isGone)),await e.done,await st.wait(1.8),st.hand&&await st.until(()=>st.idle>2.2,8),Xi=!1,Qh.style.cursor="",Zi(n)}function Nx(){let{first:i,now:t}=ri.get(_t),[e]=_x(_t);e!==void 0&&(t.splice(0,t.length,...i),_t.write([...i],{soak:e}),_t.uniforms.written.value=9,He.wipe(),cc(_t))}async function YS(){Nn="why",Nx(),Ot.mood("warm",{loud:.5,open:1e3,seconds:.8}),await st.wait(.55),Yf.lay();let i=$i("why",{rest:.4}),[t,e]=Pn.more;st.during(.8,n=>_t.fade=Oe(1,.42,xn(n))),await st.during(Jh[he.language].why*.5,n=>Yf.run(n,s=>Ot.note("pluck",[62,64,66,69,71,74,76,78][s%8],{loud:.09,wet:.7,pan:s%5*.2-.4}))),st.isTied=!0,await i.at(1,.15),np(_t,t,e),Ot.mood("alone",{loud:.12,open:300,seconds:.4}),await st.during(1.5,n=>Yf.tear(n,t)),_t.fade=1,await i.done}async function $S(){Nn="check",Yi.steps(tp,3),Yi.ready("name"),Nx(),Ot.mood("open",{loud:.5,open:900,seconds:1}),await st.wait(.7);let{event:i,first:t}=ri.get(_t);for(let s of Yn)s.at.copy(_t.at),s.turn=_t.turn,s.write([...t],{by:"Jonas Weidt"}),s.write([...t]),s.uniforms.written.value=9,s.uniforms.change.value=1,s.lead(yn(i.sig)),s.tieAll(1),s.isClosed=!0,ri.set(s,{event:i,first:t,now:[...t]}),s.show(!0),s.settle();He.slip(),Xs("check",Re?1.2:2.6),Io.forEach(({boat:s,lantern:r,person:o},a)=>{o.lookAt(r.group),o.over("reach",.55,{seconds:.8}),rc(r,()=>s.mesh.position.clone().add($e(me(.86,1),.62,.55)),2.3+a*.15,{arc:.5,turn:0})}),st.wait(1.2).then(()=>{let s=[...t];s[Pn.at]=Pn.to,ri.get(Yn[1]).now=s,Yn[1].write([...s],{soak:Pn.at}),Yn[1].uniforms.written.value=9}),await st.wait(1.9);let e=$i("stepThree",{rest:.9}),n=[];await st.wait(.7);for(let[s,{lantern:r,person:o}]of Io.entries()){o.lookAt(o.hand("right"));let a=cc(r);a&&(nu(r),Ot.note("glass",74+s*4,{loud:.12,wet:.9}));let c=()=>{let{x:l,y:h}=Dn(r,0,.94);return{x:l,y:h-(qs()?24:34)}};n.push(Ri(c,()=>[he.of("devices")[s],he.of(a?"fits":"changed")],a?"gold":"bad")),await st.wait(.95),o.lookAt(r.group)}st.verdicts=Io.map(({lantern:s})=>ep(s)),await e.done,Zi(...n),Yi.noSteps()}async function ZS(){Nn="net";for(let{person:d}of Io)d.over(null),d.lookAt(null);Ot.hush(.5),He.shore(.15,.1),rf(!0),vo.uniforms.from.value.copy(_t.at),Xs("bay",Re?2.4:4.6);let i=[ic[15],ic[6]];st.wait(.8).then(()=>Yn.forEach((d,f)=>{let{event:g,cells:_,hand:p,by:m}=i[f];d.write([..._],{hand:p,by:m}),d.uniforms.written.value=9,d.lead(yn(g.sig)),ri.set(d,{event:g,first:_,now:[..._]}),cc(d)&&d.tieAll(1)}));let t=qs(),e=()=>st.W,n=()=>st.H,s=d=>st.isTall?{x:e()/2,y:n()*(.185+d*.29),w:e()*.86,h:n()*.265}:{x:e()*(.275+d*.45),y:n()*(t?.33:.36),w:e()*.4,h:n()*(t?.56:.52)},r=0,o=d=>()=>{let f=s(0),g=s(1),_=f.h*(st.isTall?.43:.42),p=.92*n()/(2*Math.tan(si.fov*Math.PI/360)*_),m=Oe(f.x,g.x,r)+[-.32,.06,.36][d]*f.w,y=Oe(f.y,g.y,r)+f.h*.21-Math.sin(r*Math.PI)*n()*(st.isTall?0:.1);return sc(m/e(),y/n(),p)};Jf.forEach((d,f)=>{st.wait(f*.25).then(()=>rc(d,o(f),4.2,{arc:.6,turn:wx(d)}))}),await st.wait(1.1),Ot.thump({note:26,loud:.95,seconds:2.6}),Ot.mood("lift",{loud:.85,open:1500,seconds:1.2}),He.many(6),st.wait(.5).then(()=>Ot.theme("paper",{beat:.78,loud:.5,wet:.95})),st.wait(.5).then(()=>Ot.theme("glass",{beat:.78,loud:.07,up:12,wet:1})),st.during(Re?4:7,d=>{ws.wave=760*d**2.5+10*d,ws.many=xn(d*1.1),ws.dusk=Oe(.72,.42,xn(d)),Ha.flash.value=.05*Math.sin(Ue(d*3)*Math.PI)}),await st.wait(2);let a=$i("name",{rest:.6});st.wait(3).then(()=>Ot.mood("home",{loud:.8,open:1600,seconds:1.4})),await a.at(2,1.3);let c=[0,1].map(d=>{let f=Object.assign(kf(),{app:d,k:0});return f.lay=g=>{let{x:_,y:p,w:m,h:y}=s(d);Object.assign(g.style,{width:`${m}px`,height:`${y}px`,transform:`translate(${_-m/2}px, ${p-y/2}px)`})},f.name.textContent=he.of("apps")[d],Rr.push(f),f});for(let[d,f]of c.entries())f.lay(f.box),rp(f.box),Ot.note("glass",69+d*5,{loud:.12,wet:.9,pan:d?.4:-.4}),await st.wait(.7);await a.at(3,.2);let l=d=>()=>{let f=d.map(g=>Po(g.group.localToWorld($e(0,0,0))));return{x:f.reduce((g,_)=>g+_.x,0)/d.length,y:Math.max(...f.map(g=>g.y))+(t?14:st.isTall?17:24)}};c[0].box.classList.add("left"),Ot.air({from:400,to:1200,seconds:1.4,loud:.05});let h=Ri(l([_t]),()=>[he.of("who")],"gold plate"),u=Ri(l(Yn),()=>[he.of("contacts")],"plate");await st.during(Re?1:2.5,d=>r=qe(d)),st.isMoved=!0;for(let d of Jf)nu(d);Ot.note("bell",62,{loud:.12,wet:.9}),await a.done,Zi(h,u);for(let d of c)d.box.classList.remove("shown","left"),d.box.style.opacity=0;await st.wait(.2),st.wait(1).then(()=>c.forEach(d=>(d.box.remove(),Rr.splice(Rr.indexOf(d),1))))}var qi={box:ex(Sx.jonas),k:0,out:1};function JS(){if(qi.k<=0&&qi.out>=1)return;let[i,t]=me([.5,.135],[.27,.32],[.24,.32]),e=me(st.W*.2,st.W*.062,st.W*.066);[...qi.box.children].forEach((n,s)=>{let r=bm(Ue(qi.k*2.2-s*.4),.6),o=(s-1.5)*xn(qi.k*2-.4);n.style.transform=`translate(${st.W*i+o*e}px, ${st.H*t+Math.abs(o)*9+(1-r)*30}px) rotate(${o*7}deg)`,n.style.opacity=Ue(r)*(1-qi.out)})}async function KS(){Nn="home",Yi.ready("take","next"),Ot.mood("open",{loud:.6,open:1e3,seconds:2}),Yn.forEach((n,s)=>{rc(n,()=>sc(me(.2+s*.6,.4+s*.2),me(-.1,-.1),13),3.2,{turn:0}).then(()=>n.show(!1))}),sp=1,await rc(_t,()=>sc(me(.5,.64,.66),me(.6,.6,.66),Mx*me(1.24,1,.95)),1.7,{arc:.1,turn:wx(_t)});let t=$i("take",{rest:1.2});qi.out=0,st.during(2,n=>qi.k=n),[0,1,2,3].forEach(n=>He.slip(.1+n*.32)),await t.at(1,.3),nu(_t),He.closed();let e=Ri(()=>st.isTall?{x:st.W/2,y:Dn(_t,0,0).y+26}:{x:Dn(_t,ze,mn).x+26,y:Dn(_t,0,mn).y},()=>[he.of("signature")],"gold",Lo("left"));await t.done,Zi(e)}async function jS(){Nn="question",st.during(.8,n=>qi.out=n),sp=0,Ot.mood("night",{loud:.5,open:760,seconds:2}),rc(_t,()=>sc(.5,me(-.2,-.3),9),3,{turn:0}),Ce.fixed=void 0,Ce.at=()=>({x:st.W/2,y:st.H*me(.34,.33,.34)}),Ce.to=1,Ce.power=1.2;let i=Ri(()=>({x:st.W/2,y:Ce.at().y-(qs()?62:82)}),()=>[he.of("key")],"gold plate");await st.wait(.5);let t=me([[.27,.15],[.73,.47],[.27,.57]],[[.21,.25],[.79,.3],[.27,.52]],[[.2,.22],[.8,.28],[.24,.56]]),e=$i("next",{rest:.8});for(let[n,[s,r]]of t.entries()){let o=Object.assign(kf("asks"),{app:n,k:0,ask:be("span","",he.of("give"))});o.name.textContent=he.of("apps")[n],o.box.append(o.ask),o.lay=(a,c=0)=>{o.k=Math.min(1,o.k+c/.9);let l=1-fh(o.k),h=Re?0:Math.sin(st.time*.9+n*2)*4,u=a.offsetWidth/2+12;a.style.transform=`translate(${Ue(st.W*s+(s-.5)*l*160,u,st.W-u)}px, ${st.H*r+h}px) translate(-50%, -50%)`},Rr.push(o),o.lay(o.box),rp(o.box),Ot.note("wood",62+n*4,{loud:.2,pan:s*2-1}),await st.wait(.6)}await e.done,Zi(i);for(let n of Rr)n.box.classList.remove("shown")}async function QS(){await VS(),await GS();let i=await WS();await qS(i),await XS(),await YS(),await $S(),await ZS(),await KS(),await jS(),Nn="over";let{sig:t,id:e}=st.event,n=he.of("truth_");n[1]=`${n[1]} ${t.slice(0,16)}\u2026${t.slice(-8)}`,st.id=e,Ce.to=0,await he.end({from:()=>({...Ce.at(),size:40})})}Object.assign(st,{letter:i=>Po(_t.spotOf(i)),text:()=>ri.get(_t)?.now.join(""),whole:()=>({holds:ep(_t),tied:_t.tie,light:_t.light}),voices:()=>ic.filter(Boolean).length,bytesToHex:di,stage:Rh,words:he,mine:_t,copies:Yn,night:ws,go:Xs,phone:Ce,prints:qi,async to(i,t=90){st.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.1)await st.run(.1,.05);return st.isBlind=!1,e}});Object.defineProperties(st,{act:{get:()=>Nn},canChange:{get:()=>Xi},spoken:{get:()=>Pn},line:{get:()=>ac("together-line").textContent}});globalThis.film=st;st.start(Pe);await st.wait(0);await QS();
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
