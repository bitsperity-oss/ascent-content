await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var wx=Object.defineProperty;var Sx=(i,t)=>{for(var e in t)wx(i,e,{get:t[e],enumerable:!0})};var Jp=0,Uu=1,jp=2;var pa=1,Qp=2,ro=3,Ds=0,vn=1,sn=2,or=0,oo=1,os=2,Fu=3,Bu=4,fl=5;var ar=100,t0=101,e0=102,n0=103,i0=104,s0=200,ma=201,r0=202,o0=203,Ou=204,zu=205,a0=206,c0=207,l0=208,h0=209,u0=210,d0=211,f0=212,p0=213,m0=214,Fc=0,Bc=1,Oc=2,Gr=3,zc=4,kc=5,Hc=6,Vc=7,ku=0,g0=1,x0=2,Oi=0,Hu=1,Vu=2,Gu=3,Wu=4,qu=5,Xu=6,Yu=7,Eu="attached",v0="detached",$u=300,as=301,Ns=302,ga=303,xa=304,ts=1e3,Pi=1001,Gc=1002,Oe=1003,pl=1004;var Zu=1005;var Xe=1006,_0=1007;var Wn=1008;var qn=1009,Ku=1010,Ju=1011,ao=1012,ml=1013,si=1014,Rn=1015,rn=1016,gl=1017,xl=1018,cr=1020,ju=35902,Qu=35899,td=1021,ed=1022,ri=1023,Ni=1026,zi=1027,nd=1028,vl=1029,Us=1030,_l=1031;var yl=1033,va=33776,_a=33777,ya=33778,ba=33779,bl=35840,Ml=35841,wl=35842,Sl=35843,El=36196,Tl=37492,Al=37496,Rl=37488,Cl=37489,Ma=37490,Il=37491,Ll=37808,Pl=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Bl=37814,Ol=37815,zl=37816,kl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,ql=36492,Xl=36494,Yl=36495,$l=36283,Zl=36284,wa=36285,Kl=36286;var Vo=2300,Wc=2301,Nc=2302,Tu=2303,Au=2400,Ru=2401,Cu=2402;var y0=3200;var Jl=0,b0=1,cs="",Qn="srgb",js="srgb-linear",Go="linear",Ee="srgb";var Uc=7680;var M0=519,w0=512,S0=513,E0=514,id=515,T0=516,A0=517,sd=518,rd=519,od=35044;var ad="300 es",ci=2e3,Wr=2001;function Ex(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Tx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tx.Float16Array=Float16Array);function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){let i=Wo("canvas");return i.style.display="block",i}var up={},qr=null;function qo(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function C0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=C0(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=C0(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in up||(up[t]=!0,Ht(...i))}function I0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var L0={[Fc]:Fc,[Oc]:Hc,[zc]:zc,[Gr]:kc,[Bc]:Bc,[Hc]:Oc,[Vc]:Vc,[kc]:Gr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Oo=Math.PI/180,Xr=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function Rx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cx(i,t,e){return i!==t?(e-i)/(t-i):0}function zo(i,t,e){return(1-e)*i+e*t}function Ix(i,t,e,n){return zo(i,t,1-Math.exp(-e*n))}function Lx(i,t=1){return t-Math.abs(cd(i,t*2)-t)}function Px(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ux(i,t){return i+Math.random()*(t-i)}function Fx(i){return i*(.5-Math.random())}function Bx(i){i!==void 0&&(dp=i);let t=dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ox(i){return i*Oo}function zx(i){return i*Xr}function kx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ea={DEG2RAD:Oo,RAD2DEG:Xr,generateUUID:ls,clamp:ie,euclideanModulo:cd,mapLinear:Rx,inverseLerp:Cx,lerp:zo,damp:Ix,pingpong:Lx,smoothstep:Px,smootherstep:Dx,randInt:Nx,randFloat:Ux,randFloatSpread:Fx,seededRandom:Bx,degToRad:Ox,radToDeg:zx,isPowerOfTwo:kx,ceilPowerOfTwo:Hx,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:Vx,normalize:hd,denormalize:ld},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,a=Math.sin(a*b)/M,c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+y*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+g*a,u=u*p+y*a;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new B,fp=new nn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],M=s[4],w=s[7],R=s[2],S=s[5],v=s[8];return r[0]=o*y+a*b+c*R,r[3]=o*m+a*M+c*S,r[6]=o*p+a*w+c*v,r[1]=l*y+h*b+u*R,r[4]=l*m+h*M+u*S,r[7]=l*p+h*w+u*v,r[2]=d*y+f*b+g*R,r[5]=d*m+f*M+g*S,r[8]=d*p+f*w+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jh=new Zt,pp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:Go,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:pp,fromXYZ:mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),i}var he=Gx();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Er===void 0&&(Er=Wo("canvas")),Er.width=t.width,Er.height=t.height;let s=Er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qh(s[o].image)):r.push(Qh(s[o]))}else r=Qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var qx=0,tu=new B,Bn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Xe,o=Wn,a=ri,c=qn,l=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ls(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=$u;Bn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,w=(f+1)/2,R=(p+1)/2,S=(h+d)/4,v=(u+y)/4,E=(g+m)/4;return M>w&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=v/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d+y*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xx,t,Yx)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ws.crossVectors(n,Jn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ws.crossVectors(n,Jn)),ws.normalize(),rc.crossVectors(Jn,ws),s[0]=ws.x,s[4]=rc.x,s[8]=Jn.x,s[1]=ws.y,s[5]=rc.y,s[9]=Jn.y,s[2]=ws.z,s[6]=rc.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],M=n[7],w=n[11],R=n[15],S=s[0],v=s[4],E=s[8],P=s[12],F=s[1],z=s[5],V=s[9],C=s[13],D=s[2],O=s[6],K=s[10],W=s[14],k=s[3],G=s[7],Z=s[11],at=s[15];return r[0]=o*S+a*F+c*D+l*k,r[4]=o*v+a*z+c*O+l*G,r[8]=o*E+a*V+c*K+l*Z,r[12]=o*P+a*C+c*W+l*at,r[1]=h*S+u*F+d*D+f*k,r[5]=h*v+u*z+d*O+f*G,r[9]=h*E+u*V+d*K+f*Z,r[13]=h*P+u*C+d*W+f*at,r[2]=g*S+y*F+m*D+p*k,r[6]=g*v+y*z+m*O+p*G,r[10]=g*E+y*V+m*K+p*Z,r[14]=g*P+y*C+m*W+p*at,r[3]=b*S+M*F+w*D+R*k,r[7]=b*v+M*z+w*O+R*G,r[11]=b*E+M*V+w*K+R*Z,r[15]=b*P+M*C+w*W+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],b=c*f-l*d,M=a*f-l*u,w=a*d-c*u,R=o*f-l*h,S=o*d-c*h,v=o*u-a*h;return e*(y*b-m*M+p*w)-n*(g*b-m*R+p*S)+s*(g*M-y*R+p*v)-r*(g*w-y*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],b=e*a-n*o,M=e*c-s*o,w=e*l-r*o,R=n*c-s*a,S=n*l-r*a,v=s*l-r*c,E=h*y-u*g,P=h*m-d*g,F=h*p-f*g,z=u*m-d*y,V=u*p-f*y,C=d*p-f*m,D=b*C-M*V+w*z+R*F-S*P+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(a*C-c*V+l*z)*O,t[1]=(s*V-n*C-r*z)*O,t[2]=(y*v-m*S+p*R)*O,t[3]=(d*S-u*v-f*R)*O,t[4]=(c*F-o*C-l*P)*O,t[5]=(e*C-s*F+r*P)*O,t[6]=(m*w-g*v-p*M)*O,t[7]=(h*v-d*w+f*M)*O,t[8]=(o*V-a*F+l*E)*O,t[9]=(n*F-e*V-r*E)*O,t[10]=(g*S-y*w+p*b)*O,t[11]=(u*w-h*S-f*b)*O,t[12]=(a*P-o*z-c*E)*O,t[13]=(e*z-n*P+s*E)*O,t[14]=(y*M-g*R-m*b)*O,t[15]=(h*R-u*M+d*b)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,y=o*h,m=o*u,p=a*u,b=c*l,M=c*h,w=c*u,R=n.x,S=n.y,v=n.z;return s[0]=(1-(y+p))*R,s[1]=(f+w)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+M)*v,s[9]=(m-b)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),c=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let l=1/o,h=1/a,u=1/c;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Wr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===ci)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Wr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Tr=new B,xi=new jt,Xx=new B(0,0,0),Yx=new B(1,1,1),ws=new B,rc=new B,Jn=new B,gp=new jt,xp=new nn,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xp.setFromEuler(this),this.setFromQuaternion(xp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,vp=new B,Ar=new nn,$i=new jt,oc=new B,Co=new B,Zx=new B,Kx=new nn,_p=new B(1,0,0),yp=new B(0,1,0),bp=new B(0,0,1),Mp={type:"added"},Jx={type:"removed"},Rr={type:"childadded",child:null},eu={type:"childremoved",child:null},nu=!0,iu=!0,An=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new li,n=new nn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=nu,this.matrixWorldAutoUpdate=iu,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(_p,t)}rotateY(t){return this.rotateOnAxis(yp,t)}rotateZ(t){return this.rotateOnAxis(bp,t)}translateOnAxis(t,e){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_p,t)}translateY(t){return this.translateOnAxis(yp,t)}translateZ(t){return this.translateOnAxis(bp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oc.copy(t):oc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Co,oc,this.up):$i.lookAt(oc,Co,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix($i),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jx),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mp),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,Zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iu=t}};An.DEFAULT_UP=new B(0,1,0);var Ge=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function su(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=cd(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Qn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){let n=P0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return he.workingToColorSpace(Tn.copy(this),t),Math.round(ie(Tn.r*255,0,255))*65536+Math.round(ie(Tn.g*255,0,255))*256+Math.round(ie(Tn.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Qn){he.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ys),vi.s===0&&(vi.h=Ys.h),Ys.s===0&&(Ys.h=vi.h);let n=zo(vi.h,Ys.h,e),s=zo(vi.s,Ys.s,e),r=zo(vi.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Yt;Yt.NAMES=P0;var $o=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new B,Zi=new B,ru=new B,Ki=new B,Cr=new B,Ir=new B,wp=new B,ou=new B,au=new B,cu=new B,lu=new Jt,hu=new Jt,uu=new Jt,Kr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Zi.subVectors(n,e),ru.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Zi),c=_i.dot(ru),l=Zi.dot(Zi),h=Zi.dot(ru),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return lu.setScalar(0),hu.setScalar(0),uu.setScalar(0),lu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Zi.subVectors(t,e),_i.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),_i.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Ir.subVectors(r,n),ou.subVectors(t,n);let c=Cr.dot(ou),l=Ir.dot(ou);if(c<=0&&l<=0)return e.copy(n);au.subVectors(t,s);let h=Cr.dot(au),u=Ir.dot(au);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Cr,o);cu.subVectors(t,r);let f=Cr.dot(cu),g=Ir.dot(cu);if(g>=0&&f<=g)return e.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ir,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return wp.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(wp,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(Cr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ac.copy(n.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Io),cc.subVectors(this.max,Io),Lr.subVectors(t.a,Io),Pr.subVectors(t.b,Io),Dr.subVectors(t.c,Io),!du(Qx,Lr,Pr,Dr,cc)))return!1;Ss.subVectors(Pr,Lr),Es.subVectors(Dr,Pr),$s.subVectors(Lr,Dr);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-$s.z,$s.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return du(e,Lr,Pr,Dr,cc)?(lc.crossVectors(Ss,Es),e=[lc.x,lc.y,lc.z],du(e,Lr,Pr,Dr,cc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new B,new B,new B,new B,new B,new B,new B,new B],yi=new B,ac=new es,Lr=new B,Pr=new B,Dr=new B,Ss=new B,Es=new B,$s=new B,Io=new B,cc=new B,lc=new B,Zs=new B,Qx=[1,0,0,0,1,0,0,0,1];function du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=t.dot(Zs),l=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ze=new B,hc=new xt,tv=0,fn=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hc.fromBufferAttribute(this,e),hc.applyMatrix3(t),this.setXY(e,hc.x,hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hd(t,this.array)}};var Zo=class extends fn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Jr=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ev=new es,Lo=new B,fu=new B,As=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ev.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(fu)),this.expandByPoint(Lo.copy(t.center).sub(fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nv=0,ai=new jt,pu=new An,Nr=new B,jn=new es,Po=new es,Ii=new B,uc=new B,dc=new B,Ae=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ex(t)?jr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(uc.addVectors(this.boundingBox.min,jn.min),dc.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(uc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(uc.addVectors(jn.min,Po.min),dc.addVectors(jn.max,Po.max),jn.expandByPoint(uc),jn.expandByPoint(dc)):(jn.expandByPoint(Po.min),jn.expandByPoint(Po.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ii.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(t,l),Ii.add(Nr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new B,c[P]=new B;let h=new B,u=new B,d=new B,f=new xt,g=new xt,y=new xt,m=new B,p=new B;function b(P,F,z){l[P]=l[F]=l[z]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,F),y.fromBufferAttribute(r,z),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let V=1/(g.x*y.y-y.x*g.y);isFinite(V)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(V),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(V),a[P].add(m),a[F].add(m),a[z].add(m),c[P].add(p),c[F].add(p),c[z].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,F=M.length;P<F;++P){let z=M[P],V=z.start,C=z.count;for(let D=V,O=Math.min(t.count,V+C);D<O;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new B,R=new B,S=new B,v=new B;function E(P){S.fromBufferAttribute(s,P),v.copy(S);let F=a[P];w.copy(F),w.sub(S.multiplyScalar(S.dot(F))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),R.crossVectors(v,F);let V=R.dot(c[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,V)}for(let P=0,F=n.count;P<F;++P)l[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new fn(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new B,Qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hd(t,this.data.array)}},mu=new B,iv=new B,sv=new Zt,ti=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mu.subVectors(n,e).cross(iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sv.getNormalMatrix(t),s=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rv=0,ns=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=oo,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=zu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends ns{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,Do=new B,Fr=new B,Br=new B,Or=new xt,No=new xt,D0=new jt,fc=new B,Uo=new B,pc=new B,Ep=new xt,gu=new xt,Tp=new xt,to=class extends An{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ko(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new Qr(n,3,0,!1)),Ur.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),D0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mc(fc.set(-.5,-.5,0),Br,o,Fr,s,r),mc(Uo.set(.5,-.5,0),Br,o,Fr,s,r),mc(pc.set(.5,.5,0),Br,o,Fr,s,r),Ep.set(0,0),gu.set(1,0),Tp.set(1,1);let a=t.ray.intersectTriangle(fc,Uo,pc,!1,Do);if(a===null&&(mc(Uo.set(-.5,.5,0),Br,o,Fr,s,r),gu.set(0,1),a=t.ray.intersectTriangle(fc,pc,Uo,!1,Do),a===null))return;let c=t.ray.origin.distanceTo(Do);c<t.near||c>t.far||e.push({distance:c,point:Do.clone(),uv:Kr.getInterpolation(Do,fc,Uo,pc,Ep,gu,Tp,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function mc(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(No.x=r*Or.x-s*Or.y,No.y=s*Or.x+r*Or.y):No.copy(Or),i.copy(t),i.x+=No.x,i.y+=No.y,i.applyMatrix4(D0)}var ji=new B,xu=new B,gc=new B,xc=new B,eo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xu.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gc),a=xc.dot(this.direction),c=-xc.dot(gc),l=xc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(gc,d),f}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,p=n.x-o.x,b=n.y-o.y,M=n.z-o.z,w=Math.abs(c),R=Math.abs(l),S=Math.abs(h),v,E,P,F,z,V,C,D,O,K,W,k;if(w>=R&&w>=S?(P=c,V=u,O=g,k=p,c>=0?(v=l,E=h,F=d,z=f,C=y,D=m,K=b,W=M):(v=h,E=l,F=f,z=d,C=m,D=y,K=M,W=b)):R>=S?(P=l,V=d,O=y,k=b,l>=0?(v=h,E=c,F=f,z=u,C=m,D=g,K=M,W=p):(v=c,E=h,F=u,z=f,C=g,D=m,K=p,W=M)):(P=h,V=f,O=m,k=M,h>=0?(v=c,E=l,F=u,z=d,C=g,D=y,K=p,W=b):(v=l,E=c,F=d,z=u,C=y,D=g,K=b,W=p)),P===0)return null;let G=v/P,Z=E/P,at=1/P,dt=F-G*V,Dt=z-Z*V,tt=C-G*O,ht=D-Z*O,_t=K-G*k,Ct=W-Z*k,Mt=_t*ht-Ct*tt,It=dt*Ct-Dt*_t,ge=tt*Dt-ht*dt;if(s){if(Mt<0||It<0||ge<0)return null}else if((Mt<0||It<0||ge<0)&&(Mt>0||It>0||ge>0))return null;let zt=Mt+It+ge;if(zt===0)return null;let ae=at*(Mt*V+It*O+ge*k);return(zt>0?ae<0:ae>0)?null:this.at(ae/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rs=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ap=new jt,Ks=new eo,vc=new As,Rp=new B,_c=new B,yc=new B,bc=new B,Cp=new B,Ip=new B,Lp=new B,Mc=new xt,wc=new xt,Sc=new xt,vu=new Jt,Ec=new Jt,Pp=new B,Tc=new B,se=class extends An{constructor(t=new Ae,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Ec.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(vu.fromBufferAttribute(o[l],e),a?Ec.addScaledVector(vu,u):Ec.addScaledVector(vu.sub(n),u))}n.add(Ec)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(vc.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(vc,Rp)===null||Ks.origin.distanceToSquared(Rp)>(t.far-t.near)**2))&&(Ap.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Ap),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,R=M;w<R;w+=3){let S=a.getX(w),v=a.getX(w+1),E=a.getX(w+2);s=Ac(this,p,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),w=a.getX(m+2);s=Ac(this,o,t,n,l,h,u,b,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,R=M;w<R;w+=3){let S=w,v=w+1,E=w+2;s=Ac(this,p,t,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,M=m+1,w=m+2;s=Ac(this,o,t,n,l,h,u,b,M,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ov(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ds,a),c===null)return null;Tc.copy(a),Tc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tc);return l<e.near||l>e.far?null:{distance:l,point:Tc.clone(),object:i}}function Ac(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,_c),i.getVertexAttribute("position",c,yc),i.getVertexAttribute("position",l,bc);let h=ov(i,t,e,n,_c,yc,bc,Pp);if(h){let u=new B;Kr.getBarycoord(Pp,_c,yc,bc,u),s&&(i.getVertexAttribute("uv",a,Mc),i.getVertexAttribute("uv",c,wc),i.getVertexAttribute("uv",l,Sc),h.uv=new xt().addScaledVector(Mc,u.x).addScaledVector(wc,u.y).addScaledVector(Sc,u.z)),r&&(i.getVertexAttribute("uv1",a,Mc),i.getVertexAttribute("uv1",c,wc),i.getVertexAttribute("uv1",l,Sc),h.uv1=new xt().addScaledVector(Mc,u.x).addScaledVector(wc,u.y).addScaledVector(Sc,u.z)),o&&(i.getVertexAttribute("normal",a,Cp),i.getVertexAttribute("normal",c,Ip),i.getVertexAttribute("normal",l,Lp),h.normal=new B().addScaledVector(Cp,u.x).addScaledVector(Ip,u.y).addScaledVector(Lp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};Kr.getNormal(_c,yc,bc,d.normal),h.face=d,h.barycoord=u}return h}var Fo=new Jt,Dp=new Jt,Np=new Jt,Up=new Jt,Bo=new Jt,Rc=new B,_u=new As,Fp=new jt,yu=new eo,Jo=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new es),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new As),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rc),this.boundingSphere.expandByPoint(Rc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(s),t.ray.intersectsSphere(_u)!==!1&&(Fp.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Fp),!(this.boundingBox!==null&&yu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Bo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Bo),n.x=Bo.x,n.y=Bo.y,n.z=Bo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===v0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Dp.fromBufferAttribute(s.attributes.skinIndex,t),Np.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Fo.copy(e),e.set(0,0,0,0)):(Fo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Np.getComponent(r);if(o!==0){let a=Dp.getComponent(r);Up.copy(Fo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Up,o)}}return e.isVector4&&(e.w=Fo.w),e.applyMatrix4(this.bindMatrixInverse)}},no=class extends An{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Bn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Oe,h=Oe,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bp=new jt,av=new jt,jo=class i{constructor(t=[],e=[]){this.uuid=ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:av;Bp.multiplyMatrices(a,e[r]),Bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new bi(e,t,t,ri,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Ht("Skeleton: No bone found with UUID:",r),o=new no),this.bones.push(o),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ei=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Js=new As,cv=new xt(.5,.5),Cc=new B,Cs=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],M=r[13],w=r[14],R=r[15];if(s[0].setComponents(l-o,f-h,p-g,R-b).normalize(),s[1].setComponents(l+o,f+h,p+g,R+b).normalize(),s[2].setComponents(l+a,f+u,p+y,R+M).normalize(),s[3].setComponents(l-a,f-u,p-y,R-M).normalize(),n)s[4].setComponents(c,d,m,w).normalize(),s[5].setComponents(l-c,f-d,p-m,R-w).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-w).normalize(),e===ci)s[5].setComponents(l+c,f+d,p+m,R+w).normalize();else if(e===Wr)s[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=cv.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Op=new jt,Yc=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qo=class extends Bn{constructor(t=[],e=as,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tr=class extends Bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends Bn{constructor(t,e,n=si,s,r,o,a=Oe,c=Oe,l,h=Ni,u=1){if(h!==Ni&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Mi{constructor(t,e=si,n=as,s,r,o=Oe,a=Oe,c,l=Ni){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(y,m,p,b,M,w,R,S,v,E,P){let F=w/v,z=R/E,V=w/2,C=R/2,D=S/2,O=v+1,K=E+1,W=0,k=0,G=new B;for(let Z=0;Z<K;Z++){let at=Z*z-C;for(let dt=0;dt<O;dt++){let Dt=dt*F-V;G[y]=Dt*b,G[m]=at*M,G[p]=D,l.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[p]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(dt/v),u.push(1-Z/E),W+=1}}for(let Z=0;Z<E;Z++)for(let at=0;at<v;at++){let dt=d+at+O*Z,Dt=d+at+O*(Z+1),tt=d+(at+1)+O*(Z+1),ht=d+(at+1)+O*Z;c.push(dt,Dt,ht),c.push(Dt,tt,ht),k+=6}a.addGroup(f,k,P),f+=k,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var na=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function b(){let w=new B,R=new B,S=0,v=(e-t)/n;for(let E=0;E<=r;E++){let P=[],F=E/r,z=F*(e-t)+t;for(let V=0;V<=s;V++){let C=V/s,D=C*c+a,O=Math.sin(D),K=Math.cos(D);R.x=z*O,R.y=-F*n+m,R.z=z*K,u.push(R.x,R.y,R.z),w.set(O,v,K).normalize(),d.push(w.x,w.y,w.z),f.push(C,1-F),P.push(g++)}y.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let F=y[P][E],z=y[P+1][E],V=y[P+1][E+1],C=y[P][E+1];(t>0||P!==0)&&(h.push(F,z,C),S+=3),(e>0||P!==r-1)&&(h.push(z,V,C),S+=3)}l.addGroup(p,S,0),p+=S}function M(w){let R=g,S=new xt,v=new B,E=0,P=w===!0?t:e,F=w===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*F,0),d.push(0,F,0),f.push(.5,.5),g++;let z=g;for(let V=0;V<=s;V++){let D=V/s*c+a,O=Math.cos(D),K=Math.sin(D);v.x=P*K,v.y=m*F,v.z=P*O,u.push(v.x,v.y,v.z),d.push(0,F,0),S.x=O*.5+.5,S.y=K*.5*F+.5,f.push(S.x,S.y),g++}for(let V=0;V<s;V++){let C=R+V,D=z+V;w===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}l.addGroup(p,E,w===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ia=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends ia{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zp=new B,kp=new B,bu=new ud,Mu=new ud,wu=new ud,Bi=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(kp.subVectors(s[0],s[1]).add(s[0]),l=kp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),bu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,m),Mu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,m),wu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Mu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(bu.calc(c),Mu.calc(c),wu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function lv(i,t){let e=1-i;return e*e*t}function hv(i,t){return 2*(1-i)*i*t}function uv(i,t){return i*i*t}function ko(i,t,e,n){return lv(i,t)+hv(i,e)+uv(i,n)}function dv(i,t){let e=1-i;return e*e*e*t}function fv(i,t){let e=1-i;return 3*e*e*i*t}function pv(i,t){return 3*(1-i)*i*i*t}function mv(i,t){return i*i*i*t}function Ho(i,t,e,n,s){return dv(i,t)+fv(i,e)+pv(i,n)+mv(i,s)}var Zc=class extends hi{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kc=class extends hi{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,s.x,r.x,o.x,a.x),Ho(t,s.y,r.y,o.y,a.y),Ho(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends hi{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends hi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends hi{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends hi{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hp(a,c.x,l.x,h.x,u.x),Hp(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},gv=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Bi,CubicBezierCurve:Zc,CubicBezierCurve3:Kc,EllipseCurve:ia,LineCurve:Jc,LineCurve3:jc,QuadraticBezierCurve:Qc,QuadraticBezierCurve3:sa,SplineCurve:tl});var ra=class i extends Ae{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,d=new xt,f=new B,g=new B,y=new B,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let b=0;b<=e;b++){let M=n+b*h*s,w=Math.sin(M),R=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*w,u.y=t[S].y,u.z=t[S].x*R,o.push(u.x,u.y,u.z),d.x=b/e,d.y=S/(t.length-1),a.push(d.x,d.y);let v=c[3*S+0]*w,E=c[3*S+1],P=c[3*S+0]*R;l.push(v,E,P)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let w=M+b*t.length,R=w,S=w+t.length,v=w+t.length+1,E=w+1;r.push(R,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var er=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let M=0;M<l;M++){let w=M*u-r;g.push(w,-b,0),y.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,w=b+l*(p+1),R=b+1+l*(p+1),S=b+1+l*p;f.push(M,w,S),f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,d=new B,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,w=o+M*a,R=t*Math.cos(w),S=Math.sqrt(t*t-R*R),v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let P=E/e,F=s+P*r;u.x=-S*Math.cos(F),u.y=R,u.z=S*Math.sin(F),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(P+v,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],w=h[p][b],R=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&f.push(M,w,S),(p!==n-1||c<Math.PI)&&f.push(w,R,S)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(y,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new B,f=new B,g=new B;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,w=(s+1)*y+m;c.push(p,b,w),c.push(b,M,w)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sr=class i extends Ae{constructor(t=new sa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new xt,h=new B,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let w=o.normals[M],R=o.binormals[M];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,E=Math.sin(v),P=-Math.cos(v);c.x=P*w.x+E*R.x,c.y=P*w.y+E*R.y,c.z=P*w.z+E*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let w=1;w<=s;w++){let R=(s+1)*(M-1)+(w-1),S=(s+1)*M+(w-1),v=(s+1)*M+w,E=(s+1)*(M-1)+w;g.push(R,S,E),g.push(S,v,E)}}function b(){for(let M=0;M<=e;M++)for(let w=0;w<=s;w++)l.x=M/e,l.y=w/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vp(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ta={clone:lr,merge:Cn},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=xv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rr=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oa=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ic(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,c=2*n-e;break;case Cu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*y+.5*g,w=f*m-f*y;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+b*o[l+R]+M*o[c+R]+w*o[u+R];return r}},il=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},sl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let y=o[l+g],m=o[c+g],p=f*d+g*2,b=u[p],M=u[p+1],w=t*d+g*2,R=h[w],S=h[w+1],v=bv(n,e,b,R,s);r[g]=N0(v,y,M,S,m)}return r}};function N0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=N0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=yv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ic(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break;case Tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ic(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ic(this.settings)&&(Wp(this.settings.inTangents,t),Wp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Vt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ax(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Wc;var Ls=class extends ii{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Vo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var cl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ca=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ii{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Vo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Su=new jt,qp=new B,Xp=new B,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(qp),Xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lc=new B,Pc=new nn,Li=new B,ua=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lc,Pc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Pc,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lc,Pc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Pc,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new B,Yp=new xt,$p=new xt,en=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Yp,$p),e.subVectors($p,Yp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Iu=class extends ha{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},is=class extends io{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ss=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lu=class extends ha{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rs=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kr=-90,Hr=1,so=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(kr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new en(kr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new en(kr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new en(kr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new en(kr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new en(kr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},dl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fd="\\[\\]\\.:\\/",Mv=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",wv="[^"+fd.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",pd),Ev=/(WCOD+)?/.source.replace("WCOD",wv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Rv=new RegExp("^"+Sv+Ev+Tv+Av+"$"),Cv=["material","materials","bones","map"],Dc=["__proto__","constructor","prototype"],Pu=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(t){let e=Rv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dc.includes(n)||Dc.includes(e.objectIndex)||Dc.includes(s)||Dc.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Pu;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PS=new Float32Array(1);var Zp=new jt,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new eo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(t,e=!0,n=[]){return Du(t,this,n,e),n.sort(Kp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,n,e);return n.sort(Kp),n}};function Kp(i,t){return i.distance-t.distance}function Du(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Du(r[o],t,e,!0)}}var Nu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function md(i,t,e,n){let s=Iv(n);switch(e){case td:return i*t;case nd:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Tl:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case Ma:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iv(i){switch(i){case qn:case Ku:return{byteLength:1,components:1};case ao:case Ju:case rn:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case si:case ml:case Rn:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function im(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ov(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],m=d[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kv=`#ifdef USE_ALPHAHASH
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
#endif`,Hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Qv=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,l_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p_="gl_FragColor = linearToOutputTexel( gl_FragColor );",m_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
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
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I_=`#ifdef USE_ANISOTROPY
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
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
#endif`,F_=`uniform sampler2D dfgLUT;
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
}`,B_=`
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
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
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wy=`float getShadowMask() {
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
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform float backgroundBlurriness;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:zv,alphahash_pars_fragment:kv,alphamap_fragment:Hv,alphamap_pars_fragment:Vv,alphatest_fragment:Gv,alphatest_pars_fragment:Wv,aomap_fragment:qv,aomap_pars_fragment:Xv,batching_pars_vertex:Yv,batching_vertex:$v,begin_vertex:Zv,beginnormal_vertex:Kv,bsdfs:Jv,iridescence_fragment:jv,bumpmap_pars_fragment:Qv,clipping_planes_fragment:t_,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:r_,color_pars_vertex:o_,color_vertex:a_,common:c_,defaultnormal_vertex:l_,displacementmap_pars_vertex:h_,displacementmap_vertex:u_,emissivemap_fragment:d_,emissivemap_pars_fragment:f_,colorspace_fragment:p_,colorspace_pars_fragment:m_,envmap_fragment:g_,envmap_common_pars_fragment:x_,envmap_pars_fragment:v_,envmap_pars_vertex:__,envmap_physical_pars_fragment:I_,envmap_vertex:y_,fog_vertex:b_,fog_pars_vertex:M_,fog_fragment:w_,fog_pars_fragment:S_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:T_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:R_,lights_pars_begin:C_,lights_toon_fragment:L_,lights_toon_pars_fragment:P_,lights_phong_fragment:D_,lights_phong_pars_fragment:N_,lights_physical_fragment:U_,lights_physical_pars_fragment:F_,lights_fragment_begin:B_,lights_fragment_maps:O_,lights_fragment_end:z_,lightprobes_pars_fragment:k_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:W_,map_fragment:q_,map_pars_fragment:X_,map_particle_fragment:Y_,map_particle_pars_fragment:$_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:K_,morphinstance_vertex:J_,morphcolor_vertex:j_,morphnormal_vertex:Q_,morphtarget_pars_vertex:ty,morphtarget_vertex:ey,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:dy,packing:fy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:vy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:by,shadowmap_vertex:My,shadowmask_pars_fragment:wy,skinbase_vertex:Sy,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ry,specularmap_pars_fragment:Cy,tonemapping_fragment:Iy,tonemapping_pars_fragment:Ly,transmission_fragment:Py,transmission_pars_fragment:Dy,uv_pars_fragment:Ny,uv_pars_vertex:Uy,uv_vertex:Fy,worldpos_vertex:By,background_vert:Oy,background_frag:zy,backgroundCube_vert:ky,backgroundCube_frag:Hy,cube_vert:Vy,cube_frag:Gy,depth_vert:Wy,depth_frag:qy,distance_vert:Xy,distance_frag:Yy,equirect_vert:$y,equirect_frag:Zy,linedashed_vert:Ky,linedashed_frag:Jy,meshbasic_vert:jy,meshbasic_frag:Qy,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:c1,meshphysical_frag:l1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:d1,points_frag:f1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},Ca=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:or});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Xe),new so(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},eh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new so(1,10,null),this._boxMesh=new se(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===as||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(i,t,e){return new Ca(i,{minFilter:Wn,generateMipmaps:t,type:rn,colorSpace:js,depthBuffer:e})}function lo(i,t,e){return new be({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:vn,blending:or,depthTest:!1,depthWrite:!1})}function F0(i){return lo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(i){return lo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,O0=256,_1=512,vd=class{constructor(t){this._cubeMapGenerator=new eh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Sa(6/r),16),v1),a=Math.min(2*o,O0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nh(o,!1,!1),n.texture.minFilter=Xe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===as||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sa(s),O0),_1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y1(){return lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hi={basic:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Cn([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Cn([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Cn([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Cn([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Cn([At.lights,At.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Hi.physical={uniforms:Cn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ql={r:0,b:0,g:0},b1=new jt,sm=new Zt;sm.set(-1,0,0,0,1,0,0,0,1);function M1(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,g=null;function y(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let v=S.mapping;(v===as||v===Ns||v===ga||v===xa)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(R):S=t.get(S)}return S}function m(R){let S=R.background,v=f.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(R,v));let E=R.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==E){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new vd(i)),v.renderTarget=g.fromTexture(S,E,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function p(R){let S=!1,v=y(R);v===null?M(o,a):v&&v.isColor&&(M(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,S){let v=y(S);v&&v.isCubeTexture?(l===void 0&&(l=new se(new Fi(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:lr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sm),l.material.toneMapped=he.getTransfer(v.colorSpace)!==Ee,(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new se(new er(2,2),new be({name:"BackgroundMaterial",uniforms:lr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function M(R,S){R.getRGB(Ql,dd(i)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,S,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,S=1){o.set(R),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,M(o,a)},render:p,addToRenderList:b,dispose:w}}function w1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(z,V,C,D,O){let K=!1,W=u(z,D,C,V);r!==W&&(r=W,l(r.object)),K=f(z,D,C,O),K&&g(z,D,C,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,w(z,V,C,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,V,C,D){let O=D.wireframe===!0,K=n[V.id];K===void 0&&(K={},n[V.id]=K);let W=z.isInstancedMesh===!0?z.id:0,k=K[W];k===void 0&&(k={},K[W]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let Z=G[O];return Z===void 0&&(Z=d(c()),G[O]=Z),Z}function d(z){let V=[],C=[],D=[];for(let O=0;O<e;O++)V[O]=0,C[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:C,attributeDivisors:D,object:z,attributes:{},index:null}}function f(z,V,C,D){let O=r.attributes,K=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let at=O[G],dt=K[G];if(dt===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(dt=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(dt=z.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(z,V,C,D){let O={},K=V.attributes,W=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let at=K[G];at===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(at=z.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),O[G]=dt,W++}r.attributes=O,r.attributesNum=W,r.index=D}function y(){let z=r.newAttributes;for(let V=0,C=z.length;V<C;V++)z[V]=0}function m(z){p(z,0)}function p(z,V){let C=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;C[z]=1,D[z]===0&&(i.enableVertexAttribArray(z),D[z]=1),O[z]!==V&&(i.vertexAttribDivisor(z,V),O[z]=V)}function b(){let z=r.newAttributes,V=r.enabledAttributes;for(let C=0,D=V.length;C<D;C++)V[C]!==z[C]&&(i.disableVertexAttribArray(C),V[C]=0)}function M(z,V,C,D,O,K,W){W===!0?i.vertexAttribIPointer(z,V,C,O,K):i.vertexAttribPointer(z,V,C,D,O,K)}function w(z,V,C,D){y();let O=D.attributes,K=C.getAttributes(),W=V.defaultAttributeValues;for(let k in K){let G=K[k];if(G.location>=0){let Z=O[k];if(Z===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(Z=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(Z=z.instanceColor)),Z!==void 0){let at=Z.normalized,dt=Z.itemSize,Dt=t.get(Z);if(Dt===void 0)continue;let tt=Dt.buffer,ht=Dt.type,_t=Dt.bytesPerElement,Ct=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===ml;if(Z.isInterleavedBufferAttribute){let Mt=Z.data,It=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ge=Z.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt,Mt.meshPerAttribute);z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let zt=0;zt<G.locationSize;zt++)M(G.location+zt,dt/G.locationSize,ht,at,It*_t,(ge+dt/G.locationSize*zt)*_t,Ct)}else{if(Z.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)p(G.location+Mt,Z.meshPerAttribute);z.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<G.locationSize;Mt++)M(G.location+Mt,dt/G.locationSize,ht,at,dt*_t,dt/G.locationSize*Mt*_t,Ct)}}else if(W!==void 0){let at=W[k];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(G.location,at);break;case 3:i.vertexAttrib3fv(G.location,at);break;case 4:i.vertexAttrib4fv(G.location,at);break;default:i.vertexAttrib1fv(G.location,at)}}}}b()}function R(){P();for(let z in n){let V=n[z];for(let C in V){let D=V[C];for(let O in D){let K=D[O];for(let W in K)h(K[W].object),delete K[W];delete D[O]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let V=n[z.id];for(let C in V){let D=V[C];for(let O in D){let K=D[O];for(let W in K)h(K[W].object),delete K[W];delete D[O]}}delete n[z.id]}function v(z){for(let V in n){let C=n[V];for(let D in C){let O=C[D];if(O[z.id]===void 0)continue;let K=O[z.id];for(let W in K)h(K[W].object),delete K[W];delete O[z.id]}}}function E(z){for(let V in n){let C=n[V],D=z.isInstancedMesh===!0?z.id:0,O=C[D];if(O!==void 0){for(let K in O){let W=O[K];for(let k in W)h(W[k].object),delete W[k];delete O[K]}delete C[D],Object.keys(C).length===0&&delete n[V]}}}function P(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:F,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function S1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ri&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qn&&v!==Rn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ht("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:w,maxSamples:R,samples:S}}function T1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,w=p.clippingState||null;c.value=w,w=h(g,d,M,f);for(let R=0;R!==M;++R)w[R]=e[R];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,w=f;M!==y;++M,w+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var z0=256,A1=3,R1=20,rm=256,om=16,C1=3,I1=new B,L1=new Yt,ih=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=I1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(L1));let m=new so(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(z0,Sa(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Ns?this._setSize(t.image.length===0?z0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),n=Math.log2(t)-A1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=P1(),this._integrationMaterial=D1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/om);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-C1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(rm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function P1(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function D1(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`)}function N1(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R1}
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
	`)}function U1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ga||f===xa)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Ca(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ga||f===xa,y=f===as||f===Ns;if(g||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ih(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new ih(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ga?d.mapping=as:f===xa&&(d.mapping=Ns),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function F1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function B1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,M=m.count>=65535?jr:Jr,w=new M(Math.ceil(b/3)*6,1),R=w.array;if(y!==null){let v=y.array;p=y.version;for(let E=0,P=0;E<b;E+=3){let F=v[E+0],z=v[E+1],V=v[E+2];R[P++]=F,R[P++]=z,R[P++]=z,R[P++]=V,R[P++]=V,R[P++]=F}}else{p=m.version;for(let v=0,E=0;v<b;v+=3){let P=v+0,F=v+1,z=v+2;R[E++]=P,R[E++]=F,R[E++]=F,R[E++]=z,R[E++]=z,R[E++]=P}}w.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,w)}function d(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function O1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function z1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k1(i,t,e){let n=new WeakMap,s=new Jt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let w=a.attributes.position.count*M,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*R*4*u),v=new Xo(S,w,R,u);v.type=Rn,v.needsUpdate=!0;let E=M*4;for(let F=0;F<u;F++){let z=m[F],V=p[F],C=b[F],D=w*R*4*F;for(let O=0;O<z.count;O++){let K=O*E;f===!0&&(s.fromBufferAttribute(z,O),S[D+K+0]=s.x,S[D+K+1]=s.y,S[D+K+2]=s.z,S[D+K+3]=0),g===!0&&(s.fromBufferAttribute(V,O),S[D+K+4]=s.x,S[D+K+5]=s.y,S[D+K+6]=s.z,S[D+K+7]=0),y===!0&&(s.fromBufferAttribute(C,O),S[D+K+8]=s.x,S[D+K+9]=s.y,S[D+K+10]=s.z,S[D+K+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new xt(w,R)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function H1(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var V1={[Hu]:"LINEAR_TONE_MAPPING",[Vu]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[Yu]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function G1(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ae;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(h,u),f=new ss(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,b=null,M=[],w=!1,R=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),c!==null&&c.setSize(S,v);for(let E=0;E<M.length;E++){let P=M[E];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;let v=o.width,E=o.height;M.length>0&&a===null&&(a=new Ke(v,E,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Ke(v,E,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(F=>F.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new Mi(v,E),r===!0&&(l.format=zi,l.type=cr)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let F=0;F<M.length;F++){let z=M[F];z.setSize&&z.setSize(v,E),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(S,v){if(m||S.toneMapping===Oi&&M.length===0)return!1;if(b=v,v!==null){let E=v.width,P=v.height;(o.width!==E||o.height!==P)&&this.setSize(E,P)}return w===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,m=!0;let v=performance.now(),E=(v-R)/1e3;R=v;let P=o,F=a;for(let z=0;z<M.length;z++){let V=M[z];V.enabled!==!1&&(V.render(S,F,P,E),V.needsSwap!==!1&&(P=F,F=F===a?c:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,u.defines={},he.getTransfer(g)===Ee&&(u.defines.SRGB_TRANSFER="");let z=V1[y];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(b),S.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var am=new Bn,cm=new Mi(1,1),lm=new ta(1),hm=new Xo,um=new Yo,dm=new Qo,k0=[],H0=[],V0=new Float32Array(16),G0=new Float32Array(9),W0=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=k0[s];if(r===void 0&&(r=new Float32Array(s),k0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rh(i,t){let e=H0[t];e===void 0&&(e=new Int32Array(t),H0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function $1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;W0.set(n),i.uniformMatrix2fv(this.addr,!1,W0),an(e,n)}}function Z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;G0.set(n),i.uniformMatrix3fv(this.addr,!1,G0),an(e,n)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;V0.set(n),i.uniformMatrix4fv(this.addr,!1,V0),an(e,n)}}function J1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function eb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function oh(i){return i.version===0&&(i.compareFunction=rd,i.needsUpdate=!0),i}function rb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oh(cm):r=am,e.setTexture2D(t||r,s)}function ob(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||um,s)}function ab(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oh(lm):r=dm,e.setTextureCube(t||r,s)}function cb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hm,s)}function lb(i){switch(i){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return Y1;case 35674:return $1;case 35675:return Z1;case 35676:return K1;case 5124:case 35670:return J1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(i,t){i.uniform1fv(this.addr,t)}function ub(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function db(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function fb(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function pb(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mb(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gb(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xb(i,t){i.uniform1iv(this.addr,t)}function vb(i,t){i.uniform2iv(this.addr,t)}function _b(i,t){i.uniform3iv(this.addr,t)}function yb(i,t){i.uniform4iv(this.addr,t)}function bb(i,t){i.uniform1uiv(this.addr,t)}function Mb(i,t){i.uniform2uiv(this.addr,t)}function wb(i,t){i.uniform3uiv(this.addr,t)}function Sb(i,t){i.uniform4uiv(this.addr,t)}function Eb(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oh(cm):o=am;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Tb(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||um,r[o])}function Ab(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oh(lm):o=dm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Rb(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hm,r[o])}function Cb(i){switch(i){case 5126:return hb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return yb;case 5125:return bb;case 36294:return Mb;case 36295:return wb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}var _d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lb(e.type)}},yd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cb(e.type)}},bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gd=/(\w+)(\])?(\[|\.)?/g;function q0(i,t){i.seq.push(t),i.map[t.id]=t}function Ib(i,t,e){let n=i.name,s=n.length;for(gd.lastIndex=0;;){let r=gd.exec(n),o=gd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){q0(e,l===void 0?new _d(a,i,t):new yd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bd(a),q0(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ib(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function X0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lb=37297,Pb=0;function Db(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Y0=new Zt;function Nb(i){he._getMatrix(Y0,he.workingColorSpace,i);let t=`mat3( ${Y0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Go:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Db(i.getShaderSource(t),a)}else return r}function Ub(i,t){let e=Nb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fb={[Hu]:"Linear",[Vu]:"Reinhard",[Gu]:"Cineon",[Wu]:"ACESFilmic",[Xu]:"AgX",[Yu]:"Neutral",[qu]:"Custom"};function Bb(i,t){let e=Fb[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var th=new B;function Ob(){he.getLuminanceCoefficients(th);let i=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function kb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function Z0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function K0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(Vb,Gb)}function Gb(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Md(e)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(i){return i.replace(Wb,qb)}function qb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xb={[pa]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function Yb(i){return Xb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $b={[Ns]:"ENVMAP_MODE_REFRACTION"};function Zb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$b[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kb={[ku]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function Jb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[i.combine]||"ENVMAP_BLENDING_NONE"}function jb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Yb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zb(e),u=Jb(e),d=zb(e),f=kb(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(y=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Bb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ub("linearToOutputTexel",e.outputColorSpace),Ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Md(o),o=Z0(o,e),o=K0(o,e),a=Md(a),a=Z0(a,e),a=K0(a,e),o=J0(o),a=J0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+y+o,M=p+m+a,w=X0(s,s.VERTEX_SHADER,b),R=X0(s,s.FRAGMENT_SHADER,M);s.attachShader(g,w),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(F){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(w)||"",C=s.getShaderInfoLog(R)||"",D=z.trim(),O=V.trim(),K=C.trim(),W=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,R);else{let G=$0(s,w,"vertex"),Z=$0(s,R,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?Ht("WebGLProgram: Program Info Log:",D):(O===""||K==="")&&(k=!1);k&&(F.diagnostics={runnable:W,programLog:D,vertexShader:{log:O,prefix:y},fragmentShader:{log:K,prefix:m}})}s.deleteShader(w),s.deleteShader(R),v=new co(s,g),E=Hb(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Lb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var Qb=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sd(t),e.set(t,n)),n}},Sd=class{constructor(t){this.id=Qb++,this.code=t,this.usedTimes=0}};function tM(i){return i===Us||i===Ma||i===wa}function eM(i,t,e,n,s,r){let o=new $r,a=new wd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,E,P,F,z,V){let C=F.fog,D=z.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||O,K),k=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=Z!==void 0?Z.length:0,dt=0;D.morphAttributes.position!==void 0&&(dt=1),D.morphAttributes.normal!==void 0&&(dt=2),D.morphAttributes.color!==void 0&&(dt=3);let Dt,tt,ht,_t;if(k){let Tt=Hi[k];Dt=Tt.vertexShader,tt=Tt.fragmentShader}else{Dt=v.vertexShader,tt=v.fragmentShader;let Tt=a.getVertexShaderStage(v),ne=a.getFragmentShaderStage(v);a.update(v,Tt,ne),ht=Tt.id,_t=ne.id}let Ct=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,ge=z.isBatchedMesh===!0,zt=!!v.map,ae=!!v.matcap,Se=!!W,re=Se&&W.isPMREMTexture===!0,Fe=!!v.aoMap,Te=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,xe=!!v.displacementMap,ee=!!v.emissiveMap,bn=!!v.metalnessMap,Gn=!!v.roughnessMap,He=v.anisotropy>0,Y=v.clearcoat>0,Mn=v.diffuseRoughness>0,_e=v.dispersion>0,Re=v.retroreflectivity>0,wt=v.iridescence>0,Be=v.sheen>0,Bt=v.transmission>0,U=He&&!!v.anisotropyMap,_=Y&&!!v.clearcoatMap,x=Y&&!!v.clearcoatNormalMap,A=Y&&!!v.clearcoatRoughnessMap,L=Mn&&!!v.diffuseRoughnessMap,N=wt&&!!v.iridescenceMap,H=wt&&!!v.iridescenceThicknessMap,j=Be&&!!v.sheenColorMap,q=Be&&!!v.sheenRoughnessMap,J=!!v.specularMap,st=!!v.specularColorMap,lt=!!v.specularIntensityMap,I=Bt&&!!v.transmissionMap,$=Bt&&!!v.thicknessMap,rt=!!v.gradientMap,pt=!!v.alphaMap,mt=v.alphaTest>0,gt=!!v.alphaHash,Ot=!!v.extensions,ut=Oi;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ut=i.toneMapping);let $t=re?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ft={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:tt,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:ge,batchingColor:ge&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:ae,envMap:Se,envMapMode:Se&&W.mapping,envMapPMREM:re,envMapMaxLod:re?$t.length-1:null,envMapSize:re?$t[0].width:null,aoMap:Fe,lightMap:Te,bumpMap:Wt,normalMap:de,displacementMap:xe,emissiveMap:ee,normalMapObjectSpace:de&&v.normalMapType===b0,normalMapTangentSpace:de&&v.normalMapType===Jl,packedNormalMap:de&&v.normalMapType===Jl&&tM(v.normalMap.format),metalnessMap:bn,roughnessMap:Gn,anisotropy:He,anisotropyMap:U,clearcoat:Y,clearcoatMap:_,clearcoatNormalMap:x,clearcoatRoughnessMap:A,diffuseRoughness:Mn,diffuseRoughnessMap:L,dispersion:_e,retroreflection:Re,iridescence:wt,iridescenceMap:N,iridescenceThicknessMap:H,sheen:Be,sheenColorMap:j,sheenRoughnessMap:q,specularMap:J,specularColorMap:st,specularIntensityMap:lt,transmission:Bt,transmissionMap:I,thicknessMap:$,gradientMap:rt,opaque:v.transparent===!1&&v.blending===oo&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:gt,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:Fe&&f(v.aoMap.channel),lightMapUv:Te&&f(v.lightMap.channel),bumpMapUv:Wt&&f(v.bumpMap.channel),normalMapUv:de&&f(v.normalMap.channel),displacementMapUv:xe&&f(v.displacementMap.channel),emissiveMapUv:ee&&f(v.emissiveMap.channel),metalnessMapUv:bn&&f(v.metalnessMap.channel),roughnessMapUv:Gn&&f(v.roughnessMap.channel),anisotropyMapUv:U&&f(v.anisotropyMap.channel),clearcoatMapUv:_&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:N&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:H&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:st&&f(v.specularColorMap.channel),specularIntensityMapUv:lt&&f(v.specularIntensityMap.channel),transmissionMapUv:I&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:pt&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||He),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!D.attributes.uv&&(zt||pt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:ee&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&v.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),p(E,v)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let E=d[v.type],P;if(E){let F=Hi[E];P=Ta.clone(F.uniforms)}else P=v.uniforms;return P}function M(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new jb(i,E,v,s),l.push(P),h.set(E,P)),P}function w(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:S}}function nM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,y,m,p){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=o(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=p),t++,b}function c(d,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let M=a(d,f,g,y,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(d,f,g,y,m,p){let b=a(d,f,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||iM),n.length>1&&n.sort(f||Q0),s.length>1&&s.sort(f||Q0)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function sM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Yt};break;case"SpotLight":e={position:new B,direction:new B,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function oM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var aM=0;function cM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lM(i){let t=new rM,e=oM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new jt,o=new jt;function a(l){let h=0,u=0,d=0,f=0,g=0,y=0,m=0,p=0,b=0,M=0,w=0,R=0,S=0,v=0,E=0,P=0;l.sort(cM);for(let z=0,V=l.length;z<V;z++){let C=l[z],D=C.color,O=C.intensity,K=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Us?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*O,u+=D.g*O,d+=D.b*O;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=W;let at=G.getViewportCount();for(let dt=0;dt<at;dt++)n.sunShadowMatrix[y+dt]=G.getMatrix(dt),n.sunShadowCascade[y+dt]=G._cascadeData[dt];y+=at,g++}n.sun[f]=k,f++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=C.shadow.matrix,R++}n.directional[m]=k,m++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(O),k.distance=K,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[b]=k;let G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[b]=G.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[b]=Z,n.spotShadowMap[b]=W,v++}b++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(D).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=k,M++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=k,p++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[w]=k,w++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==b||F.rectAreaLength!==M||F.hemiLength!==w||F.numSunShadows!==g||F.numDirectionalShadows!==R||F.numPointShadows!==S||F.numSpotShadows!==v||F.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=p,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=b,F.rectAreaLength=M,F.hemiLength=w,F.numSunShadows=g,F.numDirectionalShadows=R,F.numPointShadows=S,F.numSpotShadows=v,F.numSpotMaps=E,n.version=aM++)}function c(l,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let w=l[b];if(w.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(w.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function em(i){let t=new lM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new em(i),t.set(s,[a])):r>=o.length?(a=new em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,fM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],pM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],nm=new jt,Aa=new B,xd=new B;function mM(i,t,e){let n=new Cs,s=new xt,r=new xt,o=new Jt,a=new oa,c=new aa,l={},h=e.maxTextureSize,u={[Ds]:vn,[vn]:Ds,[sn]:sn},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:uM,fragmentShader:dM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let p=this.type;this.render=function(S,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Qp&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let P=i.getRenderTarget(),F=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),V=i.state;V.setBlending(or),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let C=p!==this.type;C&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=S.length;D<O;D++){let K=S[D],W=K.shadow;if(W===void 0){Ht("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ro){if(K.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ke(s.x,s.y,{format:Us,type:rn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new Mi(s.x,s.y,Rn),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=Ni,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Oe,W.map.depthTexture.magFilter=Oe}else K.isPointLight?(W.map=new Ca(s.x),W.map.depthTexture=new ta(s.x,si)):(W.map=new Ke(s.x,s.y),W.map.depthTexture=new Mi(s.x,s.y,si)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=Ni,this.type===pa?(W.map.depthTexture.compareFunction=G?sd:id,W.map.depthTexture.minFilter=Xe,W.map.depthTexture.magFilter=Xe):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Oe,W.map.depthTexture.magFilter=Oe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,E);let at=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let dt=0;dt<Z;dt++){let Dt=W.getCamera(dt);if(K.isPointLight){let tt=W.camera,ht=W.matrix,_t=K.distance||tt.far;_t!==tt.far&&(tt.far=_t,tt.updateProjectionMatrix()),Aa.setFromMatrixPosition(K.matrixWorld),tt.position.copy(Aa),xd.copy(tt.position),xd.add(fM[dt]),tt.up.copy(pM[dt]),tt.lookAt(xd),tt.updateMatrixWorld(),ht.makeTranslation(-Aa.x,-Aa.y,-Aa.z),nm.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(nm,tt.coordinateSystem,tt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(W.map),i.clear());let tt=W.getViewport(dt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(o)}n=W.getFrustum(dt),w(v,E,Dt,K,at,this.type)}W.isPointLightShadow!==!0&&this.type===ro&&b(W,E),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,F,z)};function b(S,v){let E=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:Us,type:rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,E,f,y,null)}function M(S,v,E,P){let F=null,z=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)F=z;else if(F=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=F.uuid,C=v.uuid,D=l[V];D===void 0&&(D={},l[V]=D);let O=D[C];O===void 0&&(O=F.clone(),D[C]=O,v.addEventListener("dispose",R)),F=O}if(F.visible=v.visible,F.wireframe=v.wireframe,P===ro?F.side=v.shadowSide!==null?v.shadowSide:v.side:F.side=v.shadowSide!==null?v.shadowSide:u[v.side],F.alphaMap=v.alphaMap,F.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,F.map=v.map,F.clipShadows=v.clipShadows,F.clippingPlanes=v.clippingPlanes,F.clipIntersection=v.clipIntersection,F.displacementMap=v.displacementMap,F.displacementScale=v.displacementScale,F.displacementBias=v.displacementBias,F.wireframeLinewidth=v.wireframeLinewidth,F.linewidth=v.linewidth,E.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let V=i.properties.get(F);V.light=E}return F}function w(S,v,E,P,F,z){if(S.visible===!1)return;if(S.layers.test(F)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===ro)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=t.update(S),O=S.material;if(Array.isArray(O)){let K=D.groups;for(let W=0,k=K.length;W<k;W++){let G=K[W],Z=O[G.materialIndex];if(Z&&Z.visible){let at=M(S,Z,P,z);S.onBeforeShadow(i,S,v,E,D,at,G),i.renderBufferDirect(E,null,D,at,S,G),S.onAfterShadow(i,S,v,E,D,at,G)}}}else if(O.visible){let K=M(S,O,P,z);S.onBeforeShadow(i,S,v,E,D,K,null),i.renderBufferDirect(E,null,D,K,S,null),S.onAfterShadow(i,S,v,E,D,K,null)}}let C=S.children;for(let D=0,O=C.length;D<O;D++)w(C[D],v,E,P,F,z)}function R(S){S.target.removeEventListener("dispose",R);for(let E in l){let P=l[E],F=S.target.uuid;F in P&&(P[F].dispose(),delete P[F])}}}function gM(i,t){function e(){let I=!1,$=new Jt,rt=null,pt=new Jt(0,0,0,0);return{setMask:function(mt){rt!==mt&&!I&&(i.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){I=mt},setClear:function(mt,gt,Ot,ut,$t){$t===!0&&(mt*=ut,gt*=ut,Ot*=ut),$.set(mt,gt,Ot,ut),pt.equals($)===!1&&(i.clearColor(mt,gt,Ot,ut),pt.copy($))},reset:function(){I=!1,rt=null,pt.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,rt=null,pt=null,mt=null;return{setReversed:function(gt){if($!==gt){let Ot=t.get("EXT_clip_control");gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return $},setTest:function(gt){gt?Mt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(gt){rt!==gt&&!I&&(i.depthMask(gt),rt=gt)},setFunc:function(gt){if($&&(gt=L0[gt]),pt!==gt){switch(gt){case Fc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){mt!==gt&&(mt=gt,$&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,rt=null,pt=null,mt=null,$=!1}}}function s(){let I=!1,$=null,rt=null,pt=null,mt=null,gt=null,Ot=null,ut=null,$t=null;return{setTest:function(Ft){I||(Ft?Mt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!I&&(i.stencilMask(Ft),$=Ft)},setFunc:function(Ft,Tt,ne){(rt!==Ft||pt!==Tt||mt!==ne)&&(i.stencilFunc(Ft,Tt,ne),rt=Ft,pt=Tt,mt=ne)},setOp:function(Ft,Tt,ne){(gt!==Ft||Ot!==Tt||ut!==ne)&&(i.stencilOp(Ft,Tt,ne),gt=Ft,Ot=Tt,ut=ne)},setLocked:function(Ft){I=Ft},setClear:function(Ft){$t!==Ft&&(i.clearStencil(Ft),$t=Ft)},reset:function(){I=!1,$=null,rt=null,pt=null,mt=null,gt=null,Ot=null,ut=null,$t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,M=null,w=null,R=null,S=null,v=null,E=new Yt(0,0,0),P=0,F=!1,z=null,V=null,C=null,D=null,O=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=k>=2);let Z=null,at={},dt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),tt=new Jt().fromArray(dt),ht=new Jt().fromArray(Dt);function _t(I,$,rt,pt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<rt;Ot++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D($+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let Ct={};Ct[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Gr),de(!1),xe(Uu),Mt(i.CULL_FACE),Te(or);function Mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function It(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ge(I,$){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(i.bindFramebuffer(I,$),d[I]=$,!0)}function zt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function ae(I,$){let rt=g,pt=!1;if(I){rt=f.get($),rt===void 0&&(rt=[],f.set($,rt));let mt=I.textures;if(rt.length!==mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ot=mt.length;gt<Ot;gt++)rt[gt]=i.COLOR_ATTACHMENT0+gt;rt.length=mt.length,pt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(rt)}function Se(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let re={[ar]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};re[n0]=i.MIN,re[i0]=i.MAX;let Fe={[s0]:i.ZERO,[ma]:i.ONE,[r0]:i.SRC_COLOR,[Ou]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[l0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[o0]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[h0]:i.ONE_MINUS_DST_COLOR,[c0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(I,$,rt,pt,mt,gt,Ot,ut,$t,Ft){if(I===or){m===!0&&(It(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),I!==fl){if(I!==p||Ft!==F){if((b!==ar||R!==ar)&&(i.blendEquation(i.FUNC_ADD),b=ar,R=ar),Ft)switch(I){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",I);break}else switch(I){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",I);break}M=null,w=null,S=null,v=null,E.set(0,0,0),P=0,p=I,F=Ft}return}mt=mt||$,gt=gt||rt,Ot=Ot||pt,($!==b||mt!==R)&&(i.blendEquationSeparate(re[$],re[mt]),b=$,R=mt),(rt!==M||pt!==w||gt!==S||Ot!==v)&&(i.blendFuncSeparate(Fe[rt],Fe[pt],Fe[gt],Fe[Ot]),M=rt,w=pt,S=gt,v=Ot),(ut.equals(E)===!1||$t!==P)&&(i.blendColor(ut.r,ut.g,ut.b,$t),E.copy(ut),P=$t),p=I,F=!1}function Wt(I,$){I.side===sn?It(i.CULL_FACE):Mt(i.CULL_FACE);let rt=I.side===vn;$&&(rt=!rt),de(rt),I.blending===oo&&I.transparent===!1?Te(or):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let pt=I.stencilWrite;a.setTest(pt),pt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),bn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(I){z!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),z=I)}function xe(I){I!==Jp?(Mt(i.CULL_FACE),I!==V&&(I===Uu?i.cullFace(i.BACK):I===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),V=I}function ee(I){I!==C&&(W&&i.lineWidth(I),C=I)}function bn(I,$,rt){I?(Mt(i.POLYGON_OFFSET_FILL),(D!==$||O!==rt)&&(D=$,O=rt,o.getReversed()&&($=-$,rt=-rt),i.polygonOffset($,rt))):It(i.POLYGON_OFFSET_FILL)}function Gn(I){I?Mt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function He(I){I===void 0&&(I=i.TEXTURE0+K-1),Z!==I&&(i.activeTexture(I),Z=I)}function Y(I,$,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+K-1:rt=Z);let pt=at[rt];pt===void 0&&(pt={type:void 0,texture:void 0},at[rt]=pt),(pt.type!==I||pt.texture!==$)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(I,$||Ct[I]),pt.type=I,pt.texture=$)}function Mn(){let I=at[Z];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function wt(){try{i.texSubImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Be(){try{i.texSubImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function U(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function _(){try{i.texStorage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function A(){try{i.texImage2D(...arguments)}catch(I){Vt("WebGLState:",I)}}function L(){try{i.texImage3D(...arguments)}catch(I){Vt("WebGLState:",I)}}function N(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function H(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function j(I){tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function q(I){ht.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ht.copy(I))}function J(I,$){let rt=l.get($);rt===void 0&&(rt=new WeakMap,l.set($,rt));let pt=rt.get(I);pt===void 0&&(pt=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,pt,pt),rt.set(I,pt))}function st(I,$,rt){let mt=l.get($).get(I);c[mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,rt),c[mt]=rt)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,at={},d={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,M=null,w=null,R=null,S=null,v=null,E=new Yt(0,0,0),P=0,F=!1,z=null,V=null,C=null,D=null,O=null,tt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:It,bindFramebuffer:ge,getBoundFramebuffer:zt,drawBuffers:ae,useProgram:Se,setBlending:Te,setMaterial:Wt,setFlipSided:de,setCullFace:xe,setLineWidth:ee,setPolygonOffset:bn,setScissorTest:Gn,activeTexture:He,bindTexture:Y,unbindTexture:Mn,compressedTexImage2D:_e,compressedTexImage3D:Re,texImage2D:A,texImage3D:L,pixelStorei:H,getParameter:N,updateUBOMapping:J,uniformBlockBinding:st,texStorage2D:_,texStorage3D:x,texSubImage2D:wt,texSubImage3D:Be,compressedTexSubImage2D:Bt,compressedTexSubImage3D:U,scissor:j,viewport:q,reset:lt}}function xM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(_=>g.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(_,x){return m?new OffscreenCanvas(_,x):Wo("canvas")}function b(_,x,A){let L=1,N=U(_);if((N.width>A||N.height>A)&&(L=A/Math.max(N.width,N.height)),L<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let H=Math.floor(L*N.width),j=Math.floor(L*N.height);d===void 0&&(d=p(H,j));let q=x?p(H,j):d;return q.width=H,q.height=j,q.getContext("2d").drawImage(_,0,0,H,j),Ht("WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+H+"x"+j+")."),q}else return"data"in _&&Ht("WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),_;return _}function M(_){return _.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function w(_){i.generateMipmap(_)}function R(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(_,x,A,L,N,H=!1){if(_!==null){if(i[_]!==void 0)return i[_];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let j;L&&(j=t.get("EXT_texture_norm16"),j||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(A===i.FLOAT&&(q=i.R32F),A===i.HALF_FLOAT&&(q=i.R16F),A===i.UNSIGNED_BYTE&&(q=i.R8),A===i.UNSIGNED_SHORT&&j&&(q=j.R16_EXT),A===i.SHORT&&j&&(q=j.R16_SNORM_EXT)),x===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(q=i.R8UI),A===i.UNSIGNED_SHORT&&(q=i.R16UI),A===i.UNSIGNED_INT&&(q=i.R32UI),A===i.BYTE&&(q=i.R8I),A===i.SHORT&&(q=i.R16I),A===i.INT&&(q=i.R32I)),x===i.RG&&(A===i.FLOAT&&(q=i.RG32F),A===i.HALF_FLOAT&&(q=i.RG16F),A===i.UNSIGNED_BYTE&&(q=i.RG8),A===i.UNSIGNED_SHORT&&j&&(q=j.RG16_EXT),A===i.SHORT&&j&&(q=j.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(q=i.RG8UI),A===i.UNSIGNED_SHORT&&(q=i.RG16UI),A===i.UNSIGNED_INT&&(q=i.RG32UI),A===i.BYTE&&(q=i.RG8I),A===i.SHORT&&(q=i.RG16I),A===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(q=i.RGB8UI),A===i.UNSIGNED_SHORT&&(q=i.RGB16UI),A===i.UNSIGNED_INT&&(q=i.RGB32UI),A===i.BYTE&&(q=i.RGB8I),A===i.SHORT&&(q=i.RGB16I),A===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),A===i.UNSIGNED_INT&&(q=i.RGBA32UI),A===i.BYTE&&(q=i.RGBA8I),A===i.SHORT&&(q=i.RGBA16I),A===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(A===i.UNSIGNED_SHORT&&j&&(q=j.RGB16_EXT),A===i.SHORT&&j&&(q=j.RGB16_SNORM_EXT),A===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),A===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let J=H?Go:he.getTransfer(N);A===i.FLOAT&&(q=i.RGBA32F),A===i.HALF_FLOAT&&(q=i.RGBA16F),A===i.UNSIGNED_BYTE&&(q=J===Ee?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT&&j&&(q=j.RGBA16_EXT),A===i.SHORT&&j&&(q=j.RGBA16_SNORM_EXT),A===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(_,x){let A;return _?x===null||x===si||x===cr?A=i.DEPTH24_STENCIL8:x===Rn?A=i.DEPTH32F_STENCIL8:x===ao&&(A=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===cr?A=i.DEPTH_COMPONENT24:x===Rn?A=i.DEPTH_COMPONENT32F:x===ao&&(A=i.DEPTH_COMPONENT16),A}function E(_,x){return M(_)===!0||_.isFramebufferTexture&&_.minFilter!==Oe&&_.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function P(_){let x=new WeakRef(_);n.get(_).__ref=x,g.add(x),y.register(_,x,x)}function F(_){let x=n.get(_).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function z(_){C(_.target)}function V(_){D(_.target)}function C(_){_.removeEventListener("dispose",z),F(_),K(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function D(_){_.removeEventListener("dispose",V),F(_),k(_)}function O(){for(let _ of g){let x=_.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):C(x))}g.clear(),u.clear()}function K(_){let x=n.get(_);if(x.__webglInit===void 0)return;let A=_.source,L=f.get(A);if(L){let N=L[x.__cacheKey];N.usedTimes--,N.usedTimes===0&&W(_),Object.keys(L).length===0&&f.delete(A)}n.remove(_)}function W(_){let x=n.get(_);i.deleteTexture(x.__webglTexture);let A=_.source,L=f.get(A);delete L[x.__cacheKey],o.memory.textures--}function k(_){let x=n.get(_);x.__depthDisposeCallback&&x.__depthDisposeCallback();let A=_.depthTexture;if(A&&A.renderTarget===_&&C(A),_.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(x.__webglFramebuffer[N]))for(let H=0;H<x.__webglFramebuffer[N].length;H++)i.deleteFramebuffer(x.__webglFramebuffer[N][H]);else i.deleteFramebuffer(x.__webglFramebuffer[N]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[N])}else{if(Array.isArray(x.__webglFramebuffer))for(let N=0;N<x.__webglFramebuffer.length;N++)i.deleteFramebuffer(x.__webglFramebuffer[N]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let N=0;N<x.__webglColorRenderbuffer.length;N++)x.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[N]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=_.textures;for(let N=0,H=L.length;N<H;N++){let j=n.get(L[N]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(L[N])}n.remove(_)}let G=0;function Z(){G=0}function at(){return G}function dt(_){G=_}function Dt(){let _=G;return _>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,_}function tt(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.mipmapsAutoUpdate),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function ht(_,x){let A=n.get(_);if(_.isVideoTexture&&Be(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&A.__version!==_.version){let L=_.image;if(L===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(A,_,x);return}}else _.isExternalTexture&&(A.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+x)}function _t(_,x){let A=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&A.__version!==_.version){Te(A,_,x);return}else _.isExternalTexture&&(A.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+x)}function Ct(_,x){let A=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&A.__version!==_.version){Te(A,_,x);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+x)}function Mt(_,x){let A=n.get(_);if(_.version>0&&A.__version!==_.version){Wt(A,_,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+x)}let It={[ts]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Gc]:i.MIRRORED_REPEAT},ge={[Oe]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[_0]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},zt={[w0]:i.NEVER,[rd]:i.ALWAYS,[S0]:i.LESS,[id]:i.LEQUAL,[E0]:i.EQUAL,[sd]:i.GEQUAL,[T0]:i.GREATER,[A0]:i.NOTEQUAL};function ae(_,x){let A=x.magFilter,L=x.minFilter;if(x.type===Rn&&x.format!==Ni&&x.format!==zi&&t.has("OES_texture_float_linear")===!1&&((A!==Oe||L!==Oe&&L!==pl)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=Oe,L=L!==Oe&&L!==Xe&&x.mipmaps.length>0?pl:Oe),i.texParameteri(_,i.TEXTURE_WRAP_S,It[x.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,It[x.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,It[x.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ge[A]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ge[L]),x.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,zt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Oe||x.minFilter!==Zu&&x.minFilter!==Wn||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Se(_,x){let A=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",z),P(x));let L=x.source,N=f.get(L);N===void 0&&(N={},f.set(L,N));let H=tt(x);if(H!==_.__cacheKey){N[H]===void 0&&(N[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,A=!0),N[H].usedTimes++;let j=N[_.__cacheKey];j!==void 0&&(N[_.__cacheKey].usedTimes--,j.usedTimes===0&&W(x)),_.__cacheKey=H,_.__webglTexture=N[H].texture}return A}function re(_,x,A){return Math.floor(Math.floor(_/A)/x)}function Fe(_,x,A,L){let H=_.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,A,L,x.data);else{H.sort((lt,I)=>lt.start-I.start);let j=0;for(let lt=1;lt<H.length;lt++){let I=H[j],$=H[lt],rt=I.start+I.count,pt=re($.start,x.width,4),mt=re(I.start,x.width,4);$.start<=rt+1&&pt===mt&&re($.start+$.count-1,x.width,4)===pt?I.count=Math.max(I.count,$.start+$.count-I.start):(++j,H[j]=$)}H.length=j+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let lt=0,I=H.length;lt<I;lt++){let $=H[lt],rt=Math.floor($.start/4),pt=Math.ceil($.count/4),mt=rt%x.width,gt=Math.floor(rt/x.width),Ot=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,mt,gt,Ot,ut,A,L,x.data)}_.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Te(_,x,A){let L=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(L=i.TEXTURE_3D);let N=Se(_,x),H=x.source;e.bindTexture(L,_.__webglTexture,i.TEXTURE0+A);let j=n.get(H);if(H.version!==j.__version||N===!0){if(e.activeTexture(i.TEXTURE0+A),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ut=he.getPrimaries(he.workingColorSpace),$t=x.colorSpace===cs?null:he.getPrimaries(x.colorSpace),Ft=x.colorSpace===cs||ut===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=b(x.image,!1,s.maxTextureSize);J=Bt(x,J);let st=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),I=S(x.internalFormat,st,lt,x.normalized,x.colorSpace,x.isVideoTexture);ae(L,x);let $,rt=x.mipmaps,pt=x.isVideoTexture!==!0,mt=j.__version===void 0||N===!0,gt=H.dataReady,Ot=E(x,J);if(x.isDepthTexture)I=v(x.format===zi,x.type),mt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,st,lt,null));else if(x.isDataTexture)if(rt.length>0){pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,I,rt[0].width,rt[0].height);for(let ut=0,$t=rt.length;ut<$t;ut++)$=rt[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,st,lt,$.data):e.texImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,st,lt,$.data);x.generateMipmaps=!1}else pt?(mt&&e.texStorage2D(i.TEXTURE_2D,Ot,I,J.width,J.height),gt&&Fe(x,J,st,lt)):e.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,st,lt,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){pt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,I,rt[0].width,rt[0].height,J.depth);for(let ut=0,$t=rt.length;ut<$t;ut++)if($=rt[ut],x.format!==ri)if(st!==null)if(pt){if(gt)if(x.layerUpdates.size>0){let Ft=md($.width,$.height,x.format,x.type);for(let Tt of x.layerUpdates){let ne=$.data.subarray(Tt*Ft/$.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Tt,$.width,$.height,1,st,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,J.depth,st,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,I,$.width,$.height,J.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$.width,$.height,J.depth,st,lt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,I,$.width,$.height,J.depth,0,st,lt,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,I,rt[0].width,rt[0].height);for(let ut=0,$t=rt.length;ut<$t;ut++)$=rt[ut],x.format!==ri?st!==null?pt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,st,$.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$.width,$.height,st,lt,$.data):e.texImage2D(i.TEXTURE_2D,ut,I,$.width,$.height,0,st,lt,$.data)}else if(x.isDataArrayTexture)if(pt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,I,J.width,J.height,J.depth),gt)if(x.layerUpdates.size>0){let ut=md(J.width,J.height,x.format,x.type);for(let $t of x.layerUpdates){let Ft=J.data.subarray($t*ut/J.data.BYTES_PER_ELEMENT,($t+1)*ut/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,J.width,J.height,1,st,lt,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,st,lt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,st,lt,J.data);else if(x.isData3DTexture)pt?(mt&&e.texStorage3D(i.TEXTURE_3D,Ot,I,J.width,J.height,J.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,st,lt,J.data)):e.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,st,lt,J.data);else if(x.isFramebufferTexture){if(mt)if(pt)e.texStorage2D(i.TEXTURE_2D,Ot,I,J.width,J.height);else{let ut=J.width,$t=J.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,I,ut,$t,0,st,lt,null),ut>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ut){ut.appendChild(J),u.add(x),ut.onpaint=ne=>{let $e=ne.changedElements;for(let mi of u)$e.includes(mi.image)&&(mi.needsUpdate=!0)},ut.requestPaint();return}let $t;try{$t=ut.getElementImageDefaultSize(J)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Ft=Math.ceil($t.width),Tt=Math.ceil($t.height);if(Ft===0||Tt===0)return;(mt||_.__width!==Ft||_.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Ft,_.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ft,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(pt&&mt){let ut=U(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,I,ut.width,ut.height)}for(let ut=0,$t=rt.length;ut<$t;ut++)$=rt[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,st,lt,$):e.texImage2D(i.TEXTURE_2D,ut,I,st,lt,$);x.generateMipmaps=!1}else if(pt){if(mt){let ut=U(J);e.texStorage2D(i.TEXTURE_2D,Ot,I,ut.width,ut.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,lt,J)}else e.texImage2D(i.TEXTURE_2D,0,I,st,lt,J);M(x)&&x.mipmapsAutoUpdate===!0&&w(L),j.__version=H.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function Wt(_,x,A){if(x.image.length!==6)return;let L=Se(_,x),N=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+A);let H=n.get(N);if(N.version!==H.__version||L===!0){e.activeTexture(i.TEXTURE0+A);let j=he.getPrimaries(he.workingColorSpace),q=x.colorSpace===cs?null:he.getPrimaries(x.colorSpace),J=x.colorSpace===cs||j===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Tt=0;Tt<6;Tt++)!st&&!lt?I[Tt]=b(x.image[Tt],!0,s.maxCubemapSize):I[Tt]=lt?x.image[Tt].image:x.image[Tt],I[Tt]=Bt(x,I[Tt]);let $=I[0],rt=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),mt=S(x.internalFormat,rt,pt,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,Ot=H.__version===void 0||L===!0,ut=N.dataReady,$t=E(x,$);ae(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(mt=v(x.format===zi,x.type),Ot)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,$.width,$.height,0,rt,pt,null)}else if(st){gt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Ft=I[Tt].mipmaps;for(let ne=0;ne<Ft.length;ne++){let $e=Ft[ne];x.format!==ri?rt!==null?gt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,$e.width,$e.height,rt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,$e.width,$e.height,0,$e.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,$e.width,$e.height,rt,pt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,mt,$e.width,$e.height,0,rt,pt,$e.data)}}}else{if(Ft=x.mipmaps,gt&&Ot){Ft.length>0&&$t++;let Tt=U(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(lt){gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,I[Tt].width,I[Tt].height,rt,pt,I[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,I[Tt].width,I[Tt].height,0,rt,pt,I[Tt].data);for(let ne=0;ne<Ft.length;ne++){let mi=Ft[ne].image[Tt].image;gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,mi.width,mi.height,rt,pt,mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,mi.width,mi.height,0,rt,pt,mi.data)}}else{gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt,pt,I[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,mt,rt,pt,I[Tt]);for(let ne=0;ne<Ft.length;ne++){let $e=Ft[ne];gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,rt,pt,$e.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,mt,rt,pt,$e.image[Tt])}}}M(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),H.__version=N.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function de(_,x,A,L,N,H){let j=r.convert(A.format,A.colorSpace),q=r.convert(A.type),J=S(A.internalFormat,j,q,A.normalized,A.colorSpace),st=n.get(x),lt=n.get(A);if(lt.__renderTarget=x,!st.__hasExternalTextures){let I=Math.max(1,x.width>>H),$=Math.max(1,x.height>>H);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?e.texImage3D(N,H,J,I,$,x.depth,0,j,q,null):e.texImage2D(N,H,J,I,$,0,j,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,N,lt.__webglTexture,0,Re(x)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,N,lt.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(_,x,A){if(i.bindRenderbuffer(i.RENDERBUFFER,_),x.depthBuffer){let L=x.depthTexture,N=L&&L.isDepthTexture?L.type:null,H=v(x.stencilBuffer,N),j=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(x),H,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(x),H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,_)}else{let L=x.textures;for(let N=0;N<L.length;N++){let H=L[N],j=r.convert(H.format,H.colorSpace),q=r.convert(H.type),J=S(H.internalFormat,j,q,H.normalized,H.colorSpace);wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(x),J,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(_,x,A){let L=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let N=n.get(x.depthTexture);N.__renderTarget=x;let H=L?x.depthTexture.image[0]:x.depthTexture.image;(!N.__webglTexture||H.width!==x.width||H.height!==x.height)&&(H.width=x.width,H.height=x.height,x.depthTexture.needsUpdate=!0),L?Mt(x.depthTexture,0):ht(x.depthTexture,0);let j=N.__webglTexture,q=Re(x),J=L?i.TEXTURE_CUBE_MAP_POSITIVE_X+A:i.TEXTURE_2D,st=x.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ni)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,J,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,J,j,0);else if(x.depthTexture.format===zi)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,J,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,J,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(_){let x=n.get(_),A=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let L=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),L){let N=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,L.removeEventListener("dispose",N)};L.addEventListener("dispose",N),x.__depthDisposeCallback=N}x.__boundDepthTexture=L}if(_.depthTexture&&!x.__autoAllocateDepthBuffer)if(A)for(let L=0;L<6;L++)ee(x.__webglFramebuffer[L],_,L);else _.texture.mipmaps.length>0?ee(x.__webglFramebuffer[0],_,0):ee(x.__webglFramebuffer,_,0);else if(A){x.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[L]),x.__webglDepthbuffer[L]===void 0)x.__webglDepthbuffer[L]=i.createRenderbuffer(),xe(x.__webglDepthbuffer[L],_,!1);else{let N=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),xe(x.__webglDepthbuffer,_,!1);else{let N=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,H)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(_,x,A){let L=n.get(_);x!==void 0&&de(L.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&bn(_)}function He(_){let x=_.texture,A=n.get(_),L=n.get(x);_.addEventListener("dispose",V),P(_);let N=_.textures,H=_.isWebGLCubeRenderTarget===!0,j=N.length>1;if(j||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=x.version,o.memory.textures++),H){A.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){A.__webglFramebuffer[q]=[];for(let J=0;J<x.mipmaps.length;J++)A.__webglFramebuffer[q][J]=i.createFramebuffer()}else A.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){A.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)A.__webglFramebuffer[q]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(j)for(let q=0,J=N.length;q<J;q++){let st=n.get(N[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&wt(_)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let q=0;q<N.length;q++){let J=N[q];A.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[q]);let st=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),I=S(J.internalFormat,st,lt,J.normalized,J.colorSpace,_.isXRRenderTarget===!0),$=Re(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,I,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,A.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(A.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),ae(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)de(A.__webglFramebuffer[q][J],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else de(A.__webglFramebuffer[q],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(j){for(let q=0,J=N.length;q<J;q++){let st=N[q],lt=n.get(st),I=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(I=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,lt.__webglTexture),ae(I,st),de(A.__webglFramebuffer,_,st,i.COLOR_ATTACHMENT0+q,I,0),M(st)&&w(I)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(q=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,L.__webglTexture),ae(q,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)de(A.__webglFramebuffer[J],_,x,i.COLOR_ATTACHMENT0,q,J);else de(A.__webglFramebuffer,_,x,i.COLOR_ATTACHMENT0,q,0);M(x)?w(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&bn(_)}function Y(_){let x=_.textures;for(let A=0,L=x.length;A<L;A++){let N=x[A];if(M(N)&&N.mipmapsAutoUpdate===!0){let H=R(_),j=n.get(N).__webglTexture;e.bindTexture(H,j),w(H),e.unbindTexture()}}}let Mn=[];function _e(_){if(_.samples>0){if(wt(_)===!1){let x=_.textures,A=_.width,L=_.height,N=i.COLOR_BUFFER_BIT,H=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(_),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let st=0;st<x.length;st++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,A,L,0,0,A,L,N,i.NEAREST),c===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+st),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Mn.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,j.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&c){let x=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Re(_){return Math.min(s.maxSamples,_.samples)}function wt(_){let x=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(_){let x=o.render.frame;h.get(_)!==x&&(h.set(_,x),_.update())}function Bt(_,x){let A=_.colorSpace,L=_.format,N=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||A!==js&&A!==cs&&(he.getTransfer(A)===Ee?(L!==ri||N!==qn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",A)),x}function U(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=ht,this.setTexture2DArray=_t,this.setTexture3D=Ct,this.setTextureCube=Mt,this.rebindTextures=Gn,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=wt,this.dispose=O}function vM(i,t){function e(n,s=cs){let r,o=he.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Ju)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===ri)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===nd)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===va||n===_a||n===ya||n===ba)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Ml||n===wl||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Ma||n===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Tl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Pl||n===Dl||n===Nl||n===Ul||n===Fl||n===Bl||n===Ol||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Xl||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Zl||n===wa||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:_M,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Ed,p={},b=e.getContextAttributes(),M=null,w=null,R=[],S=[],v=new xt,E=null,P=null,F=new en;F.viewport=new Jt;let z=new en;z.viewport=new Jt;let V=[F,z],C=new dl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=R[tt];return ht===void 0&&(ht=new Zr,R[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=R[tt];return ht===void 0&&(ht=new Zr,R[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=R[tt];return ht===void 0&&(ht=new Zr,R[tt]=ht),ht.getHandSpace()};function K(tt){let ht=S.indexOf(tt.inputSource);if(ht===-1)return;let _t=R[ht];_t!==void 0&&(_t.update(tt.inputSource,tt.frame,l||o),_t.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let tt=0;tt<R.length;tt++){let ht=S[tt];ht!==null&&(S[tt]=null,R[tt].disconnect(ht))}D=null,O=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,w=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),P!==null){let tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ct=null,Mt=null;b.depth&&(Mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?zi:Ni,Ct=b.stencil?cr:si);let It={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ke(d.textureWidth,d.textureHeight,{format:ri,type:qn,depthTexture:new Mi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ke(f.framebufferWidth,f.framebufferHeight,{format:ri,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(tt){for(let ht=0;ht<tt.removed.length;ht++){let _t=tt.removed[ht],Ct=S.indexOf(_t);Ct>=0&&(S[Ct]=null,R[Ct].disconnect(_t))}for(let ht=0;ht<tt.added.length;ht++){let _t=tt.added[ht],Ct=S.indexOf(_t);if(Ct===-1){for(let It=0;It<R.length;It++)if(It>=S.length){S.push(_t),Ct=It;break}else if(S[It]===null){S[It]=_t,Ct=It;break}if(Ct===-1)break}let Mt=R[Ct];Mt&&Mt.connect(_t)}}function G(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,_t=tt.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),C.near=z.near=F.near=ht,C.far=z.far=F.far=_t,(D!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,O=C.far),C.layers.mask=tt.layers.mask|6,F.layers.mask=C.layers.mask&-5,z.layers.mask=C.layers.mask&-3;let Ct=tt.parent,Mt=C.cameras;G(C,Ct);for(let It=0;It<Mt.length;It++)G(Mt[It],Ct);C.projectionMatrix.copy(F.projectionMatrix),C.projectionMatrixInverse.copy(F.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,C,Ct)};function Z(tt,ht,_t){_t===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(_t.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Xr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(tt){return p[tt]};let at=null;function dt(tt,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ct=!1;_t.length!==C.cameras.length&&(C.cameras.length=0,Ct=!0);for(let zt=0;zt<_t.length;zt++){let ae=_t[zt],Se=null;if(f!==null)Se=f.getViewport(ae);else{let Fe=u.getViewSubImage(d,ae);Se=Fe.viewport,zt===0&&(t.setRenderTargetTextures(w,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(w))}let re=V[zt];re===void 0&&(re=new en,re.layers.enable(zt),re.viewport=new Jt,V[zt]=re),re.matrix.fromArray(ae.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ae.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Se.x,Se.y,Se.width,Se.height),zt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ct===!0&&C.cameras.push(re)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let zt=u.getDepthInformation(_t[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<_t.length;zt++){let ae=_t[zt].camera;if(ae){let Se=p[ae];Se||(Se=new ea,p[ae]=Se);let re=u.getCameraImage(ae);Se.sourceTexture=re}}}}for(let _t=0;_t<R.length;_t++){let Ct=S[_t],Mt=R[_t];Ct!==null&&Mt!==void 0&&Mt.update(Ct,ht,l||o)}at&&at(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Dt=new im;Dt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}},bM=new jt,fm=new Zt;fm.set(-1,0,0,0,1,0,0,0,1);function MM(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,w=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wM(i,t,e,n){let s={},r={};function o(b,M){let w=M.program;n.uniformBlockBinding(b,w,s[b.id])}function a(b,M){let w=s[b.id];w===void 0&&(g(b),w=c(b),s[b.id]=w,b.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(b,R);let S=t.render.frame;r[b.id]!==S&&(l(b),r[b.id]=S)}function c(b){let M=i.createBuffer(),w=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(b){let M=s[b.id],w=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,v=w.length;S<v;S++){let E=w[S];if(Array.isArray(E))for(let P=0,F=E.length;P<F;P++)h(E[P],S,P,R);else h(E,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,w,R){if(d(b,M,w,R)===!0){let S=b.__offset,v=b.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let F=v[P],z=y(F,!0);u(F,b.__data,E),E+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function u(b,M,w){typeof b=="number"||typeof b=="boolean"?M[w]=b:b.isMatrix3?(M[w]=b.elements[0],M[w+1]=b.elements[1],M[w+2]=b.elements[2],M[w+3]=0,M[w+4]=b.elements[3],M[w+5]=b.elements[4],M[w+6]=b.elements[5],M[w+7]=0,M[w+8]=b.elements[6],M[w+9]=b.elements[7],M[w+10]=b.elements[8],M[w+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-w),w):b.toArray(M,w)}function d(b,M,w,R){let S=b.value,v=M+"_"+w;if(Array.isArray(S)){R[v]===void 0&&(R[v]=[]);let E=R[v],P=!1;for(let F=0;F<S.length;F++)f(S[F],E,F)===!0&&(P=!0);return P}return f(S,R,v)}function f(b,M,w){if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:ArrayBuffer.isView(b)?M[w]=b.slice():M[w]=b.clone(),!0;{let R=M[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function g(b){let M=b.uniforms,w=0,R=16;for(let v=0,E=M.length;v<E;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let F=0,z=P.length;F<z;F++){let V=P[F],C=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(M[v])||Array.isArray(V.value),O=w;for(let W=0,k=C.length;W<k;W++){let G=C[W],Z=y(G,D),at=w%R,dt=at%Z.boundary,Dt=at+dt;w+=dt,Dt!==0&&R-Dt<Z.storage&&(w+=R-Dt),W===0&&(O=w),w+=Z.storage}let K=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new K((w-O)/Float32Array.BYTES_PER_ELEMENT),V.__offset=O}}let S=w%R;return S>0&&(w+=R-S),b.__size=w,b.__cache={},this}function y(b,M){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let M=b.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var SM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function EM(){return ki===null&&(ki=new bi(SM,16,16,Us,rn),ki.name="DFG_LUT",ki.minFilter=Xe,ki.magFilter=Xe,ki.wrapS=Pi,ki.wrapT=Pi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var sh=class{constructor(t={}){let{canvas:e=R0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([yl,_l,vl]),p=new Set([qn,si,ao,cr,gl,xl]),b=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,v=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,z=!1,V=null,C=null,D=null,O=null;this._outputColorSpace=Qn;let K=0,W=0,k=null,G=-1,Z=null,at=new Jt,dt=new Jt,Dt=null,tt=new Yt(0),ht=0,_t=e.width,Ct=e.height,Mt=1,It=null,ge=null,zt=new Jt(0,0,_t,Ct),ae=new Jt(0,0,_t,Ct),Se=!1,re=new Cs,Fe=new Yc,Te=!1,Wt=!1,de=new jt,xe=new B,ee=new Jt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function He(){return k===null?Mt:1}let Y=n;function Mn(T,X){return e.getContext(T,X)}let _e,Re,wt,Be,Bt,U,_,x,A,L,N,H,j,q,J,st,lt,I,$,rt,pt,mt,gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),Y===null){let X="webgl2";if(Y=Mn(X,T),Y===null)throw Mn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt("WebGLRenderer: "+T.message),T}function Ot(){_e=new F1(Y),_e.init(),pt=new vM(Y,_e),Re=new E1(Y,_e,t,pt),wt=new gM(Y,_e),Re.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),D=Y.createFramebuffer(),O=Y.createFramebuffer(),Be=new z1(Y),Bt=new nM,U=new xM(Y,_e,wt,Bt,Re,pt,Be),_=new U1(F),x=new Ov(Y),mt=new w1(Y,x),A=new B1(Y,x,Be,mt),L=new H1(Y,A,x,mt,Be),I=new k1(Y,Re,U),J=new T1(Bt),N=new eM(F,_,_e,Re,mt,J),H=new MM(F,Bt),j=new sM,q=new hM(_e),lt=new M1(F,_,wt,L,g,c),st=new mM(F,L,Re),gt=new wM(Y,Be,Re,wt),$=new S1(Y,_e,Be),rt=new O1(Y,_e,Be),Be.programs=N.programs,F.capabilities=Re,F.extensions=_e,F.properties=Bt,F.renderLists=j,F.shadowMap=st,F.state=wt,F.info=Be}y!==qn&&(P=new G1(y,e.width,e.height,a,s,r));let ut=new Td(F,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(_t,Ct,!1))},this.getSize=function(T){return T.set(_t,Ct)},this.setSize=function(T,X,it=!0){if(ut.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=T,Ct=X,e.width=Math.floor(T*Mt),e.height=Math.floor(X*Mt),it===!0&&(e.style.width=T+"px",e.style.height=X+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(_t*Mt,Ct*Mt).floor()},this.setDrawingBufferSize=function(T,X,it){_t=T,Ct=X,Mt=it,e.width=Math.floor(T*it),e.height=Math.floor(X*it),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(y===qn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,X,it,et){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,X,it,et),wt.viewport(at.copy(zt).multiplyScalar(He()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,X,it,et){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,X,it,et),wt.scissor(dt.copy(ae).multiplyScalar(He()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){wt.setScissorTest(Se=T)},this.setOpaqueSort=function(T){It=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,it=!0){let et=0;if(T){let nt=!1;if(k!==null){let St=k.texture.format;nt=m.has(St)}if(nt){let St=k.texture.type,Lt=p.has(St),Et=lt.getClearColor(),Rt=lt.getClearAlpha(),kt=Et.r,Xt=Et.g,le=Et.b;Lt?(b[0]=kt,b[1]=Xt,b[2]=le,b[3]=Rt,Y.clearBufferuiv(Y.COLOR,0,b)):(M[0]=kt,M[1]=Xt,M[2]=le,M[3]=Rt,Y.clearBufferiv(Y.COLOR,0,M))}else et|=Y.COLOR_BUFFER_BIT}X&&(et|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(et|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),P!==null&&P.dispose(),lt.dispose(),j.dispose(),q.dispose(),U.dispose(),Bt.dispose(),_.dispose(),L.dispose(),A.dispose(),mt.dispose(),gt.dispose(),N.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ep),ut.removeEventListener("sessionend",np),Ws.stop()};function $t(T){T.preventDefault(),qo("WebGLRenderer: Context Lost."),z=!0}function Ft(){qo("WebGLRenderer: Context Restored."),z=!1;let T=Be.autoReset,X=st.enabled,it=st.autoUpdate,et=st.needsUpdate,nt=st.type;Ot(),Be.autoReset=T,st.enabled=X,st.autoUpdate=it,st.needsUpdate=et,st.type=nt}function Tt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let X=T.target;X.removeEventListener("dispose",ne),$e(X)}function $e(T){mi(T),Bt.remove(T)}function mi(T){let X=Bt.get(T).programs;X!==void 0&&(X.forEach(function(it){N.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&N.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,it,et,nt,St){X===null&&(X=bn);let Lt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Et=yx(T,X,it,et,nt);wt.setMaterial(et,Lt);let Rt=it.index,kt=1;if(et.wireframe===!0){if(Rt=A.getWireframeAttribute(it),Rt===void 0)return;kt=2}let Xt=it.drawRange,le=it.attributes.position,Ut=Xt.start*kt,ce=(Xt.start+Xt.count)*kt;St!==null&&(Ut=Math.max(Ut,St.start*kt),ce=Math.min(ce,(St.start+St.count)*kt)),Rt!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,Rt.count)):le!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,le.count));let Ve=ce-Ut;if(Ve<0||Ve===1/0)return;mt.setup(nt,et,Et,it,Rt);let Ie,Ce=$;if(Rt!==null&&(Ie=x.get(Rt),Ce=rt,Ce.setIndex(Ie)),nt.isMesh)et.wireframe===!0?(wt.setLineWidth(et.wireframeLinewidth*He()),Ce.setMode(Y.LINES)):Ce.setMode(Y.TRIANGLES);else if(nt.isLine){let wn=et.linewidth;wn===void 0&&(wn=1),wt.setLineWidth(wn*He()),nt.isLineSegments?Ce.setMode(Y.LINES):nt.isLineLoop?Ce.setMode(Y.LINE_LOOP):Ce.setMode(Y.LINE_STRIP)}else nt.isPoints?Ce.setMode(Y.POINTS):nt.isSprite&&Ce.setMode(Y.TRIANGLES);if(nt.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ce.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let wn=nt._multiDrawStarts,Pt=nt._multiDrawCounts,Un=nt._multiDrawCount,ye=Rt?x.get(Rt).bytesPerElement:1,qs=Bt.get(et).currentProgram.getUniforms();for(let Sn=0;Sn<Un;Sn++)qs.setValue(Y,"_gl_DrawID",Sn),Ce.render(wn[Sn]/ye,Pt[Sn])}else if(nt.isInstancedMesh)Ce.renderInstances(Ut,Ve,nt.count);else if(it.isInstancedBufferGeometry){let wn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Pt=Math.min(it.instanceCount,wn);Ce.renderInstances(Ut,Ve,Pt)}else Ce.render(Ut,Ve)};function tp(T,X,it,et){V!==null&&T.isNodeMaterial&&V.setObject(et,T),Te===!0&&J.setState(T,it,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Ro(T,X,et),T.side=Ds,T.needsUpdate=!0,Ro(T,X,et),T.side=sn):Ro(T,X,et)}this.compile=function(T,X,it=null){it===null&&(it=T),V!==null&&V.renderStart(T,X,it),S=q.get(it),S.init(X),E.push(S),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),T!==it&&T.traverseVisible(function(nt){nt.isLight&&nt.layers.test(X.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Wt=this.localClippingEnabled,Te=J.init(this.clippingPlanes,Wt),Te===!0&&J.setGlobalState(this.clippingPlanes,X),V!==null&&st.render(S.state.shadowsArray,it,X);let et=new Set;return T.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let St=nt.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let Et=St[Lt];tp(Et,it,X,nt),et.add(Et)}else tp(St,it,X,nt),et.add(St)}),S=E.pop(),V!==null&&V.renderEnd(),et},this.compileAsync=function(T,X,it=null){let et=this.compile(T,X,it);return new Promise(nt=>{function St(){if(et.forEach(function(Lt){let Rt=Bt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&et.delete(Lt)}),et.size===0){nt(T);return}setTimeout(St,10)}_e.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Zh=null;function vx(T){Zh&&Zh(T)}function ep(){Ws.stop()}function np(){Ws.start()}let Ws=new im;Ws.setAnimationLoop(vx),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(T){Zh=T,ut.setAnimationLoop(T),T===null?Ws.stop():Ws.start()},ut.addEventListener("sessionstart",ep),ut.addEventListener("sessionend",np),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(T,X);let it=ut.enabled===!0&&ut.isPresenting===!0,et=P!==null&&(k===null||it)&&P.begin(F,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(F,T,X,k),S=q.get(T,E.length),S.init(X),S.state.textureUnits=U.getTextureUnits(),E.push(S),de.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Fe.setFromArrayCamera(X):re.setFromProjectionMatrix(de,ci,X.reversedDepth),Wt=this.localClippingEnabled,Te=J.init(this.clippingPlanes,Wt),R=j.get(T,v.length),R.init(),v.push(R),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=F.xr.getDepthSensingMesh();Lt!==null&&Kh(Lt,X,-1/0,F.sortObjects)}Kh(T,X,0,F.sortObjects),R.finish(),V!==null&&V.updateLights(S.state.lightsArray),F.sortObjects===!0&&R.sort(It,ge),Gn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Gn&&lt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Te===!0&&J.beginShadows();let nt=S.state.shadowsArray;if(st.render(nt,T,X),Te===!0&&J.endShadows(),(et&&P.hasRenderPass())===!1){let Lt=R.opaque,Et=R.transmissive;if(S.setupLights(),X.isArrayCamera){let Rt=X.cameras;if(Et.length>0)for(let kt=0,Xt=Rt.length;kt<Xt;kt++){let le=Rt[kt];sp(Lt,Et,T,le)}Gn&&lt.render(T);for(let kt=0,Xt=Rt.length;kt<Xt;kt++){let le=Rt[kt];ip(R,T,le,le.viewport)}}else Et.length>0&&sp(Lt,Et,T,X),Gn&&lt.render(T),ip(R,T,X)}k!==null&&W===0&&(U.updateMultisampleRenderTarget(k),U.updateRenderTargetMipmap(k)),et&&P.end(F),T.isScene===!0&&T.onAfterRender(F,T,X),mt.resetDefaultState(),G=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],U.setTextureUnits(S.state.textureUnits),Te===!0&&J.setGlobalState(F.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,V!==null&&V.renderEnd()};function Kh(T,X,it,et){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Lt=X.isArrayCamera?Fe:re;if(!T.frustumCulled||T.intersectsFrustum(Lt)){et&&ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Et=L.update(T),Rt=T.material;Rt.visible&&R.push(T,Et,Rt,it,ee.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=X.isArrayCamera?Fe:re;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let Et=L.update(T),Rt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ee.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ee.copy(Et.boundingSphere.center)),ee.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Rt)){let kt=Et.groups;for(let Xt=0,le=kt.length;Xt<le;Xt++){let Ut=kt[Xt],ce=Rt[Ut.materialIndex];ce&&ce.visible&&R.push(T,Et,ce,it,ee.z,Ut,X)}}else Rt.visible&&R.push(T,Et,Rt,it,ee.z,null,X)}}}let St=T.children;for(let Lt=0,Et=St.length;Lt<Et;Lt++)Kh(St[Lt],X,it,et)}function ip(T,X,it,et){let{opaque:nt,transmissive:St,transparent:Lt}=T;S.setupLightsView(it),Te===!0&&J.setGlobalState(F.clippingPlanes,it),et&&wt.viewport(at.copy(et)),nt.length>0&&ic(nt,X,it),St.length>0&&ic(St,X,it),Lt.length>0&&ic(Lt,X,it),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function sp(T,X,it,et){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let Ut=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new Ke(1,1,{generateMipmaps:!0,type:Ut?rn:qn,minFilter:Wn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let St=S.state.transmissionRenderTarget[et.id],Lt=et.viewport||at;St.setSize(Lt.z*F.transmissionResolutionScale,Lt.w*F.transmissionResolutionScale);let Et=F.getRenderTarget(),Rt=F.getActiveCubeFace(),kt=F.getActiveMipmapLevel();F.setRenderTarget(St),F.getClearColor(tt),ht=F.getClearAlpha(),ht<1&&F.setClearColor(16777215,.5),F.clear(),Gn&&lt.render(it);let Xt=F.toneMapping;F.toneMapping=Oi;let le=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),Te===!0&&J.setGlobalState(F.clippingPlanes,et),ic(T,it,et),U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,Ve=X.length;ce<Ve;ce++){let Ie=X[ce],{object:Ce,geometry:wn,material:Pt,group:Un}=Ie;if(Pt.side===sn&&Ce.layers.test(et.layers)){let ye=Pt.side;Pt.side=vn,Pt.needsUpdate=!0,rp(Ce,it,et,wn,Pt,Un),Pt.side=ye,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(U.updateMultisampleRenderTarget(St),U.updateRenderTargetMipmap(St))}F.setRenderTarget(Et,Rt,kt),F.setClearColor(tt,ht),le!==void 0&&(et.viewport=le),F.toneMapping=Xt}function ic(T,X,it){let et=X.isScene===!0?X.overrideMaterial:null;for(let nt=0,St=T.length;nt<St;nt++){let Lt=T[nt],{object:Et,geometry:Rt,group:kt}=Lt,Xt=Lt.material;Xt.allowOverride===!0&&et!==null&&(Xt=et),Et.layers.test(it.layers)&&rp(Et,X,it,Rt,Xt,kt)}}function rp(T,X,it,et,nt,St){V!==null&&nt.isNodeMaterial&&V.setObject(T,nt),T.onBeforeRender(F,X,it,et,nt,St),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),nt.onBeforeRender(F,X,it,et,T,St),nt.transparent===!0&&nt.side===sn&&nt.forceSinglePass===!1?(nt.side=vn,nt.needsUpdate=!0,F.renderBufferDirect(it,X,et,nt,T,St),nt.side=Ds,nt.needsUpdate=!0,F.renderBufferDirect(it,X,et,nt,T,St),nt.side=sn):F.renderBufferDirect(it,X,et,nt,T,St),T.onAfterRender(F,X,it,et,nt,St)}function op(T){let X=0;for(let it of T)it.texture!==null&&X++;return X}function Ro(T,X,it){X.isScene!==!0&&(X=bn);let et=Bt.get(T),nt=S.state.lights,St=S.state.shadowsArray,Lt=nt.state.version,Et=N.getParameters(T,nt.state,St,X,it,S.state.lightProbeGridArray),Rt=N.getProgramCacheKey(Et),kt=et.programs;et.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;et.envMap=_.get(T.envMap||et.environment,Xt),et.envMapRotation=et.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",ne),kt=new Map,et.programs=kt,et.programVariants=new Map);let le=kt.get(Rt);if(le!==void 0){if(et.currentProgram===le&&et.lightsStateVersion===Lt)return cp(T,Et),le}else Et.uniforms=N.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,it,Et),T.onBeforeCompile(Et,F),le=N.acquireProgram(Et,Rt),kt.set(Rt,le),et.uniforms=Et.uniforms;let Ut=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=J.uniform),cp(T,Et),et.needsLights=Mx(T),et.lightsStateVersion=Lt,et.needsLights&&(Ut.ambientLightColor.value=nt.state.ambient,Ut.sunLights.value=nt.state.sun,Ut.sunLightShadows.value=nt.state.sunShadow,Ut.directionalLights.value=nt.state.directional,Ut.directionalLightShadows.value=nt.state.directionalShadow,Ut.spotLights.value=nt.state.spot,Ut.spotLightShadows.value=nt.state.spotShadow,Ut.rectAreaLights.value=nt.state.rectArea,Ut.ltc_1.value=nt.state.rectAreaLTC1,Ut.ltc_2.value=nt.state.rectAreaLTC2,Ut.pointLights.value=nt.state.point,Ut.pointLightShadows.value=nt.state.pointShadow,Ut.hemisphereLights.value=nt.state.hemi,Ut.sunShadowMatrix.value=nt.state.sunShadowMatrix,Ut.sunShadowCascade.value=nt.state.sunShadowCascade,Ut.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ut.spotLightMatrix.value=nt.state.spotLightMatrix,Ut.spotLightMap.value=nt.state.spotLightMap,Ut.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=op(S.state.lightProbeGridArray),et.currentProgram=le,et.uniformsList=null,le}function _x(T,X,it,et,nt){let St=Bt.get(T),Lt=St.currentProgram.id+","+et+","+nt,Et=St.programVariants.get(Lt);return Et===void 0?(Et=Ro(T,X,it),St.programVariants.set(Lt,Et)):(St.currentProgram=Et,St.uniformsList=null,St.outputColorSpace=et,St.toneMapping=nt),Et}function ap(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=co.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function cp(T,X){let it=Bt.get(T);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function yx(T,X,it,et,nt){X.isScene!==!0&&(X=bn),U.resetTextureUnits();let St=X.fog,Lt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,Et=k===null?F.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:he.workingColorSpace,Rt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,kt=_.get(et.envMap||Lt,Rt),Xt=et.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ut=!!it.morphAttributes.position,ce=!!it.morphAttributes.normal,Ve=!!it.morphAttributes.color,Ie=Oi;et.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ie=F.toneMapping);let Ce=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,wn=Ce!==void 0?Ce.length:0,Pt=Bt.get(et),Un=S.state.lights;if(Te===!0&&(Wt===!0||T!==Z)){let Pe=T===Z&&et.id===G;J.setState(et,T,Pe)}let ye=!1,qs=!1;et.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Un.state.version||nt.isBatchedMesh&&Pt.batching===!1||!nt.isBatchedMesh&&Pt.batching===!0||nt.isBatchedMesh&&Pt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Pt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Pt.instancing===!1||!nt.isInstancedMesh&&Pt.instancing===!0||nt.isSkinnedMesh&&Pt.skinning===!1||!nt.isSkinnedMesh&&Pt.skinning===!0||nt.isInstancedMesh&&Pt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Pt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Pt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Pt.instancingMorph===!1&&nt.morphTexture!==null||Pt.envMap!==kt||et.fog===!0&&Pt.fog!==St||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==le||Pt.morphTargets!==Ut||Pt.morphNormals!==ce||Pt.morphColors!==Ve||Pt.morphTargetsCount!==wn||Pt.numLightProbeGrids!==op(S.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==Et||Pt.toneMapping!==Ie)&&(qs=!0):(ye=!0,Pt.__version=et.version);let Sn=Pt.currentProgram;(ye===!0||qs===!0)&&(Sn=qs===!0?_x(et,X,nt,Et,Ie):Ro(et,X,nt),V&&et.isNodeMaterial&&V.onUpdateProgram(et,Sn,Pt));let sc=!1,Ms=!1,Xs=!1,ve=Sn.getUniforms(),dn=Pt.uniforms;if(wt.useProgram(Sn.program)&&(sc=!0,Ms=!0,Xs=!0),et.id!==G&&(G=et.id,Ms=!0),sc||Z!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(Y,"projectionMatrix",T.projectionMatrix),ve.setValue(Y,"viewMatrix",T.matrixWorldInverse);let tn=ve.map.cameraPosition;tn!==void 0&&tn.setValue(Y,xe.setFromMatrixPosition(T.matrixWorld)),Re.logarithmicDepthBuffer&&ve.setValue(Y,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ve.setValue(Y,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ms=!0,Xs=!0)}if(Pt.needsLights&&(Un.state.sunShadowMap.length>0&&ve.setValue(Y,"sunShadowMap",Un.state.sunShadowMap,U),Un.state.directionalShadowMap.length>0&&ve.setValue(Y,"directionalShadowMap",Un.state.directionalShadowMap,U),Un.state.spotShadowMap.length>0&&ve.setValue(Y,"spotShadowMap",Un.state.spotShadowMap,U),Un.state.pointShadowMap.length>0&&ve.setValue(Y,"pointShadowMap",Un.state.pointShadowMap,U)),nt.isSkinnedMesh){ve.setOptional(Y,nt,"bindMatrix"),ve.setOptional(Y,nt,"bindMatrixInverse");let Pe=nt.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(Y,"boneTexture",Pe.boneTexture,U))}nt.isBatchedMesh&&(ve.setOptional(Y,nt,"batchingTexture"),ve.setValue(Y,"batchingTexture",nt._matricesTexture,U),ve.setOptional(Y,nt,"batchingIdTexture"),ve.setValue(Y,"batchingIdTexture",nt._indirectTexture,U),ve.setOptional(Y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ve.setValue(Y,"batchingColorTexture",nt._colorsTexture,U));let gi=it.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&I.update(nt,it,Sn),(Ms||Pt.receiveShadow!==nt.receiveShadow)&&(Pt.receiveShadow=nt.receiveShadow,ve.setValue(Y,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(dn.envMapIntensity.value=X.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=EM()),Ms){if(ve.setValue(Y,"toneMappingExposure",F.toneMappingExposure),Pt.needsLights&&bx(dn,Xs),St&&et.fog===!0&&H.refreshFogUniforms(dn,St),H.refreshMaterialUniforms(dn,et,Mt,Ct,S.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Pe=w,tn=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(Pe.textures[tn]=Ci.texture,Pe.min[tn]=Ci.boundingBox.min,Pe.max[tn]=Ci.boundingBox.max,Pe.resolution[tn]=Ci.resolution,Pe.intensity[tn]=Ci.intensity,tn++);for(let Ci in Pe)Pe[Ci].length=tn;dn.probesSH.value=Pe.textures,dn.probesMin.value=Pe.min,dn.probesMax.value=Pe.max,dn.probesResolution.value=Pe.resolution,dn.probesIntensity.value=Pe.intensity}co.upload(Y,ap(Pt),dn,U)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(co.upload(Y,ap(Pt),dn,U),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ve.setValue(Y,"center",nt.center),ve.setValue(Y,"modelViewMatrix",nt.modelViewMatrix),ve.setValue(Y,"normalMatrix",nt.normalMatrix),ve.setValue(Y,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Pe=et.uniformsGroups;for(let tn=0,Ci=Pe.length;tn<Ci;tn++){let hp=Pe[tn];gt.update(hp,Sn),gt.bind(hp,Sn)}}return Sn}function bx(T,X){T.ambientLightColor.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Mx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,X,it){let et=Bt.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=X,Bt.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:it,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let it=Bt.get(T);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,it=0){k=T,K=X,W=it;let et=null,nt=!1,St=!1;if(T){let Et=Bt.get(T);if(Et.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(Y.FRAMEBUFFER,Et.__webglFramebuffer),at.copy(T.viewport),dt.copy(T.scissor),Dt=T.scissorTest,wt.viewport(at),wt.scissor(dt),wt.setScissorTest(Dt),G=-1;return}else if(Et.__webglFramebuffer===void 0)U.setupRenderTarget(T);else if(Et.__hasExternalTextures)U.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(Et.__boundDepthTexture!==Xt){if(Xt!==null&&Bt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(St=!0);let kt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[X])?et=kt[X][it]:et=kt[X],nt=!0):T.samples>0&&U.useMultisampledRTT(T)===!1?et=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?et=kt[it]:et=kt,at.copy(T.viewport),dt.copy(T.scissor),Dt=T.scissorTest}else at.copy(zt).multiplyScalar(Mt).round(),dt.copy(ae).multiplyScalar(Mt).round(),Dt=Se;if(it!==0&&(et=C),wt.bindFramebuffer(Y.FRAMEBUFFER,et)&&wt.drawBuffers(T,et),wt.viewport(at),wt.scissor(dt),wt.setScissorTest(Dt),nt){let Et=Bt.get(T.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Et.__webglTexture,it)}else if(St){let Et=X;for(let Rt=0;Rt<T.textures.length;Rt++){let kt=Bt.get(T.textures[Rt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Rt,kt.__webglTexture,it,Et)}}else if(T!==null&&it!==0){let Et=Bt.get(T.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Et.__webglTexture,it)}G=-1};function lp(T){let X=Bt.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Re.textureFormatReadable(T.format),X.__typeReadable=Re.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,it,et,nt,St,Lt,Et=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let kt=wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Rt);try{let Xt=T.textures[Et],le=Xt.format,Ut=Xt.type;T.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ce=lp(Xt);if(ce.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-et&&it>=0&&it<=T.height-nt&&Y.readPixels(X,it,et,nt,pt.convert(le),pt.convert(Ut),St)}finally{wt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,X,it,et,nt,St,Lt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(X>=0&&X<=T.width-et&&it>=0&&it<=T.height-nt){let kt=wt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,Rt);let Xt=T.textures[Et],le=Xt.format,Ut=Xt.type;T.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Et);let ce=lp(Xt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ve),Y.bufferData(Y.PIXEL_PACK_BUFFER,St.byteLength,Y.STREAM_READ),Y.readPixels(X,it,et,nt,pt.convert(le),pt.convert(Ut),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt);let Ie=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await I0(Y,Ie,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ve),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,St),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ve),Y.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,it=0){let et=Math.pow(2,-it),nt=Math.floor(T.image.width*et),St=Math.floor(T.image.height*et),Lt=X!==null?X.x:0,Et=X!==null?X.y:0;U.setTexture2D(T,0),wt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,it,0,0,Lt,Et,nt,St),wt.unbindTexture()},this.copyTextureToTexture=function(T,X,it=null,et=null,nt=0,St=0){let Lt,Et,Rt,kt,Xt,le,Ut,ce,Ve,Ie=T.isCompressedTexture?T.mipmaps[St]:T.image;if(it!==null)Lt=it.max.x-it.min.x,Et=it.max.y-it.min.y,Rt=it.isBox3?it.max.z-it.min.z:1,kt=it.min.x,Xt=it.min.y,le=it.isBox3?it.min.z:0;else{let ve=Math.pow(2,-nt);Lt=Math.floor(T.width*ve),Et=Math.floor(T.height*ve),T.isDataArrayTexture?Rt=Ie.depth:T.isData3DTexture?Rt=Math.floor(Ie.depth*ve):Rt=1,kt=0,Xt=0,le=0}et!==null?(Ut=et.x,ce=et.y,Ve=et.z):(Ut=0,ce=0,Ve=0);let Ce=pt.convert(X.format),wn=pt.convert(X.type),Pt;X.isData3DTexture?(U.setTexture3D(X,0),Pt=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(U.setTexture2DArray(X,0),Pt=Y.TEXTURE_2D_ARRAY):(U.setTexture2D(X,0),Pt=Y.TEXTURE_2D),wt.activeTexture(Y.TEXTURE0),wt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),wt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),wt.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let Un=wt.getParameter(Y.UNPACK_ROW_LENGTH),ye=wt.getParameter(Y.UNPACK_IMAGE_HEIGHT),qs=wt.getParameter(Y.UNPACK_SKIP_PIXELS),Sn=wt.getParameter(Y.UNPACK_SKIP_ROWS),sc=wt.getParameter(Y.UNPACK_SKIP_IMAGES);wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ie.width),wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie.height),wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,kt),wt.pixelStorei(Y.UNPACK_SKIP_ROWS,Xt),wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,le);let Ms=T.isDataArrayTexture||T.isData3DTexture,Xs=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let ve=Bt.get(T),dn=Bt.get(X),gi=Bt.get(ve.__renderTarget),Pe=Bt.get(dn.__renderTarget);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,gi.__webglFramebuffer),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let tn=0;tn<Rt;tn++)Ms&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,nt,le+tn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bt.get(X).__webglTexture,St,Ve+tn)),Y.blitFramebuffer(kt,Xt,kt+Lt,Xt+Et,Ut,ce,Ut+Lt,ce+Et,Y.DEPTH_BUFFER_BIT,Y.NEAREST);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(nt!==0||T.isRenderTargetTexture||Bt.has(T)){let ve=Bt.get(T),dn=Bt.get(X);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,D),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,O);for(let gi=0;gi<Rt;gi++)Ms?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ve.__webglTexture,nt,le+gi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ve.__webglTexture,nt),Xs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,dn.__webglTexture,St,Ve+gi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,dn.__webglTexture,St),nt!==0?Y.blitFramebuffer(kt,Xt,kt+Lt,Xt+Et,Ut,ce,Ut+Lt,ce+Et,Y.COLOR_BUFFER_BIT,Y.NEAREST):Xs?Y.copyTexSubImage3D(Pt,St,Ut,ce,Ve+gi,kt,Xt,Lt,Et):Y.copyTexSubImage2D(Pt,St,Ut,ce,kt,Xt,Lt,Et);wt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),wt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Xs?T.isDataTexture||T.isData3DTexture?Y.texSubImage3D(Pt,St,Ut,ce,Ve,Lt,Et,Rt,Ce,wn,Ie.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Pt,St,Ut,ce,Ve,Ie.width,Ie.height,Rt,Ce,Ie.data):Y.texSubImage3D(Pt,St,Ut,ce,Ve,Lt,Et,Rt,Ce,wn,Ie):T.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,St,Ut,ce,Lt,Et,Ce,wn,Ie.data):T.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,St,Ut,ce,Ie.width,Ie.height,Ce,Ie.data):Y.texSubImage2D(Y.TEXTURE_2D,St,Ut,ce,Lt,Et,Ce,wn,Ie);wt.pixelStorei(Y.UNPACK_ROW_LENGTH,Un),wt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ye),wt.pixelStorei(Y.UNPACK_SKIP_PIXELS,qs),wt.pixelStorei(Y.UNPACK_SKIP_ROWS,Sn),wt.pixelStorei(Y.UNPACK_SKIP_IMAGES,sc),St===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Pt),wt.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&U.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?U.setTextureCube(T,0):T.isData3DTexture?U.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?U.setTexture2DArray(T,0):U.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){K=0,W=0,k=null,wt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Le=matchMedia("(prefers-reduced-motion: reduce)").matches,Ne=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),pn=(i,t,e)=>i+(t-i)*e,Xn=i=>(i=Ne(i))*i*(3-2*i),In=i=>(i=Ne(i))*i*i*(i*(i*6-15)+10),pm=i=>1-(1-Ne(i))**3;var Vi=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ad=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function TM(){Ad>=3||(location.replace(`#gently-${Ad+1}`),location.reload())}function mm({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Ad),o=[],a=!1,c,l=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(p,b=()=>{}){return new Promise(M=>o.push({t:0,seconds:p,fn:b,done:M}))},wait:p=>d.during(p),until(p,b=1/0){return new Promise(M=>o.push({t:0,seconds:b,test:p,done:M}))},async run(p,b=1/30){for(let M=0;M<p;M+=b){g(b);for(let w=0;w<4;w++)await null}t(b)},sharpen(p=2){a=!0,r=p,f()},start(){f(),addEventListener("resize",f),addEventListener("webglcontextlost",TM,{capture:!0});for(let p of["pointerdown","pointermove","keydown","wheel"])addEventListener(p,b=>(p!=="pointermove"||b.buttons||b.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});requestAnimationFrame(m)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}function g(p){d.time+=p,d.idle+=p;let b=o;o=[];for(let M of b){if(M.t+=p,M.test){let w=!!M.test();w||M.t>=M.seconds?M.done(w):o.push(M);continue}M.fn(M.seconds>0?Ne(M.t/M.seconds):1,M.t),M.t>=M.seconds?M.done():o.push(M)}i(p,d.time)}function y(p){if(a||p>.4||(h+=p,l.push(p)<30&&(l.length<9||h<.8)))return;let b=l.sort((M,w)=>M-w)[l.length>>1];l=[],h=0,u&&b>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):b>.026&&r>s?(u={ratio:r,usual:b},r=Math.max(s,r*Ne(Math.sqrt(.018/b),.5,.85)),f()):u=void 0}function m(p){let b=c===void 0?0:(p-c)/1e3;c=p,b>0&&y(b),g(Math.min(.05,b)),t(Math.min(.05,b)),requestAnimationFrame(m)}return d}var Ia=Object.assign(document.createElement("div"),{id:"together-night"}),ah=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Ia,ah);var Gi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Rd=document.querySelector("#together-wait");function AM(){let i=Rd;Rd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var hs={...Gi(),light:0,turn:0};function Wi(i){hs={...hs,...i},ah.style.transform=`translate(${hs.x}px, ${hs.y}px) rotate(${hs.turn}rad) scale(${Math.max(1e-4,hs.size/86)})`,ah.style.opacity=hs.light,ah.style.visibility=hs.light>.003?"visible":"hidden",Rd&&hs.light>.97&&AM()}Wi({});var gm=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:pn(i.x,t.x,e)+s*(t.y-i.y)*.35,y:pn(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function xm(i,{to:t=Gi,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>Wi({...Gi(),light:a,turn:0,size:Gi().size*pn(.86,1,In(a))})),await i.during(e,a=>Wi({...Gi(),light:1,size:Gi().size*(1+Math.sin(a*Math.PI)*(Le?0:.05))})),await i.during(Le?.9:n,a=>{let c=In(a);Wi({...gm(Gi(),o(),Le?a<.5?0:1:c,s),light:Le?Math.abs(a*2-1):1,turn:Le?0:c*Math.PI*.5}),Ia.style.opacity=1-In(Ne((a-.25)/.75))}),Ia.style.opacity=0,r||await i.during(.5,a=>Wi({...o(),light:1-a}))}async function vm(i,{from:t=Gi,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>Wi({...s,light:In(r),turn:0})),await i.during(Le?1:e,r=>{let o=In(r);Wi({...gm(s,Gi(),Le?r<.5?0:1:o,n),light:Le?Math.abs(r*2-1):1,turn:Le?0:o*Math.PI*.5}),Ia.style.opacity=In(Ne(r/.8))}),Wi({...Gi(),light:1,turn:0}),Ia.style.opacity=1}var _m=[62,69,71,66],RM=[67,69,64,62],Id=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],CM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},us=i=>440*2**((i-69)/12),Nt,ch,Da,Na,fo,Pa=!1,bm=[],wi={chord:"alone",loud:0,open:500},Cd=new Map,ze=(i,t)=>{let e=new GainNode(Nt,{gain:i});return t&&e.connect(t),e};function IM(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(Nt,{curve:t});return e.connect(i),ze(.5,e)}function LM(){Nt=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Nt,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(IM(Nt.destination)),ch=ze(Pa?0:.85,i),Da=ze(1,ch);let t=Math.floor(Nt.sampleRate*4.6),e=Nt.createBuffer(2,t,Nt.sampleRate);fo=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let n=fo.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=e.getChannelData(r),a=0;for(let c=0;c<t;c++){let l=c/Nt.sampleRate;l<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-l*1.5)),o[c]=a*Math.exp(-l*1.35)*(1-c/t))}}let s=new ConvolverNode(Nt,{buffer:e});Na=ze(1,s),s.connect(ze(.9,ch));for(let r=0;r<7;r++){let o=ze(0,Da);o.connect(ze(.6,Na));let a=new BiquadFilterNode(Nt,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let c=[-6,5].map((l,h)=>{let u=new OscillatorNode(Nt,{type:h?"triangle":"sawtooth",frequency:110,detune:l});return u.connect(ze(h?.9:.42,a)),u.start(),u});bm.push({loud:o,filter:a,tones:c})}lh(.05)}function lh(i){if(!Nt)return;let t=Array.isArray(wi.chord)?wi.chord:CM[wi.chord];bm.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:wi.loud*.055/(1+n*.28),Nt.currentTime,i),e.filter.frequency.setTargetAtTime(wi.open,Nt.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(us(s),Nt.currentTime,.35)})}function PM(i,t){let e=`${i}:${t}`;if(Cd.has(e))return Cd.get(e);let n=Nt.sampleRate,s=Math.round(n/us(i)),r=Nt.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let c=0;c<s;c++)o[c]=a+=(Math.random()*2-1-a)*(1-t);for(let c=s;c<o.length;c++)o[c]=(o[c-s]*.5+o[c-s+1>=0?c-s+1:0]*.5)*.9965;return Cd.set(e,r),r}var ym={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},DM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},NM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function La(i,t,e,n){let s=ze(t),r=new StereoPannerNode(Nt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(Da),r.connect(ze(n,Na)),s}var Kt={wake(){Nt||LM(),Nt.state!=="running"&&!document.hidden&&Nt.resume()},get isAwake(){return!!Nt&&Nt.state==="running"},get inside(){return Nt?{audio:Nt,dry:Da,hall:Na,noise:fo,gain:ze}:void 0},toggle(){return Pa=!Pa,ch?.gain.setTargetAtTime(Pa?0:.85,Nt.currentTime,.08),!Pa},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){wi={chord:i,loud:t,open:e},lh(n)},hush(i=.25){wi={...wi,loud:0},lh(i)},rest(){wi={...wi,loud:wi.loud*.35},lh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Nt||Nt.state!=="running")return;let c=Nt.currentTime+s;if(i in ym){let{partials:l,attack:h}=ym[i],u=La(c,e,n,o);for(let[d,f,g]of l){let y=us(t)*d;if(y>15e3)continue;let m=new OscillatorNode(Nt,{frequency:y}),p=ze(0,u),b=g*Math.min(1.4,(440/us(t))**.35);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(f,c+h),p.gain.exponentialRampToValueAtTime(1e-4,c+h+b),m.connect(p),m.start(c),m.stop(c+h+b+.05)}}else if(i==="pluck"||i==="paper"){let l=La(c,e*1.5,n,o),h=new AudioBufferSourceNode(Nt,{buffer:PM(t,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:DM[i],y=La(c,e*(l?1.4:1),n,o),m=ze(0);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(1,c+d),m.gain.setValueAtTime(1,c+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let p=new BiquadFilterNode(Nt,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[M,w,R]of NM[a])p.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:M,Q:R})).connect(ze(w,m));else p.connect(m);m.connect(y);let b=c+r+1.4;for(let[M,w,R]of h){let S=new OscillatorNode(Nt,{type:M,frequency:us(t)*w});if(S.connect(ze(R,p)),f){let v=new OscillatorNode(Nt,{frequency:f}),E=ze(0,S.detune);E.gain.setValueAtTime(0,c),E.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),v.connect(E),v.start(c),v.stop(b)}S.start(c),S.stop(b)}if(g){let M=new AudioBufferSourceNode(Nt,{buffer:fo,loop:!0});M.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:us(t)*2,Q:4})).connect(ze(g,m)),M.start(c),M.stop(b)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let c=n?[..._m,...RM]:_m,l=c.map((h,u)=>u*t+(u>=4?t*.5:0));return c.forEach((h,u)=>Kt.note(i,h+s,{loud:e,pan:o,wet:a,late:r+l[u],long:u%4===3?t*2.2:t*1.05})),r+l.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:c="bandpass",wet:l=.35}={}){if(!Nt||Nt.state!=="running")return;let h=Nt.currentTime+r,u=ze(0,La(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+e);let d=new BiquadFilterNode(Nt,{type:c,frequency:i,Q:o});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(t,h+a+e);let f=new AudioBufferSourceNode(Nt,{buffer:fo,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!Nt||Nt.state!=="running")return;let s=Nt.currentTime+n,r=ze(0,La(s,Le?t*.5:t,0,.3)),o=new OscillatorNode(Nt,{frequency:us(i)*2.4});o.frequency.setValueAtTime(us(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(us(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},c,l=()=>{if(c||!Nt)return;let h=new StereoPannerNode(Nt,{pan:o});h.connect(Da),h.connect(ze(r,Na));let u=ze(0,h),d=new BiquadFilterNode(Nt,{type:n,frequency:i,Q:e}),f=new AudioBufferSourceNode(Nt,{buffer:fo,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let g=new OscillatorNode(Nt,{frequency:s}),y=ze(1,h);u.disconnect(),u.connect(y),g.connect(ze(.45,y.gain)),g.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){a={...a,...h},l(),c&&(c.level.gain.setTargetAtTime(a.loud,Nt.currentTime,u),c.filter.frequency.setTargetAtTime(a.frequency,Nt.currentTime,u),c.side.pan.setTargetAtTime(a.pan,Nt.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Kt.wake(),{capture:!0});document.addEventListener("visibilitychange",()=>Nt&&void(document.hidden?Nt.suspend():Nt.resume()));var Mm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},hr=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function wm(i,t,e,n=()=>{}){let s=hr("p","together-line");s.setAttribute("aria-live","polite");let r=hr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Mm.en,...e.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))};r.onclick=()=>{t.wake(),h=t.toggle(),u()};function d(g){let[y]=g.map(m=>m.slice(0,2).toLowerCase()).filter(m=>e[m]);o=y??"en",a={...Mm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",c&&(s.textContent=typeof a[c]=="function"?a[c](f.fill):a[c]),u(),n(o,a)}let f={fill:{},get language(){return o},of:g=>a[g],async say(g,{seconds:y,at:m="low",fill:p={}}={}){let b=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),b!==l))return;if(!(g in a))throw new Error(`No line is called ${g}`);c=g,f.fill=p;let M=typeof a[g]=="function"?a[g](p):a[g];s.dataset.at=m,s.textContent=M,s.classList.add("shown");let w=y??Math.max(3.2,1.6+M.length*.062);w!==1/0&&(await i.wait(w),b===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:g,again:y=()=>location.reload()}={}){f.hush(),t.rest?.(),await vm(i,{from:g});let m=hr("div","together-end"),p=hr("button","together-ask",{type:"button",textContent:a.truth}),b=hr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),M=hr("dialog","together-truth"),w=hr("button","together-back",{type:"button",textContent:a.back}),R=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});M.append(R,...a.truth_.map(v=>Object.assign(document.createElement("p"),{textContent:v})),w),M.setAttribute("aria-label",a.truth),m.append(p,b),document.body.append(m,M),requestAnimationFrame(()=>m.classList.add("shown"));let S=!0;p.onclick=()=>{S=!1,M.showModal(),R.focus({preventScroll:!0}),M.scrollTop=0},w.onclick=()=>M.close(),M.oncancel=v=>v.stopPropagation(),M.addEventListener("keydown",v=>v.key==="Escape"&&(v.preventDefault(),M.close())),M.onclose=()=>S=!0,b.onclick=y,await i.wait(6.5),await i.until(()=>S),f.isOver=!0,globalThis.ascent?.finished().catch(v=>console.warn(v.message)),b.hidden=!1}};for(let g of Object.values(e))g.truth_??=g.truth,delete g.truth;return globalThis.ascent?ascent.onLanguages(d):d(navigator.languages),f}var UM=[-1,1,-2,2,-3,3,-4,4,-5,5],Sm=[.32,.03,.01,0,0,0,0,0,0,0],FM=[.8,.24,.17,.07,.07,.035,.03,.018,.016,.012],Em=(i,t)=>t?Em(t,i%t):i;function hh(i){let t=5+i[0]%4;return[0,32].map((e,n)=>{let s=i.subarray(e,e+32),r=u=>s[u]/255,o=2+s[31]%3;for(;Em(t,o)>1;)o++;let a=r(30)*Math.PI*2/t,c=[[1,0,o,0]];UM.forEach((u,d)=>{let f=Sm[d]+(FM[d]-Sm[d])*r(d*3),g=(s[d*3+1]*256+s[d*3+2])/65536*Math.PI*2;c.push([Math.cos(g)*f,Math.sin(g)*f,o+u*t,0])});let l=0;for(let u=0;u<720;u++)l=Math.max(l,Math.hypot(...Tm(c,u/720*Math.PI*2)));let h=(n?.7:1)/l;return c.map(([u,d,f])=>[(u*Math.cos(a)-d*Math.sin(a))*h,(u*Math.sin(a)+d*Math.cos(a))*h,f,0])})}function Tm(i,t){let[e,n]=[0,0];for(let[s,r,o]of i){let[a,c]=[Math.cos(o*t),Math.sin(o*t)];e+=s*a-r*c,n+=s*c+r*a}return[e,n]}function Am(i,t,e,n,s,r,o){t.forEach((a,c)=>{i.beginPath();for(let l=0;l<=900;l++){let[h,u]=Tm(a,l/900*Math.PI*2);i.lineTo(e+h*s,n-u*s)}i.closePath(),i.strokeStyle=r[c],i.lineWidth=o,i.lineJoin="round",i.stroke()})}var bh={};Sx(bh,{CLIP:()=>Yn,GLSL:()=>yn,LIGHTS:()=>ur,aim:()=>yh,air:()=>Dm,camera:()=>We,canvas:()=>Im,dice:()=>ds,draw:()=>Vd,focus:()=>Dd,print:()=>dr,renderer:()=>zn,resize:()=>Hd,scene:()=>_n,shift:()=>Nd,touchWater:()=>VM,world:()=>Je});var uh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BM=new ss(-1,1,1,-1,0,1),Ld=class extends Ae{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},OM=new Ld,dh=class{constructor(t){this._mesh=new se(OM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var po=class i extends uh{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ke(r,o,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ke(r,o,{type:rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Rm;this.highPassUniforms=Ta.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ta.clone(fh.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:fh.vertexShader,fragmentShader:fh.fragmentShader,premultipliedAlpha:!0,blending:os,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Rs,this._fsQuad=new dh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};po.BlurDirectionX=new xt(1,0);po.BlurDirectionY=new xt(0,1);var Im=document.querySelector("#water"),zn=new sh({canvas:Im,powerPreference:"high-performance",antialias:!1});zn.outputColorSpace=js;zn.autoClear=!1;zn.setClearColor(0,1);var _n=new $o,We=new en(34,1,.08,1500),On=new en(34,1,.08,1500),ds=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zM=(i,t)=>{let e=new bi(i,t,t);return e.wrapS=e.wrapT=ts,e.magFilter=Xe,e.minFilter=Wn,e.generateMipmaps=!0,e.anisotropy=8,e.needsUpdate=!0,e},kM=(()=>{let t=ds(7),e=[0,1,2].map(()=>{let r=new Float32Array(65536);for(let c=6,l=1;c<=96;c*=2,l*=.5){let h=Float32Array.from({length:c*c},t);for(let u=0;u<256;u++)for(let d=0;d<256;d++){let[f,g]=[d/256*c,u/256*c],[y,m]=[Math.floor(f),Math.floor(g)],[p,b]=[f-y,g-m].map(w=>w*w*w*(w*(w*6-15)+10)),M=(w,R)=>h[R%c*c+w%c];r[u*256+d]+=l*((M(y,m)*(1-p)+M(y+1,m)*p)*(1-b)+(M(y,m+1)*(1-p)+M(y+1,m+1)*p)*b)}}let[o,a]=r.reduce(([c,l],h)=>[Math.min(c,h),Math.max(l,h)],[9,-9]);return r.map(c=>(c-o)/(a-o))}),n=new Uint8Array(256*256*4),s=e[2];for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=r*256+o,c=s[r*256+(o+1)%256]-s[r*256+(o+256-1)%256],l=s[(r+1)%256*256+o]-s[(r+256-1)%256*256+o];n.set([e[0][a]*255,e[1][a]*255,128+Ea.clamp(c*9,-1,1)*127,128+Ea.clamp(l*9,-1,1)*127],a*4)}return zM(n,256)})(),ur=5,mh=8,Je={time:{value:0},noise:{value:kM},dusk:{value:1},lightAt:{value:Array.from({length:ur},()=>new B(0,-90,0))},lightIs:{value:Array.from({length:ur},()=>new B)},many:{value:0},isUnder:{value:0}},yn=`
uniform float time, dusk, many, isUnder;
uniform sampler2D noise;
uniform vec3 lightAt[${ur}], lightIs[${ur}];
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
  for (int i = 0; i < ${ur}; i++) {
    vec3 v = lightAt[i] - p; float d = dot(v, v);
    c += lightIs[i] * (.12 + .88 * max(dot(n, v / sqrt(d + .001)), 0.)) / (.25 + d);
  }
  return c;
}`,Yn="if (isUnder > .5 && at_.y < -.002) discard;",Ud=new se(new nr(1200,48,32),new be({side:vn,depthWrite:!1,uniforms:Je,vertexShader:"varying vec3 to_; void main(){ to_ = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 to_;
${yn}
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
}`}));Ud.frustumCulled=!1;Ud.renderOrder=-10;_n.add(Ud);var Fd=new Ke(4,4,{type:rn}),Lm=Array.from({length:mh},()=>new Jt(0,0,-99,0)),HM=0;function VM(i,t,e=1){Lm[HM++%mh].set(i,t,Je.time.value,e)}var Pm=new jt,gh=new se(new na(690,96).rotateX(-Math.PI/2),new be({uniforms:{...Je,picture:{value:Fd.texture},mirrored:{value:Pm},rings:{value:Lm}},vertexShader:"varying vec3 at_; varying vec4 in_; uniform mat4 mirrored; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; in_ = mirrored * vec4(at_, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_; varying vec4 in_;
uniform sampler2D picture; uniform vec4 rings[${mh}];
${yn}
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
  for (int i = 0; i < ${mh}; i++) {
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
}`}));gh.renderOrder=-5;_n.add(gh);var Pd=new se(new er(2,2));Pd.frustumCulled=!1;var GM=new ss(-1,1,1,-1,0,1),WM="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",Bd=i=>new Ke(4,4,{type:rn,...i}),Fa=Bd({samples:4,depthTexture:new Mi(4,4,si)}),vh=Bd({depthBuffer:!1}),[Od,zd,xh]=[0,1,2].map(()=>Bd({depthBuffer:!1})),Ba=(i,t)=>new be({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:WM,fragmentShader:t}),Dm={thick:{value:1}},Cm=Ba({...Je,...Dm,picture:{value:Fa.texture},depth:{value:Fa.depthTexture},back:{value:new jt}},`varying vec2 uv_;
uniform sampler2D picture, depth; uniform mat4 back; uniform float thick;
${yn}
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
  for (int i = 0; i < ${ur}; i++) {
    vec3 v = lightAt[i] - cameraPosition; float b = dot(v, ray), q = sqrt(max(dot(v, v) - b * b, .10));
    c += lightIs[i] * ((atan((far - b) / q) + atan(b / q)) / q) * .0030 * thick;
  }
  gl_FragColor = vec4(c, 1.);
}`),Dd={at:{value:3},open:{value:1}},_h={depth:{value:Fa.depthTexture},at:Dd.at,open:Dd.open,planes:{value:new xt(We.near,We.far)},most:{value:12}},kd=`varying vec2 uv_; uniform sampler2D picture, depth; uniform float at, open, most; uniform vec2 planes;
float away(vec2 uv){ float z = texture2D(depth, uv).r * 2. - 1.; return 2. * planes.x * planes.y / (planes.y + planes.x - z * (planes.y - planes.x)); }
float blurOf(float d){ return clamp(abs(1. / at - 1. / d) * open * 3.2, 0., 1.) * most; }`,qM=Ba({..._h,picture:{value:vh.texture}},`${kd} void main(){ gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(14.)), away(uv_)); }`),Nm=Ba({..._h,picture:{value:Od.texture},pixel:{value:new xt}},`${kd} uniform vec2 pixel;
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
}`),XM=Ba({..._h,picture:{value:vh.texture},blurred:{value:zd.texture}},`${kd} uniform sampler2D blurred; void main(){ vec4 b = texture2D(blurred, uv_); float own = smoothstep(.35, 1.3, blurOf(away(uv_))); gl_FragColor = vec4(mix(texture2D(picture, uv_).rgb, b.rgb, max(b.a, own)), 1.); }`),Um=new po(new xt(256,256),.3,.7,.85),dr={picture:{value:xh.texture},time:Je.time,shape:{value:1},bright:{value:1.25},flash:{value:0},quiet:{value:0}},YM=Ba(dr,`varying vec2 uv_; uniform sampler2D picture; uniform float time, shape, bright, flash, quiet;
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
}`),Nd={x:0,y:0};function Hd({W:i,H:t,ratio:e}){zn.setPixelRatio(e),zn.setSize(i,t,!1);let[n,s]=[Math.max(2,Math.round(i*e)),Math.max(2,Math.round(t*e))];for(let a of[Fa,vh,xh])a.setSize(n,s);Fd.setSize(Math.round(n*.5),Math.round(s*.5)),Um.setSize(n/2,s/2);let[r,o]=[Math.max(1,n>>1),Math.max(1,s>>1)];Od.setSize(r,o),zd.setSize(r,o),Nm.uniforms.pixel.value.set(1/r,1/o),_h.most.value=Math.min(11,Math.max(3.5,Math.min(r,o)*.0165)),We.aspect=i/t,dr.shape.value=i/t}function yh(){We.updateProjectionMatrix(),We.projectionMatrix.elements[8]+=Nd.x,We.projectionMatrix.elements[9]+=Nd.y,We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.updateMatrixWorld()}var Ua=(i,t)=>{Pd.material=i,zn.setRenderTarget(t),zn.render(Pd,GM)},$M=new jt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ph=new B;function Vd(i){yh(),On.position.copy(We.position).setY(-We.position.y),We.getWorldDirection(ph),On.up.set(0,1,0).applyQuaternion(We.quaternion),On.up.y*=-1,On.lookAt(On.position.x+ph.x,On.position.y-ph.y,On.position.z+ph.z),On.projectionMatrix.copy(We.projectionMatrix),On.projectionMatrix.elements[8]*=-1,On.projectionMatrixInverse.copy(On.projectionMatrix).invert(),On.updateMatrixWorld(),Pm.copy($M).multiply(On.projectionMatrix).multiply(On.matrixWorldInverse),gh.visible=!1,Je.isUnder.value=1,zn.setRenderTarget(Fd),zn.clear(),zn.render(_n,On),gh.visible=!0,Je.isUnder.value=0,zn.setRenderTarget(Fa),zn.clear(),zn.render(_n,We),Cm.uniforms.back.value.multiplyMatrices(We.matrixWorld,We.projectionMatrixInverse),Ua(Cm,vh),Ua(qM,Od),Ua(Nm,zd),Ua(XM,xh),Um.render(zn,null,xh,i,!1),Ua(YM,null)}var Ye=.31,Ei=.205,ZM=.112,mn={low:.31,half:.285},Si=1024,za=6,KM=.2,Ha=(()=>{let e=Object.assign(document.createElement("canvas"),{width:1024,height:1024}).getContext("2d",{willReadFrequently:!0}),n=ds(21),s=h=>(e.globalAlpha=1,e.fillStyle="#808080",e.fillRect(0,0,1024,1024),h(),e.getImageData(0,0,1024,1024).data),r=(h,u,d,f,g)=>{let[y,m,p]=[n()*1024,n()*1024,n()*Math.PI*2],[b,M]=[Math.cos(p)*h,Math.sin(p)*h],[w,R]=[(n()-.5)*g*h,(n()-.5)*g*h];e.strokeStyle=d,e.globalAlpha=f,e.lineWidth=u;for(let S of[-1024,0,1024])for(let v of[-1024,0,1024])Math.max(y+S,y+S+b)<-60||Math.min(y+S,y+S+b)>1084||Math.max(m+v,m+v+M)<-60||Math.min(m+v,m+v+M)>1084||(e.beginPath(),e.moveTo(y+S,m+v),e.bezierCurveTo(y+S+b*.3+w,m+v+M*.3+R,y+S+b*.7-R,m+v+M*.7+w,y+S+b,m+v+M),e.stroke())},o=s(()=>{for(let h=0;h<260;h++){let[u,d,f]=[n()*1024,n()*1024,20+n()*90],g=n()<.5?"255,255,255":"0,0,0";for(let y of[-1024,0,1024])for(let m of[-1024,0,1024]){let p=e.createRadialGradient(u+y,d+m,0,u+y,d+m,f);p.addColorStop(0,`rgba(${g},.10)`),p.addColorStop(1,`rgba(${g},0)`),e.fillStyle=p,e.fillRect(u+y-f,d+m-f,f*2,f*2)}}for(let h=0;h<5200;h++)r(20+n()*60,.6+n()*.9,n()<.55?"#fff":"#000",.05+n()*.12,.5)}),a=s(()=>{e.fillStyle="#000",e.fillRect(0,0,1024,1024);for(let h=0;h<210;h++)r(60+n()*210,.7+n()*1.5,"#fff",.18+n()*.5,.75);for(let h=0;h<46;h++)r(8+n()*26,2+n()*3.4,"#fff",.25+n()*.3,.6)}),c=new Uint8Array(1024*1024*4);for(let h=0;h<1024*1024;h++)c.set([o[h*4],a[h*4],(o[h*4]+a[h*4])/2,255],h*4);let l=new bi(c,1024,1024);return l.wrapS=l.wrapT=ts,l.magFilter=Xe,l.minFilter=Wn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l})(),Om=i=>{let[t,e]=[Math.cos(i),Math.sin(i)],n=(Math.abs(t)**4.6+Math.abs(e)**4.6)**(-1/4.6);return[t*n,e*n]};function zm(i){if(i<.62){let e=i/.62*.7;return[e,.87+.13*Math.sin(Ne(e/.52)*Math.PI/2)-.02*Xn((e-.5)/.2)]}let t=(i-.62)/.38*Math.PI/2;return[.7+.215*Math.sin(t),.98*Math.max(0,Math.cos(t))**.72]}function Sh(i,t){let[e,n,s]=[[],[],[]];for(let a=0;a<=t;a++){let[c,l]=zm(a/t),h=Xn((c-.66)/.2);for(let u=0;u<=i;u++){let d=u/i*Math.PI*2-Math.PI*.75,[f,g]=Om(d),y=1+h*.02*Math.cos(d*12+Math.sin(d*3)*1.4)+.006*Math.cos(d*7+c*9)+.004*Math.cos(d*17-c*15);if(e.push(f*l*Ye*y,c+h*.008*Math.cos(d*5)*l,g*l*Ye*y),n.push(u/i*2.2,c),u<i&&a<t){let m=a*(i+1)+u;s.push(m,m+i+1,m+1,m+1,m+i+1,m+i+2)}}}let r=new Ae;r.setAttribute("position",new qt(e,3)),r.setAttribute("place",new qt(n,2)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<=t;a++){let[c,l]=[a*(i+1),a*(i+1)+i],h=new B(o.getX(c)+o.getX(l),o.getY(c)+o.getY(l),o.getZ(c)+o.getZ(l)).normalize();o.setXYZ(c,h.x,h.y,h.z),o.setXYZ(l,h.x,h.y,h.z)}return r}var JM=Sh(144,84),Wd=`uniform float open;
vec3 unfold(vec3 p){
  float k = 1. - open;
  p.xz *= 1. + k * .035 * sin(p.y * 105.) + k * .05;
  return vec3(p.x, p.y * mix(.09, 1., open), p.z);
}`,qd=`
vec3 glow(vec3 p, float power){
  vec3 q = p - vec3(0., ${KM.toFixed(2)}, 0.); q.y *= .70; q.xz *= .94;
  float near = .100 / (.012 + dot(q, q));
  vec3 c = mix(vec3(.62,.115,.012), vec3(1.05,.43,.095), smoothstep(.20, .62, near));
  c = mix(c, vec3(1.50,.88,.34), smoothstep(.60, 1.15, near));
  return c * (.085 + near * .60) * power;
}`,Fm="varying vec3 local_, at_, n_; varying vec2 place_;",jM=()=>new be({side:sn,uniforms:{...Je,paper:{value:Ha},open:{value:1},tied:{value:0},power:{value:1},before:{value:null},after:{value:null},order:{value:null},change:{value:1},written:{value:9},wiped:{value:new Jt},wet:{value:new Jt},wetness:{value:0}},vertexShader:`attribute vec2 place; ${Fm} uniform float tied; ${Wd}
void main(){
  vec3 p = position;
  float off = p.y - ${Ei.toFixed(3)};
  float waist = exp(-off * off / .00122);
  p.xz *= 1. - tied * .035 * waist;
  local_ = p; place_ = place;
  vec3 n = normal; n.y -= tied * .5 * waist * sign(off) * smoothstep(0., .02, abs(off));
  n.y += (1. - open) * cos(p.y * 105.) * 2.;
  at_ = (modelMatrix * vec4(unfold(p), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`${Fm}
uniform sampler2D paper, before, after, order; uniform float power, tied, change, written, wetness; uniform vec4 wiped, wet;
${yn}
${qd}
float within(vec4 box, vec2 p){ return smoothstep(box.x - .015, box.x + .005, p.x) * smoothstep(box.z + .015, box.z - .005, p.x) * smoothstep(box.y - .02, box.y, p.y) * smoothstep(box.w + .02, box.w, p.y); }
void main(){
  ${Yn}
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
  vec2 page = vec2(local_.x / ${(mn.half*2).toFixed(3)} + .5, (local_.y - ${mn.low.toFixed(3)}) / ${(mn.half*2).toFixed(3)});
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
  float shadow = 1. - .42 * tied * exp(-sq((local_.y - ${(Ei-.012).toFixed(3)}) / .010)) * (isIn ? 0. : 1.);
  float seam = 1. - .22 * exp(-sq(fract(place_.x / .55 + .5) - .5) * 9000.) * (1. - flatly);
  vec3 shine = glow(local_, power) * through * mix(1., .55, edge) * seam * shadow * (isIn ? 1.9 : 1.) * (1. + damp * .22);
  // Ink is no black hole: where the light is strong it shows its brown.
  shine *= exp(-ink * vec3(3.4, 5.0, 6.4)) * (1. - stain * .10);
  // The seal: a round of indigo, laid on with a wide brush. The golden knot lies on it.
  vec2 o = local_.xy - vec2(0., ${Ei.toFixed(3)}); float round_ = length(o + run * 1.3) / .128 + (n2(vec2(atan(o.y, o.x) * .32, 2.)) - .5) * .07;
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
}`});function km(i,t,e=1){let[n,s]=[[],[]];for(let o=0;o<e;o++){let a=n.length/3;for(let c=0;c<=i;c++)for(let l=0;l<t;l++)n.push(c/i,l/t*Math.PI*2,o);for(let c=0;c<i;c++)for(let l=0;l<t;l++){let[h,u]=[a+c*t+l,a+c*t+(l+1)%t];s.push(h,h+t,u,u,h+t,u+t)}}let r=new Ae;return r.setAttribute("position",new qt(n,3)),r.setIndex(s),r}var QM=km(560,6,za),Gd=`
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
}`,tw=()=>new be({side:sn,uniforms:{...Je,open:{value:1},arrows:{value:Array.from({length:22},()=>new Jt)},tie:{value:new Float32Array(za)},petals:{value:5},sway:{value:new xt},shine:{value:0},pulse:{value:9},front:{value:Ye*.955},thin:{value:.00235}},vertexShader:`uniform vec4 arrows[${22}]; uniform float tie[${za}]; uniform float petals, front, time, thin; uniform vec2 sway;
varying vec3 at_, n_; varying vec4 it_; ${Wd}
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
  vec3 tight = vec3(p * ${ZM.toFixed(3)} + side * lane * thin * 2.05, .0045 + .0042 * sin(petals * t) + (s < 3 ? 0. : .0048));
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
  vec3 p = unfold(on + vec3(0., ${Ei.toFixed(3)}, 0.)) + vec3(0., 0., front);
  at_ = (modelMatrix * vec4(p, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * n);
  it_ = vec4(position.x, position.y, s < 3 ? 0. : 1., k);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying vec4 it_; uniform float shine, pulse;
${yn}
${Gd}
void main(){
  ${Yn}
  float light = shine * smoothstep(.5, 1., it_.w) + exp(-sq((abs(it_.x - .5) * 2. - pulse) * 9.)) * 2.2;
  gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), it_.x * 1500. + it_.y, it_.z, light, at_), 1.);
}`}),Mh=(i,t,e)=>new be({side:sn,uniforms:{...Je,...i},vertexShader:t,fragmentShader:e}),Bm=(i,t,e)=>{let[,n]=zm(i/.7*.62),s=Array.from({length:72},(r,o)=>{let[a,c]=Om(o/72*Math.PI*2);return new B(a*n*Ye*t,i,c*n*Ye*t)});return new sr(new Bi(s,!0,"centripetal"),144,e,6,!0)},fr=12,ew=km(44,5),nw=`uniform vec3 points[${fr}]; varying vec3 at_, n_; varying float k_;
vec3 on(float t){
  float f = clamp(t, 0., .9999) * ${(fr-1).toFixed(1)}; int i = int(f); float k = f - float(i);
  vec3 a = points[max(i - 1, 0)], b = points[i], c = points[i + 1], d = points[min(i + 2, ${fr-1})];
  return .5 * (2. * b + (c - a) * k + (2. * a - 5. * b + 4. * c - d) * k * k + (3. * b - a - 3. * c + d) * k * k * k);
}
void main(){
  vec3 t = normalize(on(position.x + .01) - on(position.x - .01) + vec3(0., -1e-5, 0.)), u = normalize(cross(t, vec3(.03, .02, 1.))), w = cross(u, t);
  n_ = u * cos(position.y) + w * sin(position.y); at_ = on(position.x) + n_ * .0034; k_ = position.x * 260. + position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,wh="Marck";function Xd(i,t,{hand:e=wh,most:n=190,wide:s=890,high:r=640,size:o=Si,middle:a=.5,spread:c=.98}={}){let l=[];t.forEach((u,d)=>{if(u===" ")return void l.push(void 0);l.at(-1)||l.push({from:d,to:d}),l.at(-1).to=d+1});let h=l.filter(Boolean);for(let u=n;;u*=.94){i.font=`${u}px "${e}", Fraunces, serif`;let d=(M,w)=>i.measureText(t.slice(M,w).join("")).width,f=i.measureText(" ").width*(e===wh?.72:1.1),g=[],y=!1;for(let M of h){let w=d(M.from,M.to);w>s&&(y=!0);let R=g.at(-1);R&&R.wide+f+w<=s?(R.words.push(M),R.wide+=f+w):g.push({words:[M],wide:w})}let m=u*c;if((y||g.length*m>r)&&u>24||g.length>1&&g.at(-1).wide<g[0].wide*.34&&u>n*.62)continue;let p=Array.from({length:t.length});g.forEach((M,w)=>{let R=o/2-M.wide/2,S=o*a+(w-(g.length-1)/2)*m+u*.3;for(let{from:v,to:E}of M.words){for(let P=v;P<E;P++){let F=d(v,P);p[P]={x:R+F,y:S,wide:Math.max(d(v,P+1)-F,u*.1)}}R+=d(v,E),E<t.length&&(p[E]={x:R,y:S,wide:f}),R+=f}});let b=g.at(-1);return{size:u,places:p,end:{x:o/2+(b?.wide??0)/2,y:o*a+(Math.max(1,g.length)-1)/2*m+u*.3}}}}function Yd(i,t,e,n=wh){i.font=`${e.size}px "${n}", Fraunces, serif`;let s=0;for(let r=0;r<=t.length;r++)r<t.length&&t[r]!==" "||(r>s&&e.places[s]&&i.fillText(t.slice(s,r).join(""),e.places[s].x,e.places[s].y),s=r+1)}var ka=class{constructor(){this.group=new Ge,this.skin=jM(),this.mesh=new se(JM,this.skin),this.knot=new se(QM,tw()),this.knot.frustumCulled=this.mesh.frustumCulled=!1,this.group.add(this.mesh,this.knot);let{open:t,power:e,tied:n}=this.skin.uniforms;this.knot.material.uniforms.open=t;let s=this.knot.material.uniforms.shine,r=l=>Mh({open:t,shine:s,tied:n},`varying vec3 at_, n_; varying float k_; uniform float tied; ${Wd} void main(){ k_ = uv.x * 900. + uv.y * 6.283; at_ = (modelMatrix * vec4(unfold(position * vec3(vec2(1. - .033 * tied * step(.1, position.y)), 1.).xzy), 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }`,`varying vec3 at_, n_; varying float k_; uniform float shine; ${yn} ${Gd} void main(){ ${Yn} vec3 v = normalize(cameraPosition - at_), n = normalize(n_); gl_FragColor = vec4(${l}, 1.); }`),o=r("gold(n, v, k_, .15, shine * .8, at_)");for(let l of[-.0052,0,.0052])this.group.add(new se(Bm(Ei+l,1.004,.0025),o));let a=r("vec3(.42,.27,.13) * lit(at_ + n * .2, n) * 1.4");this.group.add(new se(Bm(.006,1.004,.0065),a));for(let l of[0,Math.PI/2])this.group.add(new se(new ni(.0028,.0028,Ye*1.72,5).rotateZ(Math.PI/2).rotateY(l).translate(0,.006,0),a));this.group.add(new se(new ni(.034,.038,.05,16).translate(0,.03,0),Mh({power:e},"varying vec3 at_; void main(){ at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_; uniform float power; ${yn} void main(){ ${Yn} gl_FragColor = vec4(vec3(1.,.5,.18) * (.03 + power * 1.3), 1.); }`))),this.tails=[0,1].map(l=>{let h=Array.from({length:fr},()=>new B),u=new se(ew,Mh({shine:s,points:{value:h}},nw,`varying vec3 at_, n_; varying float k_; uniform float shine; ${yn} ${Gd} void main(){ ${Yn} gl_FragColor = vec4(gold(normalize(n_), normalize(cameraPosition - at_), k_, .1, shine * .7, at_), 1.); }`));return u.frustumCulled=!1,_n.add(u),{points:h,last:h.map(d=>d.clone()),mesh:u,long:l?.2:.31,side:l?.03:-.012}}),this.bead=new se(new nr(.0185,24,16),Mh({held:{value:0}},"varying vec3 at_, n_, l_; void main(){ l_ = position; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",`varying vec3 at_, n_, l_; uniform float held; ${yn} void main(){ ${Yn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_);
  vec3 wood = mix(vec3(.62,.20,.10), vec3(.92,.40,.20), n2(vec2(l_.x * 9. + l_.y * 3., l_.y * 34.)));
  vec3 c = wood * lit(at_ + n * .15, n) * 1.5 + wood * (.05 + held * .32);
  c += pow(max(dot(reflect(-v, n), normalize(vec3(.1,.9,.4))), 0.), 24.) * vec3(.5,.5,.45);
  gl_FragColor = vec4(c + rim(n, v, 3.) * skyAt(n) * .5, 1.); }`)),_n.add(this.bead,this.group);let c=l=>{let h=Object.assign(document.createElement("canvas"),{width:l,height:l}),u=new tr(h);return u.minFilter=Wn,u.anisotropy=8,{canvas:h,context:h.getContext("2d"),texture:u}};this.pages=[c(Si),c(Si)],this.order=c(256),this.uniforms.order.value=this.order.texture,this.at=new B(0,1,0),this.turn=0,this.tilt=new xt,this.hold=void 0,this.light=1,this.tie=0,this.strands=Array.from({length:za},()=>({at:0,speed:0,to:0})),this.beat=Math.random()*9,this.isShown=!0,this.write([]),this.write([]),this.settle()}get uniforms(){return this.skin.uniforms}show(t){this.isShown=t;for(let e of[this.group,this.bead,...this.tails.map(n=>n.mesh)])e.visible=t}write(t,{hand:e=this.hand??wh,by:n=this.by??"",soak:s,caret:r}={}){Object.assign(this,{hand:e,by:n,cells:t}),this.pages.reverse();let[o,a]=this.pages,{context:c}=o;c.globalAlpha=1,c.fillStyle="#000",c.fillRect(0,0,Si,Si),c.fillStyle="#fff";let l=e==="Plex Mono";if(this.set=Xd(c,t,{hand:e,high:n?560:640,middle:n?.5:.53,most:l?104:190,spread:l?1.25:.98}),Yd(c,t,this.set,e),n){let d=n.startsWith("npub");c.font=d?'46px "Plex Mono"':`58px "${e}", serif`,c.globalAlpha=.8,c.fillText(n,(Si-c.measureText(n).width)/2,905)}if(r!==void 0){let{x:d,y:f}=this.set.places[r]??this.set.end;c.globalAlpha=.75,c.fillRect(d+3,f-this.set.size*.62,6,this.set.size*.8)}o.texture.needsUpdate=!0,this.uniforms.after.value=o.texture,this.uniforms.before.value=a.texture;let h=this.order.context;h.fillStyle="#f8f8f8",h.fillRect(0,0,256,256);let u=256/Si;t.forEach((d,f)=>{let g=this.set.places[f];if(!g)return;let y=p=>`rgb(${Math.round((f+p)/t.length*240)},0,0)`,m=h.createLinearGradient(g.x*u,0,(g.x+g.wide)*u,0);m.addColorStop(0,y(0)),m.addColorStop(1,y(1)),h.fillStyle=m,h.fillRect((g.x-14)*u,(g.y-this.set.size*.85)*u,(g.wide+40)*u,this.set.size*1.22*u)}),this.order.texture.needsUpdate=!0,this.uniforms.change.value=s===void 0?1:0,s!==void 0&&this.uniforms.wiped.value.copy(this.boxOf(s))}boxOf(t){let{x:e,y:n,wide:s=20}=this.set.places[t]??this.set.end;return new Jt(e/Si-.012,1-(n+this.set.size*.3)/Si,(e+s)/Si+.012,1-(n-this.set.size*.72)/Si)}spotOf(t,e=new B){let n=this.boxOf(t);return this.group.localToWorld(e.set(((n.x+n.z)/2-.5)*mn.half*2,mn.low+(n.y+n.w)/2*mn.half*2,Ye*.985))}knotSpot(t=new B){return this.group.localToWorld(t.set(0,Ei,Ye))}lead(t){let e=this.knot.material.uniforms;hh(t).forEach((n,s)=>n.forEach((r,o)=>e.arrows.value[s*11+o].fromArray(r))),e.petals.value=5+t[0]%4}tieAll(t){for(let e of this.strands)Object.assign(e,{at:t,to:t,speed:0})}settle(){this.group.position.copy(this.at),this.group.updateMatrixWorld();let t=this.anchor(new B);for(let e of this.tails)e.points.forEach((n,s)=>(n.copy(t),n.y-=e.long*s/(fr-1),e.last[s].copy(n)))}anchor(t){return this.group.localToWorld(t.set(0,(Ei-.012)*pn(.09,1,this.uniforms.open.value),Ye*.955+.012))}step(t,e){if(!this.isShown||t<=0)return;let n=Le?.35:1,{uniforms:s}=this;this.group.position.set(this.at.x,this.at.y+Math.sin(e*.9+this.beat)*.008*n,this.at.z),this.group.rotation.set(this.tilt.x+Math.sin(e*.62+this.beat)*.016*n,this.turn+Math.sin(e*.41+this.beat*2)*.05*n,this.tilt.y+Math.sin(e*.77+this.beat)*.014*n),this.group.updateMatrixWorld(),s.power.value=this.light*(1+(Math.sin(e*9.1+this.beat)*.018+Math.sin(e*23.7)*.012+Math.sin(e*3.3+2)*.02)*n),s.change.value<1&&(s.change.value=Math.min(1,s.change.value+t/.62));let r=this.knot.material.uniforms,o=0;this.strands.forEach((d,f)=>{d.speed+=((d.to-d.at)*90-d.speed*13)*t,d.at+=d.speed*t,r.tie.value[f]=Ne(d.at,0,1.04),o+=Ne(d.at)/za}),this.tie=s.tied.value=o,r.pulse.value<2&&(r.pulse.value+=t*1.5);let a=this.anchor(new B),c=new B(1,0,0).applyQuaternion(this.group.quaternion),l=t/2,h=Math.exp(-l*2.6),u=new B;this.tails.forEach((d,f)=>{let g=f===0&&this.hold,y=d.long/(fr-1)*(g?Math.max(1,this.hold.distanceTo(a)/d.long):1),m=d.points.at(-1);for(let p=0;p<2;p++){d.points.forEach((b,M)=>{if(M===0)return void b.copy(a).addScaledVector(c,d.side*.3);let[w,R,S]=[b.x-d.last[M].x,b.y-d.last[M].y,b.z-d.last[M].z];d.last[M].copy(b);let v=Math.sin(e*1.3+M*.4+f)*.05*n;b.set(b.x+w*h+v*l*l*9,b.y+R*h-6.9*l*l,b.z+S*h+v*l*l*5)});for(let b=0;b<14;b++){g&&m.copy(this.hold);for(let M=1;M<fr;M++){let[w,R]=[d.points[M-1],d.points[M]],S=u.subVectors(R,w).length()||1e-6,v=(S-y)/S;M===1?R.addScaledVector(u,-v):(w.addScaledVector(u,v*.5),R.addScaledVector(u,-v*.5))}}g&&m.copy(this.hold)}}),this.bead.position.copy(this.tails[0].points.at(-1)),r.sway.value.set(Ne((this.tails[0].points[6].x-a.x)*.8,-.1,.1),0)}};var mr=256,Eh=340,[gr,Th]=[8,6],$d=gr*Th,Ah=Object.assign(document.createElement("canvas"),{width:mr*gr,height:Eh*Th}),cn=Ah.getContext("2d");cn.fillStyle="#000";cn.fillRect(0,0,Ah.width,Ah.height);var Rh=new tr(Ah);Rh.minFilter=Wn;Rh.anisotropy=8;function Gm(i,{cells:t,hand:e,by:n,sig:s}){let[r,o]=[i%gr*mr,Math.floor(i/gr)*Eh];cn.save(),cn.beginPath(),cn.rect(r,o,mr,Eh),cn.clip(),cn.translate(r,o),cn.globalCompositeOperation="source-over",cn.fillStyle="#000",cn.fillRect(0,0,mr,Eh),cn.globalCompositeOperation="lighter",cn.fillStyle="#f00";let a=e==="Plex Mono",c=Xd(cn,t,{hand:e,size:mr,middle:.47,wide:226,high:160,most:a?27:52,spread:a?1.25:.98});Yd(cn,t,c,e),cn.font=n.startsWith("npub")?'11px "Plex Mono"':`17px "${e}", serif`,cn.fillText(n,(mr-cn.measureText(n).width)/2,226),Am(cn,hh(s),mr/2,293,49,["#0b0","#0f0"],1.9),cn.restore(),Rh.needsUpdate=!0}var iw=[Sh(28,14),Sh(12,7)],Hm=260,pr=0,fs,Fs,Ln={uniforms:{...Je,paper:{value:Ha},pages:{value:Rh},wave:{value:-1},from:{value:new B},gone:{value:new Jt(0,0,0,-1)},joy:{value:0},breath:{value:new Jt(0,0,0,-99)}},spots:[]},Vm=`
uniform float wave, joy; uniform vec3 from; uniform vec4 gone, breath;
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
  if (abs(more.w - gone.w) < .5) lit_ = 0.;
  return p;
}
float power(float lit_){
  float ring = time - breath.w; float r = distance(spot.xyz, breath.xyz);
  return lit_ * (.86 + .14 * sin(time * (.7 + fract(more.z) * .9) + more.z * 7.) + joy * .3 + 1.1 * exp(-sq((r - ring * 16.) * .16)) * exp(-ring * .45) * step(0., ring));
}`;function Wm(i,{many:t=1500,seed:e=11}={}){fs&&(_n.remove(fs,Fs),fs.children.forEach(y=>y.geometry.dispose()),Fs.geometry.dispose());let n=ds(e),s=new en(i.fov,i.aspect,.1,1e3);s.position.copy(i.position),s.lookAt(i.target),s.updateMatrixWorld();let r=[],o=[],a=new B;for(let y=0;y<t*9;y++){let m=y/(t*9);if(r.length>t*m+1)continue;let p=m<.012?5.2+n()*4:9*Math.exp(Math.pow(m,.42)*4.1)*(.75+n()*.5),[b,M]=[(n()*2-1)*1.12,(n()*2-1)*1.1];a.set(b,M,.5).unproject(s).sub(s.position).normalize().multiplyScalar(p).add(s.position);let w=m<.2?1:1+n()*.25;if(a.y<.05){if(a.y<-p*.2)continue;a.y=.03}if(a.y>4+p*.62)continue;let R=.5/p;o.every(v=>Math.hypot((v.x-b)*i.aspect,v.y-M)>(v.wide+R)*(p<30?3.6:1.5)||Math.min(v.far,p)>60)&&(p>16&&Math.sin(b*2.9+Math.sin(M*2.6+.6)*1.5+.9)*.5+.5<n()*.92||p<24&&Math.abs(b)<Math.max(.3/i.aspect,.16)&&M>-.8&&M<.16||p<18&&Math.abs(b)<.5&&M>-1.02&&M<-.62||(o.push({x:b,y:M,wide:R,far:p}),r.push({at:a.clone(),size:w,far:p})))}pr=r.length;let[c,l]=[new Float32Array(pr*4),new Float32Array(pr*4)],h=Array.from({length:$d},(y,m)=>m);r.forEach((y,m)=>{m%$d===0&&h.sort(()=>n()-.5);let p=Math.atan2(s.position.x-y.at.x,s.position.z-y.at.z);Object.assign(y,{voice:h[m%$d],turn:p+(n()-.5)*(y.far<14?.5:1.3),beat:n()*40}),c.set([y.at.x,y.at.y,y.at.z,y.size],m*4),l.set([y.voice,y.turn,y.beat,m],m*4)}),Ln.spots=r;let[u,d]=[new ei(c,4),new ei(l,4)],f=new be({side:sn,uniforms:Ln.uniforms,vertexShader:`attribute vec2 place; varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform float time;
float sq(float x){ return x * x; }
${Vm}
void main(){
  float lit_; vec3 p = drift(lit_);
  local_ = position; place_ = place;
  float a = more.y + sin(time * .17 + more.z) * .16, c = cos(a), s = sin(a);
  float tip = sin(time * .5 + more.z) * .04;
  mat3 m = mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(cos(tip), sin(tip), 0., -sin(tip), cos(tip), 0., 0., 0., 1.);
  float seen = smoothstep(.0, .05, lit_) * (abs(more.w - gone.w) < .5 ? 0. : 1.);
  at_ = p + m * position * spot.w * seen; n_ = m * normal;
  it_ = vec4(more.x, power(lit_), distance(p, cameraPosition), more.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 local_, at_, n_; varying vec2 place_; varying vec4 it_; uniform sampler2D paper, pages;
${yn}
${qd}
void main(){
  ${Yn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); bool isIn = !gl_FrontFacing; if (isIn) n = -n;
  vec3 fibre = texture2D(paper, mix(place_, local_.xz, smoothstep(.7, .84, local_.y)) * 1.15 + it_.w).rgb;
  float edge = rim(n, v, 1.6);
  vec3 c = glow(local_, it_.y) * clamp(.30 + 1.25 * fibre.r - .5 * fibre.g, .1, 1.5) * mix(1., .55, edge) * (isIn ? 1.9 : 1.);
  if (abs(local_.z) > .18 && !isIn) {
    vec2 page = vec2(local_.x * sign(local_.z) / ${(mn.half*2).toFixed(3)} + .5, clamp((local_.y - .10) / .76, 0., 1.));
    float which = floor(it_.x + .5); vec2 cell = vec2(mod(which, ${gr}.), ${Th-1}. - floor((which + .5) / ${gr}.));
    vec4 t = texture2D(pages, (cell + clamp(page, .01, .99)) / vec2(${gr}., ${Th}.));
    float o = length(vec2(local_.x, local_.y - ${Ei.toFixed(3)})) / .128;
    c *= exp(-smoothstep(1.03, .93, o) * vec3(4.2, 2.8, 1.1) * .95);
    c *= exp(-t.r * vec3(3.4, 5., 6.4));
    c = mix(c, vec3(1.05,.60,.16) * (.25 + it_.y * .55), min(t.g * 1.25, 1.) * step(o, 1.1));
  }
  c += mix(vec3(.72,.70,.66), vec3(.6,.52,.42), fibre.g * .6) * lit(at_, n) * .45;
  c += edge * skyAt(reflect(-v, n)) * .14;
  gl_FragColor = vec4(c, 1.);
}`});fs=new Ge,iw.forEach((y,m)=>{let[p,b]=m?[Math.min(Hm,pr),pr]:[0,Math.min(Hm,pr)],M=new rs;M.setIndex(y.index);for(let R of["position","normal","place"])M.setAttribute(R,y.attributes[R]);M.setAttribute("spot",new ei(c.subarray(p*4,b*4),4)),M.setAttribute("more",new ei(l.subarray(p*4,b*4),4)),M.instanceCount=b-p;let w=new se(M,f);w.frustumCulled=!1,fs.add(w)});let g=new rs;g.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("spot",u),g.setAttribute("more",d),g.instanceCount=pr,Fs=new se(g,new be({transparent:!0,depthWrite:!1,blending:fl,blendSrc:ma,blendDst:ma,uniforms:{...Ln.uniforms,size:{value:new xt}},vertexShader:`uniform float time, isUnder; uniform vec2 size; varying vec2 on_; varying float power_; varying vec3 at_;
float sq(float x){ return x * x; }
${Vm}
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
}`})),Fs.frustumCulled=!1,Fs.renderOrder=5,_n.add(fs,Fs),fs.visible=Fs.visible=!1}function Zd(i){fs&&(fs.visible=Fs.visible=i)}function go(i,t,e=new B){let{at:n,beat:s,size:r}=Ln.spots[i],o=Math.min(r,1);return e.set(n.x+Math.sin(t*.13+s)*.5*o,n.y+Math.sin(t*.21+s*1.7)*.22*o,n.z+Math.cos(t*.11+s*2.3)*.5*o)}var mo=new B;function Kd(i,t,e,n,s,r=26){let o;return Ln.spots.forEach((a,c)=>{if(c===Ln.uniforms.gone.value.w)return;go(c,e,mo).y+=.45;let l=mo.distanceTo(We.position);if(mo.project(We),mo.z>1)return;let[h,u]=[(mo.x+1)/2*n,(1-mo.y)/2*s],d=.5/l*We.projectionMatrix.elements[5]*(s/2),f=Math.hypot(Math.max(0,Math.abs(h-i)-d*.7),Math.max(0,Math.abs(u-t)-d));if(f>r)return;let g=l+f*3;(!o||g<o.cost)&&(o={i:c,cost:g,far:l})}),o}var Xm={en:{title:"Say Something",say:"Say something.",tie:"Now pull the thread tight.",yours:"Only your key ties this knot.",other:"Now be somebody else. Change one letter.",open:"The knot won't hold.",harder:"Tie it again. Pull harder.",tries:({count:i})=>i===1?"Another key. It doesn't fit.":`${i.toLocaleString("en")} other keys. Not one of them fits.`,restore:"Put the letter back.",self:"You just tried to forge yourself.",anew:"You can always say something new. What is said, nobody can bend.",catch:"Catch one.",name:"People call this Nostr.",account:"No account. Only your word and your key.",truth:["Your sentence got a real fingerprint and a real signature, made on your device with the same mathematics Nostr uses (NIP-01 and BIP-340). Nothing was sent, and the key is gone when you close this.","The knot is drawn from the 64 bytes of that signature. The signature covers every single character: one more or less, and it no longer fits. The knot opened because the real check said no.","The people in the bay are invented and share 48 sentences among them. Each of those was really signed here, with a key of its own.","A few hundred wrong keys prove nothing. It is their number that protects you: there are about as many as a 1 with 77 zeros.","One honest limit: a signature tells you which key has spoken. It does not tell you which person, and not whether it is true. And what is once out in the world, you can only ask to have deleted."],sentences:[["I love you.",5,"ed"],["I am not afraid.",7,"w"],["Come home, the soup is hot.",17,"a"],["You can stay.",6,"n't"],["I forgive you.",6,"a"]],own:"In your own words",field:"Write your own sentence on the lantern",done:"Done",choose:"Choose a sentence",thread:"Pull the thread tight",letters:({letter:i,place:t,all:e,isChanged:n})=>`Letter ${t} of ${e}: ${i}. ${n?"Changed. Enter puts it back.":"Enter changes it, or type another one."} Arrows move on.`,catching:"Catch a lantern",letGo:"Let it fly",holds:({text:i,by:t})=>`${i} Signed by ${t}. The knot holds.`,broken:({text:i})=>`${i} The knot is open. These words were not signed.`},de:{title:"Sag etwas",say:"Sag etwas.",tie:"Jetzt zieh den Faden fest.",yours:"Diesen Knoten kn\xFCpft nur dein Schl\xFCssel.",other:"Jetzt sei mal jemand anderes. \xC4ndere einen Buchstaben.",open:"Der Knoten h\xE4lt nicht.",harder:"Kn\xFCpf ihn wieder zu. Zieh fester.",tries:({count:i})=>i===1?"Ein fremder Schl\xFCssel. Er passt nicht.":`${i.toLocaleString("de")} fremde Schl\xFCssel. Keiner passt.`,restore:"Mach den Buchstaben wieder richtig.",self:"Du wolltest dich gerade selbst f\xE4lschen.",anew:"Etwas Neues sagen kannst du immer. Gesagtes verbiegen kann niemand.",catch:"Fang dir eine.",name:"Das nennt man Nostr.",account:"Kein Konto. Nur dein Wort und dein Schl\xFCssel.",truth:["Dein Satz hat einen echten Fingerabdruck und eine echte Unterschrift bekommen, auf deinem Ger\xE4t und mit derselben Mathematik wie bei Nostr (NIP-01 und BIP-340). Verschickt wurde nichts, und der Schl\xFCssel ist weg, sobald du das hier schlie\xDFt.","Der Knoten ist aus den 64 Bytes dieser Unterschrift gezeichnet. Sie gilt f\xFCr jedes einzelne Zeichen: eins mehr oder weniger, und sie passt nicht mehr. Aufgegangen ist er, weil die echte Pr\xFCfung Nein gesagt hat.","Die Leute in der Bucht sind erfunden und teilen sich 48 S\xE4tze. Jeder davon ist hier wirklich unterschrieben worden, mit einem eigenen Schl\xFCssel.","Ein paar hundert falsche Schl\xFCssel beweisen nichts. Dich sch\xFCtzt, wie viele es gibt: etwa eine 1 mit 77 Nullen.","Und ehrlich: Eine Unterschrift sagt dir, welcher Schl\xFCssel gesprochen hat. Sie sagt dir nicht, welcher Mensch, und auch nicht, ob es stimmt. Und was einmal drau\xDFen ist, holst du nicht mehr zur\xFCck. Du kannst nur bitten, dass es gel\xF6scht wird."],sentences:[["Ich liebe dich.",7,"bt"],["Ich habe keine Angst.",9,"m"],["Komm heim, die Suppe ist warm.",15,"P"],["Du fehlst mir.",10,"d"],["Wir sehen uns am Meer.",5,"a"]],own:"Mit deinen Worten",field:"Schreib deinen eigenen Satz auf die Laterne",done:"Fertig",choose:"Such dir einen Satz aus",thread:"Den Faden festziehen",letters:({letter:i,place:t,all:e,isChanged:n})=>`Buchstabe ${t} von ${e}: ${i}. ${n?"Ge\xE4ndert. Enter macht ihn wieder richtig.":"Enter \xE4ndert ihn, oder tipp einen anderen."} Pfeiltasten gehen weiter.`,catching:"Eine Laterne fangen",letGo:"Wieder fliegen lassen",holds:({text:i,by:t})=>`${i} Unterschrieben von ${t}. Der Knoten h\xE4lt.`,broken:({text:i})=>`${i} Der Knoten ist offen. Diese Worte hat niemand unterschrieben.`}},rw=[["Nora Lind","Shadows"],["Elif Ayd\u0131n","Handlee"],["Tom\xE1s Rivera","Grace"],["Amara Diallo","Sedgwick"],["Jonas Weidt","Nothing"],["Ida Holm","Aurore"],["Yuki Tanabe","Kurenaido"],["Plumb","Plex Mono"]],qm=["Marck","Mansalva","Cedarville","Shadows","Kurenaido","Handlee","Nothing"],Ym=["Marck","Aurore","Nothing","Shadows","Handlee","Grace","Sedgwick","Kurenaido","Mansalva","Cedarville","Plex Mono"],ow={en:`Eleven years I have been drawing this bridge.|Measure twice. Then ask somebody.|I still have the first sketch.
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
Wer kann auch nicht schlafen?|Dein Lied hat mich durch den Winter gebracht.|Graue Katze gefunden.|Ich zeig dir, wie man Gitarre spielt.|Endlich Regen.|Erste Nachricht. Hallo, Welt.`},$m=i=>ow[i].split(/[|\n]/).map((t,e)=>{let[n,s]=rw[Math.floor(e/3)]??[];return{text:t,by:n,hand:s??qm[e%qm.length]}});function Jd(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function xo(i,t=""){if(!Number.isSafeInteger(i)||i<0){let e=t&&`"${t}" `;throw new Error(`${e}expected integer >= 0, got ${i}`)}}function je(i,t,e=""){let n=Jd(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function jd(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function Km(i,t){je(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function Va(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function Ch(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ti(i,t){return i<<32-t|i>>>t}var Jm=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",aw=Array.from({length:256},(i,t)=>t.toString(16).padStart(2,"0"));function ui(i){if(je(i),Jm)return i.toHex();let t="";for(let e=0;e<i.length;e++)t+=aw[i[e]];return t}var ps={_0:48,_9:57,A:65,F:70,a:97,f:102};function Zm(i){if(i>=ps._0&&i<=ps._9)return i-ps._0;if(i>=ps.A&&i<=ps.F)return i-(ps.A-10);if(i>=ps.a&&i<=ps.f)return i-(ps.a-10)}function ln(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(Jm)return Uint8Array.fromHex(i);let t=i.length,e=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(e);for(let s=0,r=0;s<e;s++,r+=2){let o=Zm(i.charCodeAt(r)),a=Zm(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function jm(i){if(typeof i!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(i))}function Bs(...i){let t=0;for(let n=0;n<i.length;n++){let s=i[n];je(s),t+=s.length}let e=new Uint8Array(t);for(let n=0,s=0;n<i.length;n++){let r=i[n];e.set(r,s),s+=r.length}return e}function Qm(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}function Ga(i=32){let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return t.getRandomValues(new Uint8Array(i))}var tg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function eg(i,t,e){return i&t^~i&e}function ng(i,t,e){return i&t^i&e^t&e}var Ih=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Ch(this.buffer)}update(t){jd(this),je(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=Ch(t);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){jd(this),Km(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,Va(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)e[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Ch(t),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},ms=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var cw=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Os=new Uint32Array(64),Qd=class extends Ih{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[t,e,n,s,r,o,a,c]}set(t,e,n,s,r,o,a,c){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(t,e){for(let u=0;u<16;u++,e+=4)Os[u]=t.getUint32(e,!1);for(let u=16;u<64;u++){let d=Os[u-15],f=Os[u-2],g=Ti(d,7)^Ti(d,18)^d>>>3,y=Ti(f,17)^Ti(f,19)^f>>>10;Os[u]=y+Os[u-7]+g+Os[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let d=Ti(a,6)^Ti(a,11)^Ti(a,25),f=h+d+eg(a,c,l)+cw[u]+Os[u]|0,y=(Ti(n,2)^Ti(n,13)^Ti(n,22))+ng(n,s,r)|0;h=l,l=c,c=a,a=o+f|0,o=r,r=s,s=n,n=f+y|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){Va(Os)}destroy(){this.set(0,0,0,0,0,0,0,0),Va(this.buffer)}},tf=class extends Qd{A=ms[0]|0;B=ms[1]|0;C=ms[2]|0;D=ms[3]|0;E=ms[4]|0;F=ms[5]|0;G=ms[6]|0;H=ms[7]|0;constructor(){super(32)}};var Wa=Qm(()=>new tf,tg(1));var nf=BigInt(0),ef=BigInt(1);function sf(i,t=""){if(typeof i!="boolean"){let e=t&&`"${t}" `;throw new Error(e+"expected boolean, got type="+typeof i)}return i}function lw(i){if(typeof i=="bigint"){if(!uw(i))throw new Error("positive bigint expected, got "+i)}else xo(i);return i}function ig(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?nf:BigInt("0x"+i)}function vo(i){return ig(ui(i))}function rf(i){return ig(ui(hw(je(i)).reverse()))}function Lh(i,t){xo(t),i=lw(i);let e=ln(i.toString(16).padStart(t*2,"0"));if(e.length!==t)throw new Error("number too large");return e}function of(i,t){return Lh(i,t).reverse()}function hw(i){return Uint8Array.from(i)}function sg(i){return Uint8Array.from(i,(t,e)=>{let n=t.charCodeAt(0);if(t.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[e]}" with code ${n} at position ${e}`);return n})}var uw=i=>typeof i=="bigint"&&nf<=i;function af(i){let t;for(t=0;i>nf;i>>=ef,t+=1);return t}var Ph=i=>(ef<<BigInt(i))-ef;function Dh(i,t={},e={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(t,!1),s(e,!0)}function cf(i){let t=new WeakMap;return(e,...n)=>{let s=t.get(e);if(s!==void 0)return s;let r=i(e,...n);return t.set(e,r),r}}var kn=BigInt(0),Pn=BigInt(1),xr=BigInt(2),ag=BigInt(3),cg=BigInt(4),lg=BigInt(5),dw=BigInt(7),hg=BigInt(8),fw=BigInt(9),ug=BigInt(16);function Ai(i,t){let e=i%t;return e>=kn?e:t+e}function oi(i,t,e){let n=i;for(;t-- >kn;)n*=n,n%=e;return n}function rg(i,t){if(i===kn)throw new Error("invert: expected non-zero number");if(t<=kn)throw new Error("invert: expected positive modulus, got "+t);let e=Ai(i,t),n=t,s=kn,r=Pn,o=Pn,a=kn;for(;e!==kn;){let l=n/e,h=n%e,u=s-o*l,d=r-a*l;n=e,e=h,s=o,r=a,o=u,a=d}if(n!==Pn)throw new Error("invert: does not exist");return Ai(s,t)}function hf(i,t,e){if(!i.eql(i.sqr(t),e))throw new Error("Cannot find square root")}function dg(i,t){let e=(i.ORDER+Pn)/cg,n=i.pow(t,e);return hf(i,n,t),n}function pw(i,t){let e=(i.ORDER-lg)/hg,n=i.mul(t,xr),s=i.pow(n,e),r=i.mul(t,s),o=i.mul(i.mul(r,xr),s),a=i.mul(r,i.sub(o,i.ONE));return hf(i,a,t),a}function mw(i){let t=_o(i),e=fg(i),n=e(t,t.neg(t.ONE)),s=e(t,n),r=e(t,t.neg(n)),o=(i+dw)/ug;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),d=a.mul(l,r),f=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,f),h=a.cmov(d,u,g);let y=a.eql(a.sqr(h),c),m=a.cmov(l,h,y);return hf(a,m,c),m}}function fg(i){if(i<ag)throw new Error("sqrt is not defined for small field");let t=i-Pn,e=0;for(;t%xr===kn;)t/=xr,e++;let n=xr,s=_o(i);for(;og(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(e===1)return dg;let r=s.pow(n,t),o=(t+Pn)/xr;return function(c,l){if(c.is0(l))return l;if(og(c,l)!==1)throw new Error("Cannot find square root");let h=e,u=c.mul(c.ONE,r),d=c.pow(l,t),f=c.pow(l,o);for(;!c.eql(d,c.ONE);){if(c.is0(d))return c.ZERO;let g=1,y=c.sqr(d);for(;!c.eql(y,c.ONE);)if(g++,y=c.sqr(y),g===h)throw new Error("Cannot find square root");let m=Pn<<BigInt(h-g-1),p=c.pow(u,m);h=g,u=c.sqr(p),d=c.mul(d,u),f=c.mul(f,p)}return f}}function gw(i){return i%cg===ag?dg:i%hg===lg?pw:i%ug===fw?mw(i):fg(i)}var xw=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function pg(i){let t={ORDER:"bigint",BYTES:"number",BITS:"number"},e=xw.reduce((n,s)=>(n[s]="function",n),t);return Dh(i,e),i}function vw(i,t,e){if(e<kn)throw new Error("invalid exponent, negatives unsupported");if(e===kn)return i.ONE;if(e===Pn)return t;let n=i.ONE,s=t;for(;e>kn;)e&Pn&&(n=i.mul(n,s)),s=i.sqr(s),e>>=Pn;return n}function uf(i,t,e=!1){let n=new Array(t.length).fill(e?i.ZERO:void 0),s=t.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return t.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function og(i,t){let e=(i.ORDER-Pn)/xr,n=i.pow(t,e),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function _w(i,t){t!==void 0&&xo(t);let e=t!==void 0?t:i.toString(2).length,n=Math.ceil(e/8);return{nBitLength:e,nByteLength:n}}var lf=class{ORDER;BITS;BYTES;isLE;ZERO=kn;ONE=Pn;_lengths;_sqrt;_mod;constructor(t,e={}){if(t<=kn)throw new Error("invalid field: expected ORDER > 0, got "+t);let n;this.isLE=!1,e!=null&&typeof e=="object"&&(typeof e.BITS=="number"&&(n=e.BITS),typeof e.sqrt=="function"&&(this.sqrt=e.sqrt),typeof e.isLE=="boolean"&&(this.isLE=e.isLE),e.allowedLengths&&(this._lengths=e.allowedLengths?.slice()),typeof e.modFromBytes=="boolean"&&(this._mod=e.modFromBytes));let{nBitLength:s,nByteLength:r}=_w(t,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(t){return Ai(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof t);return kn<=t&&t<this.ORDER}is0(t){return t===kn}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&Pn)===Pn}neg(t){return Ai(-t,this.ORDER)}eql(t,e){return t===e}sqr(t){return Ai(t*t,this.ORDER)}add(t,e){return Ai(t+e,this.ORDER)}sub(t,e){return Ai(t-e,this.ORDER)}mul(t,e){return Ai(t*e,this.ORDER)}pow(t,e){return vw(this,t,e)}div(t,e){return Ai(t*rg(e,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,e){return t+e}subN(t,e){return t-e}mulN(t,e){return t*e}inv(t){return rg(t,this.ORDER)}sqrt(t){return this._sqrt||(this._sqrt=gw(this.ORDER)),this._sqrt(this,t)}toBytes(t){return this.isLE?of(t,this.BYTES):Lh(t,this.BYTES)}fromBytes(t,e=!1){je(t);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(t.length)||t.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let l=new Uint8Array(s);l.set(t,r?0:l.length-t.length),t=l}if(t.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+t.length);let c=r?rf(t):vo(t);if(a&&(c=Ai(c,o)),!e&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(t){return uf(this,t)}cmov(t,e,n){return n?e:t}};function _o(i,t={}){return new lf(i,t)}function mg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let t=i.toString(2).length;return Math.ceil(t/8)}function yw(i){let t=mg(i);return t+Math.ceil(t/2)}function gg(i,t,e=!1){je(i);let n=i.length,s=mg(t),r=yw(t);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=e?rf(i):vo(i),a=Ai(o,t-Pn)+Pn;return e?of(a,s):Lh(a,s)}var yo=BigInt(0),vr=BigInt(1);function qa(i,t){let e=t.negate();return i?e:t}function mf(i,t){let e=uf(i.Fp,t.map(n=>n.Z));return t.map((n,s)=>i.fromAffine(n.toAffine(e[s])))}function yg(i,t){if(!Number.isSafeInteger(i)||i<=0||i>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+i)}function df(i,t){yg(i,t);let e=Math.ceil(t/i)+1,n=2**(i-1),s=2**i,r=Ph(i),o=BigInt(i);return{windows:e,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function xg(i,t,e){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=e,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=vr);let l=t*n,h=l+Math.abs(a)-1,u=a===0,d=a<0,f=t%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:d,isNegF:f,offsetF:l}}var ff=new WeakMap,bg=new WeakMap;function pf(i){return bg.get(i)||1}function vg(i){if(i!==yo)throw new Error("invalid wNAF")}var Nh=class{BASE;ZERO;Fn;bits;constructor(t,e){this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=e}_unsafeLadder(t,e,n=this.ZERO){let s=t;for(;e>yo;)e&vr&&(n=n.add(s)),s=s.double(),e>>=vr;return n}precomputeWindow(t,e){let{windows:n,windowSize:s}=df(e,this.bits),r=[],o=t,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(t,e,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=df(t,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:d,offsetF:f}=xg(n,a,o);n=c,h?r=r.add(qa(d,e[f])):s=s.add(qa(u,e[l]))}return vg(n),{p:s,f:r}}wNAFUnsafe(t,e,n,s=this.ZERO){let r=df(t,this.bits);for(let o=0;o<r.windows&&n!==yo;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=xg(n,o,r);if(n=a,!l){let u=e[c];s=s.add(h?u.negate():u)}}return vg(n),s}getPrecomputes(t,e,n){let s=ff.get(e);return s||(s=this.precomputeWindow(e,t),t!==1&&(typeof n=="function"&&(s=n(s)),ff.set(e,s))),s}cached(t,e,n){let s=pf(t);return this.wNAF(s,this.getPrecomputes(s,t,n),e)}unsafe(t,e,n,s){let r=pf(t);return r===1?this._unsafeLadder(t,e,s):this.wNAFUnsafe(r,this.getPrecomputes(r,t,n),e,s)}createCache(t,e){yg(e,this.bits),bg.set(t,e),ff.delete(t)}hasCache(t){return pf(t)!==1}};function Mg(i,t,e,n){let s=t,r=i.ZERO,o=i.ZERO;for(;e>yo||n>yo;)e&vr&&(r=r.add(s)),n&vr&&(o=o.add(s)),s=s.double(),e>>=vr,n>>=vr;return{p1:r,p2:o}}function _g(i,t,e){if(t){if(t.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return pg(t),t}else return _o(i,{isLE:e})}function wg(i,t,e={},n){if(n===void 0&&(n=i==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=t[c];if(!(typeof l=="bigint"&&l>yo))throw new Error(`CURVE.${c} must be positive bigint`)}let s=_g(t.p,e.Fp,n),r=_g(t.n,e.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(t[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:s,Fn:r}}function gf(i,t){return function(n){let s=i(n);return{secretKey:s,publicKey:t(s)}}}var Sg=(i,t)=>(i+(i>=0?t:-t)/Mw)/t;function bw(i,t,e){let[[n,s],[r,o]]=t,a=Sg(o*i,e),c=Sg(-s*i,e),l=i-a*n-c*r,h=-a*s-c*o,u=l<Xa,d=h<Xa;u&&(l=-l),d&&(h=-h);let f=Ph(Math.ceil(af(e)/2))+Fh;if(l<Xa||l>=f||h<Xa||h>=f)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:d,k2:h}}var Xa=BigInt(0),Fh=BigInt(1),Mw=BigInt(2),Uh=BigInt(3),ww=BigInt(4);function Eg(i,t={}){let e=wg("weierstrass",i,t),{Fp:n,Fn:s}=e,r=e.CURVE,{h:o,n:a}=r;Dh(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=t;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Ew(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(V,C,D){let{x:O,y:K}=C.toAffine(),W=n.toBytes(O);if(sf(D,"isCompressed"),D){h();let k=!n.isOdd(K);return Bs(Sw(k),W)}else return Bs(Uint8Array.of(4),W,n.toBytes(K))}function d(V){je(V,void 0,"Point");let{publicKey:C,publicKeyUncompressed:D}=l,O=V.length,K=V[0],W=V.subarray(1);if(O===C&&(K===2||K===3)){let k=n.fromBytes(W);if(!n.isValid(k))throw new Error("bad point: is not on curve, wrong x");let G=y(k),Z;try{Z=n.sqrt(G)}catch(Dt){let tt=Dt instanceof Error?": "+Dt.message:"";throw new Error("bad point: is not on curve, sqrt error"+tt)}h();let at=n.isOdd(Z);return(K&1)===1!==at&&(Z=n.neg(Z)),{x:k,y:Z}}else if(O===D&&K===4){let k=n.BYTES,G=n.fromBytes(W.subarray(0,k)),Z=n.fromBytes(W.subarray(k,k*2));if(!m(G,Z))throw new Error("bad point: is not on curve");return{x:G,y:Z}}else throw new Error(`bad point: got length ${O}, expected compressed=${C} or uncompressed=${D}`)}let f=t.toBytes||u,g=t.fromBytes||d;function y(V){let C=n.sqr(V),D=n.mul(C,V);return n.add(n.add(D,n.mul(V,r.a)),r.b)}function m(V,C){let D=n.sqr(C),O=y(V);return n.eql(D,O)}if(!m(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let p=n.mul(n.pow(r.a,Uh),ww),b=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(p,b)))throw new Error("bad curve params: a or b");function M(V,C,D=!1){if(!n.isValid(C)||D&&n.is0(C))throw new Error(`bad point coordinate ${V}`);return C}function w(V){if(!(V instanceof P))throw new Error("Weierstrass Point expected")}function R(V){if(!c||!c.basises)throw new Error("no endo");return bw(V,c.basises,s.ORDER)}let S=cf((V,C)=>{let{X:D,Y:O,Z:K}=V;if(n.eql(K,n.ONE))return{x:D,y:O};let W=V.is0();C==null&&(C=W?n.ONE:n.inv(K));let k=n.mul(D,C),G=n.mul(O,C),Z=n.mul(K,C);if(W)return{x:n.ZERO,y:n.ZERO};if(!n.eql(Z,n.ONE))throw new Error("invZ was invalid");return{x:k,y:G}}),v=cf(V=>{if(V.is0()){if(t.allowInfinityPoint&&!n.is0(V.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:D}=V.toAffine();if(!n.isValid(C)||!n.isValid(D))throw new Error("bad point: x or y not field elements");if(!m(C,D))throw new Error("bad point: equation left != right");if(!V.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function E(V,C,D,O,K){return D=new P(n.mul(D.X,V),D.Y,D.Z),C=qa(O,C),D=qa(K,D),C.add(D)}class P{static BASE=new P(r.Gx,r.Gy,n.ONE);static ZERO=new P(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,D,O){this.X=M("x",C),this.Y=M("y",D,!0),this.Z=M("z",O),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:D,y:O}=C||{};if(!C||!n.isValid(D)||!n.isValid(O))throw new Error("invalid affine point");if(C instanceof P)throw new Error("projective point not allowed");return n.is0(D)&&n.is0(O)?P.ZERO:new P(D,O,n.ONE)}static fromBytes(C){let D=P.fromAffine(g(je(C,void 0,"point")));return D.assertValidity(),D}static fromHex(C){return P.fromBytes(ln(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,D=!0){return z.createCache(this,C),D||this.multiply(Uh),this}assertValidity(){v(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){w(C);let{X:D,Y:O,Z:K}=this,{X:W,Y:k,Z:G}=C,Z=n.eql(n.mul(D,G),n.mul(W,K)),at=n.eql(n.mul(O,G),n.mul(k,K));return Z&&at}negate(){return new P(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:D}=r,O=n.mul(D,Uh),{X:K,Y:W,Z:k}=this,G=n.ZERO,Z=n.ZERO,at=n.ZERO,dt=n.mul(K,K),Dt=n.mul(W,W),tt=n.mul(k,k),ht=n.mul(K,W);return ht=n.add(ht,ht),at=n.mul(K,k),at=n.add(at,at),G=n.mul(C,at),Z=n.mul(O,tt),Z=n.add(G,Z),G=n.sub(Dt,Z),Z=n.add(Dt,Z),Z=n.mul(G,Z),G=n.mul(ht,G),at=n.mul(O,at),tt=n.mul(C,tt),ht=n.sub(dt,tt),ht=n.mul(C,ht),ht=n.add(ht,at),at=n.add(dt,dt),dt=n.add(at,dt),dt=n.add(dt,tt),dt=n.mul(dt,ht),Z=n.add(Z,dt),tt=n.mul(W,k),tt=n.add(tt,tt),dt=n.mul(tt,ht),G=n.sub(G,dt),at=n.mul(tt,Dt),at=n.add(at,at),at=n.add(at,at),new P(G,Z,at)}add(C){w(C);let{X:D,Y:O,Z:K}=this,{X:W,Y:k,Z:G}=C,Z=n.ZERO,at=n.ZERO,dt=n.ZERO,Dt=r.a,tt=n.mul(r.b,Uh),ht=n.mul(D,W),_t=n.mul(O,k),Ct=n.mul(K,G),Mt=n.add(D,O),It=n.add(W,k);Mt=n.mul(Mt,It),It=n.add(ht,_t),Mt=n.sub(Mt,It),It=n.add(D,K);let ge=n.add(W,G);return It=n.mul(It,ge),ge=n.add(ht,Ct),It=n.sub(It,ge),ge=n.add(O,K),Z=n.add(k,G),ge=n.mul(ge,Z),Z=n.add(_t,Ct),ge=n.sub(ge,Z),dt=n.mul(Dt,It),Z=n.mul(tt,Ct),dt=n.add(Z,dt),Z=n.sub(_t,dt),dt=n.add(_t,dt),at=n.mul(Z,dt),_t=n.add(ht,ht),_t=n.add(_t,ht),Ct=n.mul(Dt,Ct),It=n.mul(tt,It),_t=n.add(_t,Ct),Ct=n.sub(ht,Ct),Ct=n.mul(Dt,Ct),It=n.add(It,Ct),ht=n.mul(_t,It),at=n.add(at,ht),ht=n.mul(ge,It),Z=n.mul(Mt,Z),Z=n.sub(Z,ht),ht=n.mul(Mt,_t),dt=n.mul(ge,dt),dt=n.add(dt,ht),new P(Z,at,dt)}subtract(C){return this.add(C.negate())}is0(){return this.equals(P.ZERO)}multiply(C){let{endo:D}=t;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let O,K,W=k=>z.cached(this,k,G=>mf(P,G));if(D){let{k1neg:k,k1:G,k2neg:Z,k2:at}=R(C),{p:dt,f:Dt}=W(G),{p:tt,f:ht}=W(at);K=Dt.add(ht),O=E(D.beta,dt,tt,k,Z)}else{let{p:k,f:G}=W(C);O=k,K=G}return mf(P,[O,K])[0]}multiplyUnsafe(C){let{endo:D}=t,O=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===Xa||O.is0())return P.ZERO;if(C===Fh)return O;if(z.hasCache(this))return this.multiply(C);if(D){let{k1neg:K,k1:W,k2neg:k,k2:G}=R(C),{p1:Z,p2:at}=Mg(P,O,W,G);return E(D.beta,Z,at,K,k)}else return z.unsafe(O,C)}toAffine(C){return S(this,C)}isTorsionFree(){let{isTorsionFree:C}=t;return o===Fh?!0:C?C(P,this):z.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=t;return o===Fh?this:C?C(P,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return sf(C,"isCompressed"),this.assertValidity(),f(P,this,C)}toHex(C=!0){return ui(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let F=s.BITS,z=new Nh(P,t.endo?Math.ceil(F/2):F);return P.BASE.precompute(8),P}function Sw(i){return Uint8Array.of(i?2:3)}function Ew(i,t){return{secretKey:t.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}var zh={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},Tw={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},Aw=BigInt(0),xf=BigInt(2);function Rw(i){let t=zh.p,e=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%t,h=l*l*i%t,u=oi(h,e,t)*h%t,d=oi(u,e,t)*h%t,f=oi(d,xf,t)*l%t,g=oi(f,s,t)*f%t,y=oi(g,r,t)*g%t,m=oi(y,a,t)*y%t,p=oi(m,c,t)*m%t,b=oi(p,a,t)*y%t,M=oi(b,e,t)*h%t,w=oi(M,o,t)*g%t,R=oi(w,n,t)*l%t,S=oi(R,xf,t);if(!Bh.eql(Bh.sqr(S),i))throw new Error("Cannot find square root");return S}var Bh=_o(zh.p,{sqrt:Rw}),bo=Eg(zh,{Fp:Bh,endo:Tw});var Tg={};function Oh(i,...t){let e=Tg[i];if(e===void 0){let n=Wa(sg(i));e=Bs(n,n),Tg[i]=e}return Wa(Bs(e,...t))}var _f=i=>i.toBytes(!0).slice(1),yf=i=>i%xf===Aw;function vf(i){let{Fn:t,BASE:e}=bo,n=t.fromBytes(i),s=e.multiply(n);return{scalar:yf(s.y)?n:t.neg(n),bytes:_f(s)}}function Rg(i){let t=Bh;if(!t.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let e=t.create(i*i),n=t.create(e*i+BigInt(7)),s=t.sqrt(n);yf(s)||(s=t.neg(s));let r=bo.fromAffine({x:i,y:s});return r.assertValidity(),r}var Ya=vo;function Cg(...i){return bo.Fn.create(Ya(Oh("BIP0340/challenge",...i)))}function Ag(i){return vf(i).bytes}function Cw(i,t,e=Ga(32)){let{Fn:n}=bo,s=je(i,void 0,"message"),{bytes:r,scalar:o}=vf(t),a=je(e,32,"auxRand"),c=n.toBytes(o^Ya(Oh("BIP0340/aux",a))),l=Oh("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=vf(l),d=Cg(h,r,s),f=new Uint8Array(64);if(f.set(h,0),f.set(n.toBytes(n.create(u+d*o)),32),!Ig(f,s,r))throw new Error("sign: Invalid signature produced");return f}function Ig(i,t,e){let{Fp:n,Fn:s,BASE:r}=bo,o=je(i,64,"signature"),a=je(t,void 0,"message"),c=je(e,32,"publicKey");try{let l=Rg(Ya(c)),h=Ya(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=Ya(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let d=Cg(s.toBytes(h),_f(l),a),f=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(d))),{x:g,y}=f.toAffine();return!(f.is0()||!yf(y)||g!==h)}catch{return!1}}var zs=(()=>{let e=(n=Ga(48))=>gg(n,zh.n);return{keygen:gf(e,Ag),getPublicKey:Ag,sign:Cw,verify:Ig,Point:bo,utils:{randomSecretKey:e,taggedHash:Oh,lift_x:Rg,pointToBytes:_f},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();function bf(){let i=zs.utils.randomSecretKey();return{secret:i,pubkey:ui(zs.getPublicKey(i))}}var Mf=({pubkey:i,created_at:t,kind:e,tags:n,content:s})=>ui(Wa(jm(JSON.stringify([0,i,t,e,n,s]))));function wf(i,t){let e={pubkey:i.pubkey,created_at:Math.floor(Date.now()/1e3),kind:1,tags:[],content:t},n=Mf(e);return{...e,id:n,sig:ui(zs.sign(ln(n),i.secret))}}function Lg(i,t=i.content){return zs.verify(ln(i.sig),ln(Mf({...i,content:t})),ln(i.pubkey))}function Pg(i,t){let e=ln(Mf({...i,content:t})),n=zs.sign(e,zs.utils.randomSecretKey());return{sig:n,isTrue:zs.verify(n,e,ln(i.pubkey))}}function Sf(i){let t="qpzry9x8gf2tvdw0s3jn54khce6mua7l",e=[],n=0,s=0;for(let c of ln(i)){for(n=n<<8|c,s+=8;s>=5;s-=5)e.push(n>>s-5&31);n&=(1<<s)-1}s&&e.push(n<<5-s&31);let r=c=>c.reduce((l,h)=>[996825010,642813549,513874426,1027748829,705979059].reduce((u,d,f)=>l>>>25>>f&1?u^d:u,(l&33554431)<<5^h),1),o=[..."npub"].map(c=>c.charCodeAt(0)),a=r([...o.map(c=>c>>5),0,...o.map(c=>c&31),...e,0,0,0,0,0,0])^1;return`npub1${[...e,...Array.from({length:6},(c,l)=>a>>>5*(5-l)&31)].map(c=>t[c]).join("")}`}function Ef(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ae;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Dg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let g=Dg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Dg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);a.setComponent(d+u,g,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Iw=new Float64Array(1),VA=new Int32Array(Iw.buffer);var ue=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),vt=(i,t,e)=>i+(t-i)*e,Hs=i=>(i=ue(i))*i*(3-2*i),bt=(i,t,e)=>Hs((e-i)/(t-i)),te=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),ke=Math.PI*2;function Ka(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Q=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),WA=Object.keys(Q).length,zg=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ft=Object.fromEntries(zg.map((i,t)=>[i,t])),Lw={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Pw={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Dw={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},Nw=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Tf=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Uw=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],Fw=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],qi=(i,t)=>i[Math.floor(t*i.length)%i.length];function Bw(i,t){let e=Ka(i+11),n=qi(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=qi(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,o={skin:qi(Nw,e()),coat:qi(Tf,e()),legs:qi(Uw,e()),accent:qi(Tf,e()),hair:r?"#e9e2d6":qi(Fw,e()),trim:qi(Tf,e()),shoe:qi(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:vt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":qi(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function Ow({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?Dw[i]:Bw(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let c={...Lw,...a,...s,child:e};return n&&(c.height=n),o||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...Pw,...a.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=t+(i?i.length*13+i.charCodeAt(0):0),c}function zw(i){let t=i.height,e=i.child?ue((1.5-t)/.5):0,n=vt(.136,.121,e),s=t-n*2,r=s*vt(.606,.575,e),o=s*vt(.958,.945,e),a=t/1.68,c=vt(.158,.142,e)*i.wide*vt(1,a,.8),l=(o-r)*vt(.55,.6,e),h=l*.86,u=1+i.belly*.1,d=[c+l*.16*u,o-.03-l*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],g=([M,w,R])=>[-M,w,R],y=.078*vt(1,a,.7)*(1+i.belly*.2),m=.07*vt(1,a,.6),p=vt(m,r,.515),b=[];b[Q.pelvis]=[0,r+.03*a,0],b[Q.spine]=[0,vt(r,o,.3),-.01],b[Q.chest]=[0,vt(r,o,.62),-.015],b[Q.neck]=[0,o+.01,-.012],b[Q.head]=[0,s+.03*a,0],b[Q.armL]=[c,o-.03,-.012],b[Q.foreL]=d,b[Q.handL]=f,b[Q.armR]=g(b[Q.armL]),b[Q.foreR]=g(d),b[Q.handR]=g(f),b[Q.legL]=[y,r,0],b[Q.shinL]=[y,p,.012],b[Q.footL]=[y,m,-.01],b[Q.legR]=g(b[Q.legL]),b[Q.shinR]=g(b[Q.shinL]),b[Q.footR]=g(b[Q.footL]);for(let M of["skirtF","skirtB","skirtL","skirtR"])b[Q[M]]=[0,r+.03*a,0];return b[Q.skirtF2]=[0,p,.09],b[Q.skirtB2]=[0,p,-.09],b[Q.tail]=[.05*a,o+.02,.1*a],b[Q.tail2]=[.06*a,o-.17*a,.13*a],b[Q.lamp]=[0,0,0],b[Q.tool]=[0,0,0],{at:b,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:c,arm:l,fore:h,hx:y,ankle:m,knee:p,thigh:r-p,shin:p-m,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var If=class{constructor(t,e){this.detail=t,this.random=Ka(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:c=.0016,from:l=0,to:h=ke}){let u=Array.isArray(e)?e:Array.from({length:e+1},(M,w)=>w/e),d=a?t+1:t,f=this.points.length/3,g=[];for(let M of u)for(let w=0;w<d;w++)g.push(n(l+(h-l)*w/t,M,w,t));let y=[];for(let M=0;M+1<u.length;M++)for(let w=0;w<t;w++){let R=M*d+w,S=M*d+(w+1)%d,v=R+d,E=S+d,P=(w+M)%2?[R,S,v,S,E,v]:[R,S,E,R,E,v];y.push(...o?P.reverse():P)}let m=()=>{let M=g.map(()=>[0,0,0]);for(let w=0;w<y.length;w+=3){let[R,S,v]=[g[y[w]],g[y[w+1]],g[y[w+2]]],[E,P,F,z,V,C]=[S[0]-R[0],S[1]-R[1],S[2]-R[2],v[0]-R[0],v[1]-R[1],v[2]-R[2]],D=[P*C-F*V,F*z-E*C,E*V-P*z];for(let O=0;O<3;O++)for(let K=0;K<3;K++)M[y[w+O]][K]+=D[K]}for(let w of M){let R=Math.hypot(...w)||1;for(let S=0;S<3;S++)w[S]/=R}return M},p=m();c>0&&(g.forEach((M,w)=>{let R=g[w+(w%d===d-1?-1:1)],S=(this.random()-.5)*2*c*ue(Math.hypot(R[0]-M[0],R[1]-M[1],R[2]-M[2])/.009);for(let v=0;v<3;v++)M[v]+=p[w][v]*S}),p=m());let b=0;for(let M of u)for(let w=0;w<d;w++,b++){let R=l+(h-l)*w/t,[S,v=1,E=0]=s(R,M,g[b]);this.points.push(...g[b]),this.normals.push(...p[b]),this.slots.push(S),this.shades.push(v),this.warms.push(E);let P=r(g[b],R,M).filter(([,z])=>z>.004).sort((z,V)=>V[1]-z[1]).slice(0,4),F=P.reduce((z,[,V])=>z+V,0)||1;for(let z=0;z<4;z++)this.bones.push(P[z]?.[0]??0),this.weights.push((P[z]?.[1]??0)/F)}for(let M of y)this.index.push(f+M)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:c}){let l=a?new nn().setFromEuler(new li(...a)):void 0,h=new B;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:c,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*e[0],-Math.cos(f)*e[1],Math.cos(u)*Math.sin(f)*e[2]),l&&h.applyQuaternion(l),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:c,inside:l=!1}){let h=Ri(t.map(m=>[m[0],m[1],m[2],m[3],m[4]??1])),[u,d,f,g,y]=[new B,new B,new B,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!l,at:(m,p)=>{h(p,g),h(Math.min(1,p+.01),y);let b=h(Math.max(0,p-.01),[]);u.set(y[0]-b[0],y[1]-b[1],y[2]-b[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let M=g[3],w=c?c(m,p):1,[R,S]=[Math.sin(m)*M*w,Math.cos(m)*M*g[4]*o*w];return[g[0]+d.x*R+f.x*S,g[1]+d.y*R+f.y*S,g[2]+d.z*R+f.z*S]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:c=6,paint:l,bind:h,round:u=0}){let[d,f]=[this.count(a,2)+2,this.count(c,2)+2],g=.01,y=(p,b)=>ue((p-1)/(b-2)),m=(p,b,M)=>{let w=vt(e,n,p),R=vt(s,r,b);u&&(w=vt(w,(e+n)/2,u*(1-b)**4));let S=t(w,R),[v,E]=[t(w+g,R),t(w,R+g)],[P,F,z,V,C,D]=[v[0]-S[0],v[1]-S[1],v[2]-S[2],E[0]-S[0],E[1]-S[1],E[2]-S[2]],O=[F*D-z*C,z*V-P*D,P*C-F*V],K=Math.hypot(...O)||1;return S.map((W,k)=>W+O[k]/K*M)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(p,b)=>{let[M,w]=[Math.round(p*d),Math.round(b*f)],R=M===0||w===0||M===d||w===f;return m(y(M,d),y(w,f),R?-.004:o)}})}};function Ri(i){let t=i.length-1;return(e,n=[])=>{let s=ue(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o*o*o);return n}}function kw(i,t){let e=new If(t,i.seed),n=zw(i),{at:s,k:r,hip:o,shoulder:a,knee:c,ankle:l,top:h,skull:u,sw:d,arm:f,fore:g}=n,y=t>.6,m=Ka(i.seed+3),p=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",b=vt(1,r,.75)*vt(1,i.wide,.7),M=(U,_=1,x=0)=>()=>[U,_,x],w=(...U)=>()=>U.map(_=>[_,1/U.length]),R=Math.max(.03,i.hem*o),S=vt(o,a,.7),v=vt(o,a,.36),E=i.belly,P=i.hunch,F=i.garment==="dress"?.93:1,z=i.flare*(p?1.6:1),V=[o+.02,.158+E*.035+z*.35,.122+E*.07+z*.25,.128+E*.02+z*.3,.2],C=[...p?[[R,.165+z,.15+z*.8,.155+z,1],[vt(R,o,.45),.162+z*.75+E*.02,.14+z*.6+E*.035,.148+z*.7,.75]]:[[R,.163+z+E*.03,.128+z+E*.06,.132+z+E*.02,.35]],V,[v,(.138+E*.066)*F,.108+E*.105,.098+E*.01+P*.02,.05],[S,.158+E*.022,.118+E*.05-P*.01,.112+P*.055,0],[a-.045,.172,.092+E*.02,.112+P*.045,0],[a-.004,.148,.072,.092+P*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([U,_,x,A,L])=>[U,_*b*(U>S-.01?d/(.158*b):1),x*b,A*b,L]),D=Ri(C),O=[5+Math.floor(m()*3),8+Math.floor(m()*4),m()*9,m()*9],K=U=>.55*Math.sin(O[0]*U+O[2])+.45*Math.sin(O[1]*U+O[3]+Math.sin(U)*1.3),W=[],k=(U,_,x=1)=>{D(_,W);let[A,L,N,H,j]=W,[q,J]=[Math.sin(U),Math.cos(U)],st=.86,lt=x*(1+j*(i.garment==="dress"?.1:p?.07:.05)*K(U));return[Math.sign(q)*Math.abs(q)**st*L*lt,A+(p?j*.012*K(U+.4):0),Math.sign(J)*Math.abs(J)**st*(J>0?N:H)*lt-.006-P*.012*bt(v,S,A)]},G=U=>{let[_,x]=[0,1];for(let A=0;A<18;A++)D((_+x)/2,W)[0]<U?_=(_+x)/2:x=(_+x)/2;return _},Z=(U,_)=>{let x=U[1],A=bt(vt(o,a,.42),vt(o,a,.75),x),L=bt(o+.02,vt(o,a,.36),x)-A,N=bt(a-.005,a+.05,x)*.7,H=bt(o+.07*r,o-.1*r,x)*(p?1:.8),j=bt(c+.1*r,c-.07*r,x),[q,J]=[Math.sin(_)**2,Math.cos(_)],st=J>0?J*J:0,lt=J<0?J*J:0;return[[Q.neck,N],[Q.chest,A-N],[Q.spine,L],[Q.pelvis,Math.max(0,1-A-L)*(1-H)],[Q.skirtF,H*st*(1-j)],[Q.skirtB,H*lt*(1-j)],[at(_)?Q.skirtL:Q.skirtR,H*q*(1-j*.88)],[Q.skirtF2,H*j*(st+(J>0?q*.88:0))],[Q.skirtB2,H*j*(lt+(J>0?0:q*.88))]]},at=U=>Math.sin(U)>=0,dt=(U,_)=>1-.2*Math.abs(Math.sin(U))**3*bt(o-.1,o+.1,_)*bt(a,S,_),Dt=C.length,tt=ft.coat,ht=i.belt?[G(v-.022*r),G(v+.022*r)]:[2,2],_t=U=>{if(!i.bands)return!1;let _=(U-R)/r;return _>.045&&_<.075||_>.095&&_<.16||_>.18&&_<.195},Ct=[];if(i.bands)for(let U of[.045,.075,.095,.16,.18,.195])Ct.push(G(R+U*r)-.002,G(R+U*r)+.002);if(i.piping)for(let U of[.018,.038])Ct.push(G(R+U*r)-.002,G(R+U*r)+.002);let Mt=Array.from({length:e.count(p?26:20,8)+1},(U,_,x)=>_/e.count(p?26:20,8)),It=[...new Set([...Mt,...y?Ct:[]])].filter(U=>U>=0&&U<=1).sort((U,_)=>U-_);e.net({cols:e.count(44,9),rows:It,at:(U,_)=>k(U,_),bind:Z,rough:.0022*r,paint:(U,_,x)=>{let A=x[1],L=dt(U,A)*(.8+.2*bt(R,R+.45*r,A))*(1-.3*ge(K(U))*bt(o+.05,R,A));if(_t(A-(p?.012*K(U+.4):0)))return[ft.trim,L];let N=A-R-.012*K(U+.4)*(p?1:0);return i.piping&&N>.018*r&&N<.038*r?[ft.trim,L]:[tt,L]}});function ge(U){return ue(-U)}t>.15&&e.net({cols:e.count(28,8),rows:y?2:1,flip:!0,rough:0,at:(U,_)=>{let x=k(U,_*.16,.965);return _===0?k(U,0,1):x},bind:Z,paint:(U,_)=>[ft.lining,.9-_*.5]});let zt=(U,_,x,A,L)=>e.patch(k,[x,A],[G(U),G(_)],{bind:Z,...L});if((y||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:Z,at:(U,_)=>k(U,vt(ht[0],ht[1],_),_===0||_===1?.99:y?1.085:1.12),paint:M(i.garment==="dress"?ft.accent:ft.trim,.95)}),y){if(i.garment==="coat"||i.garment==="jacket"){zt(R+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:M(ft.coat,1.06)});for(let U=0;U<(i.buttons?5:4);U++){let _=k(.085,G(vt(o-.02,a-.07*r,U/(i.buttons?4:3))));e.ball([_[0],_[1],_[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(_,.05),paint:M(i.buttons?ft.metal:ft.trim,1.1)})}if(i.buttons)for(let U=0;U<5;U++){let _=k(-.42,G(vt(o-.02,a-.07*r,U/4)));e.ball([_[0],_[1],_[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(_,-.4),paint:M(ft.metal,1.1)})}}if(i.pockets){for(let U of[1,-1]){let _=p?o-.1*r:o-.075*r;zt(_-.02*r,_+.095*r,U*.42,U*1,{lift:.009,paint:(x,A)=>[ft.coat,A>.8?.8:1.05],round:.12}),zt(_+.075*r,_+.1*r,U*.4,U*1.02,{lift:.013,rows:2,paint:M(ft.trim,1)})}p||zt(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:M(ft.coat,1.06)})}}if(i.apron){let U=p?Math.max(R+.1,o*.35):o*.56,_=p?k:(N,H)=>{let j=vt(U,a-.08*r,H),q=k(N,G(Math.max(j,R))),J=ue((o+.06-j)/(o*.5));return[q[0]*(1+J*.06),j,q[2]+.012+J*.012*(1+Math.sin(N*7))-J*J*.03]},x=(N,H)=>vt(.52,1.18,bt(.78,.66,H))*(N*2-1),A=e.count(16,4)+2,L=e.count(20,5)+2;if(e.net({cols:A,rows:L,open:!0,from:0,to:1,rough:.001,bind:(N,H,j)=>Z(N,x(H,j)),at:(N,H)=>{let[j,q]=[ue((N*A-1)/(A-2)),ue((H*L-1)/(L-2))],J=N===0||N===1||H===0||H===1,st=_(x(j,q),p?vt(G(U),G(S+.02),q):q),lt=Math.hypot(st[0],st[2])||1,I=J?-.004:.012;return[st[0]+st[0]/lt*I,st[1],st[2]+st[2]/lt*I]},paint:(N,H)=>[ft.apron,(.9+.12*H)*(Math.abs(N-.5)>.47?.92:1)]}),y){p||e.net({cols:30,rows:[0,.3,.7,1],bind:Z,at:(N,H)=>{let j=k(N,G(v+(H-.5)*.028*r+.005),H===0||H===1?1:1.075);return[j[0],j[1],j[2]+.004]},paint:M(ft.apron,.82)});for(let N of[1,-1])e.tube([0,.35,.7,1].map(H=>{let j=vt(a-.09*r,a+.03*r,H),q=k(N*vt(.5,1.7,H),G(j));return[q[0]*1.03,q[1]+.006,q[2]+.012*(1-H),.0085,.6]}),{cols:6,bind:ae(Q.chest),paint:M(ft.apron,.85)})}}function ae(U){return()=>[[U,1]]}let Se=.062*b*(1+E*.25),re=i.garment==="dress";for(let U of[1,-1]){let[_,x,A]=U>0?[Q.legL,Q.shinL,Q.footL]:[Q.legR,Q.shinR,Q.footR],L=n.hx*U,N=st=>{let lt=bt(c+.05*r,c-.05*r,st[1]);return[[_,1-lt],[x,lt]]},H=re?.7:1;e.tube([[L,o-.01,0,Se*1.12],[L,vt(o,c,.5),.004,Se*1.02*H],[L,c,.012,Se*.9*H],[L,vt(c,l,.5),-.004,Se*.86*H],[L,l+.01,-.012,Se*(re?.6:.88)]],{cols:13,rows:e.count(12,5),bind:N,paint:(st,lt)=>[ft.legs,.72+.28*lt-(lt>.97?.3:0)],rough:.002});let j=.95*vt(1,r,.85),q=Ri([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),J=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[A,1]],rough:.001,flip:!0,at:(st,lt)=>{q(lt,J);let[I,$]=[Math.sin(st),Math.cos(st)],rt=lt>.4?.008*bt(.4,1,lt):0;return[L+I*J[1]*j*($<0?1.04:.95)+U*.012*bt(.3,1,lt),($>0?J[2]*$**.8*j+.02:.02+$*.02)+rt,(J[0]+.004)*j]},paint:(st,lt,I)=>[ft.shoe,I[1]<.016?.55:.95+.12*te(lt,.85,.12)]}),e.tube([[L,l+.045*r,-.012,.045*j],[L,l+.01,-.01,.043*j],[L,.03,-.004,.036*j]],{cols:11,rows:y?3:[0,1],bind:()=>[[A,1]],paint:M(ft.shoe,.9)})}let Fe=i.sleeves==="rolled",Te=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let U of[1,-1]){let[_,x,A]=U>0?[Q.armL,Q.foreL,Q.handL]:[Q.armR,Q.foreR,Q.handR],[L,N,H]=[s[_],s[x],s[A]],j=.05*b*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),q=(mt,gt,Ot)=>mt.map((ut,$t)=>vt(ut,gt[$t],Ot)),J=mt=>{let gt=bt(N[1]+.045*r,N[1]-.045*r,mt[1]);return[[_,1-gt],[x,gt]]},lt=[[...[L[0]-U*.05*r,L[1]+.014*r,L[2]],.004],[L[0]-U*.026*r,L[1]-.004*r,L[2],j*.86,1.2],[...q(L,N,.13),j*1.12,1.16],[...q(L,N,.55),j*1.04,1.08],[...N,j*.96],...Fe?[[...q(N,H,.1),j*1.08]]:[[...q(N,H,.5),j*vt(.92,1.1,Te),vt(1,1.25,Te)],[...q(N,H,.93),j*vt(.84,1.25,Te),vt(1,1.6,Te)]]];e.tube(lt,{cols:13,rows:e.count(18,6),bind:J,rough:.002,paint:(mt,gt)=>[ft.coat,(.86+.16*bt(0,.4,gt))*(Math.sin(mt)*U<-.3?.82:1)*(Fe&&gt>.93?1.12:1)]});let I=lt[lt.length-1];if(y){let mt=Fe?q(N,H,.02):q(N,H,.78),gt=i.cuffs||i.piping||i.bands?ft.trim:ft.coat;(!Te||i.bands)&&e.tube([[...mt,I[3]*.985],[...q(mt,I.slice(0,3),.1),I[3]*1.1],[...q(mt,I.slice(0,3),.95),I[3]*1.1],[...q(mt,I.slice(0,3),1.04),I[3]*.9]].map(Ot=>[...Ot,I[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:J,paint:M(Fe?ft.coat:gt,1.05),rough:8e-4}),e.tube([[...I.slice(0,3),I[3]*.98,I[4]??1],[...q(I.slice(0,3),N,.06),I[3]*.8,I[4]??1],[...q(I.slice(0,3),N,.2),.002]],{cols:13,rows:3,bind:J,paint:M(ft.lining,.8),rough:0,inside:!0})}e.tube([[...q(N,H,Fe?.02:.6),.034*b*(Fe?1.05:1)],[...q(N,H,.6),.032*b],[...H,.0235*b],[H[0],H[1]-.014,H[2]+.002,.024*b]],{cols:10,rows:y?4:[0,1],bind:ae(x),paint:M(ft.skin,.96)});let $=1*vt(1,r,.75),rt=-U,pt=[[H[0],H[1]+.012,H[2],.021*$,1.05],[H[0],H[1]-.024*$,H[2]+.004,.0205*$,1.75],[H[0]+rt*.002,H[1]-.06*$,H[2]+.008,.019*$,2.05],[H[0]+rt*.012*$,H[1]-.094*$,H[2]+.012,.0165*$,2],[H[0]+rt*.028*$,H[1]-.122*$,H[2]+.012,.0125*$,1.95],[H[0]+rt*.036*$,H[1]-.132*$,H[2]+.012,.003,1.6]];e.tube(pt,{cols:14,rows:e.count(12,4),bind:ae(A),rough:8e-4,paint:(mt,gt)=>[ft.skin,1-.1*bt(.5,1,gt)*(.5+.5*Math.cos(Math.cos(mt)*9)),.25*bt(.6,1,gt)]}),y&&e.tube([[H[0]+rt*.004,H[1]-.018*$,H[2]+.02*$,.012*$],[H[0]+rt*.012*$,H[1]-.045*$,H[2]+.041*$,.0125*$],[H[0]+rt*.022*$,H[1]-.072*$,H[2]+.047*$,.01*$],[H[0]+rt*.026*$,H[1]-.082*$,H[2]+.046*$,.002]],{cols:8,rows:7,bind:ae(A),paint:M(ft.skin,.98),rough:5e-4})}let Wt=[0,h+u*.98,.012*r],de=u*.76,xe=u*.86,ee=ae(Q.head),bn=i.child,Gn=["scarf","hood","wrap"].includes(i.head),He=(U,_,x=0,A=1)=>{let L=Math.sqrt(Math.max(0,1-Math.abs(_)**2.25)),N=Math.cos(U),H=Math.sin(U),j=Math.atan2(H,N),q=vt(bn?.86:.74,1,bt(-1,.05,_)),J=H*de*L*q,st=N*xe*L*(N>0?vt(.93,1,bt(-1,-.2,_)):vt(.72,1.06,bt(-.9,.2,_)));if(A&&N>0){let I=te(j,0,.17)*(_<-.16?bt(-.27,-.16,_):bt(.3,-.16,_))*u*(bn?.13:.235),$=(te(j,.4,.2)+te(j,-.4,.2))*te(_,.02,.12)*u*.014,rt=te(j,0,.75)*te(_,.27,.09)*u*.045,pt=te(j,0,.3)*(te(_,-.43,.05)-.8*te(_,-.5,.03)+te(_,-.56,.05))*u*.028,mt=te(j,0,.4)*te(_,-.8,.16)*u*.07,gt=(te(j,.72,.3)+te(j,-.72,.3))*te(_,-.2,.2)*u*.03;st+=I+rt+mt+pt-$+gt*.6,J+=Math.sign(H)*gt}let lt=Math.hypot(J/de,st/xe,_)||1;return[Wt[0]+J+J/de/lt*x,Wt[1]+_*u+_/lt*x,Wt[2]+st+st/xe/lt*x]},Y=U=>U-.6*Math.sin(U),Mn=(U,_=1)=>Array.from({length:U+1},(x,A)=>-Math.cos((.02+A/U*(1-.03))*Math.PI)*_);if(e.net({cols:e.count(48,9),rows:Mn(y?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ee,at:(U,_)=>He(Y(U),_),paint:(U,_)=>{let x=Y(U),A=Math.atan2(Math.sin(x),Math.cos(x)),L=(te(A,.4,.17)+te(A,-.4,.17))*te(_,.075,.075),N=y?te(A,0,.19)*te(_,-.5,.03):0,H=(te(A,.62,.28)+te(A,-.62,.28))*te(_,-.2,.17);return[ft.skin,1-L*.2-N*.4-.22*bt(-.6,-1,_),H*.62+L*.3+.1+te(A,0,.16)*te(_,-.14,.1)*.5+N*.7]}}),y)for(let U of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,A,L])=>[...He(U*x,A,3e-4),.0021*L*u/.13]),{cols:6,rows:10,bind:ee,paint:M(ft.skin,.2),rough:0});let _=i.moustache||i.beard?1.7:1;(!i.glasses||_>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,A,L])=>[...He(U*x,A,5e-4),.0031*_*L*u/.13,1.2]),{cols:6,rows:9,bind:ee,paint:M(Gn?ft.lining:ft.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*b],[0,a+.02,-.01,.05*b],[0,a-.03,-.012,.062*b]],{cols:14,rows:y?4:[0,1],bind:U=>[[Q.neck,.6],[U[1]>a+.05?Q.head:Q.chest,.4]],paint:(U,_)=>[ft.skin,.72+.1*_]}),y&&!["scarf","hood"].includes(i.head)&&!["bob","long"].includes(i.hair))for(let U of[1,-1]){let _=He(U*1.62,0,.004);e.ball(_,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,U*-.35,U*.12],bind:ee,paint:(x,A)=>[ft.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([_[0]+U*.006,_[1]-u*.33,_[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ee,paint:M(ft.trim,1.15),rough:0})}let _e=(U,_,x,{rows:A=36,cols:L=56,paint:N,bind:H=ee,low:j=-1,move:q,rough:J=.0018}={})=>{let st=e.count(A,8),lt=I=>y?I-.42*Math.sin(I):I;e.net({cols:e.count(L,9),rows:Mn(st).map(I=>Math.max(j,I)),rough:J*(y?1:.5),bind:H,at:(I,$)=>{I=lt(I);let rt=Math.atan2(Math.sin(I),Math.cos(I)),pt=U(rt,$),mt=He(I,$,vt(-.018,typeof _=="function"?_(rt,$):_,pt),0);return q?q(mt,rt,$):mt},paint:N?(I,$)=>(I=lt(I),N(Math.atan2(Math.sin(I),Math.cos(I)),$)):(I,$)=>[x,.86+.16*bt(-.2,.9,$)+.06*Math.sin(I*13)]})},Re=(U,_)=>{let x=Math.sin(U)*Math.sqrt(Math.max(0,1-_*_));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+_*2)},wt=(U,_=11)=>.0026*Math.sin(U*_+1.3*Math.sin(U*3))*(y?1:0);if(i.hair!=="none"||i.head==="none"){let U=i.hair==="none"?"short":i.hair,_=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(U==="short"&&_e((x,A)=>{let L=Math.abs(x),N=L<.95?.44+.1*Math.sin(x*1.5+.6):L<1.42?vt(.42,-.16,bt(.95,1.3,L)):L<1.85?.2:vt(0,-.62,bt(1.85,2.3,L));return bt(N-.05,N+.09,A)},(x,A)=>u*_*(.11+.12*bt(.2,.8,A)+.1*te(x,.45,.9)*te(A,.66,.26))+(y?.0042*Math.sin(x*7+A*6)*bt(.98,.7,A)*bt(.1,.5,A+Math.abs(x)*.3):0),ft.hair,{rows:42,move:(x,A,L)=>[x[0]+.01*bt(.3,1,L),x[1],x[2]],paint:(x,A)=>[ft.hair,.88+.1*bt(0,.9,A)+.12*Math.sin(x*7+A*6)*bt(.98,.7,A)]}),U==="bob"||U==="long"){let x=U==="bob"?-.72:-1;_e((A,L)=>{let N=Math.abs(A),H=N<.78?.36:vt(.36,-1.2,bt(.78,.98,N));return bt(H-.03,H+.07,L)},(A,L)=>u*(_*.12+.1*bt(.5,-.5,L)+.05)+wt(A,14),ft.hair,{rows:40,low:x,move:(A,L,N)=>{let H=bt(.55,.95,Math.abs(L)),j=bt(0,-1,N)*H,q=U==="bob"?.02:.85,J=Math.sqrt(Math.max(.02,1-Math.min(0,N)**2)),st=vt(1,ue(.95/J,1,U==="bob"?2.4:2.1),j);return[A[0]*st,A[1]-j*u*q,(A[2]-Wt[2])*st+Wt[2]-j*(U==="bob"?0:.012)]},paint:(A,L)=>[ft.hair,.9+.3*te(L,.42,.13)+.08*Math.sin(A*14)-(L<-.93?.4:0)]})}U==="bun"&&(_e((x,A)=>{let L=Math.abs(x),N=L<1.25?vt(.5,.2,bt(0,1.2,L)):vt(.1,-.5,bt(1.25,2.2,L));return bt(N-.05,N+.1,A)},(x,A)=>u*(.1+.05*te(A,.55,.3))*_+(y?.003*Re(x,A):0),ft.hair,{rows:44,rough:8e-4,paint:(x,A)=>[ft.hair,.9+.09*Re(x,A)]}),e.ball([0,Wt[1]+u*.62,Wt[2]-xe*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ee,paint:(x,A)=>[ft.hair,.9+.12*Math.sin(x*3+A*9)]}),y&&e.tube([[-.05*r,Wt[1]+u*.8,Wt[2]-xe*1.2,.002],[-.045*r,Wt[1]+u*.78,Wt[2]-xe*1.2,.004],[.06*r,Wt[1]+u*.45,Wt[2]-xe*1.12,.0035],[.066*r,Wt[1]+u*.43,Wt[2]-xe*1.12,.002]],{cols:6,rows:5,bind:ee,paint:M(ft.trim,1),rough:0})),U==="curls"&&_e((x,A)=>{let L=Math.abs(x),N=L<.9?.42:vt(.42,-.55,bt(.9,1.3,L));return bt(N-.06,N+.12,A)},(x,A)=>u*(_<1?.03+.3*bt(.3,.05,A):1)*(.42+.05*Math.sin(x*7+A*5)+.05*Math.sin(A*13-x*4)),ft.hair,{rough:.006})}if(i.beard){let U=i.beard;_e((_,x)=>{let A=Math.abs(_),L=A<.36?-.4+.1*bt(0,.36,A):vt(-.3,.18,bt(.36,1.3,A)),N=te(_,0,.17)*te(x,-.5,.045);return bt(L+.06,L-.08,x)*bt(1.62,1.42,A)*(1-N*.9)},(_,x)=>u*(.1+.3*U*te(x,-.75,.4))+wt(_,17),ft.hair,{rows:40,move:(_,x,A)=>{let L=bt(-.4,-1,A)*bt(1.4,.5,Math.abs(x));return[_[0]*(1+.1*L),_[1]-L*u*.5*U,_[2]+L*u*.1]},paint:(_,x)=>[ft.hair,.94+.09*Math.sin(_*17+x*4)]})}if(i.moustache||i.beard)for(let U of[1,-1]){let _=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*_,-.42+(i.moustache?.03:-.05),.04,.012]].map(([x,A,L,N])=>[...He(x*U,A,L*u),N*u*_]),{cols:8,rows:e.count(8,3),bind:ee,paint:M(ft.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&y){let[U,_]=[He(1.45,.2,.008),He(2,.24,.02)].map(([L,N,H])=>[-L,N,H]),[x,A]=[U.map((L,N)=>L+(U[N]-_[N])*.62),U.map((L,N)=>L+(U[N]-_[N])*.84)];e.tube([[..._,.0045],[...U,.0045],[...x,.0045]],{cols:6,rows:3,bind:ee,paint:M(ft.trim,2.1),rough:0}),e.tube([[...x,.0045],[...A,8e-4]],{cols:6,rows:2,bind:ee,paint:(L,N)=>[N>.9?ft.lining:ft.paper,1],rough:0})}if(i.glasses)for(let U of[1,-1]){if(!y)break;let _=He(U*.42,.06,.018),[x,A]=[u*.235,U*.24];e.tube(Array.from({length:13},(N,H)=>{let j=H/12*ke,q=Math.cos(j)*x;return[_[0]+q*Math.cos(A),_[1]+Math.sin(j)*x*.96,_[2]-q*Math.sin(A)+.004,.0034]}),{cols:6,rows:26,bind:ee,paint:M(ft.metal),rough:0});let L=[_[0]+U*x*Math.cos(A),_[1]+.008,_[2]-x*Math.abs(Math.sin(A))];e.tube([[...L,.003],[U*(de+.008),Wt[1]+.012,Wt[2]+.02,.003],[U*(de+.004),Wt[1]+.005,Wt[2]-.03,.002]],{cols:5,rows:4,bind:ee,paint:M(ft.metal),rough:0}),U>0&&e.tube([[-.016,_[1]+.006,_[2]+.004,.003],[0,_[1]+.012,_[2]+.01,.003],[.016,_[1]+.006,_[2]+.004,.003]],{cols:5,rows:4,bind:ee,paint:M(ft.metal),rough:0})}let Be=(U,_,x)=>{let[A,L]=[U[1]-Wt[1],U[2]-Wt[2]];return[U[0]+x*A,U[1]-_*L-x*U[0],U[2]+_*A]},Bt=(U,{cols:_=30,slot:x,bind:A=ee,turn:L=[0,0],squash:N=[1,1],paint:H,wave:j=()=>0,rows:q})=>{let J=Ri(U.map(([lt,I,$=0])=>[lt,I,$])),st=[];e.net({cols:e.count(_,7),rows:q??e.count(U.length*3.2,U.length),bind:A,rough:.0014,at:(lt,I)=>{J(I,st);let $=1+j(lt,I);return Be([Math.sin(lt)*st[1]*u*N[0]*$,Wt[1]+st[0]*u,Wt[2]+Math.cos(lt)*st[1]*u*N[1]*$+st[2]*u],...L)},paint:H??((lt,I)=>[x,.86+.2*I])})};if(i.head==="flat"){Bt([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ft.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(_,x)=>[ft.accent,.78+.26*x+.05*Math.sin(_*8)]});let U=e.count(14,5);for(let _ of[0,1])e.net({cols:U,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!_,rough:6e-4,bind:ee,at:(x,A)=>[Math.sin(x)*u*.95,Wt[1]+u*(.52-A*.16-_*.05),Wt[2]+Math.cos(x)*u*(1+A*.4*Math.cos(x))],paint:M(ft.accent,_?.45:.9)})}if(i.head==="cap"){Bt([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ft.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(_,x)=>[ft.trim,.95]}),Bt([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ft.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(_,x)=>[ft.accent,.72+.4*x]});let U=e.count(16,6);for(let _ of t>.15?[0,1]:[0])e.net({cols:U,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!_,rough:6e-4,bind:ee,at:(x,A)=>{let L=.92+A*.52*Math.cos(x*.9)**.7;return Be([Math.sin(x)*u*.95*(.92+A*.1),Wt[1]+u*(.42-A*.17-(1-Math.cos(x))*.05-_*.035),Wt[2]+Math.cos(x)*u*L*1.1],-.12,0)},paint:M(ft.lining,_?.6:1.5)});y&&e.ball(Be([0,Wt[1]+u*.86,Wt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ee,paint:M(ft.metal,1.1),rough:0})}if(i.head==="toque"&&(Bt([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ft.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(U,_)=>[ft.accent,.92]}),Bt([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ft.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(U,_)=>.05*Math.sin(U*9)*te(_,.35,.35),paint:(U,_)=>[ft.accent,.78+.26*_+.07*Math.sin(U*9)]})),i.head==="beanie"&&(Bt([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:U=>.012*Math.sin(U*24),paint:U=>[ft.accent,.85+.1*Math.sin(U*24)]}),Bt([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:U=>.012*Math.sin(U*16)}),e.ball([0,Wt[1]+u*1.36,Wt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ee,paint:M(ft.trim),rough:.004})),i.head==="hat"){let U=(_,x)=>x<.4?.03*Math.sin(_*2+1):0;Bt([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ft.accent,squash:[.95,1.08],turn:[-.14,.05],wave:U,paint:(_,x)=>x>.5&&x<.66?[ft.trim,.9]:[ft.accent,x<.2?.55:.95]})}if(i.head==="scarf"||i.head==="hood"){let U=i.head==="hood",_=U?ft.coat:ft.accent,x=u*(U?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(y?1:.4),bind:ee,at:(N,H)=>{let j=Math.cos(N),q=(j>0?vt(.86,U?.8:.62,j*j):vt(.86,1.2,j*j))+.02*Math.sin(N*2+1),J=ue((H-.12)/.88),st=q+(Math.PI-.02-q)*J**1.15-.07*Math.sin(ue(H/.12)*Math.PI)*(H<.12?1:0),lt=vt(-.012,x,Math.sin(ue(H/.12)*Math.PI*.5))+u*.035*te(H,.13,.05)+(U?0:u*.13*te(J,.75,.3)*Math.max(0,j+.3))+(y?.003*Math.sin(J*17+Math.sin(N*2+.6)*2.2)*bt(.02,.2,J)*bt(1,.7,J):0),[I,$,rt]=[Math.sin(N)*Math.sin(st),j*Math.sin(st),Math.cos(st)],pt=vt(.84,1,bt(-1,.1,$)),mt=[I*de*pt,$*u,rt*xe*(rt<0?1.04:1)].map((Ot,ut)=>Wt[ut]+Ot+[I,$,rt][ut]*lt);if(!U)return mt;let gt=bt(.45,1,$);return[mt[0]*(1-.22*gt),mt[1]+u*.2*gt,mt[2]-u*.3*gt-.008]},paint:(N,H)=>{let j=ue((H-.12)/.88);return[_,H<.07?.55:.98-.14*te(H,.22,.05)+.07*Math.sin(j*17+Math.sin(N*2+.6)*2.2)*bt(.02,.2,j)]}});let A=Ri([[h+u*.62,de*1.02,xe*.72,xe*1],[h+u*.2,de*.98,xe*.82,xe*.98],[a+.045*r,de*1.06,xe*.98,xe*1.02],[a-0*r,d*.95,xe*1.16,xe*1.18],[a-.075*r,d*1.12,xe*(1.34+E*.2),xe*1.32],[a-.09*r,d*1.08,xe*(1.26+E*.2),xe*1.24]]),L=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(N,H)=>{A(H,L);let[j,q]=[Math.sin(N),Math.cos(N)],J=bt(.25,.8,H),st=1+J*.045*Math.sin(N*6+1+H*3)+(U?0:.03*Math.sin(H*24+N*1.5)*te(H,.4,.25)),lt=J*(.07*r*Math.max(0,q)**3+.03*r*Math.max(0,-q)**3)*(U?.3:1);return[j*L[1]*st,L[0]-lt,q*(q>0?L[2]:L[3])*st-.004+0]},bind:N=>{let H=bt(a+0*r,h+u*.45,N[1]);return[[Q.head,H],[Q.neck,(1-H)*.35],[Q.chest,(1-H)*.65]]},paint:(N,H)=>[_,.78+.22*bt(.1,.6,H)+.07*Math.sin(N*6+1+H*3)]})}if(i.head==="wrap"){_e((A,L)=>{let N=Math.abs(A),H=N<1.3?vt(.42,.24,bt(0,1.3,N)):vt(.24,-.42,bt(1.3,2.3,N));return bt(H-.03,H+.06,L)},u*.13,ft.accent);let U=Ri([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),_=(A,L)=>A*2+L*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:ee,at:(A,L)=>{U(L,x);let H=(_(A,L)/ke%1+1)%1,j=1+bt(0,.12,L)*bt(1,.88,L)*(.12*H**1.6*bt(1,.9,H)-.03+.012*Math.sin(A*9+L*20));return[Math.sin(A)*x[1]*j*u*.94,Wt[1]+u*(x[0]+.13*Math.max(0,Math.cos(A))*bt(.4,0,L)-.12*Math.max(0,-Math.cos(A))*bt(.4,0,L)),Wt[2]+u*(x[2]+Math.cos(A)*x[1]*j*1.03)]},paint:(A,L)=>{let N=(_(A,L)/ke%1+1)%1;return y&&(N>.62&&N<.7||N>.76&&N<.8)?[ft.coat,.95]:[ft.accent,.72+.34*bt(0,.5,N)]}}),y)for(let A of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([L,N,H,j])=>[L*A*u,Wt[1]+N*u,Wt[2]+H*u*.92,j*u,.7]),{cols:9,rows:9,bind:ee,paint:M(ft.trim,1.02)})}if(i.collar&&y&&i.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:ke-.3,rough:8e-4,bind:U=>[[Q.chest,.7],[Q.neck,.3]],at:(U,_)=>{let x=Math.min(U,ke-U),A=te(x,.42,.28),L=Math.sin(_*Math.PI*.5),N=Math.sin(_*Math.PI)*.034*r;return[Math.sin(U)*(.06+L*.044)*b*1.02,a+.026*r+N-_*_*(.032+.045*A)*r,Math.cos(U)*(.056+L*(.032+.036*A))*b+.004]},paint:(U,_)=>[i.piping?ft.trim:ft.coat,.85+.22*_]}),i.scarf){let U=e.count(12,5),_=(j,q,J,st,lt)=>e.net({cols:e.count(36,8),rows:U,rough:.0025,bind:I=>[[Q.neck,.45],[Q.chest,.4],[Q.head,.15]],at:(I,$)=>{let rt=$*ke,pt=st*(1+.1*Math.sin(I*5+lt)+.08*Math.sin(rt*3+I*4));return[Math.sin(I)*(q+Math.cos(rt)*pt)*1.05,J+Math.sin(rt)*pt*1.15+.012*r*Math.sin(I*2+lt)-.012*r*Math.cos(I),Math.cos(I)*(q+Math.cos(rt)*pt)*1.02-.004]},paint:(I,$)=>[ft.accent,.84+.14*Math.cos($*ke)+.08*Math.sin(I*5+lt+$*12)]});_(0,.084*r,a+.02*r,.04*r,0),_(1,.074*r,a+.07*r,.034*r,2.2);let[x,A,L]=s[Q.tail],N=.4*r,H=.42;e.tube([[x-.01,A+.02,L-.02,.012*r,H],[x,A-.01,L+.004,.036*r,.62],[x+.006,A-N*.4,L+.03*r,.046*r,H],[x+.01,A-N*.8,L+.028*r,.05*r,H*.8],[x+.01,A-N*.99,L+.026*r,.05*r,H*.7],[x+.01,A-N,L+.026*r,.004*r,H]],{cols:12,rows:e.count(16,6),bind:j=>{let q=bt(A-.12*r,A-.24*r,j[1]);return[[Q.tail,1-q],[Q.tail2,q]]},shape:(j,q)=>1+.07*Math.sin(j*4+q*3),paint:(j,q)=>y&&(q>.74&&q<.79||q>.84&&q<.89)?[ft.paper,.98]:[ft.accent,.86+.14*q]})}if(i.shawl){let U=[],_=Ri([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[vt(a,o,.4),.262,.162,.185],[vt(a,o,.64),.272,.172,.19],[vt(a,o,.655),.262,.165,.18]].map(([x,...A])=>[x,...A.map(L=>L*b)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,A)=>{_(A,U);let[L,N]=[Math.sin(x),Math.cos(x)],H=bt(.3,1,A),j=H*(.24*r*Math.max(0,-N)**5+.13*r*te(Math.atan2(L,N),.16,.34)-.05*r*Math.abs(L)),q=1+H*.04*Math.sin(x*8+A*2)+.03*te(Math.atan2(L,N)+A*.3,.2,.2);return[L*U[1]*q,U[0]-j,N*(N>0?U[2]:U[3])*q-.012-P*.02*(1-H*.6)]},bind:(x,A)=>{let L=bt(vt(o,a,.3),vt(o,a,.66),x[1]),N=bt(.35,.8,Math.abs(Math.sin(A)))*bt(a+.03,a-.07,x[1])*.9;return[[Q.chest,L*(1-N)],[Q.spine,(1-L)*(1-N)],[at(A)?Q.armL:Q.armR,N]]},paint:(x,A)=>{let L=y&&(A>.72&&A<.77||A>.81&&A<.9),N=Math.sin(x*24)>0;return L&&(A<.8||N)?[ft.trim,.97]:[ft.accent,.8+.2*bt(0,.5,A)+.05*Math.sin(x*8+A*2)]}}),y)for(let x=0;x<44;x++){let A=x/44*ke,L=Math.cos(A);_(.97,U);let N=.24*r*Math.max(0,-L)**5+.13*r*te(Math.atan2(Math.sin(A),L),.16,.34)-.05*r*Math.abs(Math.sin(A)),H=[Math.sin(A)*U[1]*.985,U[0]-N,L*(L>0?U[2]:U[3])*.985-.014],j=bt(.35,.8,Math.abs(Math.sin(A)))*.9;e.tube([[...H,.0055],[H[0]*1.01,H[1]-.022*r,H[2]*1.01,.005],[H[0]*1.015,H[1]-.045*r,H[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[Q.spine,1-j],[at(A)?Q.armL:Q.armR,j]],paint:M(ft.accent,.75)})}}if(i.garment==="cloak"){let U=[],_=Ri([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[v,.255,.165,.19],[vt(o,v,.1),.275,.185,.215],[vt(o,v,.07),.262,.175,.2]].map(([x,...A])=>[x,...A.map(L=>L*b)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,A)=>{_(A,U);let L=1+.05*bt(.3,1,A)*Math.sin(x*7+1);return[Math.sin(x)*U[1]*L,U[0],Math.cos(x)*(Math.cos(x)>0?U[2]:U[3])*L-.008]},bind:(x,A)=>{let L=bt(vt(o,a,.3),vt(o,a,.7),x[1]),N=Math.sin(A)**2*bt(a,a-.12,x[1])*.45;return[[Q.chest,L*(1-N)],[Q.spine,(1-L)*(1-N)],[at(A)?Q.armL:Q.armR,N]]},paint:(x,A)=>[ft.coat,1.06-.12*A+.05*Math.sin(x*7+1)]})}if(i.satchel){let U=(.19+i.flare*.5)*b,_=o-.03*r,x=L=>[[Q.pelvis,.75],[Q.skirtL,.25]],A=(L,N,H,j,q,J,st,lt,I=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:($,rt)=>{let pt=rt*Math.PI,[mt,gt]=[Math.sin($),Math.cos($)],Ot=Math.sin(pt)**I,ut=$t=>Math.sign($t)*Math.abs($t)**.4;return[L+ut(mt)*j*Ot,N-ut(Math.cos(pt))*q,H+ut(gt)*J*Ot]},paint:M(st,lt)});A(U+.02*r,_-.03*r,.01,.036*r,.09*r,.12*r,ft.wood,.88),A(U+.032*r,_+.012*r,.01,.034*r,.052*r,.127*r,ft.wood,1.08),y&&e.ball([U+.068*r,_-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:M(ft.trim,2.2),rough:0});for(let[L,N,H]of[[1.25,-.75,1],[1.9,3.85,-1]]){let j=Array.from({length:9},(q,J)=>{let st=J/8,lt=vt(_+.05*r,a+.012*r,st),I=k(vt(L,N,st),G(lt),1.05);return[I[0]+(st<.15?.012:0),I[1]+.008*st,I[2]+H*.004,.0125*r,.35]});e.tube(j,{cols:6,rows:e.count(20,8),rough:0,bind:q=>Z(q,0).filter(([J])=>![Q.neck,Q.skirtF,Q.skirtF2].includes(J)).concat([[Q.chest,.01]]),paint:M(ft.wood,.8)})}}if(i.roll){let U=d+.022*r,_=a-.155*r,x=L=>[U+.02*L,_+L*.1,L-.02],A=()=>[[Q.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:A,rough:8e-4,paint:(L,N)=>[ft.paper,.92+.08*Math.cos(L*1+1)]});for(let[L,N]of[[.34,-.05],[-.27,.05]])e.tube([[...x(L),.031*r],[...x(L+N*.1),.022*r],[...x(L+N),.012*r],[...x(L+N*1.1),.001]],{cols:14,rows:4,bind:A,rough:0,paint:(H,j)=>[j>.5?ft.lining:ft.paper,j>.3?.55:.8]});if(y)for(let L of[-.12,.2])e.tube([[...x(L),.034*r],[...x(L+.004),.037*r],[...x(L+.012),.037*r],[...x(L+.016),.034*r]],{cols:16,rows:3,bind:A,rough:0,paint:M(ft.trim,1.1)})}if(i.cup){let U=ae(Q.tool),_=Ri([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:U,rough:4e-4,at:(A,L)=>(_(L,x),[Math.sin(A)*x[1],x[0],Math.cos(A)*x[1]]),paint:(A,L)=>L>.86?[ft.wood,.7]:L>.45&&L<.72?[ft.accent,.95]:[ft.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:U,paint:M(ft.paper),rough:0})}if(i.stick){let U=o*.93,_=ae(Q.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-U*.5,-.01,.0115],[0,-U+.02,0,.01],[0,-U,0,.007]],{cols:8,rows:e.count(24,8),bind:_,paint:(x,A)=>[A>.96?ft.lining:ft.wood,1-.1*Math.sin(A*40)],rough:.0014})}{let U=i.child?.8:1,_=ae(Q.lamp),x=e.points.length/3,A=(L,N,H=16)=>{let j=Ri(L),q=[];e.net({cols:e.count(H,6),rows:e.count(L.length*2.4,L.length-1),bind:_,rough:4e-4,at:(J,st)=>(j(st,q),[Math.sin(J)*q[1]*U,q[0]*U,Math.cos(J)*q[1]*U]),paint:N})};if(y&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(L=>L.map(N=>N*U)),{cols:6,rows:18,bind:_,paint:M(ft.metal,.9),rough:0}),A([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(L,N)=>[ft.metal,.75+.5*N]),A([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ft.glass,1]),A([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(L,N)=>[ft.metal,.6+.4*N]),y)for(let L=0;L<4;L++){let N=L/4*ke+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([H,j])=>[Math.sin(N)*j*U,H*U,Math.cos(N)*j*U,.0032*U]),{cols:5,rows:4,bind:_,paint:M(ft.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:n,stick:o*.93}}var wo=new Yt("#ffb45c"),Hw=`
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
`,Ng=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function kg(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let c={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Yt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:wo.clone()},uLampAt:{value:new B},...a?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${Hw}`).replace("#include <lights_physical_pars_fragment>",Ng(Qt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Ng(Qt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var _r;function Hg(){if(_r)return _r;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=ue(1-n);t.set([255,255,255,255*ue(s**3.2*.75+s**14)],e*4)}return _r=new bi(t,i,i),_r.magFilter=_r.minFilter=Xe,_r.needsUpdate=!0,_r}var ot=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),Mo=Object.keys(ot).length,Vw=Array.from({length:Mo},(i,t)=>t>=ot.Lx&&t<=ot.Rb||t>=ot.np&&t<=ot.nr?1:t>=ot.sp&&t<=ot.sr?.6:0),oe=(i,t=1,e=0)=>Math.sin(i*t+e),Xi=(i,t)=>(oe(i,.61,t)+oe(i,.37,t*2.3)+oe(i,.173,t*1.7))/2.2,Vn=(i,t,e,n,s,r=0,o=0,a=0)=>{let c=t>0?ot.Lx:ot.Rx;i[c]=e,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=o,i[c+5]=a},ks=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?ot.fLx:ot.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Af=(i,t,e,...n)=>{let s=e>0?ot.Lx:ot.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=vt(i[s+o],n[o]??0,r)};function Ug(i,t,e){let{one:n}=t;n.roll&&Vn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Vn(i,-1,-.12,-.42+.012*oe(e,.9),.55,-.15,.35,-.15),n.stick&&Vn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?ot.Rx:ot.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=vt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?ot.Lx:ot.Rx,c=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[a+l]=vt(i[a+l],c[l],o)}}var Lf={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=ue(Xi(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[ot.hx]=.03*o,i[ot.hy]=-.012-.006*Math.abs(o),i[ot.pr]=.045*o,i[ot.py]=-.05*o,i[ot.sr]=-.06*o+.008*Xi(e,s+4),i[ot.sy]=.05*o+.03*Xi(e*.7,s+2),i[ot.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[ot.pp]=n.hunch*.1;let a=Xi(e*.8,s+9);i[ot.ny]=.42*Math.sign(a)*Hs(Math.abs(a)*1.9-.25),i[ot.np]=.05+.05*Xi(e*.6,s+7)+n.hunch*.12,i[ot.nr]=.05*Xi(e*.5,s+5)-.02*o,i[ot.breath]=Math.sin(e*1.45+s);for(let c of[1,-1]){let l=ue(-o*c);Vn(i,c,.13+n.belly*.06+.012*oe(e,.9,c+s),-.965,.07+.02*oe(e,.7,c*2+s)+n.hunch*.12,0,.12,.05),ks(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}Ug(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),c=ue(a/1.2,.35,1.6),l=t.stride/s.hip,h=.61,u=Math.cos(ke*(r-.03)),d=Math.sin(ke*(r-.06));i[ot.hx]=.026*o.sway*d,i[ot.hy]=-.004-.009*o.bounce*c*Math.cos(ke*2*(r-.045)),i[ot.hz]=.008*Math.sin(ke*2*r),i[ot.py]=-.13*l*.8*u,i[ot.pr]=.045*o.sway*d,i[ot.pp]=.03+n.hunch*.1,i[ot.sp]=.055*c+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(ke*2*r),i[ot.sy]=.24*l*.8*Math.cos(ke*(r-.06)),i[ot.sr]=-.05*o.sway*d,i[ot.np]=.06+n.hunch*.1-.02*Math.cos(ke*2*r-.6),i[ot.ny]=.1*Xi(e*.7,t.luck),i[ot.nr]=.02*o.sway*d,i[ot.breath]=Math.sin(e*2.2);for(let f of[1,-1]){let g=((f>0?r:r+.5)%1+1)%1,[y,m,p]=[0,0,0];if(g<h)y=l*(h/2-g),p=-.42*(1-bt(0,.09,g))+.8*bt(.36,h+.03,g)**1.3;else{let w=(g-h)/(1-h),R=-l*(1-h)*.8,[S,v]=[-l*h/2,l*h/2];y=(2*w**3-3*w*w+1)*S+(w**3-2*w*w+w)*R+(-2*w**3+3*w*w)*v+(w**3-w*w)*R,m=.055*o.bounce**.5*Math.sin(Math.PI*w)**1.2*(.6+.4*c),p=vt(.8,-.42,bt(0,.85,w))}ks(i,f,-.018+.02*(o.sway-1),m,y+.015,p,.1);let b=-.52*o.swing*c**.6*Math.cos(ke*((f>0?r:r+.5)-.045))+.06,M=.965-.12*ue(b+.1)*c;Vn(i,f,.12+n.belly*.07-.1*ue(b),-Math.cos(b)*M,Math.sin(b)*M+n.hunch*.1,0,.15,-.05-.2*b)}if(Ug(i,t,e),n.stick){let f=Math.cos(ke*(r-.05));Vn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(ke*(r-.05))),.48+.16*f,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?ot.Rz:ot.Lz]+=.05*t.lampK*Math.cos(ke*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[ot.hx]*=.2,i[ot.hy]=r+.09-1+.03,i[ot.pr]*=.2,i[ot.pp]=-.06,i[ot.sp]=.1+s.hunch*.4+.02*Xi(e*.6,t.luck),i[ot.py]=0;let a=ue(o+.085-r-.03,0,.6),c=Math.max(0,r-o-.1);for(let l of[1,-1])ks(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*l,c?.25+.12*oe(e,1.6,l):0,.12);for(let l of[1,-1])Af(i,t,l,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Vn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[ot.hz]+=.04,i[ot.sp]+=.13-t.one.hunch*.26,i[ot.sy]+=-n*.24,i[ot.np]=.08,i[ot.ny]=n*.05,ks(i,n,.02,0,.12,0,.1),ks(i,-n,.02,0,-.13,.12,.3),Vn(i,n,-.12,-.2+.012*oe(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[ot.sp]-=.06,i[ot.sr]+=n*.05,i[ot.np]=-.24,i[ot.ny]=n*.22,i[ot.hy]+=.006,Vn(i,n,.48+.02*oe(e,.8),.42+.02*oe(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[ot.sp]-=.07,i[ot.np]=-.42+.03*Xi(e,t.luck),i[ot.ny]=.22*Xi(e*.5,t.luck+1),i[ot.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=bt(0,.16,n)*(1-bt(.62,.98,n));i[ot.sp]=t.one.hunch*.3-.02-.08*s,i[ot.hx]=.03*oe(e,.785),i[ot.pr]=.04*oe(e,.785),i[ot.sr]=-.07*oe(e,.785,-.3),i[ot.np]=.02-.3*s,i[ot.ny]=.16*oe(e,.39),i[ot.nr]=.07*oe(e,.785,.6),i[ot.breath]=2.2*s-.6;for(let r of[1,-1])Af(i,t,r,vt(0,.52,s),vt(-.55,-.26,s),vt(.42,.62,s)+.04*oe(e,1.1,r),.35,vt(.6,1.4,s),-.2)},write(i,t,e){i[ot.sp]+=.12,i[ot.np]=.42,i[ot.ny]=-.08,Vn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=bt(.86,1,n);Vn(i,-1,vt(-.12,-.42,ue(n/.86)*(1-s))+.012*oe(e,17),-.4+.012*oe(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[ot.sp]-=.05;for(let n of[1,-1])Vn(i,n,-.1,-.5+.008*oe(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=oe(e,7.2);i[ot.sr]+=n*.07,i[ot.np]=-.08,i[ot.nr]=-n*.09,Vn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[ot.pp]=.42,i[ot.sp]=.62,i[ot.np]=.75,i[ot.ny]=0,i[ot.sy]=0,i[ot.hz]=-.1,i[ot.hy]-=.015,i[ot.hx]=0,i[ot.pr]=0;for(let e of[1,-1])ks(i,e,0,0,0,0,.12),Af(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[ot.tip]=1,i[ot.sp]=.3+.012*n,i[ot.np]=.38,i[ot.nr]=-.2,i[ot.breath]=n*1.8,ks(i,1,.02,0,.12,.5,0),ks(i,-1,.02,0,0,.5,0),Vn(i,1,-.12,.1,.86,.1,.9,0),Vn(i,-1,-.3,-.36,.5,.2,.5,0)}},Vg=i=>Array.from({length:i},()=>new B),[qe,fe,Dn,yr,$a,Rf,Fg]=Vg(7),[xs,$n,Za]=[new nn,new nn,new nn],Gw=new jt,Ww=new li,Hn=(i,t,e,n,s="YXZ")=>i.setFromEuler(Ww.set(t,e,n,s));function gs(i,t,e){return $a.copy(t).negate().normalize(),Rf.copy(e).addScaledVector($a,-e.dot($a)).normalize(),Fg.crossVectors($a,Rf),i.setFromRotationMatrix(Gw.makeBasis(Fg,$a,Rf))}var Pf=class{constructor(t,e){this.one=t,this.J=e,this.luck=Ka(t.seed+77)()*40,this.group=new Ge,this.bones=e.at.map((s,r)=>{let o=new no;return o.name=Object.keys(Q)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new B(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[Q.armL,Q.foreL,Q.handL,1],[Q.armR,Q.foreR,Q.handR,-1],[Q.legL,Q.shinL,Q.footL,1],[Q.legR,Q.shinR,Q.footR,-1]].map(([s,r,o,a],c)=>{let[l,h]=[n(s,r),n(r,o)],u=new B(0,0,1);return{a:s,b:r,c:o,side:a,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:gs(new nn,l,u).invert(),lq:gs(new nn,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Mo),this.one1=new Float32Array(Mo),this.still=new Float32Array(Mo),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?Hs(this.lampK):0,Hs(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*ue(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Lf.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=ue(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let c=Hs(a.w)*a.k;if(c<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<Mo;h++)e[h]=vt(e[h],s[h],Hs(a.w));continue}let l=o===this.above;n.set(l?e:s),Lf[a.name](n,this,r);for(let h=0;h<Mo;h++)e[h]=vt(e[h],n[h],c*(l?Vw[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(c=>c.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,c=(m,p,b)=>{n[m].position.copy(p),n[m].quaternion.copy(b)},l=(m,p)=>qe.copy(r[m]).sub(r[p]).applyQuaternion(n[p].quaternion).add(n[p].position),h=s[ot.tip],u=this.tipQ??=new nn;if(Hn(u,0,0,h*-Math.PI*.5),Hn(xs,s[ot.pp],s[ot.py],s[ot.pr]).premultiply(u),fe.set(s[ot.hx]*a,r[Q.pelvis].y+s[ot.hy]*a,s[ot.hz]*a),h<.01){let m=1/0;for(let p of[this.limbs[2],this.limbs[3]]){this.ankle(p,Dn);let[b,M]=[Dn.x-(fe.x+r[p.a].x),Dn.z-fe.z],w=Dn.y+Math.sqrt(Math.max(.01,((p.u+p.l)*.994)**2-b*b-M*M));m=m===1/0?w:-.008*Math.log(Math.exp(-m/.008)+Math.exp(-w/.008))}fe.y=Math.min(fe.y,m+r[Q.pelvis].y-r[Q.legL].y)}fe.y=vt(fe.y,.15*e.k*o.wide+.02,h),fe.x-=h*.3*e.k,c(Q.pelvis,fe,xs);let d=s[ot.breath];Hn($n,s[ot.sp]*.45,s[ot.sy]*.4,s[ot.sr]*.5),n[Q.spine].quaternion.copy(xs).multiply($n),n[Q.spine].position.copy(l(Q.spine,Q.pelvis)),Hn($n,s[ot.sp]*.55-d*.011,s[ot.sy]*.6,s[ot.sr]*.5),n[Q.chest].quaternion.copy(n[Q.spine].quaternion).multiply($n),n[Q.chest].position.copy(l(Q.chest,Q.spine)),n[Q.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[ot.py]+s[ot.sy],[g,y]=[s[ot.np],s[ot.ny]];this.eye.w>.001&&(y=vt(y,ue(this.eye.yaw-f,-1.25,1.25),this.eye.w),g=vt(g,ue(this.eye.pitch,-.85,.8),this.eye.w)),Hn($n,g,f+y,s[ot.nr]+s[ot.sr]*.3).premultiply(u),Za.copy(n[Q.chest].quaternion).slerp($n,.5),c(Q.neck,l(Q.neck,Q.chest),Za),c(Q.head,l(Q.head,Q.neck),$n),Hn(this.yawQ??=new nn,0,f,0).premultiply(u);for(let m of this.limbs){let{side:p}=m;if(m.isArm){let b=p>0?ot.Lx:ot.Rx;fe.set(s[b]*p,s[b+1],s[b+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let M=bt(-.4,.8,s[b+1]);l(m.a,Q.chest),qe.y+=M*.035*e.k+d*.0022,qe.addScaledVector(Dn.set(p,0,0).applyQuaternion(n[Q.chest].quaternion),-M*.022*e.k);let w=p>0?this.goalL:this.goalR;w&&w.w>.001&&fe.lerp(Dn.copy(w.at).sub(qe),w.w),Dn.set(-p*.42-p*s[b+3],.3+1.4*ue(s[b+1]),.9).applyQuaternion(this.yawQ),this.bend(m,qe,fe,Dn),$n.copy(n[m.b].quaternion),n[m.c].quaternion.copy($n).multiply(Hn(Za,-s[b+5],-p*s[b+4],0))}else{let b=p>0?ot.fLx:ot.fRx;this.ankle(m,fe),Hn($n,s[b+3],s[b+4]*p,0),l(m.a,Q.pelvis),h>0&&(yr.set(r[m.c].x+.01*p,-a*(p<0?.56:.66),a*(.14+s[b+2])).applyQuaternion(u).add(qe),p<0&&(yr.y=Math.max(yr.y,.05)),fe.lerp(yr,h),$n.slerp(Hn(Za,.5,0,0).premultiply(u),h)),fe.sub(qe),Dn.set(p*(.12+s[b+4]*.6),.25,1).applyQuaternion(Hn(Za,0,s[ot.py]*.5,0)).normalize(),h>0&&Dn.lerp(yr.set(0,.3,1).applyQuaternion(u),h),this.bend(m,qe,fe,Dn),n[m.c].quaternion.copy($n)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?ot.fLx:ot.fRx,c=s[a+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=o[e],[f,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[a]*r.hip*t,s[a+1]*r.hip+u*g+l*f,s[a+2]*r.hip+d+l-l*g+u*f)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,c=ue(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),l=yr.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(o*o-a*a+c*c)/(2*c),d=Math.sqrt(Math.max(0,o*o-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let f=r[t.b].position.copy(e).addScaledVector(l,u).addScaledVector(h,d),g=r[t.c].position.copy(e).addScaledVector(l,c),y=new B().subVectors(f,e),m=new B().subVectors(g,f);gs(r[t.a].quaternion,y,h).multiply(t.uq),gs(r[t.b].quaternion,m,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(P,F)=>(qe.copy(e[F].position).sub(e[P].position).applyQuaternion(xs.copy(this.tipQ).invert()),Math.atan2(qe.z,-qe.y)),[c,l,h,u]=[a(Q.legL,Q.shinL),a(Q.legR,Q.shinR),a(Q.shinL,Q.footL),a(Q.shinR,Q.footR)],d=(P,F,z=130,V=15)=>{let C=`v${P}`;if(!(t>0)||t>.2){n[P]=F,n[C]=0;return}let D=Math.ceil(t/.012);for(let O=0;O<D;O++)n[C]+=((F-n[P])*z-n[C]*V)*(t/D),n[P]+=n[C]*(t/D)},f=Math.max(c,l),g=bt(.8,1.3,f);d("f",Math.max(0,f)*vt(.9,.98,g)),d("f2",vt(ue(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let y=Math.min(c,l);d("b",vt(Math.min(0,y)*.85,.2,g)),d("b2",vt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let m=.012*oe(this.time,1.7,this.luck),p=(P,F,z,V=0)=>{let C=P===Q.skirtF2||P===Q.skirtB2?qe.copy(s[P]).sub(s[F]).applyQuaternion(e[F].quaternion).add(e[F].position):qe.copy(s[P]).sub(s[Q.pelvis]).applyQuaternion(e[Q.pelvis].quaternion).add(e[Q.pelvis].position);e[P].position.copy(C),Hn(e[P].quaternion,-z,this.now[ot.py]*.7,V).premultiply(this.tipQ)};p(Q.skirtF,Q.pelvis,n.f+m),p(Q.skirtB,Q.pelvis,n.b-m);let b=(c+l)/2;p(Q.skirtL,Q.pelvis,vt(c*.42+b*.1,f*.9,g),this.now[ot.pr]*.5+g*.05),p(Q.skirtR,Q.pelvis,vt(l*.42+b*.1,f*.9,g),this.now[ot.pr]*.5-g*.05),p(Q.skirtF2,Q.skirtF,n.f2+m*2),p(Q.skirtB2,Q.skirtB,n.b2-m*2);let M=this.group.matrixWorld,w=qw.copy(M).invert(),R=(P,F,z,V,C)=>{let D=fe.copy(F).applyMatrix4(M),O=this.swing[P];(!O||!(t>0)||t>.2||O.at.distanceTo(D)>z*4+.5)&&(O=this.swing[P]={at:D.clone().setY(D.y-z),v:new B});let K=Math.max(1,Math.ceil(t/.01)),W=t/K;for(let k=0;k<K&&W>0;k++)O.v.y-=9.8*W,O.v.x+=C*oe(this.time,1.3,this.luck)*W,O.v.z+=C*oe(this.time,.9,this.luck+1)*W,O.v.multiplyScalar(Math.exp(-V*W)),Dn.copy(O.at).addScaledVector(O.v,W).sub(D).setLength(z).add(D),O.v.subVectors(Dn,O.at).divideScalar(W),O.at.copy(Dn);return yr.copy(O.at).applyMatrix4(w).sub(F)},S=(P,F)=>{let z=P>0?Q.handL:Q.handR;return F.set(-P*.014,-.075*r.k,.018).applyQuaternion(e[z].quaternion).add(e[z].position)};this.palm=S;let v=S(-o.lampHand,e[Q.lamp].position),E=R("lamp",v,.34,3.4,.1);if(Hn(xs,0,this.now[ot.py]+this.now[ot.sy],0),Dn.set(0,0,1).applyQuaternion(xs),gs(e[Q.lamp].quaternion,E,Dn),o.scarf){let P=e[Q.tail];P.position.copy(qe.copy(s[Q.tail]).sub(s[Q.chest]).applyQuaternion(e[Q.chest].quaternion).add(e[Q.chest].position));let F=new B(0,0,1).applyQuaternion(e[Q.chest].quaternion),z=(W,k)=>{let G=W.dot(F);return G<k&&W.addScaledVector(F,k-G),W},V=s[Q.tail].distanceTo(s[Q.tail2]),C=z(R("tail",P.position,V,3,.7).clone(),.03*r.k+o.belly*.03),D=s[Q.tail2].clone().sub(s[Q.tail]);gs(P.quaternion,C,F).multiply(gs($n,D,Bg).invert());let O=e[Q.tail2];O.position.copy(qe.copy(D).applyQuaternion(P.quaternion).add(P.position));let K=z(R("tail2",O.position,V,3,1.2).clone(),-.01);gs(O.quaternion,K,F).multiply(gs($n,D.setX(0).setZ(0),Bg).invert())}if(o.cup||o.stick){let P=e[Q.tool];S(-1,P.position);let F=[...this.layers,...this.above].reduce((z,V)=>["write","carry","sleep"].includes(V.name)?Math.max(z,Hs(V.w)*V.k):z,this.holdR);if(P.scale.setScalar(Math.max(1e-4,1-bt(.2,.6,F))),o.cup)P.position.add(qe.set(.03,.03,.02).applyQuaternion(this.yawQ)),Hn(P.quaternion,0,this.now[ot.py]+this.now[ot.sy]-2.2,0);else{let z=r.hip*.93,V=this.layers.find(O=>O.name==="walk")?.w??0,C=Math.sin(ke*(this.phase-.1))*.17*Hs(V)+.05;Hn(P.quaternion,C,this.now[ot.py]*.5,.05);let D=P.position.y-Math.cos(C)*z;(D<0||V<.5)&&(P.position.y-=D)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},qw=new jt,Bg=new B(0,0,1);function Df(i={}){if(i.who==="plumb")return Xw(i);let{detail:t=1,pointLight:e=!1}=i,n=Ow(i),{clay:s,J:r}=kw(n,t),o=new Pf(n,r),{group:a,bones:c}=o;a.name=i.who??"somebody";let l=s.slots.length,h=new Ae,u=new Float32Array(l*3),d=new Float32Array(l*2),f=zg.map(k=>new Yt(n.colors[k]));for(let k=0;k<l;k++){let G=f[s.slots[k]],Z=s.shades[k];u.set([G.r*Z,G.g*Z,G.b*Z],k*3),d.set([s.slots[k]===ft.glass?1:0,s.warms[k]],k*2)}h.setAttribute("position",new qt(s.points,3)),h.setAttribute("normal",new qt(s.normals,3)),h.setAttribute("color",new fn(u,3)),h.setAttribute("wear",new fn(d,2)),h.setAttribute("skinIndex",new Zo(s.bones,4)),h.setAttribute("skinWeight",new qt(s.weights,4));let g=s.index.findIndex(k=>k>=s.lampFrom);h.setIndex(s.index);let y=i.material??kg(new rr({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),m=new Jo(h,y);m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;let p=c.map(k=>new jt().makeTranslation(k.position.clone().negate()));p[Q.lamp].identity(),p[Q.tool].identity(),a.add(m),m.bind(new jo(c,p),new jt);let b=new to(new Qs({map:Hg(),color:wo,blending:os,depthWrite:!1,transparent:!0,opacity:0}));b.scale.setScalar(.62),b.visible=!1,c[Q.lamp].add(b),b.position.y=-.17;let M=e?new is(wo,0,9,1.7):void 0;M&&(y.userData.dress&&(y.userData.dress.lampSelf.value=.3),c[Q.lamp].add(M),M.position.y=-.17);let w={left:new Ge,right:new Ge,both:new Ge};a.add(w.left,w.right,w.both);let R={},S=!1,v=0,E,P,F,z,V=new B(1/0),C=0,D=Ka(n.seed)()*90,O=(k,G)=>k.head?k.head(G):k.userData?.person?k.userData.person.head(G):k.isObject3D?k.getWorldPosition(G):G.copy(k),K={get light(){return v},set light(k){v=k,k>0&&(S=!0)},get visible(){return S},set visible(k){S=k,k||(v=0)},color:y.userData.dress?.lampColor.value??wo.clone(),pointLight:M,position:(k=new B)=>c[Q.lamp].localToWorld(k.set(0,-.17,0))},W={who:i.who,group:a,mesh:m,material:y,lantern:K,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(k,G=1,{seconds:Z=.55,seat:at}={}){if(!Lf[k])throw new Error(`No pose is called ${k}`);at!==void 0&&(o.seat=at);let dt=o.layers.at(-1);return dt.name===k?dt.goal=G:(k==="walk"&&(o.phase=.86),o.layers.push({name:k,w:0,k:G,goal:G,seconds:Z})),W},over(k,G=1,{seconds:Z=.5}={}){for(let dt of o.above)dt.leaves=dt.name!==k;if(!k)return W;let at=o.above.find(dt=>dt.name===k);return at?Object.assign(at,{goal:G,seconds:Z}):o.above.push({name:k,w:0,k:G,goal:G,seconds:Z}),W},lookAt(k){return P=k??void 0,W},reachFor(k){return F=k??void 0,W},go(k,G,Z=1.1*Math.sqrt(r.hip/.86)){return z?.done(!1),new Promise(at=>{z={x:k,z:G,speed:Z,v:0,done:at},W.pose("walk")})},hold(k,G="right"){let Z=R[G];return Z&&w[G].remove(Z),R[G]=k??void 0,k&&w[G].add(k),Z},hand(k,G=new B){return a.localToWorld(o.palm(k==="left"?1:-1,G))},head(k=new B){return c[Q.head].localToWorld(k.set(0,r.skull*.75,0))},update(k){if(z){let[tt,ht]=[z.x-a.position.x,z.z-a.position.z],_t=Math.hypot(tt,ht);z.v+=ue(Math.min(z.speed,.25+_t*1.6)-z.v,-k*2.4,k*2.4);let Ct=Math.min(_t,z.v*k);if(_t>.02){let It=(Math.atan2(tt,ht)-a.rotation.y+Math.PI*3)%ke-Math.PI;a.rotation.y+=It*(1-Math.exp(-k*6)),a.position.x+=tt/_t*Ct,a.position.z+=ht/_t*Ct}else{let{done:Mt}=z;z=void 0,W.pose("stand",1,{seconds:.45}),Mt(!0)}}a.updateMatrixWorld();let G=qe.setFromMatrixPosition(a.matrixWorld);if(k>0&&V.x!==1/0){let tt=Math.hypot(G.x-V.x,G.z-V.z)/k/a.scale.x;C=tt<12?vt(C,tt,1-Math.exp(-k*9)):C}V.copy(G),o.pace=W.speed??(C>.04?C:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((S?1:0)-o.lampK)*(1-Math.exp(-k*7));for(let[tt,ht]of[["holdL",R.left||R.both],["holdR",R.right||R.both],["holdBoth",R.both]])o[tt]+=((ht?1:0)-o[tt])*(1-Math.exp(-k*8));if(o.eye.w+=((P?1:0)-o.eye.w)*(1-Math.exp(-k*5)),P){O(P,fe),a.worldToLocal(fe).sub(c[Q.head].position),fe.y-=r.skull;let tt=1-Math.exp(-k*7);o.eye.yaw+=(Math.atan2(fe.x,fe.z)-o.eye.yaw)*tt,o.eye.pitch+=(-Math.atan2(fe.y,Math.hypot(fe.x,fe.z))-o.eye.pitch)*tt}let Z=[...o.layers,...o.above].find(tt=>["reach","lift","wave"].includes(tt.name)&&!tt.leaves),at=!Z||Z.name==="reach"?o.giving:Z.name==="lift"?o.raises:o.waves;for(let[tt,ht]of[["goalL",1],["goalR",-1]]){let _t=o[tt]??={at:new B,w:0};_t.w+=((F&&Z&&ht===at?Z.w*Z.k:0)-_t.w)*(1-Math.exp(-k*9)),F&&ht===at&&(O(F,fe),a.worldToLocal(fe),fe.y+=.05,_t.w<.05?_t.at.copy(fe):_t.at.lerp(fe,1-Math.exp(-k*12)))}o.update(k),w.left.position.copy(o.palm(1,qe)),w.right.position.copy(o.palm(-1,qe)),w.both.position.copy(w.left.position).add(w.right.position).multiplyScalar(.5),Hn(xs,0,o.now[ot.py]+o.now[ot.sy],0);for(let tt of Object.values(w))tt.quaternion.copy(xs);E!==S&&(E=S,h.setDrawRange(0,S?1/0:g));let dt=o.time*1+D,Dt=v*(1+.035*Math.sin(dt*11.3)*Math.sin(dt*7.1)+.03*Math.sin(dt*3.7));y.userData.dress&&(y.userData.dress.lampLight.value=Dt,c[Q.lamp].updateWorldMatrix(!1,!1),K.position(y.userData.dress.lampAt.value)),b.visible=Dt>.004,b.material.opacity=Math.min(1,Dt)*.6,M&&(M.intensity=Dt*1.5)},dispose(){h.dispose(),i.material||y.dispose(),b.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function Xw({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Ge;n.name="plumb";let s=new Ge;n.add(s);let r=i/.34,o=(D,O,K)=>{let W=Ri(D);return new ra(Array.from({length:K+1},(k,G)=>{let[Z,at]=W(G/K);return new xt(Math.max(0,at)*r,Z*r)}),O)},a=new rr({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};a.onBeforeCompile=D=>{D.uniforms.uFire=c,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=kg(new rr({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new se(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new se(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new se(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new se(new ir(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let D of s.children)D.castShadow=!0;let u=new to(new Qs({map:Hg(),color:wo,blending:os,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new se(new ni(.0011*r,.0017*r,.34*r,5,8,!0),new Rs({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:os,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new qt(Array.from({length:f.count},(D,O)=>{let K=ue(.5-f.getY(O)/(.34*r))**1.6;return[K,K,K]}).flat(),3)),d.position.y=.318*r,s.add(d);let g=e?new is(wo,2,8,1.7):void 0;g&&s.add(g);let y=1,[m,p]=["stand",1],b,M,w=t*3.7,R,S=new B(1/0),[v,E,P,F]=Vg(4),z=new Ge;s.add(z);let V=1.25,C={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return y},set light(D){y=D},visible:!0,pointLight:g,position:(D=new B)=>s.getWorldPosition(D)},speed:void 0,pose(D,O=1){return m=D,p=O,C},over(D,O=1){return D&&C.pose(D,O),C},lookAt(D){return b=D??void 0,C},reachFor(D){return M=D??void 0,C},go(D,O,K=1.2){return new Promise(W=>{R={x:D,z:O,v:K,done:W}})},hold(D){let O=z.children[0];return z.clear(),D&&z.add(D),O},hand:(D,O=new B)=>s.localToWorld(O.set(0,-.2*r,0)),head:(D=new B)=>s.getWorldPosition(D),update(D){w+=D;let O=w;if(R){let[at,dt]=[R.x-n.position.x,R.z-n.position.z],Dt=Math.hypot(at,dt),tt=Math.min(Dt,Math.min(R.v,Dt*2+.05)*D);if(Dt>.01)n.position.x+=at/Dt*tt,n.position.z+=dt/Dt*tt;else{let{done:ht}=R;R=void 0,ht(!0)}}n.updateMatrixWorld(),qe.setFromMatrixPosition(n.matrixWorld),D>0&&S.x!==1/0&&v.lerp(fe.subVectors(qe,S).divideScalar(D).clampLength(0,6),1-Math.exp(-D*6)),S.copy(qe),P.set(.05*oe(O,.7),V+.05*oe(O,1.3)+.02*oe(O,2.9),.05*oe(O,.9,1));let[K,W,k]=[.05*oe(O,1.1),.05*oe(O,.8,2),1];(m==="sleep"||m==="sit")&&(P.y=vt(V,m==="sleep"?.3:.75,p)+.02*oe(O,.8),k=m==="sleep"?.35+.08*oe(O,.9):1),m==="bow"&&(K=.75*p),m==="wave"&&(W=.45*p*oe(O,7)),m==="look"&&(K=-.35*p),m==="lift"&&(P.y+=.5*p),m==="reach"&&(P.z+=.35*p),m==="sing"&&(P.y+=.08*oe(O,1.57),k=1+.25*oe(O,1.57)),m==="write"&&(P.x+=p*(.16*oe(O,.8)+.02*oe(O,9)),P.z+=.2+.03*oe(O,7.3),P.y-=.12,W=.12*oe(O,9)),M&&P.lerp(n.worldToLocal(Og(M,F)).setY(F.y+.2*r),p),b&&(n.worldToLocal(Og(b,F)).sub(P).normalize(),K+=.22*F.z,W-=.22*F.x),fe.copy(v).applyQuaternion(n.getWorldQuaternion(xs).invert()),K+=ue(fe.z*.2,-.6,.6),W-=ue(fe.x*.2,-.6,.6);let G=D>0?1-Math.exp(-D*5):1;s.position.lerp(P,G),E.x+=(K-E.x)*(D>0?1-Math.exp(-D*7):1),E.z+=(W-E.z)*(D>0?1-Math.exp(-D*7):1),s.rotation.set(E.x,O*.25,E.z);let Z=y*k*(1+.03*oe(O,9));c.value=Z,u.material.opacity=ue(Z)*.55,d.material.opacity=.7*ue(Z),g&&(g.intensity=2.2*Z)},dispose(){s.traverse(D=>{D.geometry?.dispose(),D.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=C,C.update(0),C}var Og=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var Cf=4;var qA=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Cf-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Cf*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Cf.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var vs=(i,[t,e,n],s=0)=>{let r=i.index?i.toNonIndexed():i,o=r.attributes.position.count;return r.setAttribute("paint",new qt(Array.from({length:o},()=>[t,e,n,s]).flat(),4)),r.deleteAttribute("uv"),r},Gg=new be({side:sn,uniforms:Je,vertexShader:"attribute vec4 paint; varying vec3 at_, n_, l_; varying vec4 paint_; void main(){ l_ = position; paint_ = paint; at_ = (modelMatrix * vec4(position, 1.)).xyz; n_ = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 at_, n_, l_; varying vec4 paint_;
${yn}
void main(){
  ${Yn}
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
}`}),Yw=ds(5),Zn=(i,t)=>i+(t-i)*Yw(),Nf=[.36,.3,.25],So={x:-1.55,y:.46,z:-2.2,turn:.36},Bf=(()=>{let i=[];for(let s=0;s<58;s++){let r=Zn(.155,.18),o=Zn(.75,1.2),a=new Fi(r,.035,Zn(1.24,1.34),1,1,4);a.rotateX(Zn(-.012,.012)).rotateY(Zn(-.02,.02)).rotateZ(Zn(-.02,.02)),a.translate(-s*.19-.08,Zn(-.006,.006),Zn(-.03,.03)),i.push(vs(a,Nf.map(c=>c*o),1))}for(let s of[-.5,.5])i.push(vs(new Fi(11,.12,.09).translate(-11/2-.05,-.08,s),Nf.map(r=>r*.6),0));for(let s=0;s<6;s++)for(let r of[-.66,.66]){let o=s===0?r>0?.62:1.75:Zn(.05,.34),a=new ni(Zn(.055,.065),.075,o+1.2,12,6),c=a.attributes.position,[l,h]=[Zn(-.03,.03),Zn(-.03,.03)];for(let u=0;u<c.count;u++)c.setX(u,c.getX(u)+c.getY(u)*l+Math.sin(c.getY(u)*7+s)*.004),c.setZ(u,c.getZ(u)+c.getY(u)*h);if(a.computeVertexNormals(),i.push(vs(a.translate(-.18-s*1.95,(o-1.2)/2,r),Nf.map(u=>u*Zn(.6,.85)),2)),s===0)for(let u=0;u<4;u++)i.push(vs(new ir(.068,.013,6,18).rotateX(Math.PI/2+Zn(-.1,.1)).translate(-.18,(r>0?.36:.5)+u*.024,r),[.62,.52,.36]))}i.push(vs(new ni(.011,.011,.42,6).rotateZ(Math.PI/2).translate(0,1.7,-.66),[.12,.13,.15])),i.push(vs(new ni(.004,.004,.16,5).translate(.18,1.62,-.66),[.12,.13,.15]));let e=new se(new ni(.075,.062,.19,20,6).translate(.18,1.45,-.66),new be({uniforms:Je,vertexShader:"varying vec3 l_, n_, at_; void main(){ l_ = position; n_ = normalize(mat3(modelMatrix) * normal); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",fragmentShader:`varying vec3 l_, n_, at_; ${yn} void main(){ ${Yn} float y = (l_.y - 1.45) / .19; float rib = .72 + .28 * smoothstep(.0, .25, abs(fract(y * 7.) - .5)); vec3 c = mix(vec3(1.,.30,.07), vec3(1.,.66,.28), exp(-y * y * 9.)) * (1.25 * exp(-y * y * 4.)) * rib * (.96 + .04 * sin(time * 8.)); if (abs(y) > .485) c = vec3(.04); gl_FragColor = vec4(c, 1.); }`})),n=new Ge;return n.add(new se(Ef(i),Gg),e),n.position.set(So.x,So.y,So.z),n.rotation.y=So.turn,_n.add(n),n})();Bf.updateMatrixWorld();Je.lightAt.value[2].copy(Bf.localToWorld(new B(.18,1.42,-.62)));function $w(){let[i,t]=[40,16],e=[];for(let n of[0,1]){let s=[],r=[];for(let a=0;a<=i;a++){let c=a/i*2-1,l=.62*(1-Math.abs(c)**(c>0?2.6:3.8))**.8*(1-n*.06)+.012,h=.34+.16*Math.abs(c)**2.4+(c>0?.06*c:0),u=-.12+.13*Math.abs(c)**4+n*.04;for(let d=0;d<=t;d++){let f=d/t*Math.PI-Math.PI/2,g=Math.sin(f);s.push(c*1.75*(1+.05*Math.abs(g)),u+(h-u)*(1-Math.cos(f)**1.25)-n*.004*Math.abs(g),l*Math.sign(g)*Math.abs(g)**.72),a<i&&d<t&&r.push(a*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d,(a+1)*(t+1)+d,a*(t+1)+d+1,(a+1)*(t+1)+d+1)}}let o=new Ae;o.setAttribute("position",new qt(s,3)),o.setIndex(r),o.computeVertexNormals(),e.push(vs(o,n?[.4,.29,.2]:[.2,.26,.31],0))}for(let[n,s]of[[-.95,.95],[.05,1.18],[.95,.86]])e.push(vs(new Fi(.24,.035,s).translate(n,.2,0),[.42,.31,.22],1));for(let n of[-1,1]){let s=new Bi(Array.from({length:24},(r,o)=>{let a=o/23*2-1;return new B(a*1.75*1.05,.35+.16*Math.abs(a)**2.4+(a>0?.06*a:0),n*(.62*Math.max(0,1-Math.abs(a)**(a>0?2.6:3.8))**.8+.018))}));e.push(vs(new sr(s,48,.022,6),[.52,.39,.26],0))}return Ef(e.map(n=>(n.deleteAttribute("uv"),n)))}var Zw=$w(),Uf=[];function Wg(i,t,e,n){let s=new se(Zw,Gg);return s.position.set(i,0,t),s.rotation.y=e,_n.add(s),Uf.push({mesh:s,turn:e,beat:n,people:[]}),Uf.at(-1)}var Kw=new la(7314136,728112,1.15),qg=new da(14258052,.7);qg.position.set(-.3,.22,-.95);var Hh=new is(16751176,1.4,0,1.6),Xg=new is(16752716,.7,0,1.8);Xg.position.copy(Je.lightAt.value[2]);_n.add(Kw,qg,Hh,Xg);var Of=[];function Jw(i,t,{seat:e=.2,...n}={}){let s=Df({who:i,...n});return s.pose("sit",1,{seat:e,seconds:0}),t.add(s.group),Of.push(s),s}var br=Jw("jonas",_n,{seat:So.y});{let i=Bf.localToWorld(new B(-.3,0,.18));br.group.position.set(i.x,0,i.z),br.group.rotation.y=So.turn+Math.PI/2-.55}Wg(-3.2,-.95,.5,0);var Yg=[[15.2,-26.5,-.5,[["ida",-.9,1],[{child:!0,seed:5},.55,-1]]],[2.5,-21,.7,[["tomas",0,1]]],[27,-34,.2,[["amara",.1,1]]],[9,-45,2.6,[["nora",-.8,1],["elif",.8,-1]]],[33,-19,-.9,[["yuki",0,1]]]].map(([i,t,e,n],s)=>{let r=Wg(i,t,e,s*1.7+1);for(let[o,a,c]of n){let h=Df({...typeof o=="string"?{who:o}:o,detail:.7,props:!1});h.pose("sit",1,{seat:.22,seconds:0}),h.group.position.set(a,0,0),h.group.rotation.y=c*Math.PI/2,r.mesh.add(h.group),Of.push(h),r.people.push(h)}return r}),Ff=[],jw=(i,t,e,n,s,{seed:r=3,heads:o=.22}={})=>{let a=ds(r);for(let c=0;c<e;c++){let[l,h]=[a()*6.283,Math.sqrt(a())*n];Ff.push([i+Math.cos(l)*h*1.5,t+Math.sin(l)*h*.7,s*(.62+.45*a()),a()*6.283,.12+.5*a()**2,a()<o?1:0])}};function $g(i){Ff.length=0;for(let r of i)jw(...r);let[t,e]=[[],[]];for(let r of Ff)(r[5]?e:t).push(r);let n=(r,o)=>{let[a,c]=[[],[]];for(let h=0;h<=r;h++)a.push(-o,h/r,0,0,h/r,o*.7,o,h/r,0);for(let h=0;h<r;h++)for(let u=0;u<2;u++)c.push(h*3+u,h*3+u+1,h*3+u+3,h*3+u+1,h*3+u+4,h*3+u+3);let l=new Ae;return l.setAttribute("position",new qt(a,3)),l.setIndex(c),l},s=(r,o,a)=>{let c=new rs;c.setAttribute("position",r.attributes.position),c.setIndex(r.index),c.setAttribute("root",new ei(new Float32Array(o.flatMap(([h,u,d,f])=>[h,u,d,f])),4)),c.setAttribute("bend",new ei(new Float32Array(o.map(h=>h[4]*(a?.35:1))),1)),c.instanceCount=o.length;let l=new se(c,new be({side:sn,uniforms:{...Je,brush:zf},vertexShader:`attribute vec4 root; attribute float bend; uniform float time; uniform vec4 brush; varying vec3 at_, n_; varying float up_;
void main(){
  float y = position.y, k = y * y;
  ${a?"float thick = y > .80 && y < .955 ? 3.4 * smoothstep(.80, .815, y) * smoothstep(.955, .94, y) + .35 : .35;":"float thick = pow(1. - y, .55) * (.6 + .6 * smoothstep(0., .2, y));"}
  vec3 p = vec3(position.x * thick, y * root.z, position.z * thick);
  float wind = sin(time * .8 + root.x * .9 + root.y * .6) * .030 + sin(time * 1.9 + root.x * 3.) * .010;
  float c = cos(root.w), s = sin(root.w);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  vec2 lean = vec2(c, s) * bend * k * root.z * .75 + vec2(wind, wind * .4) * k * root.z;
  vec2 away = root.xy - brush.xy; lean += normalize(away + 1e-4) * brush.z * exp(-dot(away, away) * 3.) * k;
  p.xz += lean; p.y -= dot(lean, lean) * .42 / root.z;
  at_ = vec3(root.x, 0., root.y) + p; up_ = y;
  n_ = normalize(vec3(s, .25, c) + vec3(position.x * 60. * c, 0., 0.));
  gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.);
}`,fragmentShader:`varying vec3 at_, n_; varying float up_;
${yn}
void main(){
  ${Yn}
  vec3 v = normalize(cameraPosition - at_), n = normalize(n_); if (dot(n, v) < 0.) n = -n;
  vec3 base = ${a?"up_ > .80 && up_ < .955 ? vec3(.24,.12,.065) * (.7 + .6 * n2(at_.xy * 6.)) :":""} mix(vec3(.10,.15,.09), vec3(.30,.32,.16), up_);
  // Light goes through a leaf as well.
  vec3 c = base * (lit(at_, n) + lit(at_, -n) * .7);
  c += rim(n, v, 3.) * skyAt(reflect(-v, n)) * .10;
  gl_FragColor = vec4(c, 1.);
}`}));return l.frustumCulled=!1,l};for(let r of kh.children.slice())kh.remove(r),r.geometry.dispose();kh.add(s(n(12,.0095),t,!1),s(n(40,.0062),e,!0))}var zf={value:new Jt(0,0,0,0)},kh=new Ge;_n.add(kh);function Zg(i,t){for(let{mesh:e,turn:n,beat:s}of Uf)e.position.y=.02+Math.sin(t*.8+s)*.012,e.rotation.set(Math.sin(t*.63+s)*.018,n+Math.sin(t*.21+s)*.03,Math.sin(t*.71+s*2)*.012);for(let e of Of)e.update(i)}var tS=Kt.bed({frequency:340,breath:.17,wet:.2}),eS=Kt.bed({frequency:2600,type:"bandpass",q:.5,breath:.08,pan:.4}),nS=Kt.bed({frequency:900,type:"bandpass",q:7,wet:.3}),[Kg,Jg]=[0,0],Me={shore(i=Kg,t=Jg){[Kg,Jg]=[i,t],tS.set({loud:.085*i,frequency:240+180*i},1.2),eS.set({loud:.01*t},1.5)},letter(i,{late:t=0,loud:e=.1,pan:n=0,voice:s="paper"}={}){/\p{L}|\p{N}/u.test(i)&&Kt.note(s,Id[7+i.toLowerCase().codePointAt(0)*5%9],{loud:e,late:t,pan:n,wet:.55})},pen:(i=0)=>Kt.air({from:3200+Math.random()*1800,to:2300,seconds:.07+Math.random()*.05,loud:.016,q:1.4,late:i}),wipe(){Kt.air({from:700,to:1700,seconds:.26,loud:.07,q:1.1}),Kt.air({from:3600,to:2600,seconds:.09,loud:.02,late:.42})},touch:(i=.12)=>Kt.note("wood",86,{loud:i,wet:.4}),drop(i=1,t=0){Kt.note("glass",[74,78,81,86][Math.floor(Math.random()*4)],{loud:.045*i,pan:t,wet:.9}),Kt.air({from:500,to:1500,seconds:.1,loud:.03*i,pan:t})},pull:(i,t)=>nS.set({loud:Math.min(.09,t*.05)*(.3+i),frequency:380+900*i},.04),strand:(i,t)=>Kt.note(t?"pluck":"paper",t?[50,57,62,66,69,74][i]:[69,66,63,60,56,49][i],{loud:t?.2:.26,pan:(i-2.5)*.16,wet:.5}),closed(){Kt.thump({note:38,loud:.5,seconds:1.1}),[62,69,74,78,81].forEach((i,t)=>Kt.note("glass",i,{loud:.09,late:.05+t*.045,wet:.9,pan:(t-2)*.2})),Kt.note("bell",62,{loud:.14,wet:.9})},out(){Kt.air({from:900,to:110,seconds:.8,loud:.13,type:"lowpass"}),Kt.thump({note:31,loud:.34,seconds:.9})},wrong:(i=.05)=>Kt.note("wood",49+Math.floor(Math.random()*4)*3,{loud:i,wet:.2,pan:Math.random()-.5}),slip:(i=0)=>Kt.air({from:1800,to:900,seconds:.18,loud:.035,late:i}),many(i){for(let t=0;t<90;t++){let e=(t/90)**.72;Kt.note(t%3?"paper":"glass",Id[8+Math.floor(Math.random()*11)],{loud:(t%3?.12:.03)*(1-e*.55),late:e*i+Math.random()*.1,pan:(Math.random()*2-1)*(.3+e*.7),wet:.5+e*.5})}}};var{camera:di,canvas:tc,focus:jg,shift:Qg,touchWater:Xh,world:Mr}=bh,un=i=>document.getElementById(i),me=(i,t,e)=>new B(i,t,e);await Promise.all(Ym.map(i=>document.fonts.load(`40px "${i}"`,"A\xE4\u0151\xDF\xE9").catch(()=>[])));var ct=mm({step:xS,draw:vS,resize:_S}),nx,we=wm(ct,Kt,Xm,i=>ct.act&&px(i)),yt=new ka,pe=new ka;pe.show(!1);yt.light=0;yt.uniforms.open.value=0;var ec=i=>[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i)].map(t=>t.segment),ix=i=>i.replace(/\p{Cc}+/gu," ").replace(/\s+/g," ").trim(),iS=bf(),xn=new Map,Xf=i=>{let{event:t,now:e}=xn.get(i);return Lg(t,e.join(""))},hn={active:void 0},Vf=(i,t)=>un("told").textContent=we.of(i)(t);function sS(i,t){i.strands.forEach((e,n)=>{ct.wait(Le?0:n*(t?.045:.085)).then(()=>{i.isClosed===t&&(e.to=t?1:0,t||(e.speed-=5),Me.strand(n,t))})})}function Yf(i){let t=Xf(i),{event:e,now:n}=xn.get(i);t!==i.isClosed&&(i.isClosed=t,i.lead(ln(e.sig)),sS(i,t),t?(ct.wait(.3).then(()=>{i.isClosed&&(Me.closed(),i.knot.material.uniforms.pulse.value=0,i.glow=1.55)}),Vf("holds",{text:n.join(""),by:i===yt?Sf(e.pubkey).slice(0,14):i.by})):(ct.wait(.42).then(()=>!i.isClosed&&Me.out()),Vf("broken",{text:n.join("")})))}var rS={a:"eou",e:"aio",i:"aou",o:"aeu",u:"aoi",\u00E4:"a\xFC",\u00F6:"o\xFC",\u00FC:"u\xF6",n:"mr",m:"nw",r:"tn",t:"lrd",l:"tk",s:"zr",d:"bt",b:"dh",h:"bk",g:"qj",w:"vm",v:"wr",k:"hl",f:"tl",c:"eo",p:"bg",y:"vj",j:"yi",z:"sr",x:"kz",q:"gp"};function oS(i){let t=i.toLowerCase(),e=rS[t]??(/\d/.test(i)?"0123456789".replace(i,""):/\p{L}/u.test(i)?"aeinorst".replace(t,""):"!?.,".replace(i,"")),n=e[Math.floor(Math.random()*e.length)];return i===t?n:n.toUpperCase()}function wr(i,t,e){let{first:n,now:s,twist:r}=xn.get(i);n[t]===void 0||n[t]===" "||(s[t]=e??(s[t]!==n[t]?n[t]:r?.[0]===t?r[1]:oS(n[t])),i.write([...s],{soak:t}),i.uniforms.written.value=9,Me.wipe(),Eo++,Yf(i))}var Eo=0,_s=i=>{let{first:t,now:e}=xn.get(i);return t.map((n,s)=>n===e[s]?-1:s).filter(n=>n>=0)},Vh=[],Gf=[];function aS(i){nx=i,Gf.length=0,$m(i).forEach((t,e)=>Gf.push([e,t]))}function cS(){let i=Gf.shift();if(!i)return;let[t,{text:e,by:n,hand:s}]=i,r=bf(),o=wf(r,e),a=n??`${Sf(r.pubkey).slice(0,12)}\u2026`;Vh[t]={event:o,by:a,hand:s,cells:ec(e)},Gm(t,{cells:Vh[t].cells,hand:s,by:a,sig:ln(o.sig)})}var sx=.46,Ja=({at:i,fill:t,x:e=0,y:n=0,up:s=.3,turn:r=0,fov:o=30,tall:a=sx*2,open:c=1,look:l=0,near:h=0})=>()=>{let u=(typeof i=="function"?i():i).clone(),d=a/2/(Math.tan(o*Math.PI/360)*t),f=u.clone().add(me(Math.sin(r)*d,s*d*.3,Math.cos(r)*d));return u.y+=l,{pos:f,target:u,fov:o,x:e,y:n,focus:d-Ye+h,open:c}},kf=i=>()=>i.group.position.clone().add(me(0,sx,0)),fi={from:void 0,to:void 0,k:1},tx=ct.isTall,lS=()=>innerHeight<460,Ue=(i,t,e=t)=>ct.isTall?i:lS()?e:t,ys=me(12.5,7.4,-9.5),$f={first:()=>Ja({at:me(0,.76,0),fill:Ue(.36,.44,.52),x:Ue(0,-.16,-.3),y:Ue(.36,.2,.12),up:.32,fov:Ue(38,32)})(),read:()=>Ja({at:kf(yt),fill:Ue(.4,.58,.58),x:0,y:Ue(.14,.26,.26),up:.26,fov:Ue(36,30)})(),knot:()=>Ja({at:()=>yt.group.position.clone().add(me(0,Ei+.02,.1)),fill:Ue(.44,.6),tall:.36,y:.12,up:.42,turn:.32,fov:28,near:.08,open:.6})(),away:()=>Ja({at:()=>kf(yt)().add(me(0,-.1,0)),fill:Ue(.13,.19),x:Ue(.1,.16),y:.06,up:.42,turn:.16,fov:34,open:.7})(),other:()=>Ja({at:kf(yt),fill:Ue(.4,.58,.58),x:Ue(0,.05),y:Ue(.14,.26,.26),up:.2,turn:-.22,fov:Ue(36,30)})(),bay:()=>({pos:me(ys.x,ys.y,ys.z),target:me(ys.x+1.5,ys.y-.55,ys.z-40),fov:Ue(58,44,40),x:0,y:Ue(-.02,-.06),focus:8,open:.6})};fi.to=$f.first;var Sr=(i,t)=>{let e=fi.k<1?rx():void 0,n=fi.to;fi={from:e?()=>e:n,to:$f[i],name:i,k:t?0:1,seconds:t}};function rx(){let{k:i}=fi,t=fi.to();if(i>=1||!fi.from)return t;let e=fi.from(),n=In(i),s=(r,o)=>pn(r,o,n);return{pos:e.pos.clone().lerp(t.pos,n),target:e.target.clone().lerp(t.target,n),fov:s(e.fov,t.fov),x:s(e.x,t.x),y:s(e.y,t.y),focus:s(e.focus,t.focus),open:s(e.open,t.open)}}var ja=0;function hS(i){let{pos:t,target:e,fov:n,x:s,y:r,focus:o,open:a}=rx(),c=Le?0:1,l=t.distanceTo(e)*.0035*c;di.position.copy(t).add(me(Math.sin(i*.31)*l,Math.sin(i*.23+1)*l*.7,0)),di.fov=n,di.lookAt(e),Qg.x=-s,Qg.y=-r,jg.at.value=pn(o,mx()-Ye,Xn(ja)),jg.open.value=pn(a,1.1,Xn(ja)),yh()}var bs=i=>{let t=i.clone().project(di);return{x:(t.x+1)/2*ct.W,y:(1-t.y)/2*ct.H}},Wf=i=>()=>({...bs(i.group.position.clone().add(me(0,.24,0))),size:Math.max(26,ct.H*.05)}),Ao=new fa,ox=new ti(me(0,1,0),0),Yh=(i,t)=>Ao.setFromCamera(new xt(i/ct.W*2-1,1-t/ct.H*2),di);function ax(i,t,e){if(!i||!i.isShown)return-1;Yh(t,e);let n=i.group.matrixWorld.clone().invert(),[s,r]=[Ao.ray.origin.clone().applyMatrix4(n),Ao.ray.direction.clone().transformDirection(n)],o=(Ye*.985-s.z)/r.z;if(!(o>0))return-1;let[a,c]=[(s.x+r.x*o)/(mn.half*2)+.5,(s.y+r.y*o-mn.low)/(mn.half*2)];if(a<-.08||a>1.08||c<-.1||c>1.15)return-1;let{now:l,first:h}=xn.get(i)??{};if(!l)return-1;let u={cost:.2,i:-1};return l.forEach((d,f)=>{if(h[f]===" ")return;let g=i.boxOf(f),m=Math.hypot(Math.max(0,g.x-a,a-g.z),Math.max(0,g.y-c,c-g.w))-(l[f]===h[f]?0:.05)+Math.hypot((g.x+g.z)/2-a,(g.y+g.w)/2-c)*.1;m<u.cost&&(u={cost:m,i:f})}),u.i}var Gt={grab:void 0,canPull:!1,canChange:!1,canCatch:!1,pulled:0,x:0,y:0},$h=()=>bs(yt.bead.position),uS=()=>Math.min(150,ct.H*.17);tc.addEventListener("pointerdown",i=>{Object.assign(Gt,{x:i.clientX,y:i.clientY}),tc.setPointerCapture(i.pointerId);let t=$h();if(Gt.canPull&&Math.hypot(t.x-i.clientX,t.y-i.clientY)<90){Gt.grab={x:i.clientX,y:i.clientY,bead:t},Me.touch();return}let e=hn.active,n=Gt.canChange||e===pe?ax(e,i.clientX,i.clientY):-1;if(n>=0)return void wr(e,n);if(Gt.canPull&&Math.hypot(t.x-i.clientX,t.y-i.clientY)<190){Gt.grab={x:i.clientX,y:i.clientY,bead:t};return}if(Gt.canCatch){if(pe.isShown&&hn.active===pe)return void Wh();let r=Kd(i.clientX,i.clientY,ct.time,ct.W,ct.H);if(r)return void Gh(r.i)}Yh(i.clientX,i.clientY);let s=Ao.ray.intersectPlane(ox,me(0,0,0));s&&s.distanceTo(di.position)<60&&(Xh(s.x,s.z,1),Me.drop(1,i.clientX/ct.W*2-1))});tc.addEventListener("pointermove",i=>{Object.assign(Gt,{x:i.clientX,y:i.clientY}),Yh(i.clientX,i.clientY);let t=Ao.ray.intersectPlane(ox,me(0,0,0));if(t&&zf.value.set(t.x,t.z,.22,0),i.pointerType!=="mouse"||Gt.grab)return;let e=$h(),n=Gt.canPull&&Math.hypot(e.x-i.clientX,e.y-i.clientY)<60||(Gt.canChange||hn.active===pe)&&ax(hn.active,i.clientX,i.clientY)>=0||Gt.canCatch&&!hn.active&&Kd(i.clientX,i.clientY,ct.time,ct.W,ct.H);tc.style.cursor=n?"pointer":""});for(let i of["pointerup","pointercancel"])tc.addEventListener(i,()=>Gt.grab=void 0);var To=0;function dS(i){let t=Gt.grab?Ne((Gt.y-Gt.grab.y+Math.abs(Gt.x-Gt.grab.x)*.35)/uS()):0,e=Math.max(t,To),n=Gt.pulled;if(Gt.pulled=e>n?Vi(n,e,i,22):Vi(n,e,i,7),Me.pull(Gt.pulled,Math.abs(Gt.pulled-n)/Math.max(i,.001)),(Gt.grab||To>0)&&Gt.canPull){let s=yt.anchor(me(0,0,0)),r=.31+Gt.pulled*.13,o=0;if(Gt.grab){Yh(Gt.x,Gt.y);let a=Ao.ray.at(s.distanceTo(di.position),me(0,0,0));o=Ne(a.x-s.x,-.16,.16)}yt.hold=(yt.hold??yt.bead.position.clone()).lerp(me(s.x+o,s.y-r,s.z+.03),1-Math.exp(-i*24))}else yt.hold=void 0;yt.bead.material.uniforms.held.value=Vi(yt.bead.material.uniforms.held.value,Gt.canPull?Gt.grab?1:.45+.4*Math.sin(ct.time*3.2):0,i,9)}async function Qa(i,t,e=10){let n=ct.time;for(;!i();)await ct.until(()=>i()||ct.idle>e&&ct.time-n>(ct.idle>25?Math.min(e,5.5):e)),i()||await t(),n=ct.time}var Kn=[];{let{data:i,width:t}=Ha.image,e=Object.assign(document.createElement("canvas"),{width:512,height:512}),n=e.getContext("2d"),s=n.createImageData(512,512);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let[a,c]=[(r*512+o)*4,(r*2*t+o*2)*4],l=.8+.32*(i[c]/255-.4)-.2*(i[c+1]/255);s.data.set([246*l,234*l,212*l,255],a)}n.putImageData(s,0,0),document.documentElement.style.setProperty("--paper",`url(${e.toDataURL("image/webp",.8)})`)}function cx(i){let t=i,e=()=>(t=t*16807%2147483647)/2147483647,n=[];for(let s=0;s<=26;s++)n.push(`${s/26*100}% ${e()*5}%`);for(let s=1;s<6;s++)n.push(`${100-e()*1.6}% ${s/6*100}%`);for(let s=26;s>=0;s--)n.push(`${s/26*100}% ${100-e()*6}%`);for(let s=5;s>0;s--)n.push(`${e()*1.6}% ${s/6*100}%`);return`polygon(${n.join(",")})`}un("done").style.setProperty("--torn",cx(77));function lx(){let i=Kn.length,t=Ue(Ne(ct.H*.054,44,54),58,44),e=Ue(Math.min(t+13,ct.H*.4/i),76,51);Kn.forEach((n,s)=>{n.box.style.setProperty("--high",`${t}px`),n.box.style.setProperty("--letter",`${Math.round(t*.52)}px`),n.wide=n.box.offsetWidth,n.wide>ct.W-44&&(n.box.style.setProperty("--letter",`${Math.floor(t*.52*(ct.W-96)/(n.wide-52))}px`),n.wide=n.box.offsetWidth);let r=Math.sin(s*2.1)*Ue(20,34,16);n.x=Ue(ct.W/2,Math.min(ct.W*.755,ct.W-n.wide/2-34),Math.min(ct.W*.7,ct.W-n.wide/2-14))+r,n.x=Ne(n.x,n.wide/2+16,ct.W-n.wide/2-16),n.y=Ue(ct.H*.575,ct.H*.5-(i-1)/2*e+26,76)+s*e,n.lean=[-.022,.017,-.012,.026,-.018,.012][s],n.box.style.setProperty("--to",Ue("to bottom","to right"))})}function hx(){un("slips").replaceChildren(),Kn.length=0,[...we.of("sentences").map(([i])=>i),we.of("own")].forEach((i,t)=>{let e=Object.assign(document.createElement("button"),{type:"button",className:`slip${t===5?" own":""}`,textContent:i});e.style.setProperty("--torn",cx(t*991+17)),e.style.setProperty("--x",`${t*-83}px`),e.style.setProperty("--y",`${t*-61}px`),e.onclick=()=>ux(t),un("slips").append(e),Kn.push({box:e,there:0,to:0,k:0,beat:t*1.3})}),lx()}function fS(i,t){for(let e of Kn){e.there=Vi(e.there,e.to,i,e.to?3.2:6),e.fly!==void 0&&(e.fly=Math.min(1,e.fly+i/.75));let n=Le?0:1,[s,r,o,a,c]=[e.x+Math.sin(t*.7+e.beat)*3*n,e.y+Math.sin(t*.9+e.beat*2)*3*n+(1-e.there)*46,1,e.there,e.lean+Math.sin(t*.6+e.beat)*.008*n];if(e.fly!==void 0){let l=In(e.fly),h=bs(yt.group.position.clone().add(me(0,.55,Ye)));[s,r,o,c]=[pn(e.x,h.x,l),pn(e.y,h.y,l)-Math.sin(l*Math.PI)*30,pn(1,.62,l),e.lean*(1-l)],a=1-Xn((e.fly-.6)/.4)}e.box.style.opacity=a,e.box.style.visibility=a<.01?"hidden":"visible",e.box.style.transform=`translate(${s}px, ${r}px) translate(-50%, -50%) rotate(${c}rad) scale(${o})`}}var Gs,nc=!1,qf="";function ux(i){if(Gs||ct.act!=="choose")return;if(i===5)return pS();let[t,e,n]=we.of("sentences")[i];Gs={cells:ec(t),twist:[e,n]},nc=!1,Zf(),Kn.forEach((s,r)=>(s.to=0,s.box.classList.remove("ready"),r===i&&(s.fly=0))),Me.slip(),Me.touch()}var gn=un("own");function pS(){nc=!0,gn.hidden=un("done").hidden=!1,dx(),gn.value="",gn.focus({preventScroll:!0}),we.hush();for(let i of Kn)i.to=0,i.box.classList.remove("ready");Me.slip(),Kf()}function Zf(){gn.blur(),gn.hidden=un("done").hidden=!0}function dx(){if(gn.hidden)return;let[i,t]=[me(-mn.half,mn.low+mn.half*2,Ye),me(mn.half,mn.low,Ye)].map(n=>bs(yt.group.localToWorld(n)));Object.assign(gn.style,{left:`${i.x}px`,top:`${i.y}px`,width:`${t.x-i.x}px`,height:`${t.y-i.y}px`});let e=bs(yt.group.localToWorld(me(0,0,Ye)));Object.assign(un("done").style,{left:`${e.x}px`,top:`${e.y+14}px`})}function Kf(){let i=ec(gn.value.slice(0,gn.selectionStart??gn.value.length)).length,t=Le||Math.floor(ct.time*1.8)%2===0,e=`${gn.value}|${i}|${t}`;e!==qf&&(qf=e,yt.write(ec(gn.value.replace(/\s/g," ")),{caret:t?i:void 0}),yt.uniforms.written.value=9)}gn.addEventListener("input",i=>{ct.touched(),Me.pen(),i.data&&Me.letter(i.data.at(-1),{loud:.2}),un("done").disabled=!ix(gn.value),qf="",Kf()});function fx(){let i=ix(gn.value);!i||Gs||(Gs={cells:ec(i),isOwn:!0},Zf(),Me.touch())}gn.addEventListener("keydown",i=>{if(i.stopPropagation(),ct.touched(),i.key==="Enter"&&(i.preventDefault(),fx()),i.key==="Escape"){i.preventDefault(),nc=!1,Zf(),yt.write([]);for(let t of Kn)t.to=1,t.box.classList.add("ready")}});un("done").onclick=fx;function px(i){if(gn.setAttribute("aria-label",we.of("field")),un("done").textContent=we.of("done"),i!==nx&&aS(i),ct.act==="open"||ct.act==="choose"&&!nc&&!Gs){let t=Kn.some(e=>e.to);if(hx(),t)for(let e of Kn)e.to=1,e.box.classList.add("ready")}}var Nn=0;function Jf(){let i=hn.active,{first:t,now:e}=xn.get(i)??{first:[],now:[]};t.length&&(Nn=Ne(Nn,0,t.length-1),un("letters").setAttribute("aria-label",we.of("letters")({letter:e[Nn]||"\u2013",place:Nn+1,all:t.length,isChanged:e[Nn]!==t[Nn]})))}un("letters").onkeydown=i=>{let t=hn.active;if(!t||!xn.has(t))return;let{first:e}=xn.get(t),n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[i.key];if(n){do Nn=(Nn+n+e.length)%e.length;while(e[Nn]===" ");i.preventDefault()}else i.key==="Backspace"?wr(t,Nn,e[Nn]):i.key.length===1&&i.key!==" "&&!i.ctrlKey&&!i.metaKey&&wr(t,Nn,i.key);Jf()};un("letters").onclick=()=>(wr(hn.active,Nn),Jf());un("bead").onclick=()=>{Qf()};un("fish").onclick=()=>pe.isShown?Wh():Gh(qh());var jf=!1;addEventListener("keydown",()=>jf=!0,{capture:!0});addEventListener("pointerdown",()=>jf=!1,{capture:!0});function mS(){let[i,t,e]=[un("bead"),un("letters"),un("fish")];for(let[r,o]of[[t,hn.active&&(Gt.canChange||hn.active===pe)],[i,Gt.canPull],[e,Gt.canCatch]])r.hidden===!!o&&(r.hidden=!o,o&&jf&&document.activeElement===document.body&&r.focus());if(!i.hidden){let r=$h();Object.assign(i.style,{left:`${r.x}px`,top:`${r.y}px`}),i.setAttribute("aria-label",we.of("thread"))}if(!t.hidden){let[r,o]=[me(-Ye,.86,Ye),me(Ye,mn.low,Ye)].map(a=>bs(hn.active.group.localToWorld(a)));Object.assign(t.style,{left:`${r.x}px`,top:`${r.y}px`,width:`${o.x-r.x}px`,height:`${o.y-r.y}px`}),t.hasAttribute("aria-label")||Jf()}e.hidden||(Object.assign(e.style,{left:"50%",top:`${ct.H-90}px`}),e.setAttribute("aria-label",we.of(pe.isShown?"letGo":"catching")));let n=document.activeElement===t&&t.matches(":focus-visible"),s=hn.active;if(s){let r=xn.has(s)?_s(s):[],o=n?Nn:r.length?r[Math.floor(ct.time/1.4)%r.length]:-1;o>=0&&s.uniforms.wet.value.copy(s.boxOf(o)),s.uniforms.wetness.value=Vi(s.uniforms.wetness.value,o<0?0:n?1:.6+.5*Math.sin(ct.time*4),.05,6)}}var mx=()=>Ue(2.9,2.1,2),Qe={k:0,to:0,from:me(0,0,0),i:-1},Vs=0;function Gh(i){if(i===void 0||Qe.to||Qe.k>.02)return;let t=Vh[Ln.spots[i].voice];t&&(Object.assign(Qe,{i,to:1,k:0,turn:Ln.spots[i].turn}),go(i,ct.time,Qe.from),Ln.uniforms.gone.value.w=i,pe.write([...t.cells],{hand:t.hand,by:t.by}),pe.uniforms.written.value=9,pe.lead(ln(t.event.sig)),xn.set(pe,{event:t.event,first:t.cells,now:[...t.cells]}),pe.isClosed=Xf(pe),pe.tieAll(pe.isClosed?1:0),pe.light=1,pe.at.copy(Qe.from),pe.show(!0),pe.settle(),hn.active=pe,Nn=0,Vs++,ct.caught=Vs,we.hush(),Me.touch(.08),Kt.air({from:400,to:1200,seconds:.7,loud:.05}),t.cells.slice(0,22).forEach((e,n)=>Me.letter(e,{late:.5+n*.075,loud:.15,pan:n*.03-.3})),Vf("holds",{text:t.cells.join(""),by:t.by}))}function Wh(){if(!Qe.to)return;Qe.to=0,hn.active=void 0;let{first:i,now:t}=xn.get(pe);_s(pe).length&&(t.splice(0,t.length,...i),pe.write([...i],{soak:0}),Yf(pe)),Me.slip()}var qh=()=>{let t=Ln.spots.map((e,n)=>[n,bs(go(n,ct.time)),e]).filter(([,e,n])=>n.far<26&&n.far>7&&e.x>ct.W*.12&&e.x<ct.W*.88&&e.y>ct.H*.18&&e.y<ct.H*.75);return(t[(Vs*5+2)%Math.max(1,t.length)]??[0])[0]};function gS(i){if(!pe.isShown)return;Qe.k=Ne(Qe.k+(Qe.to?1:-1)*i/(Le?.6:1.5));let t=In(Qe.k),e=di.getWorldDirection(me(0,0,0)),n=me(0,0,0).crossVectors(e,di.up).normalize(),s=di.position.clone().addScaledVector(e,mx()).addScaledVector(n,0).add(me(0,-.5+Ue(.05,.06),0));go(Qe.i,ct.time,Qe.from),pe.at.lerpVectors(Qe.from,s,t),pe.at.y+=Math.sin(t*Math.PI)*.8,pe.turn=pn(Qe.turn,Math.atan2(di.position.x-s.x,di.position.z-s.z),t),Qe.k===0&&!Qe.to&&(pe.show(!1),Ln.uniforms.gone.value.w=-1)}var Yi={dusk:1,many:0,wave:0},Hf=0,ex=0;function xS(i,t){Mr.time.value=t,Mr.dusk.value=Yi.dusk,Mr.many.value=Yi.many;let e=!!document.querySelector("#together-line.shown")&&ja<.3;dr.quiet.value+=((e?Math.max(Yi.many,ct.act==="choose"?1.15:.7):0)-dr.quiet.value)*Math.min(1,i*3),Ln.uniforms.wave.value=Yi.wave,ct.act&&Math.floor(t*7)!==Math.floor((t-i)*7)&&cS(),Math.floor(t)!==Math.floor(t-i)&&Me.shore(),fi.k<1&&(fi.k=Math.min(1,fi.k+i/fi.seconds)),dS(i);for(let n of[yt,pe]){let s=n.knot.material.uniforms.shine;n.glow=Vi(n.glow??1,1,i,1.6),n.isClosed!==void 0&&(n.lit=Vi(n.lit??1,n.isClosed?1:0,i,n.isClosed?6:4.5),n.light=n.lit*n.glow,s.value=Vi(s.value,n.isClosed?1:0,i,5)),n.step(i,t)}ja=Vi(ja,Qe.to,i,4),gS(i),[yt,pe].forEach((n,s)=>{Mr.lightAt.value[s].copy(n.group.position).add(me(0,.32,0)),Mr.lightIs.value[s].set(1,.43,.13).multiplyScalar(n.isShown?n.uniforms.power.value*.5:0)}),Mr.lightIs.value[2].set(1,.42,.12).multiplyScalar(.34+.012*Math.sin(t*8)),Hh.position.copy(Mr.lightAt.value[0]),Hh.intensity=1.5*yt.uniforms.power.value,Zg(i,t),fS(i,t),hS(t),gn.hidden||(dx(),Kf()),mS()}function vS(i){Vd(i)}function _S(i){Hd(i),Kn.length&&lx(),yS()}function yS(){let{pos:i,target:t,fov:e}=$f.bay();ct.act!==void 0&&tx===ct.isTall&&Ln.spots.length||(tx=ct.isTall,Wm({position:i,target:t,fov:e,aspect:ct.W/ct.H},{many:ct.isTall?1100:1700}),Zd(Yi.wave>0))}var pi=i=>ct.act=i;async function Qf(){if(!Gt.canPull||To>0)return;let i=gx;await ct.during(i,t=>To=Xn(t*(i>2?3:1))*(Gt.canPull?1:0)),To=0}var gx=1.5;async function bS(){$g([[1.62,1.25,30,.3,1.5,{seed:3,heads:.3}],[-1.9,1.5,12,.25,.9,{seed:4}],[4.4,-5.5,90,1.2,1.8,{seed:8}],[-8,-9,130,2.6,1.9,{seed:9}],[14.6,-15.2,34,.42,1.7,{seed:13,heads:.3}],[10.2,-19.5,60,.9,1.7,{seed:14}],[18.5,-25,110,1.8,2,{seed:15}]]),yt.at.set(0,.06,0),yt.settle(),yt.isClosed=void 0,Sr("first"),Kt.mood("alone",{loud:.25,open:420}),Me.shore(1),pi("open"),hx(),px(we.language),await xm(ct,{to:Wf(yt),hold:.8,stays:!0}),Xh(0,.3,1),Me.drop(.8),Kt.air({from:300,to:900,seconds:1.1,loud:.06}),Kt.note("paper",62,{loud:.2,late:.2}),Kt.note("paper",69,{loud:.16,late:.5}),ct.during(1.5,i=>{yt.light=Xn(i*1.4),Wi({...Wf(yt)(),light:1-Xn(i*2.2)})}),await ct.during(Le?.8:1.9,i=>{let t=pm(i);yt.uniforms.open.value=Ne(t+Math.sin(i*Math.PI)*.05),yt.at.y=.06+.26*In(i)}),yt.light=1,await MS()}async function MS(){pi("choose"),Kt.mood("night",{loud:.42,open:620}),await we.say("say",{seconds:2.2});for(let[t,e]of Kn.entries())e.to=1,e.box.classList.add("ready"),Me.slip(t*.09),await ct.wait(.09);let i=ct.time;await ct.until(()=>Gs||ct.idle>9&&ct.time-i>9&&!nc),Gs||ux(0),await wS()}async function wS(){pi("write");let{cells:i,twist:t,isOwn:e}=Gs;if(Sr("read",2.4),e)yt.write(i),yt.uniforms.written.value=9;else{await ct.wait(.55),yt.uniforms.written.value=-.1,yt.write(i);let n=Ne(i.length*.085,1.3,2.9);i.forEach((s,r)=>(Me.pen(r/i.length*n),Me.letter(s,{late:r/i.length*n,loud:.2,pan:(r%9-4)*.06}))),await ct.during(n,s=>yt.uniforms.written.value=s*1.02),await ct.during(.6,s=>yt.uniforms.written.value=1.02+s*.2)}ct.during(2.4,n=>yt.at.y=pn(.32,xx.y,In(n))),yt.uniforms.written.value=9;for(let n of Kn)n.fly=void 0;xn.set(yt,{event:void 0,first:i,now:[...i],twist:t}),await SS()}async function SS(){pi("tie"),Gt.canPull=!0,we.say("tie",{seconds:1/0});let{first:i}=xn.get(yt),t=!1,e=!1;if((async()=>await ct.until(()=>(Gt.pulled>.02&&!t&&(xn.get(yt).event=ct.event=wf(iS,i.join("")),yt.lead(ln(ct.event.sig)),t=!0,we.hush()),yt.strands.forEach((s,r)=>s.to=Ne(Gt.pulled*1.05-r*.03)*.86),e=Gt.pulled>.93)))(),await Qa(()=>e,Qf,8),Gt.canPull=!1,Gt.grab=void 0,hn.active=yt,yt.isClosed=!1,yt.lit=1,Yf(yt),!yt.isClosed)throw new Error("The signature of the film does not hold");Sr("knot",1.7),await ct.wait(.32),Xh(0,.2,1.3),Kt.mood("warm",{loud:.62,open:1100,seconds:.6}),await ct.wait(1.2),await we.say("yours",{seconds:3.2}),await TS()}var[xx,ES]=[me(0,.5,0),me(12.5,.55,-17.5)];async function TS(){pi("travel"),Kt.mood("open",{loud:.5,open:900,seconds:2}),Kt.theme("paper",{beat:.7,loud:.12,answer:!1,wet:.9}),br.lookAt(yt.group),Sr("away",2.8),ct.wait(1.6).then(()=>br.over("wave",1)),ct.wait(5.2).then(()=>(br.over(null),br.lookAt(null)));let i=new Bi([xx,me(-.15,1.05,-1.1),me(1.6,1.4,-5),me(8.2,1,-12),ES]),t=0;ct.wait(5).then(()=>Sr("other",4.6)),await ct.during(Le?6:9,(e,n)=>{let s=In(Ne((e-.12)/.88));yt.at.copy(i.getPoint(s)),yt.tilt.set(-.1*Math.sin(e*Math.PI),-.05*Math.sin(e*Math.PI)),yt.turn=-.22*Xn(e),Yi.dusk=pn(1,.72,Xn(e)),n>t&&(t+=1.5,Xh(yt.at.x,yt.at.z,.35))}),Yg[0].people.forEach(e=>e.lookAt(yt.group)),await AS()}async function AS(){pi("pretend"),Me.shore(.8,1),Kt.mood("night",{loud:.36,open:560}),we.say("other",{seconds:1/0}),Gt.canChange=!0;let{first:i,twist:t}=xn.get(yt),e=t?.[0]??Math.max(0,i.findIndex(s=>/\p{L}/u.test(s)));if(Nn=e,await Qa(()=>_s(yt).length>0,()=>wr(yt,e),9),we.hush(),Kt.mood("alone",{loud:.12,open:300,seconds:.4}),await ct.wait(1.7),await we.say("open",{seconds:2.6}),pi("force"),_s(yt).length){Gt.canPull=!0,gx=4.2,Kt.mood("tense",{loud:.3,open:420,seconds:1.5}),we.say("harder",{seconds:1/0});let s=0,r=()=>{let{event:a,now:c}=xn.get(yt);if(yt.isClosed)return!0;let l=Gt.pulled;if(l>.12){let{sig:h,isTrue:u}=Pg(a,c.join(""));if(ct.tries=++Hf,u)throw new Error("A forged signature held");s+=1/60,ct.time-ex>(Le?.6:.085)&&(ex=ct.time,yt.lead(h),Me.wrong(.03+l*.05))}return yt.strands.forEach((h,u)=>h.to=l*(.6+.16*Math.sin(ct.time*11+u*2.2))),s>2.6&&(s>5||!Gt.grab)&&Hf>40},o=!1;ct.until(()=>o=r()),await Qa(()=>o,Qf,7),Gt.canPull=!1,Gt.grab=void 0,To=0,yt.isClosed||(yt.strands.forEach((a,c)=>(a.to=0,a.speed-=6,Me.strand(c,!1))),yt.lead(ln(xn.get(yt).event.sig)),Me.out(),Kt.mood("alone",{loud:.1,open:300,seconds:.4}),await we.say("tries",{seconds:3.8,fill:{count:Hf}}))}pi("back"),_s(yt).length&&we.say("restore",{seconds:1/0}),await Qa(()=>_s(yt).length===0,async()=>{wr(yt,_s(yt)[0]),await ct.wait(.9)},8),we.hush(),Kt.mood("warm",{loud:.6,open:1200,seconds:.5}),await ct.wait(3);let n=Eo;for(await ct.until(()=>ct.idle>(Eo>n?3.5:1.2),45);_s(yt).length;)wr(yt,_s(yt)[0]),await ct.wait(.8);Gt.canChange=!1,await ct.wait(.6),await we.say("self",{seconds:3.4}),await RS()}async function RS(){pi("rise"),hn.active=void 0,Kt.hush(.5),Me.shore(.15,.1),await ct.wait(.8),Zd(!0),Sr("bay",Le?3:7.5);let i=yt.at.clone(),t=me(ys.x+.3,ys.y-.62,ys.z-Ue(8.5,7.2));Ln.uniforms.from.value.copy(i),ct.during(Le?2.6:6.4,e=>{yt.at.lerpVectors(i,t,In(e)),yt.at.y+=Math.sin(e*Math.PI)*.35,yt.turn=pn(-.22,0,e)}),await ct.wait(2.4),Kt.thump({note:26,loud:.95,seconds:2.6}),Kt.mood("lift",{loud:.85,open:1500,seconds:1.2}),Me.many(7),ct.wait(.5).then(()=>Kt.theme("paper",{beat:.78,loud:.5,wet:.95})),ct.wait(.5).then(()=>Kt.theme("glass",{beat:.78,loud:.07,up:12,wet:1})),ct.wait(4.2).then(()=>Kt.mood("home",{loud:1,open:2100,seconds:1.4})),await ct.during(Le?5:8.5,e=>{Yi.wave=760*e**2.5+8*e,Yi.many=Xn(e*1.1),Yi.dusk=pn(.72,.42,Xn(e)),dr.flash.value=.05*Math.sin(Ne(e*3)*Math.PI)}),Me.shore(.4,.3),await ct.wait(1.8),await CS()}async function CS(){pi("catch"),Gt.canCatch=!0,Kt.mood("home",{loud:.6,open:1200,seconds:3}),we.say("catch",{seconds:1/0}),await Qa(()=>Vs>0,()=>Gh(qh()),6);let i=!1;for(;!i;){let t=[Vs,Eo].join();await ct.wait(4.6),await ct.until(()=>ct.idle>10||[Vs,Eo].join()!==t,40),[Vs,Eo].join()===t&&(Qe.to&&(Wh(),await ct.wait(1.7)),Vs<2?Gh(qh()):i=!0)}Gt.canCatch=!1,Qe.to&&Wh(),await ct.until(()=>!pe.isShown,3),await IS()}async function IS(){pi("name"),Kt.mood("open",{loud:.6,open:1e3,seconds:2}),await we.say("anew",{seconds:5}),await ct.wait(.8),await we.say("name",{seconds:3.4}),Ln.uniforms.breath.value.set(yt.at.x,yt.at.y,yt.at.z,ct.time),Me.many(3),await we.say("account",{seconds:4.4}),pi("star");let i=yt.at.clone(),{sig:t,id:e}=ct.event,n=we.of("truth_");n[1]=`${n[1]} ${t.slice(0,16)}\u2026${t.slice(-8)}`,ct.id=e,ct.during(6,s=>{yt.at.set(i.x,i.y+In(s)*3.1,i.z),yt.glow=1+s*.6}),await ct.wait(2.6),await we.end({from:Wf(yt)})}Object.assign(ct,{tries:0,caught:0,slips:()=>Kn.map(({box:i})=>{let t=i.getBoundingClientRect();return{x:t.x+t.width/2,y:t.y+t.height/2,wide:t.width,text:i.textContent}}),bead:$h,letter:(i,t=hn.active)=>bs(t.spotOf(i)),text:(i=hn.active)=>xn.get(i)?.now.join(""),whole:(i=hn.active)=>({holds:Xf(i),tied:i.tie,light:i.light}),fish:()=>{let i=qh();return{...bs(go(i,ct.time).add(me(0,.45,0))),i}},voices:()=>Vh.filter(Boolean).length,isOver:()=>!!we.isOver,bytesToHex:ui,stage:bh,mine:yt,guest:pe,night:Yi,go:Sr});globalThis.film=ct;ct.start();await ct.wait(0);await bS();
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
