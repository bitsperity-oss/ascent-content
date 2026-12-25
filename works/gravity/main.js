await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var lm=Object.defineProperty;var cm=(n,t)=>{for(var e in t)lm(n,e,{get:t[e],enumerable:!0})};var pf=0,Yh=1,mf=2;var Qs=1,gf=2,ta=3,Ts=0,Nn=1,$e=2,tr=0,ea=1,kn=2,$h=3,Zh=4,xf=5;var er=100,vf=101,_f=102,yf=103,Mf=104,bf=200,Sf=201,wf=202,Ef=203,Jh=204,Kh=205,Tf=206,Af=207,Rf=208,Cf=209,If=210,Lf=211,Pf=212,Df=213,Nf=214,ml=0,gl=1,xl=2,Ur=3,vl=4,_l=5,yl=6,Ml=7,jh=0,Ff=1,Uf=2,Ni=0,Qh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,Oh="attached",Of="detached",au=300,is=301,As=302,ro=303,ao=304,Qi=1e3,Ci=1001,bl=1002,Pe=1003,Hl=1004;var ou=1005;var rn=1006,Bf=1007;var _i=1008;var Hn=1009,lu=1010,cu=1011,na=1012,Vl=1013,Jn=1014,mn=1015,Vn=1016,Gl=1017,Wl=1018,nr=1020,hu=35902,uu=35899,du=1021,fu=1022,Kn=1023,Li=1026,Fi=1027,ia=1028,ql=1029,Rs=1030,Xl=1031;var Yl=1033,oo=33776,lo=33777,co=33778,ho=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,tc=37496,ec=37488,nc=37489,uo=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,vc=36492,_c=36494,yc=36495,Mc=36283,bc=36284,fo=36285,Sc=36286;var Na=2300,Sl=2301,dl=2302,Bh=2303,zh=2400,kh=2401,Hh=2402;var zf=3200;var wc=0,kf=1,jn="",$n="srgb",$s="srgb-linear",Fa="linear",Me="srgb";var fl=7680;var Hf=519,Vf=512,Gf=513,Wf=514,pu=515,qf=516,Xf=517,mu=518,gu=519,xu=35044,sa=35048;var vu="300 es",si=2e3,Or=2001;function hm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var um={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(um.Float16Array=Float16Array);function dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){let n=Br("canvas");return n.style.display="block",n}var Rd={},zr=null;function Ua(...n){let t="THREE."+n.shift();zr?zr("log",t,...n):console.log(t,...n)}function $f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=$f(n);let t="THREE."+n.shift();if(zr)zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=$f(n);let t="THREE."+n.shift();if(zr)zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ii(...n){let t=n.join(" ");t in Rd||(Rd[t]=!0,kt(...n))}function Zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jf={[ml]:ml,[xl]:yl,[vl]:vl,[Ur]:_l,[gl]:gl,[yl]:xl,[Ml]:Ml,[_l]:Ur},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,wl=180/Math.PI;function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function fm(n,t){return(n%t+t)%t}function uh(n,t,e){return(1-e)*n+e*t}function Ec(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||l!==p||c!==f||h!==g){let m=l*p+c*f+h*g+u*M;m<0&&(p=-p,f=-f,g=-g,M=-M,m=-m);let d=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);d=Math.sin(d*y)/S,o=Math.sin(o*y)/S,l=l*d+p*o,c=c*d+f*o,h=h*d+g*o,u=u*d+M*o}else{l=l*d+p*o,c=c*d+f*o,h=h*d+g*o,u=u*d+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new z,Cd=new Ye,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],M=s[0],m=s[3],d=s[6],y=s[1],S=s[4],b=s[7],R=s[2],w=s[5],v=s[8];return r[0]=a*M+o*y+l*R,r[3]=a*m+o*S+l*w,r[6]=a*d+o*b+l*v,r[1]=c*M+h*y+u*R,r[4]=c*m+h*S+u*w,r[7]=c*d+h*b+u*v,r[2]=p*M+f*y+g*R,r[5]=p*m+f*S+g*w,r[8]=p*d+f*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=p*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Wt,Id=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let n={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$s]:{primaries:t,whitePoint:i,transfer:Fa,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}var ce=pm();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Br("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ji(e[i]/255)*255):e[i]=ji(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var gm=0,mh=new z,Tn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=rn,a=_i,o=Kn,l=Hn,c=n.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Cs(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=au;Tn.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(f+1)/2,R=(d+1)/2,w=(h+p)/4,v=(u+M)/4,E=(g+m)/4;return S>b&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=v/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-M)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oa=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,p,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,p,f,g,M,m)}set(t,e,i,s,r,a,o,l,c,h,u,p,f,g,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-M*c,e[9]=-o*l,e[2]=M-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,M=c*u;e[0]=p+M*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,M=c*u;e[0]=p-M*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+M,e[1]=l*u,e[5]=M*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-M*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+M,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,vm)}lookAt(t,e,i){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),xs.crossVectors(i,Xn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),xs.crossVectors(i,Xn)),xs.normalize(),Uo.crossVectors(Xn,xs),s[0]=xs.x,s[4]=Uo.x,s[8]=Xn.x,s[1]=xs.y,s[5]=Uo.y,s[9]=Xn.y,s[2]=xs.z,s[6]=Uo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],M=i[6],m=i[10],d=i[14],y=i[3],S=i[7],b=i[11],R=i[15],w=s[0],v=s[4],E=s[8],P=s[12],L=s[1],F=s[5],k=s[9],U=s[13],B=s[2],H=s[6],Q=s[10],$=s[14],V=s[3],Y=s[7],et=s[11],pt=s[15];return r[0]=a*w+o*L+l*B+c*V,r[4]=a*v+o*F+l*H+c*Y,r[8]=a*E+o*k+l*Q+c*et,r[12]=a*P+o*U+l*$+c*pt,r[1]=h*w+u*L+p*B+f*V,r[5]=h*v+u*F+p*H+f*Y,r[9]=h*E+u*k+p*Q+f*et,r[13]=h*P+u*U+p*$+f*pt,r[2]=g*w+M*L+m*B+d*V,r[6]=g*v+M*F+m*H+d*Y,r[10]=g*E+M*k+m*Q+d*et,r[14]=g*P+M*U+m*$+d*pt,r[3]=y*w+S*L+b*B+R*V,r[7]=y*v+S*F+b*H+R*Y,r[11]=y*E+S*k+b*Q+R*et,r[15]=y*P+S*U+b*$+R*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],M=t[7],m=t[11],d=t[15],y=l*f-c*p,S=o*f-c*u,b=o*p-l*u,R=a*f-c*h,w=a*p-l*h,v=a*u-o*h;return e*(M*y-m*S+d*b)-i*(g*y-m*R+d*w)+s*(g*S-M*R+d*v)-r*(g*b-M*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],M=t[13],m=t[14],d=t[15],y=e*o-i*a,S=e*l-s*a,b=e*c-r*a,R=i*l-s*o,w=i*c-r*o,v=s*c-r*l,E=h*M-u*g,P=h*m-p*g,L=h*d-f*g,F=u*m-p*M,k=u*d-f*M,U=p*d-f*m,B=y*U-S*k+b*F+R*L-w*P+v*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*U-l*k+c*F)*H,t[1]=(s*k-i*U-r*F)*H,t[2]=(M*v-m*w+d*R)*H,t[3]=(p*w-u*v-f*R)*H,t[4]=(l*L-a*U-c*P)*H,t[5]=(e*U-s*L+r*P)*H,t[6]=(m*b-g*v-d*S)*H,t[7]=(h*v-p*b+f*S)*H,t[8]=(a*k-o*L+c*E)*H,t[9]=(i*L-e*k-r*E)*H,t[10]=(g*w-M*b+d*y)*H,t[11]=(u*b-h*w-f*y)*H,t[12]=(o*P-a*F-l*E)*H,t[13]=(e*F-i*P+s*E)*H,t[14]=(M*S-g*R-m*y)*H,t[15]=(h*R-u*S+p*y)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,M=a*h,m=a*u,d=o*u,y=l*c,S=l*h,b=l*u,R=i.x,w=i.y,v=i.z;return s[0]=(1-(M+d))*R,s[1]=(f+b)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(p+d))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+S)*v,s[9]=(m-y)*v,s[10]=(1-(p+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===si)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===si)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new z,di=new Zt,xm=new z(0,0,0),vm=new z(1,1,1),xs=new z,Uo=new z,Xn=new z,Pd=new Zt,Dd=new Ye,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,Nd=new z,vr=new Ye,Yi=new Zt,Oo=new z,Sa=new z,ym=new z,Mm=new Ye,Fd=new z(1,0,0),Ud=new z(0,1,0),Od=new z(0,0,1),Bd={type:"added"},bm={type:"removed"},_r={type:"childadded",child:null},gh={type:"childremoved",child:null},xh=!0,vh=!0,an=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Dn,i=new Ye,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Wt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oo.copy(t):Oo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Sa,Oo,this.up):Yi.lookAt(Oo,Sa,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Yi),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),_r.child=t,this.dispatchEvent(_r),_r.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};an.DEFAULT_UP=new z(0,1,0);var sn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,i),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function _h(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=fm(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_h(a,r,t+1/3),this.g=_h(a,r,t),this.b=_h(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let i=Qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return ce.workingToColorSpace(En.copy(this),t),Math.round(ae(En.r*255,0,255))*65536+Math.round(ae(En.g*255,0,255))*256+Math.round(ae(En.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=$n){ce.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Gs),fi.s===0&&(fi.h=Gs.h),Gs.s===0&&(Gs.h=fi.h);let i=uh(fi.h,Gs.h,e),s=uh(fi.s,Gs.s,e),r=uh(fi.l,Gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new qt;qt.NAMES=Qf;var ts=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new z,$i=new z,yh=new z,Zi=new z,yr=new z,Mr=new z,zd=new z,Mh=new z,bh=new z,Sh=new z,wh=new fe,Eh=new fe,Th=new fe,Gr=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),$i.subVectors(i,e),yh.subVectors(t,e);let a=pi.dot(pi),o=pi.dot($i),l=pi.dot(yh),c=$i.dot($i),h=$i.dot(yh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return wh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),wh.fromBufferAttribute(t,e),Eh.fromBufferAttribute(t,i),Th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wh,r.x),a.addScaledVector(Eh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),$i.subVectors(t,e),pi.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),pi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),Mr.subVectors(r,i),Mh.subVectors(t,i);let l=yr.dot(Mh),c=Mr.dot(Mh);if(l<=0&&c<=0)return e.copy(i);bh.subVectors(t,s);let h=yr.dot(bh),u=Mr.dot(bh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(yr,a);Sh.subVectors(t,r);let f=yr.dot(Sh),g=Mr.dot(Sh);if(g>=0&&f<=g)return e.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Mr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return zd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(zd,o);let d=1/(m+M+p);return a=M*d,o=p*d,e.copy(i).addScaledVector(yr,a).addScaledVector(Mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),zo.subVectors(this.max,wa),br.subVectors(t.a,wa),Sr.subVectors(t.b,wa),wr.subVectors(t.c,wa),!Ah(wm,br,Sr,wr,zo)))return!1;vs.subVectors(Sr,br),_s.subVectors(wr,Sr),Ws.subVectors(br,wr);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ws.z,Ws.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ws.z,0,-Ws.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ws.y,Ws.x,0];return Ah(e,br,Sr,wr,zo)?(ko.crossVectors(vs,_s),e=[ko.x,ko.y,ko.z],Ah(e,br,Sr,wr,zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new z,new z,new z,new z,new z,new z,new z,new z],mi=new z,Bo=new xi,br=new z,Sr=new z,wr=new z,vs=new z,_s=new z,Ws=new z,wa=new z,zo=new z,ko=new z,qs=new z,wm=[1,0,0,0,1,0,0,0,1];function Ah(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new z,Ho=new At,Em=0,dn=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}};var za=class extends dn{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var ka=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tm=new xi,Ea=new z,Rh=new z,Di=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(Rh)),this.expandByPoint(Ea.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Am=0,ii=new Zt,Ch=new an,Er=new z,Yn=new xi,Ta=new xi,Ai=new z,Vo=new z,Go=new z,Ue=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hm(t)?Ha:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,Yn.min),Go.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Vo.addVectors(Yn.min,Ta.min),Go.addVectors(Yn.max,Ta.max),Yn.expandByPoint(Vo),Yn.expandByPoint(Go)):(Yn.expandByPoint(Ta.min),Yn.expandByPoint(Ta.max))}Yn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),Ai.add(Er)),s=Math.max(s,i.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;let h=new z,u=new z,p=new z,f=new At,g=new At,M=new At,m=new z,d=new z;function y(P,L,F){c[P]=c[L]=c[F]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,L),p.fromBufferAttribute(i,F),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,L),M.fromBufferAttribute(r,F),u.sub(h),p.sub(h),g.sub(f),M.sub(f);let k=1/(g.x*M.y-M.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(p,-g.y).multiplyScalar(k),d.copy(p).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(k),o[P].add(m),o[L].add(m),o[F].add(m),l[P].add(d),l[L].add(d),l[F].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,L=S.length;P<L;++P){let F=S[P],k=F.start,U=F.count;for(let B=k,H=Math.min(t.count,k+U);B<H;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new z,R=new z,w=new z,v=new z;function E(P){w.fromBufferAttribute(s,P),v.copy(w);let L=o[P];b.copy(L),b.sub(w.multiplyScalar(w.dot(L))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),R.crossVectors(v,L);let k=R.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,L=i.count;P<L;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),M=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new dn(p,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function kd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ln=new z,Va=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.data.array)}},Ih=new z,Rm=new z,Cm=new Wt,gi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ih.subVectors(i,e).cross(Rm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cm.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Im=0,es=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ea,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Kh,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zs=class extends es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,Aa=new z,Ar=new z,Rr=new z,Cr=new At,Ra=new At,tp=new Zt,Wo=new z,Ca=new z,qo=new z,Hd=new At,Lh=new At,Vd=new At,Wr=class extends an{constructor(t=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Al(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Va(i,3,0,!1)),Tr.setAttribute("uv",new Va(i,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),tp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Xo(Wo.set(-.5,-.5,0),Rr,a,Ar,s,r),Xo(Ca.set(.5,-.5,0),Rr,a,Ar,s,r),Xo(qo.set(.5,.5,0),Rr,a,Ar,s,r),Hd.set(0,0),Lh.set(1,0),Vd.set(1,1);let o=t.ray.intersectTriangle(Wo,Ca,qo,!1,Aa);if(o===null&&(Xo(Ca.set(-.5,.5,0),Rr,a,Ar,s,r),Lh.set(0,1),o=t.ray.intersectTriangle(Wo,qo,Ca,!1,Aa),o===null))return;let l=t.ray.origin.distanceTo(Aa);l<t.near||l>t.far||e.push({distance:l,point:Aa.clone(),uv:Gr.getInterpolation(Aa,Wo,Ca,qo,Hd,Lh,Vd,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xo(n,t,e,i,s,r){Cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ra.x=r*Cr.x-s*Cr.y,Ra.y=s*Cr.x+r*Cr.y):Ra.copy(Cr),n.copy(t),n.x+=Ra.x,n.y+=Ra.y,n.applyMatrix4(tp)}var Ki=new z,Ph=new z,Yo=new z,$o=new z,qr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ph.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=$o.dot(this.direction),l=-$o.dot(Yo),c=$o.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let M=1/h;u*=M,p*=M,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(Yo,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=i.x-a.x,y=i.y-a.y,S=i.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(h),v,E,P,L,F,k,U,B,H,Q,$,V;if(b>=R&&b>=w?(P=l,k=u,H=g,V=d,l>=0?(v=c,E=h,L=p,F=f,U=M,B=m,Q=y,$=S):(v=h,E=c,L=f,F=p,U=m,B=M,Q=S,$=y)):R>=w?(P=c,k=p,H=M,V=y,c>=0?(v=h,E=l,L=f,F=u,U=m,B=g,Q=S,$=d):(v=l,E=h,L=u,F=f,U=g,B=m,Q=d,$=S)):(P=h,k=f,H=m,V=S,h>=0?(v=l,E=c,L=u,F=p,U=g,B=M,Q=d,$=y):(v=c,E=l,L=p,F=u,U=M,B=g,Q=y,$=d)),P===0)return null;let Y=v/P,et=E/P,pt=1/P,_t=L-Y*k,Ht=F-et*k,nt=U-Y*H,gt=B-et*H,St=Q-Y*V,Nt=$-et*V,bt=St*gt-Nt*nt,Xt=_t*Nt-Ht*St,We=nt*Ht-gt*_t;if(s){if(bt<0||Xt<0||We<0)return null}else if((bt<0||Xt<0||We<0)&&(bt>0||Xt>0||We>0))return null;let Ot=bt+Xt+We;if(Ot===0)return null;let se=pt*(bt*k+Xt*H+We*V);return(Ot>0?se<0:se>0)?null:this.at(se/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xr=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gd=new Zt,Xs=new qr,Zo=new Di,Wd=new z,Jo=new z,Ko=new z,jo=new z,qd=new z,Xd=new z,Yd=new z,Qo=new At,tl=new At,el=new At,Dh=new fe,nl=new fe,$d=new z,il=new z,he=class extends an{constructor(t=new Ue,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Dh.fromBufferAttribute(a[c],e),o?nl.addScaledVector(Dh,u):nl.addScaledVector(Dh.sub(i),u))}i.add(nl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Zo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Zo,Wd)===null||Xs.origin.distanceToSquared(Wd)>(t.far-t.near)**2))&&(Gd.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Gd),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=p.length;g<M;g++){let m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=S;b<R;b+=3){let w=o.getX(b),v=o.getX(b+1),E=o.getX(b+2);s=sl(this,d,t,i,c,h,u,w,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,d=M;m<d;m+=3){let y=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);s=sl(this,a,t,i,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=p.length;g<M;g++){let m=p[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=S;b<R;b+=3){let w=b,v=b+1,E=b+2;s=sl(this,d,t,i,c,h,u,w,v,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,d=M;m<d;m+=3){let y=m,S=m+1,b=m+2;s=sl(this,a,t,i,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Lm(n,t,e,i,s,r,a,o){let l;if(t.side===Nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;il.copy(o),il.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:n}}function sl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Jo),n.getVertexAttribute("position",l,Ko),n.getVertexAttribute("position",c,jo);let h=Lm(n,t,e,i,Jo,Ko,jo,$d);if(h){let u=new z;Gr.getBarycoord($d,Jo,Ko,jo,u),s&&(n.getVertexAttribute("uv",o,Qo),n.getVertexAttribute("uv",l,tl),n.getVertexAttribute("uv",c,el),h.uv=new At().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),r&&(n.getVertexAttribute("uv1",o,Qo),n.getVertexAttribute("uv1",l,tl),n.getVertexAttribute("uv1",c,el),h.uv1=new At().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),a&&(n.getVertexAttribute("normal",o,qd),n.getVertexAttribute("normal",l,Xd),n.getVertexAttribute("normal",c,Yd),h.normal=new z().addScaledVector(qd,u.x).addScaledVector(Xd,u.y).addScaledVector(Yd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new z,materialIndex:0};Gr.getNormal(Jo,Ko,jo,p.normal),h.face=p,h.barycoord=u}return h}var Ia=new fe,Zd=new fe,Jd=new fe,Kd=new fe,La=new fe,rl=new z,Nh=new Di,jd=new Zt,Fh=new qr,Ga=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rl),this.boundingSphere.expandByPoint(rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(s),t.ray.intersectsSphere(Nh)!==!1&&(jd.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(jd),!(this.boundingBox!==null&&Fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(La.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,La),i.x=La.x,i.y=La.y,i.z=La.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Of?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zd.fromBufferAttribute(s.attributes.skinIndex,t),Jd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jd.getComponent(r);if(a!==0){let o=Zd.getComponent(r);Kd.copy(Ia).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Kd,a)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends Tn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,h=Pe,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new Zt,Pm=new Zt,Wa=class n{constructor(t=[],e=[]){this.uuid=Cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Pm;Qd.multiplyMatrices(o,e[r]),Qd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ri(e,t,t,Kn,mn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},ai=class extends dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new Zt,tf=new Zt,al=[],ef=new xi,Dm=new Zt,Pa=new he,Da=new Di,$r=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),ef.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(ef)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),Da.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),tf.multiplyMatrices(i,Ir),Pa.matrixWorld=tf,Pa.raycast(t,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,ia,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new Di,Nm=new At(.5,.5),ol=new z,Ms=class{constructor(t=new gi,e=new gi,i=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],M=r[9],m=r[10],d=r[11],y=r[12],S=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,d-g,R-y).normalize(),s[1].setComponents(c+a,f+h,d+g,R+y).normalize(),s[2].setComponents(c+o,f+u,d+M,R+S).normalize(),s[3].setComponents(c-o,f-u,d-M,R-S).normalize(),i)s[4].setComponents(l,p,m,b).normalize(),s[5].setComponents(c-l,f-p,d-m,R-b).normalize();else if(s[4].setComponents(c-l,f-p,d-m,R-b).normalize(),e===si)s[5].setComponents(c+l,f+p,d+m,R+b).normalize();else if(e===Or)s[5].setComponents(l,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=Nm.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new Zt,Rl=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var qa=class extends Tn{constructor(t=[],e=is,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xa=class extends Tn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Tn{constructor(t,e,i=Jn,s,r,a,o=Pe,l=Pe,c,h=Li,u=1){if(h!==Li&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ya=class extends vi{constructor(t,e=Jn,i=is,s,r,a=Pe,o=Pe,l,c=Li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zr=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(M,m,d,y,S,b,R,w,v,E,P){let L=b/v,F=R/E,k=b/2,U=R/2,B=w/2,H=v+1,Q=E+1,$=0,V=0,Y=new z;for(let et=0;et<Q;et++){let pt=et*F-U;for(let _t=0;_t<H;_t++){let Ht=_t*L-k;Y[M]=Ht*y,Y[m]=pt*S,Y[d]=B,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[m]=0,Y[d]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(_t/v),u.push(1-et/E),$+=1}}for(let et=0;et<E;et++)for(let pt=0;pt<v;pt++){let _t=p+pt+H*et,Ht=p+pt+H*(et+1),nt=p+(pt+1)+H*(et+1),gt=p+(pt+1)+H*et;l.push(_t,Ht,gt),l.push(Ht,nt,gt),V+=6}o.addGroup(f,V,P),f+=V,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Za=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,M=[],m=i/2,d=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(p,3)),this.setAttribute("uv",new $t(f,2));function y(){let b=new z,R=new z,w=0,v=(e-t)/i;for(let E=0;E<=r;E++){let P=[],L=E/r,F=L*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,B=U*l+o,H=Math.sin(B),Q=Math.cos(B);R.x=F*H,R.y=-L*i+m,R.z=F*Q,u.push(R.x,R.y,R.z),b.set(H,v,Q).normalize(),p.push(b.x,b.y,b.z),f.push(U,1-L),P.push(g++)}M.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let L=M[P][E],F=M[P+1][E],k=M[P+1][E+1],U=M[P][E+1];(t>0||P!==0)&&(h.push(L,F,U),w+=3),(e>0||P!==r-1)&&(h.push(F,k,U),w+=3)}c.addGroup(d,w,0),d+=w}function S(b){let R=g,w=new At,v=new z,E=0,P=b===!0?t:e,L=b===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*L,0),p.push(0,L,0),f.push(.5,.5),g++;let F=g;for(let k=0;k<=s;k++){let B=k/s*l+o,H=Math.cos(B),Q=Math.sin(B);v.x=P*Q,v.y=m*L,v.z=P*H,u.push(v.x,v.y,v.z),p.push(0,L,0),w.x=H*.5+.5,w.y=Q*.5*L+.5,f.push(w.x,w.y),g++}for(let k=0;k<s;k++){let U=R+k,B=F+k;b===!0?h.push(B,B+1,U):h.push(B+1,B,U),E+=3}c.addGroup(d,E,b===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ja=class n extends Ue{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new z,p=new At,f=new z,g=new z,M=new z,m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let y=0;y<=e;y++){let S=i+y*h*s,b=Math.sin(S),R=Math.cos(S);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*R,a.push(u.x,u.y,u.z),p.x=y/e,p.y=w/(t.length-1),o.push(p.x,p.y);let v=l[3*w+0]*b,E=l[3*w+1],P=l[3*w+0]*R;c.push(v,E,P)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let b=S+y*t.length,R=b,w=b+t.length,v=b+t.length+1,E=b+1;r.push(R,w,E),r.push(v,E,w)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var oi=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],M=[],m=[];for(let d=0;d<h;d++){let y=d*p-a;for(let S=0;S<c;S++){let b=S*u-r;g.push(b,-y,0),M.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let S=y+c*d,b=y+c*(d+1),R=y+1+c*(d+1),w=y+1+c*d;f.push(S,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(M,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ka=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new z,f=new z,g=new z;for(let M=0;M<=i;M++){let m=a+M/i*o;for(let d=0;d<=s;d++){let y=d/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(d/s),u.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=s;m++){let d=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,S=(s+1)*(M-1)+m,b=(s+1)*M+m;l.push(d,y,b),l.push(y,S,b)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sf(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=ir(n[e]);for(let s in i)t[s]=i[s]}return t}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var ep={clone:ir,merge:An},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ns=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ja=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ll(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:r=t,o=2*e-i;break;case Hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:a=t,l=2*i-e;break;case Hh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),M=g*g,m=M*g,d=-p*m+2*p*M-p*g,y=(1+p)*m+(-1.5-2*p)*M+(-.5+p)*g+1,S=(-1-f)*m+(1.5+f)*M+.5*g,b=f*m-f*M;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+y*a[c+R]+S*a[l+R]+b*a[u+R];return r}},Ll=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Pl=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends bs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),M=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*g;return r}let p=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[c+g],m=a[l+g],d=f*p+g*2,y=u[d],S=u[d+1],b=t*p+g*2,R=h[b],w=h[b+1],v=zm(i,e,y,R,s);r[g]=np(v,M,S,w,m)}return r}};function np(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function zm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=np(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ll(t.settings)&&(i.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Sl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Sl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ll(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ll(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let M=e[u+g];if(M!==e[p+g]||M!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,p=a*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function af(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Sl;var Ss=class extends Zn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Na;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};Nl.prototype.ValueTypeName="color";var Fl=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Ul=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Zn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Na;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Zn{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="vector";var pl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(of(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!of(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function of(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Bl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new Bl,Jr=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=new WeakMap,zl=class extends Jr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=pl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Pr.get(a);u===void 0&&(u=[],Pr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Br("img");function l(){h(),e&&e(this);let u=Pr.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Pr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),pl.remove(`image:${t}`);let p=Pr.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(u)}Pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Js=class extends Jr{constructor(t){super(t)}load(t,e,i,s){let r=new Tn,a=new zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Kr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},eo=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new Zt,lf=new z,cf=new z,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cl=new z,hl=new Ye,Ri=new z,io=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,hl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(cl,hl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new z,hf=new At,uf=new At,un=class extends io{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vh=class extends no{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ks=class extends io{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends no{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Es=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Dr=-90,Nr=1,Qr=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new un(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let a=new un(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let o=new un(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let l=new un(Dr,Nr,t,e);l.layers=this.layers,this.add(l);let c=new un(Dr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},kl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",km=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",Hm="[^"+yu.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Xm=new RegExp("^"+Vm+Gm+Wm+qm+"$"),Ym=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(km,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(i)||ul.includes(e.objectIndex)||ul.includes(s)||ul.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Wh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);var df=new Zt,js=class{constructor(t,e,i=0,s=1/0){this.ray=new qr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,i=[]){return qh(t,this,i,e),i.sort(ff),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,i,e);return i.sort(ff),i}};function ff(n,t){return n.distance-t.distance}function qh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)qh(r[a],t,e,!0)}}var Xh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function bu(n,t,e,i){let s=$m(i);switch(e){case du:return n*t;case ia:return n*t/s.components*s.byteLength;case ql:return n*t/s.components*s.byteLength;case Rs:return n*t*2/s.components*s.byteLength;case Xl:return n*t*2/s.components*s.byteLength;case fu:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case Yl:return n*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case $l:case Jl:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Ql:case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:case uo:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fo:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(n){switch(n){case Hn:case lu:return{byteLength:1,components:1};case na:case cu:case Vn:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Jn:case Vl:case mn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jm(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let g=1;g<p.length;g++){let M=p[f],m=p[g];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,p[f]=m)}p.length=f+1;for(let g=0,M=p.length;g<M;g++){let m=p[g];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ANISOTROPY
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Qm,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:Mg,common:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Ig,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Pg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Fg,fog_pars_vertex:Ug,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:kg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:kx,skinnormal_vertex:Hx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:jx,background_frag:Qx,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:av,distance_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:dv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:Sv,meshtoon_vert:wv,meshtoon_frag:Ev,points_vert:Tv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Iv,sprite_frag:Lv},go=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zr(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:tr});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=rn),new Qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new he(new Zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===is||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(n,t,e){return new go(n,{minFilter:_i,generateMipmaps:t,type:Vn,colorSpace:$s,depthBuffer:e})}function aa(n,t,e){return new De({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Nn,blending:tr,depthTest:!1,depthWrite:!1})}function sp(n){return aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(n){return aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pv=256,ap=256,Dv=512,Eu=class{constructor(t){this._cubeMapGenerator=new Cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ec(6/r),16),Pv),o=Math.min(2*a,ap),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ic(a,!1,!1),i.texture.minFilter=rn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nv());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ec(s),ap),Dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nv(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Oi={basic:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:An([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:An([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:An([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:An([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:An([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:An([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:An([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:An([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:An([Et.common,Et.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:An([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Oi.physical={uniforms:An([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ac={r:0,b:0,g:0},Fv=new Zt,Tp=new Wt;Tp.set(-1,0,0,0,1,0,0,0,1);function Uv(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,g=null;function M(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let v=w.mapping;(v===is||v===As||v===ro||v===ao)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,v=f.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(R,v));let E=R.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==E){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Eu(n)),v.renderTarget=g.fromTexture(w,E,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function d(R){let w=!1,v=M(R);v===null?S(a,o):v&&v.isColor&&(S(v,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,w){let v=M(w);v&&v.isCubeTexture?(c===void 0&&(c=new he(new Zr(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ir(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,(h!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new he(new oi(2,2),new De({name:"BackgroundMaterial",uniforms:ir(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,w){R.getRGB(Ac,_u(n)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:d,addToRenderList:y,dispose:b}}function Ov(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(F,k,U,B,H){let Q=!1,$=u(F,B,U,k);r!==$&&(r=$,c(r.object)),Q=f(F,B,U,H),Q&&g(F,B,U,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(F,k,U,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,k,U,B){let H=B.wireframe===!0,Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);let $=F.isInstancedMesh===!0?F.id:0,V=Q[$];V===void 0&&(V={},Q[$]=V);let Y=V[U.id];Y===void 0&&(Y={},V[U.id]=Y);let et=Y[H];return et===void 0&&(et=p(l()),Y[H]=et),et}function p(F){let k=[],U=[],B=[];for(let H=0;H<e;H++)k[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,k,U,B){let H=r.attributes,Q=k.attributes,$=0,V=U.getAttributes();for(let Y in V)if(V[Y].location>=0){let pt=H[Y],_t=Q[Y];if(_t===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(_t=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(_t=F.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(F,k,U,B){let H={},Q=k.attributes,$=0,V=U.getAttributes();for(let Y in V)if(V[Y].location>=0){let pt=Q[Y];pt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),H[Y]=_t,$++}r.attributes=H,r.attributesNum=$,r.index=B}function M(){let F=r.newAttributes;for(let k=0,U=F.length;k<U;k++)F[k]=0}function m(F){d(F,0)}function d(F,k){let U=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;U[F]=1,B[F]===0&&(n.enableVertexAttribArray(F),B[F]=1),H[F]!==k&&(n.vertexAttribDivisor(F,k),H[F]=k)}function y(){let F=r.newAttributes,k=r.enabledAttributes;for(let U=0,B=k.length;U<B;U++)k[U]!==F[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function S(F,k,U,B,H,Q,$){$===!0?n.vertexAttribIPointer(F,k,U,H,Q):n.vertexAttribPointer(F,k,U,B,H,Q)}function b(F,k,U,B){M();let H=B.attributes,Q=U.getAttributes(),$=k.defaultAttributeValues;for(let V in Q){let Y=Q[V];if(Y.location>=0){let et=H[V];if(et===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let pt=et.normalized,_t=et.itemSize,Ht=t.get(et);if(Ht===void 0)continue;let nt=Ht.buffer,gt=Ht.type,St=Ht.bytesPerElement,Nt=gt===n.INT||gt===n.UNSIGNED_INT||et.gpuType===Vl;if(et.isInterleavedBufferAttribute){let bt=et.data,Xt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,We=et.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ot=0;Ot<Y.locationSize;Ot++)d(Y.location+Ot,bt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ot=0;Ot<Y.locationSize;Ot++)m(Y.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ot=0;Ot<Y.locationSize;Ot++)S(Y.location+Ot,_t/Y.locationSize,gt,pt,Xt*St,(We+_t/Y.locationSize*Ot)*St,Nt)}else{if(et.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)d(Y.location+bt,et.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<Y.locationSize;bt++)m(Y.location+bt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let bt=0;bt<Y.locationSize;bt++)S(Y.location+bt,_t/Y.locationSize,gt,pt,_t*St,_t/Y.locationSize*bt*St,Nt)}}else if($!==void 0){let pt=$[V];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(Y.location,pt);break;case 3:n.vertexAttrib3fv(Y.location,pt);break;case 4:n.vertexAttrib4fv(Y.location,pt);break;default:n.vertexAttrib1fv(Y.location,pt)}}}}y()}function R(){P();for(let F in i){let k=i[F];for(let U in k){let B=k[U];for(let H in B){let Q=B[H];for(let $ in Q)h(Q[$].object),delete Q[$];delete B[H]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let k=i[F.id];for(let U in k){let B=k[U];for(let H in B){let Q=B[H];for(let $ in Q)h(Q[$].object),delete Q[$];delete B[H]}}delete i[F.id]}function v(F){for(let k in i){let U=i[k];for(let B in U){let H=U[B];if(H[F.id]===void 0)continue;let Q=H[F.id];for(let $ in Q)h(Q[$].object),delete Q[$];delete H[F.id]}}}function E(F){for(let k in i){let U=i[k],B=F.isInstancedMesh===!0?F.id:0,H=U[B];if(H!==void 0){for(let Q in H){let $=H[Q];for(let V in $)h($[V].object),delete $[V];delete H[Q]}delete U[B],Object.keys(U).length===0&&delete i[k]}}}function P(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function Bv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Kn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Hn&&v!==mn&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:R,samples:w}}function kv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new gi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,S=y*4,b=d.clippingState||null;l.value=b,b=h(g,p,S,f);for(let R=0;R!==S;++R)b[R]=e[R];d.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let d=f+M*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,b=f;S!==M;++S,b+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var op=256,Hv=3,Vv=20,Ap=256,Rp=16,Gv=3,Wv=new z,qv=new qt,Lc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Wv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(qv));let m=new Qr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(op,Ec(t))}_fromTexture(t,e){t.mapping===is||t.mapping===As?this._setSize(t.image.length===0?op:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ic(t,!1,!1),i=Math.log2(t)-Hv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xv(),this._integrationMaterial=Yv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Gv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Xv(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function Yv(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rp}},`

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
	`)}function $v(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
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
	`)}function Zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===ro||f===ao)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let M=new go(g.height);return M.fromEquirectangularTexture(n,p),t.set(p,M),p.addEventListener("dispose",c),o(M.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===ro||f===ao,M=f===is||f===As;if(g||M){let m=e.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Lc(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return g&&y&&y.height>0||M&&y&&l(y)?(i===null&&(i=new Lc(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,f){return f===ro?p.mapping=is:f===ao&&(p.mapping=As),p}function l(p){let f=0,g=6;for(let M=0;M<g;M++)p[M]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function Kv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)t.update(M[m],n.ARRAY_BUFFER)}function u(g){let M=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=M!==null?M.count:m.count-1,S=m.count>=65535?Ha:ka,b=new S(Math.ceil(y/3)*6,1),R=b.array;if(M!==null){let v=M.array;d=M.version;for(let E=0,P=0;E<y;E+=3){let L=v[E+0],F=v[E+1],k=v[E+2];R[P++]=L,R[P++]=F,R[P++]=F,R[P++]=k,R[P++]=k,R[P++]=L}}else{d=m.version;for(let v=0,E=0;v<y;v+=3){let P=v+0,L=v+1,F=v+2;R[E++]=P,R[E++]=L,R[E++]=L,R[E++]=F,R[E++]=F,R[E++]=P}}b.version=d;let w=r.get(g);w&&t.remove(w),r.set(g,b)}function p(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function jv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,u*a,f),e.update(p,i,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,f);let M=0;for(let m=0;m<f;m++)M+=p[m];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,t,e){let i=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),M===!0&&(S=3);let b=o.attributes.position.count*S,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*R*4*u),v=new Oa(w,b,R,u);v.type=mn,v.needsUpdate=!0;let E=S*4;for(let L=0;L<u;L++){let F=m[L],k=d[L],U=y[L],B=b*R*4*L;for(let H=0;H<F.count;H++){let Q=H*E;f===!0&&(s.fromBufferAttribute(F,H),w[B+Q+0]=s.x,w[B+Q+1]=s.y,w[B+Q+2]=s.z,w[B+Q+3]=0),g===!0&&(s.fromBufferAttribute(k,H),w[B+Q+4]=s.x,w[B+Q+5]=s.y,w[B+Q+6]=s.z,w[B+Q+7]=0),M===!0&&(s.fromBufferAttribute(U,H),w[B+Q+8]=s.x,w[B+Q+9]=s.y,w[B+Q+10]=s.z,w[B+Q+11]=U.itemSize===4?s.w:1)}}p={count:u,texture:v,size:new At(b,R)},i.set(o,p),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function e_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var n_={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function i_(n,t,e,i,s,r){let a=new Pn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(h,u),f=new Ks(-1,1,1,-1,0,1),g=null,M=null,m=!1,d,y=null,S=[],b=!1,R=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(w,v)}},this.setEffects=function(w){S=w,b=S.length>0&&S[0].isRenderPass===!0;let v=a.width,E=a.height;S.length>0&&o===null&&(o=new Pn(v,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(v,E,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(L=>L.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new vi(v,E),r===!0&&(c.format=Fi,c.type=nr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let L=0;L<S.length;L++){let F=S[L];F.setSize&&F.setSize(v,E),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,v){if(m||w.toneMapping===Ni&&S.length===0)return!1;if(y=v,v!==null){let E=v.width,P=v.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return b===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=d,m=!0;let v=performance.now(),E=(v-R)/1e3;R=v;let P=a,L=o;for(let F=0;F<S.length;F++){let k=S[F];k.enabled!==!1&&(k.render(w,L,P,E),k.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,u.defines={},ce.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let F=n_[M];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cp=new Tn,Ip=new vi(1,1),Lp=new Ya(1),Pp=new Oa,Dp=new Ba,Np=new qa,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),dp=new Float32Array(4);function oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dc(n,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;dp.set(i),n.uniformMatrix2fv(this.addr,!1,dp),ln(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;up.set(i),n.uniformMatrix3fv(this.addr,!1,up),ln(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),ln(e,i)}}function u_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function Nc(n){return n.version===0&&(n.compareFunction=gu,n.needsUpdate=!0),n}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nc(Ip):r=Cp,e.setTexture2D(t||r,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Dp,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nc(Lp):r=Np,e.setTextureCube(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pp,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(n,t){n.uniform1fv(this.addr,t)}function E_(n,t){let e=oa(t,this.size,2);n.uniform2fv(this.addr,e)}function T_(n,t){let e=oa(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=oa(t,this.size,4);n.uniform4fv(this.addr,e)}function R_(n,t){let e=oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C_(n,t){let e=oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function I_(n,t){let e=oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L_(n,t){n.uniform1iv(this.addr,t)}function P_(n,t){n.uniform2iv(this.addr,t)}function D_(n,t){n.uniform3iv(this.addr,t)}function N_(n,t){n.uniform4iv(this.addr,t)}function F_(n,t){n.uniform1uiv(this.addr,t)}function U_(n,t){n.uniform2uiv(this.addr,t)}function O_(n,t){n.uniform3uiv(this.addr,t)}function B_(n,t){n.uniform4uiv(this.addr,t)}function z_(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nc(Ip):a=Cp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dp,r[a])}function H_(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nc(Lp):a=Np;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V_(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pp,r[a])}function G_(n){switch(n){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return P_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return U_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}var Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G_(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function fp(n,t){n.seq.push(t),n.map[t.id]=t}function W_(n,t,e){let i=n.name,s=i.length;for(Su.lastIndex=0;;){let r=Su.exec(i),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fp(e,c===void 0?new Tu(o,n,t):new Au(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ru(o),fp(e,u)),e=u}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function pp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var q_=37297,X_=0;function Y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var mp=new Wt;function $_(n){ce._getMatrix(mp,ce.workingColorSpace,n);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Fa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y_(n.getShaderSource(t),o)}else return r}function Z_(n,t){let e=$_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function K_(n,t){let e=J_[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new z;function j_(){ce.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function t1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mo(n){return n!==""}function xp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(n){return n.replace(n1,i1)}function i1(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(s1,r1)}function r1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a1={[Qs]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function o1(n){return a1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l1={[As]:"ENVMAP_MODE_REFRACTION"};function c1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function u1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h1[n.combine]||"ENVMAP_BLENDING_NONE"}function d1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=o1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c1(e),u=u1(e),p=Q_(e),f=t1(r),g=s.createProgram(),M,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(M=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Cu(a),a=xp(a,e),a=vp(a,e),o=Cu(o),o=xp(o,e),o=vp(o,e),a=_p(a),o=_p(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+M+a,S=d+m+o,b=pp(s,s.VERTEX_SHADER,y),R=pp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(R)||"",B=F.trim(),H=k.trim(),Q=U.trim(),$=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,R);else{let Y=gp(s,b,"vertex"),et=gp(s,R,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Y+`
`+et)}else B!==""?kt("WebGLProgram: Program Info Log:",B):(H===""||Q==="")&&(V=!1);V&&(L.diagnostics={runnable:$,programLog:B,vertexShader:{log:H,prefix:M},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(b),s.deleteShader(R),v=new ra(s,g),E=e1(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,q_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var f1=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lu(t),e.set(t,i)),i}},Lu=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function p1(n){return n===Rs||n===uo||n===fo}function m1(n,t,e,i,s,r){let a=new Hr,o=new Iu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,E,P,L,F,k){let U=L.fog,B=F.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=t.get(v.envMap||H,Q),V=p[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&kt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=et!==void 0?et.length:0,_t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let Ht,nt,gt,St;if(V){let wt=Oi[V];Ht=wt.vertexShader,nt=wt.fragmentShader}else{Ht=v.vertexShader,nt=v.fragmentShader;let wt=o.getVertexShaderStage(v),te=o.getFragmentShaderStage(v);o.update(v,wt,te),gt=wt.id,St=te.id}let Nt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Xt=F.isInstancedMesh===!0,We=F.isBatchedMesh===!0,Ot=!!v.map,se=!!v.matcap,ye=!!$,ee=ye&&$.isPMREMTexture===!0,Fe=!!v.aoMap,Se=!!v.lightMap,Vt=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,me=!!v.displacementMap,Qt=!!v.emissiveMap,yn=!!v.metalnessMap,zn=!!v.roughnessMap,qe=v.anisotropy>0,q=v.clearcoat>0,Mn=v.diffuseRoughness>0,xe=v.dispersion>0,Ae=v.retroreflectivity>0,vt=v.iridescence>0,ze=v.sheen>0,Ft=v.transmission>0,N=qe&&!!v.anisotropyMap,_=q&&!!v.clearcoatMap,x=q&&!!v.clearcoatNormalMap,A=q&&!!v.clearcoatRoughnessMap,I=Mn&&!!v.diffuseRoughnessMap,D=vt&&!!v.iridescenceMap,O=vt&&!!v.iridescenceThicknessMap,J=ze&&!!v.sheenColorMap,G=ze&&!!v.sheenRoughnessMap,Z=!!v.specularMap,st=!!v.specularColorMap,ot=!!v.specularIntensityMap,C=Ft&&!!v.transmissionMap,X=Ft&&!!v.thicknessMap,rt=!!v.gradientMap,ht=!!v.alphaMap,ut=v.alphaTest>0,ft=!!v.alphaHash,Ut=!!v.extensions,lt=Ni;v.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let Yt=ee?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Dt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:Ht,fragmentShader:nt,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:We,batchingColor:We&&F._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&F.instanceColor!==null,instancingMorph:Xt&&F.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ot,matcap:se,envMap:ye,envMapMode:ye&&$.mapping,envMapPMREM:ee,envMapMaxLod:ee?Yt.length-1:null,envMapSize:ee?Yt[0].width:null,aoMap:Fe,lightMap:Se,bumpMap:Vt,normalMap:de,displacementMap:me,emissiveMap:Qt,normalMapObjectSpace:de&&v.normalMapType===kf,normalMapTangentSpace:de&&v.normalMapType===wc,packedNormalMap:de&&v.normalMapType===wc&&p1(v.normalMap.format),metalnessMap:yn,roughnessMap:zn,anisotropy:qe,anisotropyMap:N,clearcoat:q,clearcoatMap:_,clearcoatNormalMap:x,clearcoatRoughnessMap:A,diffuseRoughness:Mn,diffuseRoughnessMap:I,dispersion:xe,retroreflection:Ae,iridescence:vt,iridescenceMap:D,iridescenceThicknessMap:O,sheen:ze,sheenColorMap:J,sheenRoughnessMap:G,specularMap:Z,specularColorMap:st,specularIntensityMap:ot,transmission:Ft,transmissionMap:C,thicknessMap:X,gradientMap:rt,opaque:v.transparent===!1&&v.blending===ea&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:ut,alphaHash:ft,combine:v.combine,mapUv:Ot&&f(v.map.channel),aoMapUv:Fe&&f(v.aoMap.channel),lightMapUv:Se&&f(v.lightMap.channel),bumpMapUv:Vt&&f(v.bumpMap.channel),normalMapUv:de&&f(v.normalMap.channel),displacementMapUv:me&&f(v.displacementMap.channel),emissiveMapUv:Qt&&f(v.emissiveMap.channel),metalnessMapUv:yn&&f(v.metalnessMap.channel),roughnessMapUv:zn&&f(v.roughnessMap.channel),anisotropyMapUv:N&&f(v.anisotropyMap.channel),clearcoatMapUv:_&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:D&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:O&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:J&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:G&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:st&&f(v.specularColorMap.channel),specularIntensityMapUv:ot&&f(v.specularIntensityMap.channel),transmissionMapUv:C&&f(v.transmissionMap.channel),thicknessMapUv:X&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||qe),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Ot||ht),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ot&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||We)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function M(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),d(E,v)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let E=p[v.type],P;if(E){let L=Oi[E];P=ep.clone(L.uniforms)}else P=v.uniforms;return P}function S(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new d1(n,E,v,s),c.push(P),h.set(E,P)),P}function b(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function g1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Mp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,g,M,m,d){let y=n[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:g,materialVariant:a(p),groupOrder:M,renderOrder:p.renderOrder,z:m,group:d},n[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=g,y.materialVariant=a(p),y.groupOrder=M,y.renderOrder=p.renderOrder,y.z=m,y.group=d),t++,y}function l(p,f,g,M,m,d,y){y.reversedDepth===!0&&(m=-m);let S=o(p,f,g,M,m,d);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(p,f,g,M,m,d){let y=o(p,f,g,M,m,d);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,f){e.length>1&&e.sort(p||x1),i.length>1&&i.sort(f||Mp),s.length>1&&s.sort(f||Mp)}function u(){for(let p=t,f=n.length;p<f;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function v1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new bp,n.set(i,[a])):s>=r.length?(a=new bp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function y1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M1=0;function b1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S1(n){let t=new _1,e=y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Zt,a=new Zt;function o(c){let h=0,u=0,p=0,f=0,g=0,M=0,m=0,d=0,y=0,S=0,b=0,R=0,w=0,v=0,E=0,P=0;c.sort(b1);for(let F=0,k=c.length;F<k;F++){let U=c[F],B=U.color,H=U.intensity,Q=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Rs?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=B.r*H,u+=B.g*H,p+=B.b*H;else if(U.isSunLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,et=e.get(U);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=$;let pt=Y.getViewportCount();for(let _t=0;_t<pt;_t++)i.sunShadowMatrix[M+_t]=Y.getMatrix(_t),i.sunShadowCascade[M+_t]=Y._cascadeData[_t];M+=pt,g++}i.sun[f]=V,f++}else if(U.isDirectionalLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,et=e.get(U);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=$,i.directionalShadowMatrix[m]=U.shadow.matrix,R++}i.directional[m]=V,m++}else if(U.isSpotLight){let V=t.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(B).multiplyScalar(H),V.distance=Q,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,i.spot[y]=V;let Y=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,Y.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[y]=Y.matrix,U.castShadow){let et=e.get(U);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=$,v++}y++}else if(U.isRectAreaLight){let V=t.get(U);V.color.copy(B).multiplyScalar(H),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=V,S++}else if(U.isPointLight){let V=t.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let Y=U.shadow,et=e.get(U);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,et.shadowCameraNear=Y.camera.near,et.shadowCameraFar=Y.camera.far,i.pointShadow[d]=et,i.pointShadowMap[d]=$,i.pointShadowMatrix[d]=U.shadow.matrix,w++}i.point[d]=V,d++}else if(U.isHemisphereLight){let V=t.get(U);V.skyColor.copy(U.color).multiplyScalar(H),V.groundColor.copy(U.groundColor).multiplyScalar(H),i.hemi[b]=V,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==b||L.numSunShadows!==g||L.numDirectionalShadows!==R||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=d,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,L.sunLength=f,L.directionalLength=m,L.pointLength=d,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=b,L.numSunShadows=g,L.numDirectionalShadows=R,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=E,i.version=M1++)}function l(c,h){let u=0,p=0,f=0,g=0,M=0,m=0,d=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let b=c[y];if(b.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(d),u++}else if(b.isDirectionalLight){let R=i.directional[p];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),p++}else if(b.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let R=i.rectArea[M];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:i}}function Sp(n){let t=new S1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function w1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Sp(n),t.set(s,[o])):r>=a.length?(o=new Sp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,A1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],R1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],wp=new Zt,po=new z,wu=new z;function C1(n,t,e){let i=new Ms,s=new At,r=new At,a=new fe,o=new ja,l=new Qa,c={},h=e.maxTextureSize,u={[Ts]:Nn,[Nn]:Ts,[$e]:$e},p=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:E1,fragmentShader:T1}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new he(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let d=this.type;this.render=function(w,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===gf&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let P=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),k=n.state;k.setBlending(tr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=d!==this.type;U&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=w.length;B<H;B++){let Q=w[B],$=Q.shadow;if($===void 0){kt("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let V=$.getFrameExtents();s.multiply(V),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,$.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=Y,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ta){if(Q.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Pn(s.x,s.y,{format:Rs,type:Vn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new vi(s.x,s.y,mn),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=Li,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pe,$.map.depthTexture.magFilter=Pe}else Q.isPointLight?($.map=new go(s.x),$.map.depthTexture=new Ya(s.x,Jn)):($.map=new Pn(s.x,s.y),$.map.depthTexture=new vi(s.x,s.y,Jn)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=Li,this.type===Qs?($.map.depthTexture.compareFunction=Y?mu:pu,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Pe,$.map.depthTexture.magFilter=Pe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let et=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,E);let pt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let _t=0;_t<et;_t++){let Ht=$.getCamera(_t);if(Q.isPointLight){let nt=$.camera,gt=$.matrix,St=Q.distance||nt.far;St!==nt.far&&(nt.far=St,nt.updateProjectionMatrix()),po.setFromMatrixPosition(Q.matrixWorld),nt.position.copy(po),wu.copy(nt.position),wu.add(A1[_t]),nt.up.copy(R1[_t]),nt.lookAt(wu),nt.updateMatrixWorld(),gt.makeTranslation(-po.x,-po.y,-po.z),wp.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(wp,nt.coordinateSystem,nt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,_t),n.clear();else{_t===0&&(n.setRenderTarget($.map),n.clear());let nt=$.getViewport(_t);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),k.viewport(a)}i=$.getFrustum(_t),b(v,E,Ht,Q,pt,this.type)}$.isPointLightShadow!==!0&&this.type===ta&&y($,E),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(P,L,F)};function y(w,v){let E=t.update(M);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(s.x,s.y,{format:Rs,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,E,p,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,E,f,M,null)}function S(w,v,E,P){let L=null,F=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)L=F;else if(L=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=L.uuid,U=v.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let H=B[U];H===void 0&&(H=L.clone(),B[U]=H,v.addEventListener("dispose",R)),L=H}if(L.visible=v.visible,L.wireframe=v.wireframe,P===ta?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=n.properties.get(L);k.light=E}return L}function b(w,v,E,P,L,F){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===ta)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let B=t.update(w),H=w.material;if(Array.isArray(H)){let Q=B.groups;for(let $=0,V=Q.length;$<V;$++){let Y=Q[$],et=H[Y.materialIndex];if(et&&et.visible){let pt=S(w,et,P,F);w.onBeforeShadow(n,w,v,E,B,pt,Y),n.renderBufferDirect(E,null,B,pt,w,Y),w.onAfterShadow(n,w,v,E,B,pt,Y)}}}else if(H.visible){let Q=S(w,H,P,F);w.onBeforeShadow(n,w,v,E,B,Q,null),n.renderBufferDirect(E,null,B,Q,w,null),w.onAfterShadow(n,w,v,E,B,Q,null)}}let U=w.children;for(let B=0,H=U.length;B<H;B++)b(U[B],v,E,P,L,F)}function R(w){w.target.removeEventListener("dispose",R);for(let E in c){let P=c[E],L=w.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function I1(n,t){function e(){let C=!1,X=new fe,rt=null,ht=new fe(0,0,0,0);return{setMask:function(ut){rt!==ut&&!C&&(n.colorMask(ut,ut,ut,ut),rt=ut)},setLocked:function(ut){C=ut},setClear:function(ut,ft,Ut,lt,Yt){Yt===!0&&(ut*=lt,ft*=lt,Ut*=lt),X.set(ut,ft,Ut,lt),ht.equals(X)===!1&&(n.clearColor(ut,ft,Ut,lt),ht.copy(X))},reset:function(){C=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,rt=null,ht=null,ut=null;return{setReversed:function(ft){if(X!==ft){let Ut=t.get("EXT_clip_control");ft?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let lt=ut;ut=null,this.setClear(lt)}},getReversed:function(){return X},setTest:function(ft){ft?bt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(ft){rt!==ft&&!C&&(n.depthMask(ft),rt=ft)},setFunc:function(ft){if(X&&(ft=Jf[ft]),ht!==ft){switch(ft){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=ft}},setLocked:function(ft){C=ft},setClear:function(ft){ut!==ft&&(ut=ft,X&&(ft=1-ft),n.clearDepth(ft))},reset:function(){C=!1,rt=null,ht=null,ut=null,X=!1}}}function s(){let C=!1,X=null,rt=null,ht=null,ut=null,ft=null,Ut=null,lt=null,Yt=null;return{setTest:function(Dt){C||(Dt?bt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Dt){X!==Dt&&!C&&(n.stencilMask(Dt),X=Dt)},setFunc:function(Dt,wt,te){(rt!==Dt||ht!==wt||ut!==te)&&(n.stencilFunc(Dt,wt,te),rt=Dt,ht=wt,ut=te)},setOp:function(Dt,wt,te){(ft!==Dt||Ut!==wt||lt!==te)&&(n.stencilOp(Dt,wt,te),ft=Dt,Ut=wt,lt=te)},setLocked:function(Dt){C=Dt},setClear:function(Dt){Yt!==Dt&&(n.clearStencil(Dt),Yt=Dt)},reset:function(){C=!1,X=null,rt=null,ht=null,ut=null,ft=null,Ut=null,lt=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],M=null,m=!1,d=null,y=null,S=null,b=null,R=null,w=null,v=null,E=new qt(0,0,0),P=0,L=!1,F=null,k=null,U=null,B=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,V=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=V>=2);let et=null,pt={},_t=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),nt=new fe().fromArray(_t),gt=new fe().fromArray(Ht);function St(C,X,rt,ht){let ut=new Uint8Array(4),ft=n.createTexture();n.bindTexture(C,ft),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<rt;Ut++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(X+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ft}let Nt={};Nt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Ur),de(!1),me(Yh),bt(n.CULL_FACE),Se(tr);function bt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Xt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function We(C,X){return C===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===X&&p[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),p[n.DRAW_FRAMEBUFFER]=X,p[n.READ_FRAMEBUFFER]=X,!0):p[C]===X?!1:(n.bindFramebuffer(C,X),p[C]=X,!0)}function Ot(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),p[C]||null}function se(C,X){let rt=g,ht=!1;if(C){rt=f.get(X),rt===void 0&&(rt=[],f.set(X,rt));let ut=C.textures;if(rt.length!==ut.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ut=ut.length;ft<Ut;ft++)rt[ft]=n.COLOR_ATTACHMENT0+ft;rt.length=ut.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function ye(C){return M!==C?(n.useProgram(C),M=C,!0):!1}let ee={[er]:n.FUNC_ADD,[vf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ee[yf]=n.MIN,ee[Mf]=n.MAX;let Fe={[bf]:n.ZERO,[Sf]:n.ONE,[wf]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[If]:n.SRC_ALPHA_SATURATE,[Rf]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[Ef]:n.ONE_MINUS_SRC_COLOR,[Kh]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(C,X,rt,ht,ut,ft,Ut,lt,Yt,Dt){if(C===tr){m===!0&&(Xt(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),C!==xf){if(C!==d||Dt!==L){if((y!==er||R!==er)&&(n.blendEquation(n.FUNC_ADD),y=er,R=er),Dt)switch(C){case ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $h:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}S=null,b=null,w=null,v=null,E.set(0,0,0),P=0,d=C,L=Dt}return}ut=ut||X,ft=ft||rt,Ut=Ut||ht,(X!==y||ut!==R)&&(n.blendEquationSeparate(ee[X],ee[ut]),y=X,R=ut),(rt!==S||ht!==b||ft!==w||Ut!==v)&&(n.blendFuncSeparate(Fe[rt],Fe[ht],Fe[ft],Fe[Ut]),S=rt,b=ht,w=ft,v=Ut),(lt.equals(E)===!1||Yt!==P)&&(n.blendColor(lt.r,lt.g,lt.b,Yt),E.copy(lt),P=Yt),d=C,L=!1}function Vt(C,X){C.side===$e?Xt(n.CULL_FACE):bt(n.CULL_FACE);let rt=C.side===Nn;X&&(rt=!rt),de(rt),C.blending===ea&&C.transparent===!1?Se(tr):Se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ht=C.stencilWrite;o.setTest(ht),ht&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function me(C){C!==pf?(bt(n.CULL_FACE),C!==k&&(C===Yh?n.cullFace(n.BACK):C===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),k=C}function Qt(C){C!==U&&($&&n.lineWidth(C),U=C)}function yn(C,X,rt){C?(bt(n.POLYGON_OFFSET_FILL),(B!==X||H!==rt)&&(B=X,H=rt,a.getReversed()&&(X=-X,rt=-rt),n.polygonOffset(X,rt))):Xt(n.POLYGON_OFFSET_FILL)}function zn(C){C?bt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function qe(C){C===void 0&&(C=n.TEXTURE0+Q-1),et!==C&&(n.activeTexture(C),et=C)}function q(C,X,rt){rt===void 0&&(et===null?rt=n.TEXTURE0+Q-1:rt=et);let ht=pt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},pt[rt]=ht),(ht.type!==C||ht.texture!==X)&&(et!==rt&&(n.activeTexture(rt),et=rt),n.bindTexture(C,X||Nt[C]),ht.type=C,ht.texture=X)}function Mn(){let C=pt[et];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function vt(){try{n.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ze(){try{n.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function N(){try{n.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function _(){try{n.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function x(){try{n.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{n.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function I(){try{n.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function D(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function O(C,X){u[C]!==X&&(n.pixelStorei(C,X),u[C]=X)}function J(C){nt.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),nt.copy(C))}function G(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function Z(C,X){let rt=c.get(X);rt===void 0&&(rt=new WeakMap,c.set(X,rt));let ht=rt.get(C);ht===void 0&&(ht=n.getUniformBlockIndex(X,C.name),n.uniformBlockBinding(X,ht,ht),rt.set(C,ht))}function st(C,X,rt){let ut=c.get(X).get(C);l[ut]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,rt),l[ut]=rt)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,pt={},p={},l={},f=new WeakMap,g=[],M=null,m=!1,d=null,y=null,S=null,b=null,R=null,w=null,v=null,E=new qt(0,0,0),P=0,L=!1,F=null,k=null,U=null,B=null,H=null,nt.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Xt,bindFramebuffer:We,getBoundFramebuffer:Ot,drawBuffers:se,useProgram:ye,setBlending:Se,setMaterial:Vt,setFlipSided:de,setCullFace:me,setLineWidth:Qt,setPolygonOffset:yn,setScissorTest:zn,activeTexture:qe,bindTexture:q,unbindTexture:Mn,compressedTexImage2D:xe,compressedTexImage3D:Ae,texImage2D:A,texImage3D:I,pixelStorei:O,getParameter:D,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:_,texStorage3D:x,texSubImage2D:vt,texSubImage3D:ze,compressedTexSubImage2D:Ft,compressedTexSubImage3D:N,scissor:J,viewport:G,reset:ot}}function L1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,M=new FinalizationRegistry(_=>g.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(_,x){return m?new OffscreenCanvas(_,x):Br("canvas")}function y(_,x,A){let I=1,D=N(_);if((D.width>A||D.height>A)&&(I=A/Math.max(D.width,D.height)),I<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let O=Math.floor(I*D.width),J=Math.floor(I*D.height);p===void 0&&(p=d(O,J));let G=x?d(O,J):p;return G.width=O,G.height=J,G.getContext("2d").drawImage(_,0,0,O,J),kt("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+O+"x"+J+")."),G}else return"data"in _&&kt("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),_;return _}function S(_){return _.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function b(_){n.generateMipmap(_)}function R(_){return _.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?n.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(_,x,A,I,D,O=!1){if(_!==null){if(n[_]!==void 0)return n[_];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let J;I&&(J=t.get("EXT_texture_norm16"),J||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=x;if(x===n.RED&&(A===n.FLOAT&&(G=n.R32F),A===n.HALF_FLOAT&&(G=n.R16F),A===n.UNSIGNED_BYTE&&(G=n.R8),A===n.UNSIGNED_SHORT&&J&&(G=J.R16_EXT),A===n.SHORT&&J&&(G=J.R16_SNORM_EXT)),x===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(G=n.R8UI),A===n.UNSIGNED_SHORT&&(G=n.R16UI),A===n.UNSIGNED_INT&&(G=n.R32UI),A===n.BYTE&&(G=n.R8I),A===n.SHORT&&(G=n.R16I),A===n.INT&&(G=n.R32I)),x===n.RG&&(A===n.FLOAT&&(G=n.RG32F),A===n.HALF_FLOAT&&(G=n.RG16F),A===n.UNSIGNED_BYTE&&(G=n.RG8),A===n.UNSIGNED_SHORT&&J&&(G=J.RG16_EXT),A===n.SHORT&&J&&(G=J.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(G=n.RG8UI),A===n.UNSIGNED_SHORT&&(G=n.RG16UI),A===n.UNSIGNED_INT&&(G=n.RG32UI),A===n.BYTE&&(G=n.RG8I),A===n.SHORT&&(G=n.RG16I),A===n.INT&&(G=n.RG32I)),x===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&(G=n.RGB8UI),A===n.UNSIGNED_SHORT&&(G=n.RGB16UI),A===n.UNSIGNED_INT&&(G=n.RGB32UI),A===n.BYTE&&(G=n.RGB8I),A===n.SHORT&&(G=n.RGB16I),A===n.INT&&(G=n.RGB32I)),x===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),A===n.UNSIGNED_INT&&(G=n.RGBA32UI),A===n.BYTE&&(G=n.RGBA8I),A===n.SHORT&&(G=n.RGBA16I),A===n.INT&&(G=n.RGBA32I)),x===n.RGB&&(A===n.UNSIGNED_SHORT&&J&&(G=J.RGB16_EXT),A===n.SHORT&&J&&(G=J.RGB16_SNORM_EXT),A===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),A===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),x===n.RGBA){let Z=O?Fa:ce.getTransfer(D);A===n.FLOAT&&(G=n.RGBA32F),A===n.HALF_FLOAT&&(G=n.RGBA16F),A===n.UNSIGNED_BYTE&&(G=Z===Me?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT&&J&&(G=J.RGBA16_EXT),A===n.SHORT&&J&&(G=J.RGBA16_SNORM_EXT),A===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function v(_,x){let A;return _?x===null||x===Jn||x===nr?A=n.DEPTH24_STENCIL8:x===mn?A=n.DEPTH32F_STENCIL8:x===na&&(A=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===nr?A=n.DEPTH_COMPONENT24:x===mn?A=n.DEPTH_COMPONENT32F:x===na&&(A=n.DEPTH_COMPONENT16),A}function E(_,x){return S(_)===!0||_.isFramebufferTexture&&_.minFilter!==Pe&&_.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function P(_){let x=new WeakRef(_);i.get(_).__ref=x,g.add(x),M.register(_,x,x)}function L(_){let x=i.get(_).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function F(_){U(_.target)}function k(_){B(_.target)}function U(_){_.removeEventListener("dispose",F),L(_),Q(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function B(_){_.removeEventListener("dispose",k),L(_),V(_)}function H(){for(let _ of g){let x=_.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):U(x))}g.clear(),u.clear()}function Q(_){let x=i.get(_);if(x.__webglInit===void 0)return;let A=_.source,I=f.get(A);if(I){let D=I[x.__cacheKey];D.usedTimes--,D.usedTimes===0&&$(_),Object.keys(I).length===0&&f.delete(A)}i.remove(_)}function $(_){let x=i.get(_);n.deleteTexture(x.__webglTexture);let A=_.source,I=f.get(A);delete I[x.__cacheKey],a.memory.textures--}function V(_){let x=i.get(_);x.__depthDisposeCallback&&x.__depthDisposeCallback();let A=_.depthTexture;if(A&&A.renderTarget===_&&U(A),_.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(x.__webglFramebuffer[D]))for(let O=0;O<x.__webglFramebuffer[D].length;O++)n.deleteFramebuffer(x.__webglFramebuffer[D][O]);else n.deleteFramebuffer(x.__webglFramebuffer[D]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[D])}else{if(Array.isArray(x.__webglFramebuffer))for(let D=0;D<x.__webglFramebuffer.length;D++)n.deleteFramebuffer(x.__webglFramebuffer[D]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let D=0;D<x.__webglColorRenderbuffer.length;D++)x.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[D]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let I=_.textures;for(let D=0,O=I.length;D<O;D++){let J=i.get(I[D]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(I[D])}i.remove(_)}let Y=0;function et(){Y=0}function pt(){return Y}function _t(_){Y=_}function Ht(){let _=Y;return _>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,_}function nt(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.mipmapsAutoUpdate),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function gt(_,x){let A=i.get(_);if(_.isVideoTexture&&ze(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&A.__version!==_.version){let I=_.image;if(I===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(A,_,x);return}}else _.isExternalTexture&&(A.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+x)}function St(_,x){let A=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&A.__version!==_.version){Se(A,_,x);return}else _.isExternalTexture&&(A.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+x)}function Nt(_,x){let A=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&A.__version!==_.version){Se(A,_,x);return}e.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+x)}function bt(_,x){let A=i.get(_);if(_.version>0&&A.__version!==_.version){Vt(A,_,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+x)}let Xt={[Qi]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[bl]:n.MIRRORED_REPEAT},We={[Pe]:n.NEAREST,[Hl]:n.NEAREST_MIPMAP_NEAREST,[ou]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Bf]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},Ot={[Vf]:n.NEVER,[gu]:n.ALWAYS,[Gf]:n.LESS,[pu]:n.LEQUAL,[Wf]:n.EQUAL,[mu]:n.GEQUAL,[qf]:n.GREATER,[Xf]:n.NOTEQUAL};function se(_,x){let A=x.magFilter,I=x.minFilter;if(x.type===mn&&x.format!==Li&&x.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((A!==Pe||I!==Pe&&I!==Hl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=Pe,I=I!==Pe&&I!==rn&&x.mipmaps.length>0?Hl:Pe),n.texParameteri(_,n.TEXTURE_WRAP_S,Xt[x.wrapS]),n.texParameteri(_,n.TEXTURE_WRAP_T,Xt[x.wrapT]),(_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY)&&n.texParameteri(_,n.TEXTURE_WRAP_R,Xt[x.wrapR]),n.texParameteri(_,n.TEXTURE_MAG_FILTER,We[A]),n.texParameteri(_,n.TEXTURE_MIN_FILTER,We[I]),x.compareFunction&&(n.texParameteri(_,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(_,n.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pe||x.minFilter!==ou&&x.minFilter!==_i||x.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");n.texParameterf(_,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ye(_,x){let A=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",F),P(x));let I=x.source,D=f.get(I);D===void 0&&(D={},f.set(I,D));let O=nt(x);if(O!==_.__cacheKey){D[O]===void 0&&(D[O]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,A=!0),D[O].usedTimes++;let J=D[_.__cacheKey];J!==void 0&&(D[_.__cacheKey].usedTimes--,J.usedTimes===0&&$(x)),_.__cacheKey=O,_.__webglTexture=D[O].texture}return A}function ee(_,x,A){return Math.floor(Math.floor(_/A)/x)}function Fe(_,x,A,I){let O=_.updateRanges;if(O.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,A,I,x.data);else{O.sort((ot,C)=>ot.start-C.start);let J=0;for(let ot=1;ot<O.length;ot++){let C=O[J],X=O[ot],rt=C.start+C.count,ht=ee(X.start,x.width,4),ut=ee(C.start,x.width,4);X.start<=rt+1&&ht===ut&&ee(X.start+X.count-1,x.width,4)===ht?C.count=Math.max(C.count,X.start+X.count-C.start):(++J,O[J]=X)}O.length=J+1;let G=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),st=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ot=0,C=O.length;ot<C;ot++){let X=O[ot],rt=Math.floor(X.start/4),ht=Math.ceil(X.count/4),ut=rt%x.width,ft=Math.floor(rt/x.width),Ut=ht,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ut,ft,Ut,lt,A,I,x.data)}_.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,G),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function Se(_,x,A){let I=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(I=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(I=n.TEXTURE_3D);let D=ye(_,x),O=x.source;e.bindTexture(I,_.__webglTexture,n.TEXTURE0+A);let J=i.get(O);if(O.version!==J.__version||D===!0){if(e.activeTexture(n.TEXTURE0+A),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let lt=ce.getPrimaries(ce.workingColorSpace),Yt=x.colorSpace===jn?null:ce.getPrimaries(x.colorSpace),Dt=x.colorSpace===jn||lt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=y(x.image,!1,s.maxTextureSize);Z=Ft(x,Z);let st=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),C=w(x.internalFormat,st,ot,x.normalized,x.colorSpace,x.isVideoTexture);se(I,x);let X,rt=x.mipmaps,ht=x.isVideoTexture!==!0,ut=J.__version===void 0||D===!0,ft=O.dataReady,Ut=E(x,Z);if(x.isDepthTexture)C=v(x.format===Fi,x.type),ut&&(ht?e.texStorage2D(n.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,st,ot,null));else if(x.isDataTexture)if(rt.length>0){ht&&ut&&e.texStorage2D(n.TEXTURE_2D,Ut,C,rt[0].width,rt[0].height);for(let lt=0,Yt=rt.length;lt<Yt;lt++)X=rt[lt],ht?ft&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,X.width,X.height,st,ot,X.data):e.texImage2D(n.TEXTURE_2D,lt,C,X.width,X.height,0,st,ot,X.data);x.generateMipmaps=!1}else ht?(ut&&e.texStorage2D(n.TEXTURE_2D,Ut,C,Z.width,Z.height),ft&&Fe(x,Z,st,ot)):e.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,st,ot,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,C,rt[0].width,rt[0].height,Z.depth);for(let lt=0,Yt=rt.length;lt<Yt;lt++)if(X=rt[lt],x.format!==Kn)if(st!==null)if(ht){if(ft)if(x.layerUpdates.size>0){let Dt=bu(X.width,X.height,x.format,x.type);for(let wt of x.layerUpdates){let te=X.data.subarray(wt*Dt/X.data.BYTES_PER_ELEMENT,(wt+1)*Dt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,wt,X.width,X.height,1,st,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,X.width,X.height,Z.depth,st,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,C,X.width,X.height,Z.depth,0,X.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,X.width,X.height,Z.depth,st,ot,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,C,X.width,X.height,Z.depth,0,st,ot,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ht&&ut&&e.texStorage2D(n.TEXTURE_2D,Ut,C,rt[0].width,rt[0].height);for(let lt=0,Yt=rt.length;lt<Yt;lt++)X=rt[lt],x.format!==Kn?st!==null?ht?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,C,X.width,X.height,0,X.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?ft&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,X.width,X.height,st,ot,X.data):e.texImage2D(n.TEXTURE_2D,lt,C,X.width,X.height,0,st,ot,X.data)}else if(x.isDataArrayTexture)if(ht){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,C,Z.width,Z.height,Z.depth),ft)if(x.layerUpdates.size>0){let lt=bu(Z.width,Z.height,x.format,x.type);for(let Yt of x.layerUpdates){let Dt=Z.data.subarray(Yt*lt/Z.data.BYTES_PER_ELEMENT,(Yt+1)*lt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,Z.width,Z.height,1,st,ot,Dt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,ot,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,st,ot,Z.data);else if(x.isData3DTexture)ht?(ut&&e.texStorage3D(n.TEXTURE_3D,Ut,C,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,ot,Z.data)):e.texImage3D(n.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,st,ot,Z.data);else if(x.isFramebufferTexture){if(ut)if(ht)e.texStorage2D(n.TEXTURE_2D,Ut,C,Z.width,Z.height);else{let lt=Z.width,Yt=Z.height;for(let Dt=0;Dt<Ut;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,C,lt,Yt,0,st,ot,null),lt>>=1,Yt>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==lt){lt.appendChild(Z),u.add(x),lt.onpaint=te=>{let je=te.changedElements;for(let hi of u)je.includes(hi.image)&&(hi.needsUpdate=!0)},lt.requestPaint();return}let Yt;try{Yt=lt.getElementImageDefaultSize(Z)}catch(te){if(te.name!=="InvalidStateError")throw te;lt.requestPaint();return}let Dt=Math.ceil(Yt.width),wt=Math.ceil(Yt.height);if(Dt===0||wt===0)return;(ut||_.__width!==Dt||_.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),_.__width=Dt,_.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Dt,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&ut){let lt=N(rt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,C,lt.width,lt.height)}for(let lt=0,Yt=rt.length;lt<Yt;lt++)X=rt[lt],ht?ft&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,st,ot,X):e.texImage2D(n.TEXTURE_2D,lt,C,st,ot,X);x.generateMipmaps=!1}else if(ht){if(ut){let lt=N(Z);e.texStorage2D(n.TEXTURE_2D,Ut,C,lt.width,lt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,ot,Z)}else e.texImage2D(n.TEXTURE_2D,0,C,st,ot,Z);S(x)&&x.mipmapsAutoUpdate===!0&&b(I),J.__version=O.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function Vt(_,x,A){if(x.image.length!==6)return;let I=ye(_,x),D=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+A);let O=i.get(D);if(D.version!==O.__version||I===!0){e.activeTexture(n.TEXTURE0+A);let J=ce.getPrimaries(ce.workingColorSpace),G=x.colorSpace===jn?null:ce.getPrimaries(x.colorSpace),Z=x.colorSpace===jn||J===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,ot=x.image[0]&&x.image[0].isDataTexture,C=[];for(let wt=0;wt<6;wt++)!st&&!ot?C[wt]=y(x.image[wt],!0,s.maxCubemapSize):C[wt]=ot?x.image[wt].image:x.image[wt],C[wt]=Ft(x,C[wt]);let X=C[0],rt=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),ut=w(x.internalFormat,rt,ht,x.normalized,x.colorSpace),ft=x.isVideoTexture!==!0,Ut=O.__version===void 0||I===!0,lt=D.dataReady,Yt=E(x,X);se(n.TEXTURE_CUBE_MAP,x);let Dt;if(x.isDepthTexture){if(ut=v(x.format===Fi,x.type),Ut)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ut,X.width,X.height,0,rt,ht,null)}else if(st){ft&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,X.width,X.height);for(let wt=0;wt<6;wt++){Dt=C[wt].mipmaps;for(let te=0;te<Dt.length;te++){let je=Dt[te];x.format!==Kn?rt!==null?ft?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,je.width,je.height,rt,je.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,ut,je.width,je.height,0,je.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,je.width,je.height,rt,ht,je.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,ut,je.width,je.height,0,rt,ht,je.data)}}}else{if(Dt=x.mipmaps,ft&&Ut){Dt.length>0&&Yt++;let wt=N(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,ut,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(ot){ft?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,C[wt].width,C[wt].height,rt,ht,C[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ut,C[wt].width,C[wt].height,0,rt,ht,C[wt].data);for(let te=0;te<Dt.length;te++){let hi=Dt[te].image[wt].image;ft?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,hi.width,hi.height,rt,ht,hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,ut,hi.width,hi.height,0,rt,ht,hi.data)}}else{ft?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ht,C[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ut,rt,ht,C[wt]);for(let te=0;te<Dt.length;te++){let je=Dt[te];ft?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,rt,ht,je.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,ut,rt,ht,je.image[wt])}}}S(x)&&x.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),O.__version=D.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function de(_,x,A,I,D,O){let J=r.convert(A.format,A.colorSpace),G=r.convert(A.type),Z=w(A.internalFormat,J,G,A.normalized,A.colorSpace),st=i.get(x),ot=i.get(A);if(ot.__renderTarget=x,!st.__hasExternalTextures){let C=Math.max(1,x.width>>O),X=Math.max(1,x.height>>O);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?e.texImage3D(D,O,Z,C,X,x.depth,0,J,G,null):e.texImage2D(D,O,Z,C,X,0,J,G,null)}e.bindFramebuffer(n.FRAMEBUFFER,_),vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,D,ot.__webglTexture,0,Ae(x)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,I,D,ot.__webglTexture,O),e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(_,x,A){if(n.bindRenderbuffer(n.RENDERBUFFER,_),x.depthBuffer){let I=x.depthTexture,D=I&&I.isDepthTexture?I.type:null,O=v(x.stencilBuffer,D),J=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(x),O,x.width,x.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(x),O,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,O,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,_)}else{let I=x.textures;for(let D=0;D<I.length;D++){let O=I[D],J=r.convert(O.format,O.colorSpace),G=r.convert(O.type),Z=w(O.internalFormat,J,G,O.normalized,O.colorSpace);vt(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(x),Z,x.width,x.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(x),Z,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Z,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(_,x,A){let I=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=i.get(x.depthTexture);D.__renderTarget=x;let O=I?x.depthTexture.image[0]:x.depthTexture.image;(!D.__webglTexture||O.width!==x.width||O.height!==x.height)&&(O.width=x.width,O.height=x.height,x.depthTexture.needsUpdate=!0),I?bt(x.depthTexture,0):gt(x.depthTexture,0);let J=D.__webglTexture,G=Ae(x),Z=I?n.TEXTURE_CUBE_MAP_POSITIVE_X+A:n.TEXTURE_2D,st=x.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Li)vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,Z,J,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,st,Z,J,0);else if(x.depthTexture.format===Fi)vt(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,Z,J,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,st,Z,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(_){let x=i.get(_),A=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let I=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),I){let D=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,I.removeEventListener("dispose",D)};I.addEventListener("dispose",D),x.__depthDisposeCallback=D}x.__boundDepthTexture=I}if(_.depthTexture&&!x.__autoAllocateDepthBuffer)if(A)for(let I=0;I<6;I++)Qt(x.__webglFramebuffer[I],_,I);else _.texture.mipmaps.length>0?Qt(x.__webglFramebuffer[0],_,0):Qt(x.__webglFramebuffer,_,0);else if(A){x.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[I]),x.__webglDepthbuffer[I]===void 0)x.__webglDepthbuffer[I]=n.createRenderbuffer(),me(x.__webglDepthbuffer[I],_,!1);else{let D=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=x.__webglDepthbuffer[I];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,O)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),me(x.__webglDepthbuffer,_,!1);else{let D=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,O)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(_,x,A){let I=i.get(_);x!==void 0&&de(I.__webglFramebuffer,_,_.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&yn(_)}function qe(_){let x=_.texture,A=i.get(_),I=i.get(x);_.addEventListener("dispose",k),P(_);let D=_.textures,O=_.isWebGLCubeRenderTarget===!0,J=D.length>1;if(J||(I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture()),I.__version=x.version,a.memory.textures++),O){A.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps.length>0){A.__webglFramebuffer[G]=[];for(let Z=0;Z<x.mipmaps.length;Z++)A.__webglFramebuffer[G][Z]=n.createFramebuffer()}else A.__webglFramebuffer[G]=n.createFramebuffer()}else{if(x.mipmaps.length>0){A.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)A.__webglFramebuffer[G]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(J)for(let G=0,Z=D.length;G<Z;G++){let st=i.get(D[G]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(_.samples>0&&vt(_)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let G=0;G<D.length;G++){let Z=D[G];A.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[G]);let st=r.convert(Z.format,Z.colorSpace),ot=r.convert(Z.type),C=w(Z.internalFormat,st,ot,Z.normalized,Z.colorSpace,_.isXRRenderTarget===!0),X=Ae(_);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,C,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,A.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),_.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),me(A.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),se(n.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)de(A.__webglFramebuffer[G][Z],_,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,Z);else de(A.__webglFramebuffer[G],_,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);S(x)?b(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(J){for(let G=0,Z=D.length;G<Z;G++){let st=D[G],ot=i.get(st),C=n.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(C=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,ot.__webglTexture),se(C,st),de(A.__webglFramebuffer,_,st,n.COLOR_ATTACHMENT0+G,C,0),S(st)&&b(C)}e.unbindTexture()}else{let G=n.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(G=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,I.__webglTexture),se(G,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)de(A.__webglFramebuffer[Z],_,x,n.COLOR_ATTACHMENT0,G,Z);else de(A.__webglFramebuffer,_,x,n.COLOR_ATTACHMENT0,G,0);S(x)?b(G):x.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&yn(_)}function q(_){let x=_.textures;for(let A=0,I=x.length;A<I;A++){let D=x[A];if(S(D)&&D.mipmapsAutoUpdate===!0){let O=R(_),J=i.get(D).__webglTexture;e.bindTexture(O,J),b(O),e.unbindTexture()}}}let Mn=[];function xe(_){if(_.samples>0){if(vt(_)===!1){let x=_.textures,A=_.width,I=_.height,D=n.COLOR_BUFFER_BIT,O=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=i.get(_),G=x.length>1;if(G)for(let st=0;st<x.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let st=0;st<x.length;st++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let ot=i.get(x[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,A,I,0,0,A,I,D,n.NEAREST),l===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+st),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Mn.push(O),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let st=0;st<x.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let ot=i.get(x[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let x=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ae(_){return Math.min(s.maxSamples,_.samples)}function vt(_){let x=i.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ze(_){let x=a.render.frame;h.get(_)!==x&&(h.set(_,x),_.update())}function Ft(_,x){let A=_.colorSpace,I=_.format,D=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||A!==$s&&A!==jn&&(ce.getTransfer(A)===Me?(I!==Kn||D!==Hn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",A)),x}function N(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=et,this.getTextureUnits=pt,this.setTextureUnits=_t,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Nt,this.setTextureCube=bt,this.rebindTextures=zn,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=vt,this.dispose=H}function P1(n,t){function e(i,s=jn){let r,a=ce.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return n.BYTE;if(i===cu)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===fu)return n.RGB;if(i===Kn)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===ia)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===oo||i===lo||i===co||i===ho)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Zl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===tc||i===ec||i===nc||i===uo||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Ql)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ec)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uo)return r.COMPRESSED_RG11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===_c||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===bc||i===fo||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:D1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,M=typeof XRWebGLBinding<"u",m=new Pu,d={},y=e.getContextAttributes(),S=null,b=null,R=[],w=[],v=new At,E=null,P=null,L=new un;L.viewport=new fe;let F=new un;F.viewport=new fe;let k=[L,F],U=new kl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let gt=R[nt];return gt===void 0&&(gt=new Vr,R[nt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(nt){let gt=R[nt];return gt===void 0&&(gt=new Vr,R[nt]=gt),gt.getGripSpace()},this.getHand=function(nt){let gt=R[nt];return gt===void 0&&(gt=new Vr,R[nt]=gt),gt.getHandSpace()};function Q(nt){let gt=w.indexOf(nt.inputSource);if(gt===-1)return;let St=R[gt];St!==void 0&&(St.update(nt.inputSource,nt.frame,c||a),St.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",V);for(let nt=0;nt<R.length;nt++){let gt=w[nt];gt!==null&&(w[nt]=null,R[nt].disconnect(gt))}B=null,H=null,m.reset();for(let nt in d)delete d[nt];if(t.setRenderTarget(S),f=null,p=null,u=null,s=null,b=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),P!==null){let nt=P.camera;nt.fov=P.fov,nt.zoom=P.zoom,nt.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Fi:Li,Nt=y.stencil?nr:Jn);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Pn(p.textureWidth,p.textureHeight,{format:Kn,type:Hn,depthTexture:new vi(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(nt){for(let gt=0;gt<nt.removed.length;gt++){let St=nt.removed[gt],Nt=w.indexOf(St);Nt>=0&&(w[Nt]=null,R[Nt].disconnect(St))}for(let gt=0;gt<nt.added.length;gt++){let St=nt.added[gt],Nt=w.indexOf(St);if(Nt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=w.length){w.push(St),Nt=Xt;break}else if(w[Xt]===null){w[Xt]=St,Nt=Xt;break}if(Nt===-1)break}let bt=R[Nt];bt&&bt.connect(St)}}function Y(nt,gt){gt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(gt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let gt=nt.near,St=nt.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),U.near=F.near=L.near=gt,U.far=F.far=L.far=St,(B!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,H=U.far),U.layers.mask=nt.layers.mask|6,L.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Nt=nt.parent,bt=U.cameras;Y(U,Nt);for(let Xt=0;Xt<bt.length;Xt++)Y(bt[Xt],Nt);U.projectionMatrix.copy(L.projectionMatrix),U.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&nt.isPerspectiveCamera&&(P={camera:nt,fov:nt.fov,zoom:nt.zoom}),et(nt,U,Nt)};function et(nt,gt,St){St===null?nt.matrix.copy(gt.matrixWorld):(nt.matrix.copy(St.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(gt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(gt.projectionMatrix),nt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=wl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(nt){return d[nt]};let pt=null;function _t(nt,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Nt=!1;St.length!==U.cameras.length&&(U.cameras.length=0,Nt=!0);for(let Ot=0;Ot<St.length;Ot++){let se=St[Ot],ye=null;if(f!==null)ye=f.getViewport(se);else{let Fe=u.getViewSubImage(p,se);ye=Fe.viewport,Ot===0&&(t.setRenderTargetTextures(b,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(b))}let ee=k[Ot];ee===void 0&&(ee=new un,ee.layers.enable(Ot),ee.viewport=new fe,k[Ot]=ee),ee.matrix.fromArray(se.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(se.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ye.x,ye.y,ye.width,ye.height),Ot===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Nt===!0&&U.cameras.push(ee)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let Ot=u.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<St.length;Ot++){let se=St[Ot].camera;if(se){let ye=d[se];ye||(ye=new $a,d[se]=ye);let ee=u.getCameraImage(se);ye.sourceTexture=ee}}}}for(let St=0;St<R.length;St++){let Nt=w[St],bt=R[St];Nt!==null&&bt!==void 0&&bt.update(Nt,gt,c||a)}pt&&pt(nt,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Ht=new Ep;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(nt){pt=nt},this.dispose=function(){}}},F1=new Zt,Fp=new Wt;Fp.set(-1,0,0,0,1,0,0,0,1);function U1(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,_u(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,S,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fp),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O1(n,t,e,i){let s={},r={};function a(y,S){let b=S.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,S){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=n.createBuffer(),b=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],b=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,v=b.length;w<v;w++){let E=b[w];if(Array.isArray(E))for(let P=0,L=E.length;P<L;P++)h(E[P],w,P,R);else h(E,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,b,R){if(p(y,S,b,R)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let L=v[P],F=M(L,!0);u(L,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function p(y,S,b,R){let w=y.value,v=S+"_"+b;if(Array.isArray(w)){R[v]===void 0&&(R[v]=[]);let E=R[v],P=!1;for(let L=0;L<w.length;L++)f(w[L],E,L)===!0&&(P=!0);return P}return f(w,R,v)}function f(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let R=S[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let S=y.uniforms,b=0,R=16;for(let v=0,E=S.length;v<E;v++){let P=Array.isArray(S[v])?S[v]:[S[v]];for(let L=0,F=P.length;L<F;L++){let k=P[L],U=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(S[v])||Array.isArray(k.value),H=b;for(let $=0,V=U.length;$<V;$++){let Y=U[$],et=M(Y,B),pt=b%R,_t=pt%et.boundary,Ht=pt+_t;b+=_t,Ht!==0&&R-Ht<et.storage&&(b+=R-Ht),$===0&&(H=b),b+=et.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((b-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function M(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let S=y.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function z1(){return Ui===null&&(Ui=new ri(B1,16,16,Rs,Vn),Ui.name="DFG_LUT",Ui.minFilter=rn,Ui.magFilter=rn,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Pc=class{constructor(t={}){let{canvas:e=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let M=f,m=new Set([Yl,Xl,ql]),d=new Set([Hn,Jn,na,nr,Gl,Wl]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,v=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,k=null,U=null,B=null,H=null;this._outputColorSpace=$n;let Q=0,$=0,V=null,Y=-1,et=null,pt=new fe,_t=new fe,Ht=null,nt=new qt(0),gt=0,St=e.width,Nt=e.height,bt=1,Xt=null,We=null,Ot=new fe(0,0,St,Nt),se=new fe(0,0,St,Nt),ye=!1,ee=new Ms,Fe=new Rl,Se=!1,Vt=!1,de=new Zt,me=new z,Qt=new fe,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zn=!1;function qe(){return V===null?bt:1}let q=i;function Mn(T,W){return e.getContext(T,W)}let xe,Ae,vt,ze,Ft,N,_,x,A,I,D,O,J,G,Z,st,ot,C,X,rt,ht,ut,ft;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),q===null){let W="webgl2";if(q=Mn(W,T),q===null)throw Mn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),zt("WebGLRenderer: "+T.message),T}function Ut(){xe=new Jv(q),xe.init(),ht=new P1(q,xe),Ae=new zv(q,xe,t,ht),vt=new I1(q,xe),Ae.reversedDepthBuffer&&p&&vt.buffers.depth.setReversed(!0),U=q.createFramebuffer(),B=q.createFramebuffer(),H=q.createFramebuffer(),ze=new Qv(q),Ft=new g1,N=new L1(q,xe,vt,Ft,Ae,ht,ze),_=new Zv(L),x=new jm(q),ut=new Ov(q,x),A=new Kv(q,x,ze,ut),I=new e_(q,A,x,ut,ze),C=new t_(q,Ae,N),Z=new kv(Ft),D=new m1(L,_,xe,Ae,ut,Z),O=new U1(L,Ft),J=new v1,G=new w1(xe),ot=new Uv(L,_,vt,I,g,l),st=new C1(L,I,Ae),ft=new O1(q,ze,Ae,vt),X=new Bv(q,xe,ze),rt=new jv(q,xe,ze),ze.programs=D.programs,L.capabilities=Ae,L.extensions=xe,L.properties=Ft,L.renderLists=J,L.shadowMap=st,L.state=vt,L.info=ze}M!==Hn&&(P=new i_(M,e.width,e.height,o,s,r));let lt=new Du(L,q);this.xr=lt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T===void 0||T===bt||(bt=T,this.setSize(St,Nt,!1))},this.getSize=function(T){return T.set(St,Nt)},this.setSize=function(T,W,it=!0){if(lt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Nt=W,e.width=Math.floor(T*bt),e.height=Math.floor(W*bt),it===!0&&(e.style.width=T+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(St*bt,Nt*bt).floor()},this.setDrawingBufferSize=function(T,W,it){St=T,Nt=W,bt=it,e.width=Math.floor(T*it),e.height=Math.floor(W*it),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(M===Hn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(pt)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,W,it,j){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,W,it,j),vt.viewport(pt.copy(Ot).multiplyScalar(qe()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,W,it,j){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,W,it,j),vt.scissor(_t.copy(se).multiplyScalar(qe()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){vt.setScissorTest(ye=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){We=T},this.getClearColor=function(T){return T.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,it=!0){let j=0;if(T){let tt=!1;if(V!==null){let yt=V.texture.format;tt=m.has(yt)}if(tt){let yt=V.texture.type,Rt=d.has(yt),Mt=ot.getClearColor(),Tt=ot.getClearAlpha(),Bt=Mt.r,Gt=Mt.g,le=Mt.b;Rt?(y[0]=Bt,y[1]=Gt,y[2]=le,y[3]=Tt,q.clearBufferuiv(q.COLOR,0,y)):(S[0]=Bt,S[1]=Gt,S[2]=le,S[3]=Tt,q.clearBufferiv(q.COLOR,0,S))}else j|=q.COLOR_BUFFER_BIT}W&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),P!==null&&P.dispose(),ot.dispose(),J.dispose(),G.dispose(),N.dispose(),Ft.dispose(),_.dispose(),I.dispose(),A.dispose(),ut.dispose(),ft.dispose(),D.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",vd),lt.removeEventListener("sessionend",_d),ks.stop()};function Yt(T){T.preventDefault(),Ua("WebGLRenderer: Context Lost."),F=!0}function Dt(){Ua("WebGLRenderer: Context Restored."),F=!1;let T=ze.autoReset,W=st.enabled,it=st.autoUpdate,j=st.needsUpdate,tt=st.type;Ut(),ze.autoReset=T,st.enabled=W,st.autoUpdate=it,st.needsUpdate=j,st.type=tt}function wt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let W=T.target;W.removeEventListener("dispose",te),je(W)}function je(T){hi(T),Ft.remove(T)}function hi(T){let W=Ft.get(T).programs;W!==void 0&&(W.forEach(function(it){D.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&D.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,it,j,tt,yt){W===null&&(W=yn);let Rt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Mt=rm(T,W,it,j,tt);vt.setMaterial(j,Rt);let Tt=it.index,Bt=1;if(j.wireframe===!0){if(Tt=A.getWireframeAttribute(it),Tt===void 0)return;Bt=2}let Gt=it.drawRange,le=it.attributes.position,Lt=Gt.start*Bt,re=(Gt.start+Gt.count)*Bt;yt!==null&&(Lt=Math.max(Lt,yt.start*Bt),re=Math.min(re,(yt.start+yt.count)*Bt)),Tt!==null?(Lt=Math.max(Lt,0),re=Math.min(re,Tt.count)):le!=null&&(Lt=Math.max(Lt,0),re=Math.min(re,le.count));let Xe=re-Lt;if(Xe<0||Xe===1/0)return;ut.setup(tt,j,Mt,it,Tt);let Ce,Re=X;if(Tt!==null&&(Ce=x.get(Tt),Re=rt,Re.setIndex(Ce)),tt.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*qe()),Re.setMode(q.LINES)):Re.setMode(q.TRIANGLES);else if(tt.isLine){let bn=j.linewidth;bn===void 0&&(bn=1),vt.setLineWidth(bn*qe()),tt.isLineSegments?Re.setMode(q.LINES):tt.isLineLoop?Re.setMode(q.LINE_LOOP):Re.setMode(q.LINE_STRIP)}else tt.isPoints?Re.setMode(q.POINTS):tt.isSprite&&Re.setMode(q.TRIANGLES);if(tt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Re.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let bn=tt._multiDrawStarts,Ct=tt._multiDrawCounts,In=tt._multiDrawCount,ve=Tt?x.get(Tt).bytesPerElement:1,Hs=Ft.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)Hs.setValue(q,"_gl_DrawID",Sn),Re.render(bn[Sn]/ve,Ct[Sn])}else if(tt.isInstancedMesh)Re.renderInstances(Lt,Xe,tt.count);else if(it.isInstancedBufferGeometry){let bn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ct=Math.min(it.instanceCount,bn);Re.renderInstances(Lt,Xe,Ct)}else Re.render(Lt,Xe)};function xd(T,W,it,j){k!==null&&T.isNodeMaterial&&k.setObject(j,T),Se===!0&&Z.setState(T,it,!1),T.transparent===!0&&T.side===$e&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,ba(T,W,j),T.side=Ts,T.needsUpdate=!0,ba(T,W,j),T.side=$e):ba(T,W,j)}this.compile=function(T,W,it=null){it===null&&(it=T),k!==null&&k.renderStart(T,W,it),w=G.get(it),w.init(W),E.push(w),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Vt=this.localClippingEnabled,Se=Z.init(this.clippingPlanes,Vt),Se===!0&&Z.setGlobalState(this.clippingPlanes,W),k!==null&&st.render(w.state.shadowsArray,it,W);let j=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let yt=tt.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let Mt=yt[Rt];xd(Mt,it,W,tt),j.add(Mt)}else xd(yt,it,W,tt),j.add(yt)}),w=E.pop(),k!==null&&k.renderEnd(),j},this.compileAsync=function(T,W,it=null){let j=this.compile(T,W,it);return new Promise(tt=>{function yt(){if(j.forEach(function(Rt){let Tt=Ft.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&j.delete(Rt)}),j.size===0){tt(T);return}setTimeout(yt,10)}xe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let lh=null;function im(T){lh&&lh(T)}function vd(){ks.stop()}function _d(){ks.start()}let ks=new Ep;ks.setAnimationLoop(im),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(T){lh=T,lt.setAnimationLoop(T),T===null?ks.stop():ks.start()},lt.addEventListener("sessionstart",vd),lt.addEventListener("sessionend",_d),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(T,W);let it=lt.enabled===!0&&lt.isPresenting===!0,j=P!==null&&(V===null||it)&&P.begin(L,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(W),W=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,W,V),w=G.get(T,E.length),w.init(W),w.state.textureUnits=N.getTextureUnits(),E.push(w),de.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Fe.setFromArrayCamera(W):ee.setFromProjectionMatrix(de,si,W.reversedDepth),Vt=this.localClippingEnabled,Se=Z.init(this.clippingPlanes,Vt),R=J.get(T,v.length),R.init(),v.push(R),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Rt=L.xr.getDepthSensingMesh();Rt!==null&&ch(Rt,W,-1/0,L.sortObjects)}ch(T,W,0,L.sortObjects),R.finish(),k!==null&&k.updateLights(w.state.lightsArray),L.sortObjects===!0&&R.sort(Xt,We),zn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,zn&&ot.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Z.beginShadows();let tt=w.state.shadowsArray;if(st.render(tt,T,W),Se===!0&&Z.endShadows(),(j&&P.hasRenderPass())===!1){let Rt=R.opaque,Mt=R.transmissive;if(w.setupLights(),W.isArrayCamera){let Tt=W.cameras;if(Mt.length>0)for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){let le=Tt[Bt];Md(Rt,Mt,T,le)}zn&&ot.render(T);for(let Bt=0,Gt=Tt.length;Bt<Gt;Bt++){let le=Tt[Bt];yd(R,T,le,le.viewport)}}else Mt.length>0&&Md(Rt,Mt,T,W),zn&&ot.render(T),yd(R,T,W)}V!==null&&$===0&&(N.updateMultisampleRenderTarget(V),N.updateRenderTargetMipmap(V)),j&&P.end(L),T.isScene===!0&&T.onAfterRender(L,T,W),ut.resetDefaultState(),Y=-1,et=null,E.pop(),E.length>0?(w=E[E.length-1],N.setTextureUnits(w.state.textureUnits),Se===!0&&Z.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,k!==null&&k.renderEnd()};function ch(T,W,it,j){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Rt=W.isArrayCamera?Fe:ee;if(!T.frustumCulled||T.intersectsFrustum(Rt)){j&&Qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Mt=I.update(T),Tt=T.material;Tt.visible&&R.push(T,Mt,Tt,it,Qt.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=W.isArrayCamera?Fe:ee;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let Mt=I.update(T),Tt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Qt.copy(Mt.boundingSphere.center)),Qt.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Tt)){let Bt=Mt.groups;for(let Gt=0,le=Bt.length;Gt<le;Gt++){let Lt=Bt[Gt],re=Tt[Lt.materialIndex];re&&re.visible&&R.push(T,Mt,re,it,Qt.z,Lt,W)}}else Tt.visible&&R.push(T,Mt,Tt,it,Qt.z,null,W)}}}let yt=T.children;for(let Rt=0,Mt=yt.length;Rt<Mt;Rt++)ch(yt[Rt],W,it,j)}function yd(T,W,it,j){let{opaque:tt,transmissive:yt,transparent:Rt}=T;w.setupLightsView(it),Se===!0&&Z.setGlobalState(L.clippingPlanes,it),j&&vt.viewport(pt.copy(j)),tt.length>0&&No(tt,W,it),yt.length>0&&No(yt,W,it),Rt.length>0&&No(Rt,W,it),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Md(T,W,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let Lt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Pn(1,1,{generateMipmaps:!0,type:Lt?Vn:Hn,minFilter:_i,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let yt=w.state.transmissionRenderTarget[j.id],Rt=j.viewport||pt;yt.setSize(Rt.z*L.transmissionResolutionScale,Rt.w*L.transmissionResolutionScale);let Mt=L.getRenderTarget(),Tt=L.getActiveCubeFace(),Bt=L.getActiveMipmapLevel();L.setRenderTarget(yt),L.getClearColor(nt),gt=L.getClearAlpha(),gt<1&&L.setClearColor(16777215,.5),L.clear(),zn&&ot.render(it);let Gt=L.toneMapping;L.toneMapping=Ni;let le=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),Se===!0&&Z.setGlobalState(L.clippingPlanes,j),No(T,it,j),N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let re=0,Xe=W.length;re<Xe;re++){let Ce=W[re],{object:Re,geometry:bn,material:Ct,group:In}=Ce;if(Ct.side===$e&&Re.layers.test(j.layers)){let ve=Ct.side;Ct.side=Nn,Ct.needsUpdate=!0,bd(Re,it,j,bn,Ct,In),Ct.side=ve,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt))}L.setRenderTarget(Mt,Tt,Bt),L.setClearColor(nt,gt),le!==void 0&&(j.viewport=le),L.toneMapping=Gt}function No(T,W,it){let j=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,yt=T.length;tt<yt;tt++){let Rt=T[tt],{object:Mt,geometry:Tt,group:Bt}=Rt,Gt=Rt.material;Gt.allowOverride===!0&&j!==null&&(Gt=j),Mt.layers.test(it.layers)&&bd(Mt,W,it,Tt,Gt,Bt)}}function bd(T,W,it,j,tt,yt){k!==null&&tt.isNodeMaterial&&k.setObject(T,tt),T.onBeforeRender(L,W,it,j,tt,yt),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(L,W,it,j,T,yt),tt.transparent===!0&&tt.side===$e&&tt.forceSinglePass===!1?(tt.side=Nn,tt.needsUpdate=!0,L.renderBufferDirect(it,W,j,tt,T,yt),tt.side=Ts,tt.needsUpdate=!0,L.renderBufferDirect(it,W,j,tt,T,yt),tt.side=$e):L.renderBufferDirect(it,W,j,tt,T,yt),T.onAfterRender(L,W,it,j,tt,yt)}function Sd(T){let W=0;for(let it of T)it.texture!==null&&W++;return W}function ba(T,W,it){W.isScene!==!0&&(W=yn);let j=Ft.get(T),tt=w.state.lights,yt=w.state.shadowsArray,Rt=tt.state.version,Mt=D.getParameters(T,tt.state,yt,W,it,w.state.lightProbeGridArray),Tt=D.getProgramCacheKey(Mt),Bt=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=_.get(T.envMap||j.environment,Gt),j.envMapRotation=j.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",te),Bt=new Map,j.programs=Bt,j.programVariants=new Map);let le=Bt.get(Tt);if(le!==void 0){if(j.currentProgram===le&&j.lightsStateVersion===Rt)return Ed(T,Mt),le}else Mt.uniforms=D.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,it,Mt),T.onBeforeCompile(Mt,L),le=D.acquireProgram(Mt,Tt),Bt.set(Tt,le),j.uniforms=Mt.uniforms;let Lt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=Z.uniform),Ed(T,Mt),j.needsLights=om(T),j.lightsStateVersion=Rt,j.needsLights&&(Lt.ambientLightColor.value=tt.state.ambient,Lt.sunLights.value=tt.state.sun,Lt.sunLightShadows.value=tt.state.sunShadow,Lt.directionalLights.value=tt.state.directional,Lt.directionalLightShadows.value=tt.state.directionalShadow,Lt.spotLights.value=tt.state.spot,Lt.spotLightShadows.value=tt.state.spotShadow,Lt.rectAreaLights.value=tt.state.rectArea,Lt.ltc_1.value=tt.state.rectAreaLTC1,Lt.ltc_2.value=tt.state.rectAreaLTC2,Lt.pointLights.value=tt.state.point,Lt.pointLightShadows.value=tt.state.pointShadow,Lt.hemisphereLights.value=tt.state.hemi,Lt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Lt.sunShadowCascade.value=tt.state.sunShadowCascade,Lt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Lt.spotLightMatrix.value=tt.state.spotLightMatrix,Lt.spotLightMap.value=tt.state.spotLightMap,Lt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Sd(w.state.lightProbeGridArray),j.currentProgram=le,j.uniformsList=null,le}function sm(T,W,it,j,tt){let yt=Ft.get(T),Rt=yt.currentProgram.id+","+j+","+tt,Mt=yt.programVariants.get(Rt);return Mt===void 0?(Mt=ba(T,W,it),yt.programVariants.set(Rt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=j,yt.toneMapping=tt),Mt}function wd(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=ra.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Ed(T,W){let it=Ft.get(T);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function rm(T,W,it,j,tt){W.isScene!==!0&&(W=yn),N.resetTextureUnits();let yt=W.fog,Rt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Mt=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ce.workingColorSpace,Tt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Bt=_.get(j.envMap||Rt,Tt),Gt=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!it.morphAttributes.position,re=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,Ce=Ni;j.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ce=L.toneMapping);let Re=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,bn=Re!==void 0?Re.length:0,Ct=Ft.get(j),In=w.state.lights;if(Se===!0&&(Vt===!0||T!==et)){let Ie=T===et&&j.id===Y;Z.setState(j,T,Ie)}let ve=!1,Hs=!1;j.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==In.state.version||tt.isBatchedMesh&&Ct.batching===!1||!tt.isBatchedMesh&&Ct.batching===!0||tt.isBatchedMesh&&Ct.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ct.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ct.instancing===!1||!tt.isInstancedMesh&&Ct.instancing===!0||tt.isSkinnedMesh&&Ct.skinning===!1||!tt.isSkinnedMesh&&Ct.skinning===!0||tt.isInstancedMesh&&Ct.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ct.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ct.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ct.instancingMorph===!1&&tt.morphTexture!==null||Ct.envMap!==Bt||j.fog===!0&&Ct.fog!==yt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==Gt||Ct.vertexTangents!==le||Ct.morphTargets!==Lt||Ct.morphNormals!==re||Ct.morphColors!==Xe||Ct.morphTargetsCount!==bn||Ct.numLightProbeGrids!==Sd(w.state.lightProbeGridArray)?ve=!0:(Ct.outputColorSpace!==Mt||Ct.toneMapping!==Ce)&&(Hs=!0):(ve=!0,Ct.__version=j.version);let Sn=Ct.currentProgram;(ve===!0||Hs===!0)&&(Sn=Hs===!0?sm(j,W,tt,Mt,Ce):ba(j,W,tt),k&&j.isNodeMaterial&&k.onUpdateProgram(j,Sn,Ct));let Fo=!1,gs=!1,Vs=!1,ge=Sn.getUniforms(),hn=Ct.uniforms;if(vt.useProgram(Sn.program)&&(Fo=!0,gs=!0,Vs=!0),j.id!==Y&&(Y=j.id,gs=!0),Fo||et!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(q,"projectionMatrix",T.projectionMatrix),ge.setValue(q,"viewMatrix",T.matrixWorldInverse);let nn=ge.map.cameraPosition;nn!==void 0&&nn.setValue(q,me.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&ge.setValue(q,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ge.setValue(q,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,gs=!0,Vs=!0)}if(Ct.needsLights&&(In.state.sunShadowMap.length>0&&ge.setValue(q,"sunShadowMap",In.state.sunShadowMap,N),In.state.directionalShadowMap.length>0&&ge.setValue(q,"directionalShadowMap",In.state.directionalShadowMap,N),In.state.spotShadowMap.length>0&&ge.setValue(q,"spotShadowMap",In.state.spotShadowMap,N),In.state.pointShadowMap.length>0&&ge.setValue(q,"pointShadowMap",In.state.pointShadowMap,N)),tt.isSkinnedMesh){ge.setOptional(q,tt,"bindMatrix"),ge.setOptional(q,tt,"bindMatrixInverse");let Ie=tt.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ge.setValue(q,"boneTexture",Ie.boneTexture,N))}tt.isBatchedMesh&&(ge.setOptional(q,tt,"batchingTexture"),ge.setValue(q,"batchingTexture",tt._matricesTexture,N),ge.setOptional(q,tt,"batchingIdTexture"),ge.setValue(q,"batchingIdTexture",tt._indirectTexture,N),ge.setOptional(q,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ge.setValue(q,"batchingColorTexture",tt._colorsTexture,N));let ui=it.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&C.update(tt,it,Sn),(gs||Ct.receiveShadow!==tt.receiveShadow)&&(Ct.receiveShadow=tt.receiveShadow,ge.setValue(q,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(hn.envMapIntensity.value=W.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=z1()),gs){if(ge.setValue(q,"toneMappingExposure",L.toneMappingExposure),Ct.needsLights&&am(hn,Vs),yt&&j.fog===!0&&O.refreshFogUniforms(hn,yt),O.refreshMaterialUniforms(hn,j,bt,Nt,w.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ie=b,nn=0;for(let Ti of w.state.lightProbeGridArray)Ti.texture!==null&&(Ie.textures[nn]=Ti.texture,Ie.min[nn]=Ti.boundingBox.min,Ie.max[nn]=Ti.boundingBox.max,Ie.resolution[nn]=Ti.resolution,Ie.intensity[nn]=Ti.intensity,nn++);for(let Ti in Ie)Ie[Ti].length=nn;hn.probesSH.value=Ie.textures,hn.probesMin.value=Ie.min,hn.probesMax.value=Ie.max,hn.probesResolution.value=Ie.resolution,hn.probesIntensity.value=Ie.intensity}ra.upload(q,wd(Ct),hn,N)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ra.upload(q,wd(Ct),hn,N),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ge.setValue(q,"center",tt.center),ge.setValue(q,"modelViewMatrix",tt.modelViewMatrix),ge.setValue(q,"normalMatrix",tt.normalMatrix),ge.setValue(q,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Ie=j.uniformsGroups;for(let nn=0,Ti=Ie.length;nn<Ti;nn++){let Ad=Ie[nn];ft.update(Ad,Sn),ft.bind(Ad,Sn)}}return Sn}function am(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function om(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,W,it){let j=Ft.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=W,Ft.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let it=Ft.get(T);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,it=0){V=T,Q=W,$=it;let j=null,tt=!1,yt=!1;if(T){let Mt=Ft.get(T);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(q.FRAMEBUFFER,Mt.__webglFramebuffer),pt.copy(T.viewport),_t.copy(T.scissor),Ht=T.scissorTest,vt.viewport(pt),vt.scissor(_t),vt.setScissorTest(Ht),Y=-1;return}else if(Mt.__webglFramebuffer===void 0)N.setupRenderTarget(T);else if(Mt.__hasExternalTextures)N.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Mt.__boundDepthTexture!==Gt){if(Gt!==null&&Ft.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Bt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[W])?j=Bt[W][it]:j=Bt[W],tt=!0):T.samples>0&&N.useMultisampledRTT(T)===!1?j=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?j=Bt[it]:j=Bt,pt.copy(T.viewport),_t.copy(T.scissor),Ht=T.scissorTest}else pt.copy(Ot).multiplyScalar(bt).round(),_t.copy(se).multiplyScalar(bt).round(),Ht=ye;if(it!==0&&(j=U),vt.bindFramebuffer(q.FRAMEBUFFER,j)&&vt.drawBuffers(T,j),vt.viewport(pt),vt.scissor(_t),vt.setScissorTest(Ht),tt){let Mt=Ft.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Mt.__webglTexture,it)}else if(yt){let Mt=W;for(let Tt=0;Tt<T.textures.length;Tt++){let Bt=Ft.get(T.textures[Tt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,it,Mt)}}else if(T!==null&&it!==0){let Mt=Ft.get(T.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Mt.__webglTexture,it)}Y=-1};function Td(T){let W=Ft.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Ae.textureFormatReadable(T.format),W.__typeReadable=Ae.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,it,j,tt,yt,Rt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);vt.bindFramebuffer(q.READ_FRAMEBUFFER,Tt);try{let Gt=T.textures[Mt],le=Gt.format,Lt=Gt.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Mt);let re=Td(Gt);if(re.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-j&&it>=0&&it<=T.height-tt&&q.readPixels(W,it,j,tt,ht.convert(le),ht.convert(Lt),yt)}finally{vt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,W,it,j,tt,yt,Rt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(W>=0&&W<=T.width-j&&it>=0&&it<=T.height-tt){let Bt=vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);vt.bindFramebuffer(q.READ_FRAMEBUFFER,Tt);let Gt=T.textures[Mt],le=Gt.format,Lt=Gt.type;T.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Mt);let re=Td(Gt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Xe),q.bufferData(q.PIXEL_PACK_BUFFER,yt.byteLength,q.STREAM_READ),q.readPixels(W,it,j,tt,ht.convert(le),ht.convert(Lt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(q.READ_FRAMEBUFFER,Bt);let Ce=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Zf(q,Ce,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Xe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,yt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Xe),q.deleteSync(Ce),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,it=0){let j=Math.pow(2,-it),tt=Math.floor(T.image.width*j),yt=Math.floor(T.image.height*j),Rt=W!==null?W.x:0,Mt=W!==null?W.y:0;N.setTexture2D(T,0),vt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,it,0,0,Rt,Mt,tt,yt),vt.unbindTexture()},this.copyTextureToTexture=function(T,W,it=null,j=null,tt=0,yt=0){let Rt,Mt,Tt,Bt,Gt,le,Lt,re,Xe,Ce=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(it!==null)Rt=it.max.x-it.min.x,Mt=it.max.y-it.min.y,Tt=it.isBox3?it.max.z-it.min.z:1,Bt=it.min.x,Gt=it.min.y,le=it.isBox3?it.min.z:0;else{let ge=Math.pow(2,-tt);Rt=Math.floor(T.width*ge),Mt=Math.floor(T.height*ge),T.isDataArrayTexture?Tt=Ce.depth:T.isData3DTexture?Tt=Math.floor(Ce.depth*ge):Tt=1,Bt=0,Gt=0,le=0}j!==null?(Lt=j.x,re=j.y,Xe=j.z):(Lt=0,re=0,Xe=0);let Re=ht.convert(W.format),bn=ht.convert(W.type),Ct;W.isData3DTexture?(N.setTexture3D(W,0),Ct=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),Ct=q.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),Ct=q.TEXTURE_2D),vt.activeTexture(q.TEXTURE0),vt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),vt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),vt.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);let In=vt.getParameter(q.UNPACK_ROW_LENGTH),ve=vt.getParameter(q.UNPACK_IMAGE_HEIGHT),Hs=vt.getParameter(q.UNPACK_SKIP_PIXELS),Sn=vt.getParameter(q.UNPACK_SKIP_ROWS),Fo=vt.getParameter(q.UNPACK_SKIP_IMAGES);vt.pixelStorei(q.UNPACK_ROW_LENGTH,Ce.width),vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce.height),vt.pixelStorei(q.UNPACK_SKIP_PIXELS,Bt),vt.pixelStorei(q.UNPACK_SKIP_ROWS,Gt),vt.pixelStorei(q.UNPACK_SKIP_IMAGES,le);let gs=T.isDataArrayTexture||T.isData3DTexture,Vs=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let ge=Ft.get(T),hn=Ft.get(W),ui=Ft.get(ge.__renderTarget),Ie=Ft.get(hn.__renderTarget);vt.bindFramebuffer(q.READ_FRAMEBUFFER,ui.__webglFramebuffer),vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let nn=0;nn<Tt;nn++)gs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,tt,le+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.get(W).__webglTexture,yt,Xe+nn)),q.blitFramebuffer(Bt,Gt,Bt+Rt,Gt+Mt,Lt,re,Lt+Rt,re+Mt,q.DEPTH_BUFFER_BIT,q.NEAREST);vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||Ft.has(T)){let ge=Ft.get(T),hn=Ft.get(W);vt.bindFramebuffer(q.READ_FRAMEBUFFER,B),vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let ui=0;ui<Tt;ui++)gs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ge.__webglTexture,tt,le+ui):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ge.__webglTexture,tt),Vs?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hn.__webglTexture,yt,Xe+ui):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hn.__webglTexture,yt),tt!==0?q.blitFramebuffer(Bt,Gt,Bt+Rt,Gt+Mt,Lt,re,Lt+Rt,re+Mt,q.COLOR_BUFFER_BIT,q.NEAREST):Vs?q.copyTexSubImage3D(Ct,yt,Lt,re,Xe+ui,Bt,Gt,Rt,Mt):q.copyTexSubImage2D(Ct,yt,Lt,re,Bt,Gt,Rt,Mt);vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Vs?T.isDataTexture||T.isData3DTexture?q.texSubImage3D(Ct,yt,Lt,re,Xe,Rt,Mt,Tt,Re,bn,Ce.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(Ct,yt,Lt,re,Xe,Ce.width,Ce.height,Tt,Re,Ce.data):q.texSubImage3D(Ct,yt,Lt,re,Xe,Rt,Mt,Tt,Re,bn,Ce):T.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,yt,Lt,re,Rt,Mt,Re,bn,Ce.data):T.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,yt,Lt,re,Ce.width,Ce.height,Re,Ce.data):q.texSubImage2D(q.TEXTURE_2D,yt,Lt,re,Rt,Mt,Re,bn,Ce);vt.pixelStorei(q.UNPACK_ROW_LENGTH,In),vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve),vt.pixelStorei(q.UNPACK_SKIP_PIXELS,Hs),vt.pixelStorei(q.UNPACK_SKIP_ROWS,Sn),vt.pixelStorei(q.UNPACK_SKIP_IMAGES,Fo),yt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap(Ct),vt.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&N.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?N.setTextureCube(T,0):T.isData3DTexture?N.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?N.setTexture2DArray(T,0):N.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){Q=0,$=0,V=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var ue=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),mt=(n,t,e)=>n+(t-n)*e,Ls=n=>(n=ue(n))*n*(3-2*n),xt=(n,t,e)=>Ls((e-n)/(t-n)),Kt=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),ke=Math.PI*2;function _o(n){let t=(Math.floor(n*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var K=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((n,t)=>[n,t])),fw=Object.keys(K).length,Hp=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ct=Object.fromEntries(Hp.map((n,t)=>[n,t])),k1={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},H1={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},V1={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},G1=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Nu=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],W1=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],q1=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Bi=(n,t)=>n[Math.floor(t*n.length)%n.length];function X1(n,t){let e=_o(n+11),i=Bi(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Bi(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,a={skin:Bi(G1,e()),coat:Bi(Nu,e()),legs:Bi(W1,e()),accent:Bi(Nu,e()),hair:r?"#e9e2d6":Bi(q1,e()),trim:Bi(Nu,e()),shoe:Bi(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:mt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:i,hem:i==="jacket"?.78:i==="dress"?.06+e()*.3:.28+e()*.35,flare:i==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":Bi(["short","bob","bun","long","curls","short"],e()),beard:!t&&i!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:i==="dress"&&e()<.25,bands:i==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:a}}function Y1({who:n,seed:t=1,child:e=!1,height:i,look:s={},colors:r={},props:a=!0}){let o=n?V1[n]:X1(t,e);if(!o)throw new Error(`Nobody here is called ${n}`);let l={...k1,...o,...s,child:e};return i&&(l.height=i),a||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...H1,...o.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(n?n.length*13+n.charCodeAt(0):0),l}function $1(n){let t=n.height,e=n.child?ue((1.5-t)/.5):0,i=mt(.136,.121,e),s=t-i*2,r=s*mt(.606,.575,e),a=s*mt(.958,.945,e),o=t/1.68,l=mt(.158,.142,e)*n.wide*mt(1,o,.8),c=(a-r)*mt(.55,.6,e),h=c*.86,u=1+n.belly*.1,p=[l+c*.16*u,a-.03-c*.985,-.02],f=[p[0]+h*.03,p[1]-h*.985,p[2]+h*.15],g=([S,b,R])=>[-S,b,R],M=.078*mt(1,o,.7)*(1+n.belly*.2),m=.07*mt(1,o,.6),d=mt(m,r,.515),y=[];y[K.pelvis]=[0,r+.03*o,0],y[K.spine]=[0,mt(r,a,.3),-.01],y[K.chest]=[0,mt(r,a,.62),-.015],y[K.neck]=[0,a+.01,-.012],y[K.head]=[0,s+.03*o,0],y[K.armL]=[l,a-.03,-.012],y[K.foreL]=p,y[K.handL]=f,y[K.armR]=g(y[K.armL]),y[K.foreR]=g(p),y[K.handR]=g(f),y[K.legL]=[M,r,0],y[K.shinL]=[M,d,.012],y[K.footL]=[M,m,-.01],y[K.legR]=g(y[K.legL]),y[K.shinR]=g(y[K.shinL]),y[K.footR]=g(y[K.footL]);for(let S of["skirtF","skirtB","skirtL","skirtR"])y[K[S]]=[0,r+.03*o,0];return y[K.skirtF2]=[0,d,.09],y[K.skirtB2]=[0,d,-.09],y[K.tail]=[.05*o,a+.02,.1*o],y[K.tail2]=[.06*o,a-.17*o,.13*o],y[K.lamp]=[0,0,0],y[K.tool]=[0,0,0],{at:y,h:t,k:o,c:e,skull:i,top:s,hip:r,shoulder:a,sw:l,arm:c,fore:h,hx:M,ankle:m,knee:d,thigh:r-d,shin:d-m,wide:n.garment==="jacket"||n.garment==="shirt"?.05+n.belly*.08:.06+n.flare*1.6+n.belly*.08}}var Bu=class{constructor(t,e){this.detail=t,this.random=_o(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:i,paint:s,bind:r,flip:a=!1,open:o=!1,rough:l=.0016,from:c=0,to:h=ke}){let u=Array.isArray(e)?e:Array.from({length:e+1},(S,b)=>b/e),p=o?t+1:t,f=this.points.length/3,g=[];for(let S of u)for(let b=0;b<p;b++)g.push(i(c+(h-c)*b/t,S,b,t));let M=[];for(let S=0;S+1<u.length;S++)for(let b=0;b<t;b++){let R=S*p+b,w=S*p+(b+1)%p,v=R+p,E=w+p,P=(b+S)%2?[R,w,v,w,E,v]:[R,w,E,R,E,v];M.push(...a?P.reverse():P)}let m=()=>{let S=g.map(()=>[0,0,0]);for(let b=0;b<M.length;b+=3){let[R,w,v]=[g[M[b]],g[M[b+1]],g[M[b+2]]],[E,P,L,F,k,U]=[w[0]-R[0],w[1]-R[1],w[2]-R[2],v[0]-R[0],v[1]-R[1],v[2]-R[2]],B=[P*U-L*k,L*F-E*U,E*k-P*F];for(let H=0;H<3;H++)for(let Q=0;Q<3;Q++)S[M[b+H]][Q]+=B[Q]}for(let b of S){let R=Math.hypot(...b)||1;for(let w=0;w<3;w++)b[w]/=R}return S},d=m();l>0&&(g.forEach((S,b)=>{let R=g[b+(b%p===p-1?-1:1)],w=(this.random()-.5)*2*l*ue(Math.hypot(R[0]-S[0],R[1]-S[1],R[2]-S[2])/.009);for(let v=0;v<3;v++)S[v]+=d[b][v]*w}),d=m());let y=0;for(let S of u)for(let b=0;b<p;b++,y++){let R=c+(h-c)*b/t,[w,v=1,E=0]=s(R,S,g[y]);this.points.push(...g[y]),this.normals.push(...d[y]),this.slots.push(w),this.shades.push(v),this.warms.push(E);let P=r(g[y],R,S).filter(([,F])=>F>.004).sort((F,k)=>k[1]-F[1]).slice(0,4),L=P.reduce((F,[,k])=>F+k,0)||1;for(let F=0;F<4;F++)this.bones.push(P[F]?.[0]??0),this.weights.push((P[F]?.[1]??0)/L)}for(let S of M)this.index.push(f+S)}ball(t,e,{cols:i=12,rows:s=8,paint:r,bind:a,turn:o,rough:l}){let c=o?new Ye().setFromEuler(new Dn(...o)):void 0,h=new z;this.net({cols:this.count(i,5),rows:this.count(s,3),paint:r,bind:a,rough:l,at:(u,p)=>{let f=.02+p*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*e[0],-Math.cos(f)*e[1],Math.cos(u)*Math.sin(f)*e[2]),c&&h.applyQuaternion(c),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:i,paint:s,bind:r,flat:a=1,rough:o,shape:l,inside:c=!1}){let h=Mi(t.map(m=>[m[0],m[1],m[2],m[3],m[4]??1])),[u,p,f,g,M]=[new z,new z,new z,[],[]];this.net({cols:this.count(e,4),rows:i??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:o,flip:!c,at:(m,d)=>{h(d,g),h(Math.min(1,d+.01),M);let y=h(Math.max(0,d-.01),[]);u.set(M[0]-y[0],M[1]-y[1],M[2]-y[2]).normalize(),p.set(1,0,0),Math.abs(u.x)>.9&&p.set(0,1,0),p.addScaledVector(u,-p.dot(u)).normalize(),f.crossVectors(u,p);let S=g[3],b=l?l(m,d):1,[R,w]=[Math.sin(m)*S*b,Math.cos(m)*S*g[4]*a*b];return[g[0]+p.x*R+f.x*w,g[1]+p.y*R+f.y*w,g[2]+p.z*R+f.z*w]}})}patch(t,[e,i],[s,r],{lift:a=.006,cols:o=6,rows:l=6,paint:c,bind:h,round:u=0}){let[p,f]=[this.count(o,2)+2,this.count(l,2)+2],g=.01,M=(d,y)=>ue((d-1)/(y-2)),m=(d,y,S)=>{let b=mt(e,i,d),R=mt(s,r,y);u&&(b=mt(b,(e+i)/2,u*(1-y)**4));let w=t(b,R),[v,E]=[t(b+g,R),t(b,R+g)],[P,L,F,k,U,B]=[v[0]-w[0],v[1]-w[1],v[2]-w[2],E[0]-w[0],E[1]-w[1],E[2]-w[2]],H=[L*B-F*U,F*k-P*B,P*U-L*k],Q=Math.hypot(...H)||1;return w.map(($,V)=>$+H[V]/Q*S)};this.net({cols:p,rows:f,open:!0,from:0,to:1,paint:c,bind:h,rough:6e-4,at:(d,y)=>{let[S,b]=[Math.round(d*p),Math.round(y*f)],R=S===0||b===0||S===p||b===f;return m(M(S,p),M(b,f),R?-.004:a)}})}};function Mi(n){let t=n.length-1;return(e,i=[])=>{let s=ue(e)*t,r=Math.min(t-1,Math.floor(s)),a=s-r,[o,l,c,h]=[n[Math.max(0,r-1)],n[r],n[r+1],n[Math.min(t,r+2)]];for(let u=0;u<l.length;u++)i[u]=.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a*a*a);return i}}function Z1(n,t){let e=new Bu(t,n.seed),i=$1(n),{at:s,k:r,hip:a,shoulder:o,knee:l,ankle:c,top:h,skull:u,sw:p,arm:f,fore:g}=i,M=t>.6,m=_o(n.seed+3),d=n.garment==="coat"||n.garment==="dress"||n.garment==="cloak",y=mt(1,r,.75)*mt(1,n.wide,.7),S=(N,_=1,x=0)=>()=>[N,_,x],b=(...N)=>()=>N.map(_=>[_,1/N.length]),R=Math.max(.03,n.hem*a),w=mt(a,o,.7),v=mt(a,o,.36),E=n.belly,P=n.hunch,L=n.garment==="dress"?.93:1,F=n.flare*(d?1.6:1),k=[a+.02,.158+E*.035+F*.35,.122+E*.07+F*.25,.128+E*.02+F*.3,.2],U=[...d?[[R,.165+F,.15+F*.8,.155+F,1],[mt(R,a,.45),.162+F*.75+E*.02,.14+F*.6+E*.035,.148+F*.7,.75]]:[[R,.163+F+E*.03,.128+F+E*.06,.132+F+E*.02,.35]],k,[v,(.138+E*.066)*L,.108+E*.105,.098+E*.01+P*.02,.05],[w,.158+E*.022,.118+E*.05-P*.01,.112+P*.055,0],[o-.045,.172,.092+E*.02,.112+P*.045,0],[o-.004,.148,.072,.092+P*.02,0],[o+.026,.082,.058,.07,0],[o+.045,.056,.05,.054,0]].map(([N,_,x,A,I])=>[N,_*y*(N>w-.01?p/(.158*y):1),x*y,A*y,I]),B=Mi(U),H=[5+Math.floor(m()*3),8+Math.floor(m()*4),m()*9,m()*9],Q=N=>.55*Math.sin(H[0]*N+H[2])+.45*Math.sin(H[1]*N+H[3]+Math.sin(N)*1.3),$=[],V=(N,_,x=1)=>{B(_,$);let[A,I,D,O,J]=$,[G,Z]=[Math.sin(N),Math.cos(N)],st=.86,ot=x*(1+J*(n.garment==="dress"?.1:d?.07:.05)*Q(N));return[Math.sign(G)*Math.abs(G)**st*I*ot,A+(d?J*.012*Q(N+.4):0),Math.sign(Z)*Math.abs(Z)**st*(Z>0?D:O)*ot-.006-P*.012*xt(v,w,A)]},Y=N=>{let[_,x]=[0,1];for(let A=0;A<18;A++)B((_+x)/2,$)[0]<N?_=(_+x)/2:x=(_+x)/2;return _},et=(N,_)=>{let x=N[1],A=xt(mt(a,o,.42),mt(a,o,.75),x),I=xt(a+.02,mt(a,o,.36),x)-A,D=xt(o-.005,o+.05,x)*.7,O=xt(a+.07*r,a-.1*r,x)*(d?1:.8),J=xt(l+.1*r,l-.07*r,x),[G,Z]=[Math.sin(_)**2,Math.cos(_)],st=Z>0?Z*Z:0,ot=Z<0?Z*Z:0;return[[K.neck,D],[K.chest,A-D],[K.spine,I],[K.pelvis,Math.max(0,1-A-I)*(1-O)],[K.skirtF,O*st*(1-J)],[K.skirtB,O*ot*(1-J)],[pt(_)?K.skirtL:K.skirtR,O*G*(1-J*.88)],[K.skirtF2,O*J*(st+(Z>0?G*.88:0))],[K.skirtB2,O*J*(ot+(Z>0?0:G*.88))]]},pt=N=>Math.sin(N)>=0,_t=(N,_)=>1-.2*Math.abs(Math.sin(N))**3*xt(a-.1,a+.1,_)*xt(o,w,_),Ht=U.length,nt=ct.coat,gt=n.belt?[Y(v-.022*r),Y(v+.022*r)]:[2,2],St=N=>{if(!n.bands)return!1;let _=(N-R)/r;return _>.045&&_<.075||_>.095&&_<.16||_>.18&&_<.195},Nt=[];if(n.bands)for(let N of[.045,.075,.095,.16,.18,.195])Nt.push(Y(R+N*r)-.002,Y(R+N*r)+.002);if(n.piping)for(let N of[.018,.038])Nt.push(Y(R+N*r)-.002,Y(R+N*r)+.002);let bt=Array.from({length:e.count(d?26:20,8)+1},(N,_,x)=>_/e.count(d?26:20,8)),Xt=[...new Set([...bt,...M?Nt:[]])].filter(N=>N>=0&&N<=1).sort((N,_)=>N-_);e.net({cols:e.count(44,9),rows:Xt,at:(N,_)=>V(N,_),bind:et,rough:.0022*r,paint:(N,_,x)=>{let A=x[1],I=_t(N,A)*(.8+.2*xt(R,R+.45*r,A))*(1-.3*We(Q(N))*xt(a+.05,R,A));if(St(A-(d?.012*Q(N+.4):0)))return[ct.trim,I];let D=A-R-.012*Q(N+.4)*(d?1:0);return n.piping&&D>.018*r&&D<.038*r?[ct.trim,I]:[nt,I]}});function We(N){return ue(-N)}t>.15&&e.net({cols:e.count(28,8),rows:M?2:1,flip:!0,rough:0,at:(N,_)=>{let x=V(N,_*.16,.965);return _===0?V(N,0,1):x},bind:et,paint:(N,_)=>[ct.lining,.9-_*.5]});let Ot=(N,_,x,A,I)=>e.patch(V,[x,A],[Y(N),Y(_)],{bind:et,...I});if((M||n.belt)&&n.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:et,at:(N,_)=>V(N,mt(gt[0],gt[1],_),_===0||_===1?.99:M?1.085:1.12),paint:S(n.garment==="dress"?ct.accent:ct.trim,.95)}),M){if(n.garment==="coat"||n.garment==="jacket"){Ot(R+.006,o-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:S(ct.coat,1.06)});for(let N=0;N<(n.buttons?5:4);N++){let _=V(.085,Y(mt(a-.02,o-.07*r,N/(n.buttons?4:3))));e.ball([_[0],_[1],_[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(_,.05),paint:S(n.buttons?ct.metal:ct.trim,1.1)})}if(n.buttons)for(let N=0;N<5;N++){let _=V(-.42,Y(mt(a-.02,o-.07*r,N/4)));e.ball([_[0],_[1],_[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>et(_,-.4),paint:S(ct.metal,1.1)})}}if(n.pockets){for(let N of[1,-1]){let _=d?a-.1*r:a-.075*r;Ot(_-.02*r,_+.095*r,N*.42,N*1,{lift:.009,paint:(x,A)=>[ct.coat,A>.8?.8:1.05],round:.12}),Ot(_+.075*r,_+.1*r,N*.4,N*1.02,{lift:.013,rows:2,paint:S(ct.trim,1)})}d||Ot(w-.06*r,w+.03*r,.45,.86,{lift:.008,paint:S(ct.coat,1.06)})}}if(n.apron){let N=d?Math.max(R+.1,a*.35):a*.56,_=d?V:(D,O)=>{let J=mt(N,o-.08*r,O),G=V(D,Y(Math.max(J,R))),Z=ue((a+.06-J)/(a*.5));return[G[0]*(1+Z*.06),J,G[2]+.012+Z*.012*(1+Math.sin(D*7))-Z*Z*.03]},x=(D,O)=>mt(.52,1.18,xt(.78,.66,O))*(D*2-1),A=e.count(16,4)+2,I=e.count(20,5)+2;if(e.net({cols:A,rows:I,open:!0,from:0,to:1,rough:.001,bind:(D,O,J)=>et(D,x(O,J)),at:(D,O)=>{let[J,G]=[ue((D*A-1)/(A-2)),ue((O*I-1)/(I-2))],Z=D===0||D===1||O===0||O===1,st=_(x(J,G),d?mt(Y(N),Y(w+.02),G):G),ot=Math.hypot(st[0],st[2])||1,C=Z?-.004:.012;return[st[0]+st[0]/ot*C,st[1],st[2]+st[2]/ot*C]},paint:(D,O)=>[ct.apron,(.9+.12*O)*(Math.abs(D-.5)>.47?.92:1)]}),M){d||e.net({cols:30,rows:[0,.3,.7,1],bind:et,at:(D,O)=>{let J=V(D,Y(v+(O-.5)*.028*r+.005),O===0||O===1?1:1.075);return[J[0],J[1],J[2]+.004]},paint:S(ct.apron,.82)});for(let D of[1,-1])e.tube([0,.35,.7,1].map(O=>{let J=mt(o-.09*r,o+.03*r,O),G=V(D*mt(.5,1.7,O),Y(J));return[G[0]*1.03,G[1]+.006,G[2]+.012*(1-O),.0085,.6]}),{cols:6,bind:se(K.chest),paint:S(ct.apron,.85)})}}function se(N){return()=>[[N,1]]}let ye=.062*y*(1+E*.25),ee=n.garment==="dress";for(let N of[1,-1]){let[_,x,A]=N>0?[K.legL,K.shinL,K.footL]:[K.legR,K.shinR,K.footR],I=i.hx*N,D=st=>{let ot=xt(l+.05*r,l-.05*r,st[1]);return[[_,1-ot],[x,ot]]},O=ee?.7:1;e.tube([[I,a-.01,0,ye*1.12],[I,mt(a,l,.5),.004,ye*1.02*O],[I,l,.012,ye*.9*O],[I,mt(l,c,.5),-.004,ye*.86*O],[I,c+.01,-.012,ye*(ee?.6:.88)]],{cols:13,rows:e.count(12,5),bind:D,paint:(st,ot)=>[ct.legs,.72+.28*ot-(ot>.97?.3:0)],rough:.002});let J=.95*mt(1,r,.85),G=Mi([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[A,1]],rough:.001,flip:!0,at:(st,ot)=>{G(ot,Z);let[C,X]=[Math.sin(st),Math.cos(st)],rt=ot>.4?.008*xt(.4,1,ot):0;return[I+C*Z[1]*J*(X<0?1.04:.95)+N*.012*xt(.3,1,ot),(X>0?Z[2]*X**.8*J+.02:.02+X*.02)+rt,(Z[0]+.004)*J]},paint:(st,ot,C)=>[ct.shoe,C[1]<.016?.55:.95+.12*Kt(ot,.85,.12)]}),e.tube([[I,c+.045*r,-.012,.045*J],[I,c+.01,-.01,.043*J],[I,.03,-.004,.036*J]],{cols:11,rows:M?3:[0,1],bind:()=>[[A,1]],paint:S(ct.shoe,.9)})}let Fe=n.sleeves==="rolled",Se=n.sleeves==="wide"?1:n.garment==="cloak"?.7:0;for(let N of[1,-1]){let[_,x,A]=N>0?[K.armL,K.foreL,K.handL]:[K.armR,K.foreR,K.handR],[I,D,O]=[s[_],s[x],s[A]],J=.05*y*(1+E*.12)*(n.shawl||n.garment==="cloak"?.86:1),G=(ut,ft,Ut)=>ut.map((lt,Yt)=>mt(lt,ft[Yt],Ut)),Z=ut=>{let ft=xt(D[1]+.045*r,D[1]-.045*r,ut[1]);return[[_,1-ft],[x,ft]]},ot=[[...[I[0]-N*.05*r,I[1]+.014*r,I[2]],.004],[I[0]-N*.026*r,I[1]-.004*r,I[2],J*.86,1.2],[...G(I,D,.13),J*1.12,1.16],[...G(I,D,.55),J*1.04,1.08],[...D,J*.96],...Fe?[[...G(D,O,.1),J*1.08]]:[[...G(D,O,.5),J*mt(.92,1.1,Se),mt(1,1.25,Se)],[...G(D,O,.93),J*mt(.84,1.25,Se),mt(1,1.6,Se)]]];e.tube(ot,{cols:13,rows:e.count(18,6),bind:Z,rough:.002,paint:(ut,ft)=>[ct.coat,(.86+.16*xt(0,.4,ft))*(Math.sin(ut)*N<-.3?.82:1)*(Fe&&ft>.93?1.12:1)]});let C=ot[ot.length-1];if(M){let ut=Fe?G(D,O,.02):G(D,O,.78),ft=n.cuffs||n.piping||n.bands?ct.trim:ct.coat;(!Se||n.bands)&&e.tube([[...ut,C[3]*.985],[...G(ut,C.slice(0,3),.1),C[3]*1.1],[...G(ut,C.slice(0,3),.95),C[3]*1.1],[...G(ut,C.slice(0,3),1.04),C[3]*.9]].map(Ut=>[...Ut,C[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:S(Fe?ct.coat:ft,1.05),rough:8e-4}),e.tube([[...C.slice(0,3),C[3]*.98,C[4]??1],[...G(C.slice(0,3),D,.06),C[3]*.8,C[4]??1],[...G(C.slice(0,3),D,.2),.002]],{cols:13,rows:3,bind:Z,paint:S(ct.lining,.8),rough:0,inside:!0})}e.tube([[...G(D,O,Fe?.02:.6),.034*y*(Fe?1.05:1)],[...G(D,O,.6),.032*y],[...O,.0235*y],[O[0],O[1]-.014,O[2]+.002,.024*y]],{cols:10,rows:M?4:[0,1],bind:se(x),paint:S(ct.skin,.96)});let X=1*mt(1,r,.75),rt=-N,ht=[[O[0],O[1]+.012,O[2],.021*X,1.05],[O[0],O[1]-.024*X,O[2]+.004,.0205*X,1.75],[O[0]+rt*.002,O[1]-.06*X,O[2]+.008,.019*X,2.05],[O[0]+rt*.012*X,O[1]-.094*X,O[2]+.012,.0165*X,2],[O[0]+rt*.028*X,O[1]-.122*X,O[2]+.012,.0125*X,1.95],[O[0]+rt*.036*X,O[1]-.132*X,O[2]+.012,.003,1.6]];e.tube(ht,{cols:14,rows:e.count(12,4),bind:se(A),rough:8e-4,paint:(ut,ft)=>[ct.skin,1-.1*xt(.5,1,ft)*(.5+.5*Math.cos(Math.cos(ut)*9)),.25*xt(.6,1,ft)]}),M&&e.tube([[O[0]+rt*.004,O[1]-.018*X,O[2]+.02*X,.012*X],[O[0]+rt*.012*X,O[1]-.045*X,O[2]+.041*X,.0125*X],[O[0]+rt*.022*X,O[1]-.072*X,O[2]+.047*X,.01*X],[O[0]+rt*.026*X,O[1]-.082*X,O[2]+.046*X,.002]],{cols:8,rows:7,bind:se(A),paint:S(ct.skin,.98),rough:5e-4})}let Vt=[0,h+u*.98,.012*r],de=u*.76,me=u*.86,Qt=se(K.head),yn=n.child,zn=["scarf","hood","wrap"].includes(n.head),qe=(N,_,x=0,A=1)=>{let I=Math.sqrt(Math.max(0,1-Math.abs(_)**2.25)),D=Math.cos(N),O=Math.sin(N),J=Math.atan2(O,D),G=mt(yn?.86:.74,1,xt(-1,.05,_)),Z=O*de*I*G,st=D*me*I*(D>0?mt(.93,1,xt(-1,-.2,_)):mt(.72,1.06,xt(-.9,.2,_)));if(A&&D>0){let C=Kt(J,0,.17)*(_<-.16?xt(-.27,-.16,_):xt(.3,-.16,_))*u*(yn?.13:.235),X=(Kt(J,.4,.2)+Kt(J,-.4,.2))*Kt(_,.02,.12)*u*.014,rt=Kt(J,0,.75)*Kt(_,.27,.09)*u*.045,ht=Kt(J,0,.3)*(Kt(_,-.43,.05)-.8*Kt(_,-.5,.03)+Kt(_,-.56,.05))*u*.028,ut=Kt(J,0,.4)*Kt(_,-.8,.16)*u*.07,ft=(Kt(J,.72,.3)+Kt(J,-.72,.3))*Kt(_,-.2,.2)*u*.03;st+=C+rt+ut+ht-X+ft*.6,Z+=Math.sign(O)*ft}let ot=Math.hypot(Z/de,st/me,_)||1;return[Vt[0]+Z+Z/de/ot*x,Vt[1]+_*u+_/ot*x,Vt[2]+st+st/me/ot*x]},q=N=>N-.6*Math.sin(N),Mn=(N,_=1)=>Array.from({length:N+1},(x,A)=>-Math.cos((.02+A/N*(1-.03))*Math.PI)*_);if(e.net({cols:e.count(48,9),rows:Mn(M?e.count(44,8):e.count(18,6)),rough:3e-4,bind:Qt,at:(N,_)=>qe(q(N),_),paint:(N,_)=>{let x=q(N),A=Math.atan2(Math.sin(x),Math.cos(x)),I=(Kt(A,.4,.17)+Kt(A,-.4,.17))*Kt(_,.075,.075),D=M?Kt(A,0,.19)*Kt(_,-.5,.03):0,O=(Kt(A,.62,.28)+Kt(A,-.62,.28))*Kt(_,-.2,.17);return[ct.skin,1-I*.2-D*.4-.22*xt(-.6,-1,_),O*.62+I*.3+.1+Kt(A,0,.16)*Kt(_,-.14,.1)*.5+D*.7]}}),M)for(let N of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,A,I])=>[...qe(N*x,A,3e-4),.0021*I*u/.13]),{cols:6,rows:10,bind:Qt,paint:S(ct.skin,.2),rough:0});let _=n.moustache||n.beard?1.7:1;(!n.glasses||_>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,A,I])=>[...qe(N*x,A,5e-4),.0031*_*I*u/.13,1.2]),{cols:6,rows:9,bind:Qt,paint:S(zn?ct.lining:ct.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*y],[0,o+.02,-.01,.05*y],[0,o-.03,-.012,.062*y]],{cols:14,rows:M?4:[0,1],bind:N=>[[K.neck,.6],[N[1]>o+.05?K.head:K.chest,.4]],paint:(N,_)=>[ct.skin,.72+.1*_]}),M&&!["scarf","hood"].includes(n.head)&&!["bob","long"].includes(n.hair))for(let N of[1,-1]){let _=qe(N*1.62,0,.004);e.ball(_,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,N*-.35,N*.12],bind:Qt,paint:(x,A)=>[ct.skin,.9,.5],rough:4e-4}),n.earrings&&e.ball([_[0]+N*.006,_[1]-u*.33,_[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:Qt,paint:S(ct.trim,1.15),rough:0})}let xe=(N,_,x,{rows:A=36,cols:I=56,paint:D,bind:O=Qt,low:J=-1,move:G,rough:Z=.0018}={})=>{let st=e.count(A,8),ot=C=>M?C-.42*Math.sin(C):C;e.net({cols:e.count(I,9),rows:Mn(st).map(C=>Math.max(J,C)),rough:Z*(M?1:.5),bind:O,at:(C,X)=>{C=ot(C);let rt=Math.atan2(Math.sin(C),Math.cos(C)),ht=N(rt,X),ut=qe(C,X,mt(-.018,typeof _=="function"?_(rt,X):_,ht),0);return G?G(ut,rt,X):ut},paint:D?(C,X)=>(C=ot(C),D(Math.atan2(Math.sin(C),Math.cos(C)),X)):(C,X)=>[x,.86+.16*xt(-.2,.9,X)+.06*Math.sin(C*13)]})},Ae=(N,_)=>{let x=Math.sin(N)*Math.sqrt(Math.max(0,1-_*_));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+_*2)},vt=(N,_=11)=>.0026*Math.sin(N*_+1.3*Math.sin(N*3))*(M?1:0);if(n.hair!=="none"||n.head==="none"){let N=n.hair==="none"?"short":n.hair,_=["cap","flat","beanie","hat","toque"].includes(n.head)?.55:1;if(N==="short"&&xe((x,A)=>{let I=Math.abs(x),D=I<.95?.44+.1*Math.sin(x*1.5+.6):I<1.42?mt(.42,-.16,xt(.95,1.3,I)):I<1.85?.2:mt(0,-.62,xt(1.85,2.3,I));return xt(D-.05,D+.09,A)},(x,A)=>u*_*(.11+.12*xt(.2,.8,A)+.1*Kt(x,.45,.9)*Kt(A,.66,.26))+(M?.0042*Math.sin(x*7+A*6)*xt(.98,.7,A)*xt(.1,.5,A+Math.abs(x)*.3):0),ct.hair,{rows:42,move:(x,A,I)=>[x[0]+.01*xt(.3,1,I),x[1],x[2]],paint:(x,A)=>[ct.hair,.88+.1*xt(0,.9,A)+.12*Math.sin(x*7+A*6)*xt(.98,.7,A)]}),N==="bob"||N==="long"){let x=N==="bob"?-.72:-1;xe((A,I)=>{let D=Math.abs(A),O=D<.78?.36:mt(.36,-1.2,xt(.78,.98,D));return xt(O-.03,O+.07,I)},(A,I)=>u*(_*.12+.1*xt(.5,-.5,I)+.05)+vt(A,14),ct.hair,{rows:40,low:x,move:(A,I,D)=>{let O=xt(.55,.95,Math.abs(I)),J=xt(0,-1,D)*O,G=N==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,D)**2)),st=mt(1,ue(.95/Z,1,N==="bob"?2.4:2.1),J);return[A[0]*st,A[1]-J*u*G,(A[2]-Vt[2])*st+Vt[2]-J*(N==="bob"?0:.012)]},paint:(A,I)=>[ct.hair,.9+.3*Kt(I,.42,.13)+.08*Math.sin(A*14)-(I<-.93?.4:0)]})}N==="bun"&&(xe((x,A)=>{let I=Math.abs(x),D=I<1.25?mt(.5,.2,xt(0,1.2,I)):mt(.1,-.5,xt(1.25,2.2,I));return xt(D-.05,D+.1,A)},(x,A)=>u*(.1+.05*Kt(A,.55,.3))*_+(M?.003*Ae(x,A):0),ct.hair,{rows:44,rough:8e-4,paint:(x,A)=>[ct.hair,.9+.09*Ae(x,A)]}),e.ball([0,Vt[1]+u*.62,Vt[2]-me*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:Qt,paint:(x,A)=>[ct.hair,.9+.12*Math.sin(x*3+A*9)]}),M&&e.tube([[-.05*r,Vt[1]+u*.8,Vt[2]-me*1.2,.002],[-.045*r,Vt[1]+u*.78,Vt[2]-me*1.2,.004],[.06*r,Vt[1]+u*.45,Vt[2]-me*1.12,.0035],[.066*r,Vt[1]+u*.43,Vt[2]-me*1.12,.002]],{cols:6,rows:5,bind:Qt,paint:S(ct.trim,1),rough:0})),N==="curls"&&xe((x,A)=>{let I=Math.abs(x),D=I<.9?.42:mt(.42,-.55,xt(.9,1.3,I));return xt(D-.06,D+.12,A)},(x,A)=>u*(_<1?.03+.3*xt(.3,.05,A):1)*(.42+.05*Math.sin(x*7+A*5)+.05*Math.sin(A*13-x*4)),ct.hair,{rough:.006})}if(n.beard){let N=n.beard;xe((_,x)=>{let A=Math.abs(_),I=A<.36?-.4+.1*xt(0,.36,A):mt(-.3,.18,xt(.36,1.3,A)),D=Kt(_,0,.17)*Kt(x,-.5,.045);return xt(I+.06,I-.08,x)*xt(1.62,1.42,A)*(1-D*.9)},(_,x)=>u*(.1+.3*N*Kt(x,-.75,.4))+vt(_,17),ct.hair,{rows:40,move:(_,x,A)=>{let I=xt(-.4,-1,A)*xt(1.4,.5,Math.abs(x));return[_[0]*(1+.1*I),_[1]-I*u*.5*N,_[2]+I*u*.1]},paint:(_,x)=>[ct.hair,.94+.09*Math.sin(_*17+x*4)]})}if(n.moustache||n.beard)for(let N of[1,-1]){let _=n.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*_,-.42+(n.moustache?.03:-.05),.04,.012]].map(([x,A,I,D])=>[...qe(x*N,A,I*u),D*u*_]),{cols:8,rows:e.count(8,3),bind:Qt,paint:S(ct.hair,n.beard?1.04:1),rough:8e-4})}if(n.roll&&M){let[N,_]=[qe(1.45,.2,.008),qe(2,.24,.02)].map(([I,D,O])=>[-I,D,O]),[x,A]=[N.map((I,D)=>I+(N[D]-_[D])*.62),N.map((I,D)=>I+(N[D]-_[D])*.84)];e.tube([[..._,.0045],[...N,.0045],[...x,.0045]],{cols:6,rows:3,bind:Qt,paint:S(ct.trim,2.1),rough:0}),e.tube([[...x,.0045],[...A,8e-4]],{cols:6,rows:2,bind:Qt,paint:(I,D)=>[D>.9?ct.lining:ct.paper,1],rough:0})}if(n.glasses)for(let N of[1,-1]){if(!M)break;let _=qe(N*.42,.06,.018),[x,A]=[u*.235,N*.24];e.tube(Array.from({length:13},(D,O)=>{let J=O/12*ke,G=Math.cos(J)*x;return[_[0]+G*Math.cos(A),_[1]+Math.sin(J)*x*.96,_[2]-G*Math.sin(A)+.004,.0034]}),{cols:6,rows:26,bind:Qt,paint:S(ct.metal),rough:0});let I=[_[0]+N*x*Math.cos(A),_[1]+.008,_[2]-x*Math.abs(Math.sin(A))];e.tube([[...I,.003],[N*(de+.008),Vt[1]+.012,Vt[2]+.02,.003],[N*(de+.004),Vt[1]+.005,Vt[2]-.03,.002]],{cols:5,rows:4,bind:Qt,paint:S(ct.metal),rough:0}),N>0&&e.tube([[-.016,_[1]+.006,_[2]+.004,.003],[0,_[1]+.012,_[2]+.01,.003],[.016,_[1]+.006,_[2]+.004,.003]],{cols:5,rows:4,bind:Qt,paint:S(ct.metal),rough:0})}let ze=(N,_,x)=>{let[A,I]=[N[1]-Vt[1],N[2]-Vt[2]];return[N[0]+x*A,N[1]-_*I-x*N[0],N[2]+_*A]},Ft=(N,{cols:_=30,slot:x,bind:A=Qt,turn:I=[0,0],squash:D=[1,1],paint:O,wave:J=()=>0,rows:G})=>{let Z=Mi(N.map(([ot,C,X=0])=>[ot,C,X])),st=[];e.net({cols:e.count(_,7),rows:G??e.count(N.length*3.2,N.length),bind:A,rough:.0014,at:(ot,C)=>{Z(C,st);let X=1+J(ot,C);return ze([Math.sin(ot)*st[1]*u*D[0]*X,Vt[1]+st[0]*u,Vt[2]+Math.cos(ot)*st[1]*u*D[1]*X+st[2]*u],...I)},paint:O??((ot,C)=>[x,.86+.2*C])})};if(n.head==="flat"){Ft([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ct.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(_,x)=>[ct.accent,.78+.26*x+.05*Math.sin(_*8)]});let N=e.count(14,5);for(let _ of[0,1])e.net({cols:N,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!_,rough:6e-4,bind:Qt,at:(x,A)=>[Math.sin(x)*u*.95,Vt[1]+u*(.52-A*.16-_*.05),Vt[2]+Math.cos(x)*u*(1+A*.4*Math.cos(x))],paint:S(ct.accent,_?.45:.9)})}if(n.head==="cap"){Ft([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ct.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(_,x)=>[ct.trim,.95]}),Ft([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ct.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(_,x)=>[ct.accent,.72+.4*x]});let N=e.count(16,6);for(let _ of t>.15?[0,1]:[0])e.net({cols:N,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!_,rough:6e-4,bind:Qt,at:(x,A)=>{let I=.92+A*.52*Math.cos(x*.9)**.7;return ze([Math.sin(x)*u*.95*(.92+A*.1),Vt[1]+u*(.42-A*.17-(1-Math.cos(x))*.05-_*.035),Vt[2]+Math.cos(x)*u*I*1.1],-.12,0)},paint:S(ct.lining,_?.6:1.5)});M&&e.ball(ze([0,Vt[1]+u*.86,Vt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:Qt,paint:S(ct.metal,1.1),rough:0})}if(n.head==="toque"&&(Ft([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ct.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(N,_)=>[ct.accent,.92]}),Ft([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ct.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(N,_)=>.05*Math.sin(N*9)*Kt(_,.35,.35),paint:(N,_)=>[ct.accent,.78+.26*_+.07*Math.sin(N*9)]})),n.head==="beanie"&&(Ft([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ct.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*24),paint:N=>[ct.accent,.85+.1*Math.sin(N*24)]}),Ft([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ct.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*16)}),e.ball([0,Vt[1]+u*1.36,Vt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:Qt,paint:S(ct.trim),rough:.004})),n.head==="hat"){let N=(_,x)=>x<.4?.03*Math.sin(_*2+1):0;Ft([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ct.accent,squash:[.95,1.08],turn:[-.14,.05],wave:N,paint:(_,x)=>x>.5&&x<.66?[ct.trim,.9]:[ct.accent,x<.2?.55:.95]})}if(n.head==="scarf"||n.head==="hood"){let N=n.head==="hood",_=N?ct.coat:ct.accent,x=u*(N?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(M?1:.4),bind:Qt,at:(D,O)=>{let J=Math.cos(D),G=(J>0?mt(.86,N?.8:.62,J*J):mt(.86,1.2,J*J))+.02*Math.sin(D*2+1),Z=ue((O-.12)/.88),st=G+(Math.PI-.02-G)*Z**1.15-.07*Math.sin(ue(O/.12)*Math.PI)*(O<.12?1:0),ot=mt(-.012,x,Math.sin(ue(O/.12)*Math.PI*.5))+u*.035*Kt(O,.13,.05)+(N?0:u*.13*Kt(Z,.75,.3)*Math.max(0,J+.3))+(M?.003*Math.sin(Z*17+Math.sin(D*2+.6)*2.2)*xt(.02,.2,Z)*xt(1,.7,Z):0),[C,X,rt]=[Math.sin(D)*Math.sin(st),J*Math.sin(st),Math.cos(st)],ht=mt(.84,1,xt(-1,.1,X)),ut=[C*de*ht,X*u,rt*me*(rt<0?1.04:1)].map((Ut,lt)=>Vt[lt]+Ut+[C,X,rt][lt]*ot);if(!N)return ut;let ft=xt(.45,1,X);return[ut[0]*(1-.22*ft),ut[1]+u*.2*ft,ut[2]-u*.3*ft-.008]},paint:(D,O)=>{let J=ue((O-.12)/.88);return[_,O<.07?.55:.98-.14*Kt(O,.22,.05)+.07*Math.sin(J*17+Math.sin(D*2+.6)*2.2)*xt(.02,.2,J)]}});let A=Mi([[h+u*.62,de*1.02,me*.72,me*1],[h+u*.2,de*.98,me*.82,me*.98],[o+.045*r,de*1.06,me*.98,me*1.02],[o-0*r,p*.95,me*1.16,me*1.18],[o-.075*r,p*1.12,me*(1.34+E*.2),me*1.32],[o-.09*r,p*1.08,me*(1.26+E*.2),me*1.24]]),I=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(D,O)=>{A(O,I);let[J,G]=[Math.sin(D),Math.cos(D)],Z=xt(.25,.8,O),st=1+Z*.045*Math.sin(D*6+1+O*3)+(N?0:.03*Math.sin(O*24+D*1.5)*Kt(O,.4,.25)),ot=Z*(.07*r*Math.max(0,G)**3+.03*r*Math.max(0,-G)**3)*(N?.3:1);return[J*I[1]*st,I[0]-ot,G*(G>0?I[2]:I[3])*st-.004+0]},bind:D=>{let O=xt(o+0*r,h+u*.45,D[1]);return[[K.head,O],[K.neck,(1-O)*.35],[K.chest,(1-O)*.65]]},paint:(D,O)=>[_,.78+.22*xt(.1,.6,O)+.07*Math.sin(D*6+1+O*3)]})}if(n.head==="wrap"){xe((A,I)=>{let D=Math.abs(A),O=D<1.3?mt(.42,.24,xt(0,1.3,D)):mt(.24,-.42,xt(1.3,2.3,D));return xt(O-.03,O+.06,I)},u*.13,ct.accent);let N=Mi([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),_=(A,I)=>A*2+I*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:Qt,at:(A,I)=>{N(I,x);let O=(_(A,I)/ke%1+1)%1,J=1+xt(0,.12,I)*xt(1,.88,I)*(.12*O**1.6*xt(1,.9,O)-.03+.012*Math.sin(A*9+I*20));return[Math.sin(A)*x[1]*J*u*.94,Vt[1]+u*(x[0]+.13*Math.max(0,Math.cos(A))*xt(.4,0,I)-.12*Math.max(0,-Math.cos(A))*xt(.4,0,I)),Vt[2]+u*(x[2]+Math.cos(A)*x[1]*J*1.03)]},paint:(A,I)=>{let D=(_(A,I)/ke%1+1)%1;return M&&(D>.62&&D<.7||D>.76&&D<.8)?[ct.coat,.95]:[ct.accent,.72+.34*xt(0,.5,D)]}}),M)for(let A of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([I,D,O,J])=>[I*A*u,Vt[1]+D*u,Vt[2]+O*u*.92,J*u,.7]),{cols:9,rows:9,bind:Qt,paint:S(ct.trim,1.02)})}if(n.collar&&M&&n.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:ke-.3,rough:8e-4,bind:N=>[[K.chest,.7],[K.neck,.3]],at:(N,_)=>{let x=Math.min(N,ke-N),A=Kt(x,.42,.28),I=Math.sin(_*Math.PI*.5),D=Math.sin(_*Math.PI)*.034*r;return[Math.sin(N)*(.06+I*.044)*y*1.02,o+.026*r+D-_*_*(.032+.045*A)*r,Math.cos(N)*(.056+I*(.032+.036*A))*y+.004]},paint:(N,_)=>[n.piping?ct.trim:ct.coat,.85+.22*_]}),n.scarf){let N=e.count(12,5),_=(J,G,Z,st,ot)=>e.net({cols:e.count(36,8),rows:N,rough:.0025,bind:C=>[[K.neck,.45],[K.chest,.4],[K.head,.15]],at:(C,X)=>{let rt=X*ke,ht=st*(1+.1*Math.sin(C*5+ot)+.08*Math.sin(rt*3+C*4));return[Math.sin(C)*(G+Math.cos(rt)*ht)*1.05,Z+Math.sin(rt)*ht*1.15+.012*r*Math.sin(C*2+ot)-.012*r*Math.cos(C),Math.cos(C)*(G+Math.cos(rt)*ht)*1.02-.004]},paint:(C,X)=>[ct.accent,.84+.14*Math.cos(X*ke)+.08*Math.sin(C*5+ot+X*12)]});_(0,.084*r,o+.02*r,.04*r,0),_(1,.074*r,o+.07*r,.034*r,2.2);let[x,A,I]=s[K.tail],D=.4*r,O=.42;e.tube([[x-.01,A+.02,I-.02,.012*r,O],[x,A-.01,I+.004,.036*r,.62],[x+.006,A-D*.4,I+.03*r,.046*r,O],[x+.01,A-D*.8,I+.028*r,.05*r,O*.8],[x+.01,A-D*.99,I+.026*r,.05*r,O*.7],[x+.01,A-D,I+.026*r,.004*r,O]],{cols:12,rows:e.count(16,6),bind:J=>{let G=xt(A-.12*r,A-.24*r,J[1]);return[[K.tail,1-G],[K.tail2,G]]},shape:(J,G)=>1+.07*Math.sin(J*4+G*3),paint:(J,G)=>M&&(G>.74&&G<.79||G>.84&&G<.89)?[ct.paper,.98]:[ct.accent,.86+.14*G]})}if(n.shawl){let N=[],_=Mi([[o+.075*r,.066,.06,.075],[o+.03*r,.1,.086,.1],[o+.012*r,.196,.112,.138],[o-.05*r,.25,.142,.168],[mt(o,a,.4),.262,.162,.185],[mt(o,a,.64),.272,.172,.19],[mt(o,a,.655),.262,.165,.18]].map(([x,...A])=>[x,...A.map(I=>I*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,A)=>{_(A,N);let[I,D]=[Math.sin(x),Math.cos(x)],O=xt(.3,1,A),J=O*(.24*r*Math.max(0,-D)**5+.13*r*Kt(Math.atan2(I,D),.16,.34)-.05*r*Math.abs(I)),G=1+O*.04*Math.sin(x*8+A*2)+.03*Kt(Math.atan2(I,D)+A*.3,.2,.2);return[I*N[1]*G,N[0]-J,D*(D>0?N[2]:N[3])*G-.012-P*.02*(1-O*.6)]},bind:(x,A)=>{let I=xt(mt(a,o,.3),mt(a,o,.66),x[1]),D=xt(.35,.8,Math.abs(Math.sin(A)))*xt(o+.03,o-.07,x[1])*.9;return[[K.chest,I*(1-D)],[K.spine,(1-I)*(1-D)],[pt(A)?K.armL:K.armR,D]]},paint:(x,A)=>{let I=M&&(A>.72&&A<.77||A>.81&&A<.9),D=Math.sin(x*24)>0;return I&&(A<.8||D)?[ct.trim,.97]:[ct.accent,.8+.2*xt(0,.5,A)+.05*Math.sin(x*8+A*2)]}}),M)for(let x=0;x<44;x++){let A=x/44*ke,I=Math.cos(A);_(.97,N);let D=.24*r*Math.max(0,-I)**5+.13*r*Kt(Math.atan2(Math.sin(A),I),.16,.34)-.05*r*Math.abs(Math.sin(A)),O=[Math.sin(A)*N[1]*.985,N[0]-D,I*(I>0?N[2]:N[3])*.985-.014],J=xt(.35,.8,Math.abs(Math.sin(A)))*.9;e.tube([[...O,.0055],[O[0]*1.01,O[1]-.022*r,O[2]*1.01,.005],[O[0]*1.015,O[1]-.045*r,O[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[K.spine,1-J],[pt(A)?K.armL:K.armR,J]],paint:S(ct.accent,.75)})}}if(n.garment==="cloak"){let N=[],_=Mi([[o+.05*r,.07,.066,.08],[o-.01*r,.15,.1,.12],[o-.08*r,.225,.13,.16],[v,.255,.165,.19],[mt(a,v,.1),.275,.185,.215],[mt(a,v,.07),.262,.175,.2]].map(([x,...A])=>[x,...A.map(I=>I*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,A)=>{_(A,N);let I=1+.05*xt(.3,1,A)*Math.sin(x*7+1);return[Math.sin(x)*N[1]*I,N[0],Math.cos(x)*(Math.cos(x)>0?N[2]:N[3])*I-.008]},bind:(x,A)=>{let I=xt(mt(a,o,.3),mt(a,o,.7),x[1]),D=Math.sin(A)**2*xt(o,o-.12,x[1])*.45;return[[K.chest,I*(1-D)],[K.spine,(1-I)*(1-D)],[pt(A)?K.armL:K.armR,D]]},paint:(x,A)=>[ct.coat,1.06-.12*A+.05*Math.sin(x*7+1)]})}if(n.satchel){let N=(.19+n.flare*.5)*y,_=a-.03*r,x=I=>[[K.pelvis,.75],[K.skirtL,.25]],A=(I,D,O,J,G,Z,st,ot,C=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:(X,rt)=>{let ht=rt*Math.PI,[ut,ft]=[Math.sin(X),Math.cos(X)],Ut=Math.sin(ht)**C,lt=Yt=>Math.sign(Yt)*Math.abs(Yt)**.4;return[I+lt(ut)*J*Ut,D-lt(Math.cos(ht))*G,O+lt(ft)*Z*Ut]},paint:S(st,ot)});A(N+.02*r,_-.03*r,.01,.036*r,.09*r,.12*r,ct.wood,.88),A(N+.032*r,_+.012*r,.01,.034*r,.052*r,.127*r,ct.wood,1.08),M&&e.ball([N+.068*r,_-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:S(ct.trim,2.2),rough:0});for(let[I,D,O]of[[1.25,-.75,1],[1.9,3.85,-1]]){let J=Array.from({length:9},(G,Z)=>{let st=Z/8,ot=mt(_+.05*r,o+.012*r,st),C=V(mt(I,D,st),Y(ot),1.05);return[C[0]+(st<.15?.012:0),C[1]+.008*st,C[2]+O*.004,.0125*r,.35]});e.tube(J,{cols:6,rows:e.count(20,8),rough:0,bind:G=>et(G,0).filter(([Z])=>![K.neck,K.skirtF,K.skirtF2].includes(Z)).concat([[K.chest,.01]]),paint:S(ct.wood,.8)})}}if(n.roll){let N=p+.022*r,_=o-.155*r,x=I=>[N+.02*I,_+I*.1,I-.02],A=()=>[[K.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:A,rough:8e-4,paint:(I,D)=>[ct.paper,.92+.08*Math.cos(I*1+1)]});for(let[I,D]of[[.34,-.05],[-.27,.05]])e.tube([[...x(I),.031*r],[...x(I+D*.1),.022*r],[...x(I+D),.012*r],[...x(I+D*1.1),.001]],{cols:14,rows:4,bind:A,rough:0,paint:(O,J)=>[J>.5?ct.lining:ct.paper,J>.3?.55:.8]});if(M)for(let I of[-.12,.2])e.tube([[...x(I),.034*r],[...x(I+.004),.037*r],[...x(I+.012),.037*r],[...x(I+.016),.034*r]],{cols:16,rows:3,bind:A,rough:0,paint:S(ct.trim,1.1)})}if(n.cup){let N=se(K.tool),_=Mi([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:N,rough:4e-4,at:(A,I)=>(_(I,x),[Math.sin(A)*x[1],x[0],Math.cos(A)*x[1]]),paint:(A,I)=>I>.86?[ct.wood,.7]:I>.45&&I<.72?[ct.accent,.95]:[ct.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:N,paint:S(ct.paper),rough:0})}if(n.stick){let N=a*.93,_=se(K.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-N*.5,-.01,.0115],[0,-N+.02,0,.01],[0,-N,0,.007]],{cols:8,rows:e.count(24,8),bind:_,paint:(x,A)=>[A>.96?ct.lining:ct.wood,1-.1*Math.sin(A*40)],rough:.0014})}{let N=n.child?.8:1,_=se(K.lamp),x=e.points.length/3,A=(I,D,O=16)=>{let J=Mi(I),G=[];e.net({cols:e.count(O,6),rows:e.count(I.length*2.4,I.length-1),bind:_,rough:4e-4,at:(Z,st)=>(J(st,G),[Math.sin(Z)*G[1]*N,G[0]*N,Math.cos(Z)*G[1]*N]),paint:D})};if(M&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(I=>I.map(D=>D*N)),{cols:6,rows:18,bind:_,paint:S(ct.metal,.9),rough:0}),A([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(I,D)=>[ct.metal,.75+.5*D]),A([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ct.glass,1]),A([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(I,D)=>[ct.metal,.6+.4*D]),M)for(let I=0;I<4;I++){let D=I/4*ke+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([O,J])=>[Math.sin(D)*J*N,O*N,Math.cos(D)*J*N,.0032*N]),{cols:5,rows:4,bind:_,paint:S(ct.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:i,stick:a*.93}}var ca=new qt("#ffb45c"),J1=`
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
`,Up=n=>n.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function Vp(n,{rim:t=2.6,wrap:e=.38,carve:i=.42,grain:s=1,rimTint:r="#ffd9ae",person:a=!1,crowd:o}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:i},uGrain:{value:s},uRimTint:{value:new qt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:ca.clone()},uLampAt:{value:new z},...o?.uniforms};n.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=o?o.isRough?"rough":"crowd":a?"person":"thing";return n.customProgramCacheKey=()=>`people-${c}`,n.onBeforeCompile=h=>{Object.assign(h.uniforms,l);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;o?h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${o.pars}`).replace("#include <beginnormal_vertex>",o.normal).replace("#include <begin_vertex>",o.position).replace("#include <color_vertex>",""):h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${a?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${a?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),o&&(h.vertexShader=h.vertexShader.replace("#include <common>",`#define USE_COLOR
${o.isRough?`#define ROUGH
`:""}#include <common>`)),h.fragmentShader=`${o?`#define USE_COLOR
`:""}${o?.isRough?`#define ROUGH
`:""}${h.fragmentShader}`.replace("#include <common>",`#include <common>
${J1}`).replace("#include <lights_physical_pars_fragment>",Up(Jt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Up(Jt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},n}var sr;function Gp(){if(sr)return sr;let n=64,t=new Uint8Array(n*n*4);for(let e=0;e<n*n;e++){let i=Math.hypot(e%n-31.5,Math.floor(e/n)-31.5)/31.5,s=ue(1-i);t.set([255,255,255,255*ue(s**3.2*.75+s**14)],e*4)}return sr=new ri(t,n,n),sr.magFilter=sr.minFilter=rn,sr.needsUpdate=!0,sr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((n,t)=>[n,t])),la=Object.keys(at).length,K1=Array.from({length:la},(n,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),ne=(n,t=1,e=0)=>Math.sin(n*t+e),zi=(n,t)=>(ne(n,.61,t)+ne(n,.37,t*2.3)+ne(n,.173,t*1.7))/2.2,Un=(n,t,e,i,s,r=0,a=0,o=0)=>{let l=t>0?at.Lx:at.Rx;n[l]=e,n[l+1]=i,n[l+2]=s,n[l+3]=r,n[l+4]=a,n[l+5]=o},Is=(n,t,e,i,s,r=0,a=0)=>{let o=t>0?at.fLx:at.fRx;n[o]=e,n[o+1]=i,n[o+2]=s,n[o+3]=r,n[o+4]=a},Fu=(n,t,e,...i)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let a=0;a<6;a++)n[s+a]=mt(n[s+a],i[a]??0,r)};function Op(n,t,e){let{one:i}=t;i.roll&&Un(n,1,.2,-.62,.34,.5,.1,0),i.cup&&Un(n,-1,-.12,-.42+.012*ne(e,.9),.55,-.15,.35,-.15),i.stick&&Un(n,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=i.lampHand>0?at.Rx:at.Lx,a=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let o=0;o<6;o++)n[r+o]=mt(n[r+o],a[o],s)}for(let r of[1,-1]){let a=r>0?t.holdL:t.holdR;if(a<.001)continue;let o=r>0?at.Lx:at.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)n[o+c]=mt(n[o+c],l[c],a)}}var zu={stand(n,t,e){let{one:i,luck:s}=t;n.fill(0);let r=ue(zi(e*.55,s)*2.6,-1,1),a=r*(1.15-Math.abs(r)*.15);n[at.hx]=.03*a,n[at.hy]=-.012-.006*Math.abs(a),n[at.pr]=.045*a,n[at.py]=-.05*a,n[at.sr]=-.06*a+.008*zi(e,s+4),n[at.sy]=.05*a+.03*zi(e*.7,s+2),n[at.sp]=.02+i.gait.lean+i.hunch*.42-i.belly*.05,n[at.pp]=i.hunch*.1;let o=zi(e*.8,s+9);n[at.ny]=.42*Math.sign(o)*Ls(Math.abs(o)*1.9-.25),n[at.np]=.05+.05*zi(e*.6,s+7)+i.hunch*.12,n[at.nr]=.05*zi(e*.5,s+5)-.02*a,n[at.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=ue(-a*l);Un(n,l,.13+i.belly*.06+.012*ne(e,.9,l+s),-.965,.07+.02*ne(e,.7,l*2+s)+i.hunch*.12,0,.12,.05),Is(n,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}Op(n,t,e)},walk(n,t,e){let{one:i,J:s,phase:r}=t,a=i.gait;n.fill(0);let o=Math.max(.05,t.pace),l=ue(o/1.2,.35,1.6),c=t.stride/s.hip,h=.61,u=Math.cos(ke*(r-.03)),p=Math.sin(ke*(r-.06));n[at.hx]=.026*a.sway*p,n[at.hy]=-.004-.009*a.bounce*l*Math.cos(ke*2*(r-.045)),n[at.hz]=.008*Math.sin(ke*2*r),n[at.py]=-.13*c*.8*u,n[at.pr]=.045*a.sway*p,n[at.pp]=.03+i.hunch*.1,n[at.sp]=.055*l+a.lean+i.hunch*.45-i.belly*.05+.014*Math.cos(ke*2*r),n[at.sy]=.24*c*.8*Math.cos(ke*(r-.06)),n[at.sr]=-.05*a.sway*p,n[at.np]=.06+i.hunch*.1-.02*Math.cos(ke*2*r-.6),n[at.ny]=.1*zi(e*.7,t.luck),n[at.nr]=.02*a.sway*p,n[at.breath]=Math.sin(e*2.2);for(let f of[1,-1]){let g=((f>0?r:r+.5)%1+1)%1,[M,m,d]=[0,0,0];if(g<h)M=c*(h/2-g),d=-.42*(1-xt(0,.09,g))+.8*xt(.36,h+.03,g)**1.3;else{let b=(g-h)/(1-h),R=-c*(1-h)*.8,[w,v]=[-c*h/2,c*h/2];M=(2*b**3-3*b*b+1)*w+(b**3-2*b*b+b)*R+(-2*b**3+3*b*b)*v+(b**3-b*b)*R,m=.055*a.bounce**.5*Math.sin(Math.PI*b)**1.2*(.6+.4*l),d=mt(.8,-.42,xt(0,.85,b))}Is(n,f,-.018+.02*(a.sway-1),m,M+.015,d,.1);let y=-.52*a.swing*l**.6*Math.cos(ke*((f>0?r:r+.5)-.045))+.06,S=.965-.12*ue(y+.1)*l;Un(n,f,.12+i.belly*.07-.1*ue(y),-Math.cos(y)*S,Math.sin(y)*S+i.hunch*.1,0,.15,-.05-.2*y)}if(Op(n,t,e),i.stick){let f=Math.cos(ke*(r-.05));Un(n,-1,.14,-.7+.03*Math.max(0,-Math.sin(ke*(r-.05))),.48+.16*f,.1,.4,-.3)}else t.lampK>0&&(n[i.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(ke*r)*i.lampHand)},sit(n,t,e){let{J:i,one:s}=t,r=t.seat/i.hip,a=i.shin/i.hip;n[at.hx]*=.2,n[at.hy]=r+.09-1+.03,n[at.pr]*=.2,n[at.pp]=-.06,n[at.sp]=.1+s.hunch*.4+.02*zi(e*.6,t.luck),n[at.py]=0;let o=ue(a+.085-r-.03,0,.6),l=Math.max(0,r-a-.1);for(let c of[1,-1])Is(n,c,.03,l,i.thigh/i.hip*Math.sqrt(1-(o*.9)**2)*.96+o*.35-.02+.03*c,l?.25+.12*ne(e,1.6,c):0,.12);for(let c of[1,-1])Fu(n,t,c,-.05,-.68+o*.35,.52,.55,.6,-.4);s.stick&&Un(n,-1,0,-.5,.72,.1,.4,-.3)},reach(n,t,e){let i=t.giving;n[at.hz]+=.04,n[at.sp]+=.13-t.one.hunch*.26,n[at.sy]+=-i*.24,n[at.np]=.08,n[at.ny]=i*.05,Is(n,i,.02,0,.12,0,.1),Is(n,-i,.02,0,-.13,.12,.3),Un(n,i,-.12,-.2+.012*ne(e,1.2),.94,.1,1.2,-.25)},lift(n,t,e){let i=t.raises;n[at.sp]-=.06,n[at.sr]+=i*.05,n[at.np]=-.24,n[at.ny]=i*.22,n[at.hy]+=.006,Un(n,i,.48+.02*ne(e,.8),.42+.02*ne(e,1.3),.66,.1,.4,.3)},look(n,t,e){n[at.sp]-=.07,n[at.np]=-.42+.03*zi(e,t.luck),n[at.ny]=.22*zi(e*.5,t.luck+1),n[at.breath]*=1.3},sing(n,t,e){let i=(e*.125+t.luck*.1)%1,s=xt(0,.16,i)*(1-xt(.62,.98,i));n[at.sp]=t.one.hunch*.3-.02-.08*s,n[at.hx]=.03*ne(e,.785),n[at.pr]=.04*ne(e,.785),n[at.sr]=-.07*ne(e,.785,-.3),n[at.np]=.02-.3*s,n[at.ny]=.16*ne(e,.39),n[at.nr]=.07*ne(e,.785,.6),n[at.breath]=2.2*s-.6;for(let r of[1,-1])Fu(n,t,r,mt(0,.52,s),mt(-.55,-.26,s),mt(.42,.62,s)+.04*ne(e,1.1,r),.35,mt(.6,1.4,s),-.2)},write(n,t,e){n[at.sp]+=.12,n[at.np]=.42,n[at.ny]=-.08,Un(n,1,-.26,-.46,.5,.2,1.2,0);let i=e*.42%1,s=xt(.86,1,i);Un(n,-1,mt(-.12,-.42,ue(i/.86)*(1-s))+.012*ne(e,17),-.4+.012*ne(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(n,t,e){n[at.sp]-=.05;for(let i of[1,-1])Un(n,i,-.1,-.5+.008*ne(e,1.3),.52,.12,1.25,-.1)},wave(n,t,e){let i=t.waves,s=ne(e,7.2);n[at.sr]+=i*.07,n[at.np]=-.08,n[at.nr]=-i*.09,Un(n,i,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(n,t){n[at.pp]=.42,n[at.sp]=.62,n[at.np]=.75,n[at.ny]=0,n[at.sy]=0,n[at.hz]=-.1,n[at.hy]-=.015,n[at.hx]=0,n[at.pr]=0;for(let e of[1,-1])Is(n,e,0,0,0,0,.12),Fu(n,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(n,t,e){let i=Math.sin(e*1.05);n.fill(0),n[at.tip]=1,n[at.sp]=.3+.012*i,n[at.np]=.38,n[at.nr]=-.2,n[at.breath]=i*1.8,Is(n,1,.02,0,.12,.5,0),Is(n,-1,.02,0,0,.5,0),Un(n,1,-.12,.1,.86,.1,.9,0),Un(n,-1,-.3,-.36,.5,.2,.5,0)}},Wp=n=>Array.from({length:n},()=>new z),[Ze,pe,Rn,rr,xo,Uu,Bp]=Wp(7),[rs,Gn,vo]=[new Ye,new Ye,new Ye],j1=new Zt,Q1=new Dn,Fn=(n,t,e,i,s="YXZ")=>n.setFromEuler(Q1.set(t,e,i,s));function ss(n,t,e){return xo.copy(t).negate().normalize(),Uu.copy(e).addScaledVector(xo,-e.dot(xo)).normalize(),Bp.crossVectors(xo,Uu),n.setFromRotationMatrix(j1.makeBasis(Bp,xo,Uu))}var ku=class{constructor(t,e){this.one=t,this.J=e,this.luck=_o(t.seed+77)()*40,this.group=new sn,this.bones=e.at.map((s,r)=>{let a=new Yr;return a.name=Object.keys(K)[r],a.position.set(...s),this.group.add(a),a}),this.rest=e.at.map(s=>new z(...s));let i=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[K.armL,K.foreL,K.handL,1],[K.armR,K.foreR,K.handR,-1],[K.legL,K.shinL,K.footL,1],[K.legR,K.shinR,K.footR,-1]].map(([s,r,a,o],l)=>{let[c,h]=[i(s,r),i(r,a)],u=new z(0,0,1);return{a:s,b:r,c:a,side:o,isArm:l<2,u:c.length()*(l<2?1:1.012),l:h.length()*(l<2?1:1.012),uq:ss(new Ye,c,u).invert(),lq:ss(new Ye,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(la),this.one1=new Float32Array(la),this.still=new Float32Array(la),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?Ls(this.lampK):0,Ls(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*ue(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(a=>a.name==="lift"||a.name==="wave")){let{one:a}=this,o=a.stick||a.cup;this.raises=this.lampK>.3||o?-a.lampHand:-1,this.waves=this.lampK>.3?o?-a.lampHand:a.lampHand:o?1:-1}let{now:e,one1:i,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,zu.stand(s,this,r),e.set(s);for(let a of[this.layers,this.above]){for(let o of a){o.w=ue(o.w+(t/o.seconds||0)*(o.leaves?-1:1)),o.k+=(o.goal-o.k)*(1-Math.exp(-t*14));let l=Ls(o.w)*o.k;if(l<5e-4||o.name==="stand"&&a===this.layers&&!o.under){if(o.name==="stand"&&a===this.layers)for(let h=0;h<la;h++)e[h]=mt(e[h],s[h],Ls(o.w));continue}let c=a===this.above;i.set(c?e:s),zu[o.name](i,this,r);for(let h=0;h<la;h++)e[h]=mt(e[h],i[h],l*(c?K1[h]:1))}for(let o=a.length-1;o>=0;o--)a[o].leaves&&a[o].w<=0&&a.splice(o,1);if(a===this.layers){let o=a.findLastIndex(l=>l.w>=1);o>0&&a.splice(0,o)}}}solve(t){let{J:e,bones:i,now:s,rest:r,one:a}=this,o=e.hip,l=(m,d,y)=>{i[m].position.copy(d),i[m].quaternion.copy(y)},c=(m,d)=>Ze.copy(r[m]).sub(r[d]).applyQuaternion(i[d].quaternion).add(i[d].position),h=s[at.tip],u=this.tipQ??=new Ye;if(Fn(u,0,0,h*-Math.PI*.5),Fn(rs,s[at.pp],s[at.py],s[at.pr]).premultiply(u),pe.set(s[at.hx]*o,r[K.pelvis].y+s[at.hy]*o,s[at.hz]*o),h<.01){let m=1/0;for(let d of[this.limbs[2],this.limbs[3]]){this.ankle(d,Rn);let[y,S]=[Rn.x-(pe.x+r[d.a].x),Rn.z-pe.z],b=Rn.y+Math.sqrt(Math.max(.01,((d.u+d.l)*.994)**2-y*y-S*S));m=m===1/0?b:-.008*Math.log(Math.exp(-m/.008)+Math.exp(-b/.008))}pe.y=Math.min(pe.y,m+r[K.pelvis].y-r[K.legL].y)}pe.y=mt(pe.y,.15*e.k*a.wide+.02,h),pe.x-=h*.3*e.k,l(K.pelvis,pe,rs);let p=s[at.breath];Fn(Gn,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),i[K.spine].quaternion.copy(rs).multiply(Gn),i[K.spine].position.copy(c(K.spine,K.pelvis)),Fn(Gn,s[at.sp]*.55-p*.011,s[at.sy]*.6,s[at.sr]*.5),i[K.chest].quaternion.copy(i[K.spine].quaternion).multiply(Gn),i[K.chest].position.copy(c(K.chest,K.spine)),i[K.chest].scale.set(1+p*.006,1,1+p*.012);let f=s[at.py]+s[at.sy],[g,M]=[s[at.np],s[at.ny]];this.eye.w>.001&&(M=mt(M,ue(this.eye.yaw-f,-1.25,1.25),this.eye.w),g=mt(g,ue(this.eye.pitch,-.85,.8),this.eye.w)),Fn(Gn,g,f+M,s[at.nr]+s[at.sr]*.3).premultiply(u),vo.copy(i[K.chest].quaternion).slerp(Gn,.5),l(K.neck,c(K.neck,K.chest),vo),l(K.head,c(K.head,K.neck),Gn),Fn(this.yawQ??=new Ye,0,f,0).premultiply(u);for(let m of this.limbs){let{side:d}=m;if(m.isArm){let y=d>0?at.Lx:at.Rx;pe.set(s[y]*d,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let S=xt(-.4,.8,s[y+1]);c(m.a,K.chest),Ze.y+=S*.035*e.k+p*.0022,Ze.addScaledVector(Rn.set(d,0,0).applyQuaternion(i[K.chest].quaternion),-S*.022*e.k);let b=d>0?this.goalL:this.goalR;b&&b.w>.001&&pe.lerp(Rn.copy(b.at).sub(Ze),b.w),Rn.set(-d*.42-d*s[y+3],.3+1.4*ue(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(m,Ze,pe,Rn),Gn.copy(i[m.b].quaternion),i[m.c].quaternion.copy(Gn).multiply(Fn(vo,-s[y+5],-d*s[y+4],0))}else{let y=d>0?at.fLx:at.fRx;this.ankle(m,pe),Fn(Gn,s[y+3],s[y+4]*d,0),c(m.a,K.pelvis),h>0&&(rr.set(r[m.c].x+.01*d,-o*(d<0?.56:.66),o*(.14+s[y+2])).applyQuaternion(u).add(Ze),d<0&&(rr.y=Math.max(rr.y,.05)),pe.lerp(rr,h),Gn.slerp(Fn(vo,.5,0,0).premultiply(u),h)),pe.sub(Ze),Rn.set(d*(.12+s[y+4]*.6),.25,1).applyQuaternion(Fn(vo,0,s[at.py]*.5,0)).normalize(),h>0&&Rn.lerp(rr.set(0,.3,1).applyQuaternion(u),h),this.bend(m,Ze,pe,Rn),i[m.c].quaternion.copy(Gn)}}this.cloth(t)}ankle({side:t,c:e},i){let{now:s,J:r,rest:a}=this,o=t>0?at.fLx:at.fRx,l=s[o+3],c=l>0?.095*r.k:-.05*r.k,{x:h,y:u,z:p}=a[e],[f,g]=[Math.sin(l),Math.cos(l)];return i.set(h+s[o]*r.hip*t,s[o+1]*r.hip+u*g+c*f,s[o+2]*r.hip+p+c-c*g+u*f)}bend(t,e,i,s){let{bones:r}=this,{u:a,l:o}=t,l=ue(i.length(),Math.abs(a-o)+.02,(a+o)*.9985),c=rr.copy(i).normalize(),h=s.addScaledVector(c,-s.dot(c)).normalize(),u=(a*a-o*o+l*l)/(2*l),p=Math.sqrt(Math.max(0,a*a-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let f=r[t.b].position.copy(e).addScaledVector(c,u).addScaledVector(h,p),g=r[t.c].position.copy(e).addScaledVector(c,l),M=new z().subVectors(f,e),m=new z().subVectors(g,f);ss(r[t.a].quaternion,M,h).multiply(t.uq),ss(r[t.b].quaternion,m,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:i,rest:s,J:r,one:a}=this,o=(P,L)=>(Ze.copy(e[L].position).sub(e[P].position).applyQuaternion(rs.copy(this.tipQ).invert()),Math.atan2(Ze.z,-Ze.y)),[l,c,h,u]=[o(K.legL,K.shinL),o(K.legR,K.shinR),o(K.shinL,K.footL),o(K.shinR,K.footR)],p=(P,L,F=130,k=15)=>{let U=`v${P}`;if(!(t>0)||t>.2){i[P]=L,i[U]=0;return}let B=Math.ceil(t/.012);for(let H=0;H<B;H++)i[U]+=((L-i[P])*F-i[U]*k)*(t/B),i[P]+=i[U]*(t/B)},f=Math.max(l,c),g=xt(.8,1.3,f);p("f",Math.max(0,f)*mt(.9,.98,g)),p("f2",mt(ue(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let M=Math.min(l,c);p("b",mt(Math.min(0,M)*.85,.2,g)),p("b2",mt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let m=.012*ne(this.time,1.7,this.luck),d=(P,L,F,k=0)=>{let U=P===K.skirtF2||P===K.skirtB2?Ze.copy(s[P]).sub(s[L]).applyQuaternion(e[L].quaternion).add(e[L].position):Ze.copy(s[P]).sub(s[K.pelvis]).applyQuaternion(e[K.pelvis].quaternion).add(e[K.pelvis].position);e[P].position.copy(U),Fn(e[P].quaternion,-F,this.now[at.py]*.7,k).premultiply(this.tipQ)};d(K.skirtF,K.pelvis,i.f+m),d(K.skirtB,K.pelvis,i.b-m);let y=(l+c)/2;d(K.skirtL,K.pelvis,mt(l*.42+y*.1,f*.9,g),this.now[at.pr]*.5+g*.05),d(K.skirtR,K.pelvis,mt(c*.42+y*.1,f*.9,g),this.now[at.pr]*.5-g*.05),d(K.skirtF2,K.skirtF,i.f2+m*2),d(K.skirtB2,K.skirtB,i.b2-m*2);let S=this.group.matrixWorld,b=ty.copy(S).invert(),R=(P,L,F,k,U)=>{let B=pe.copy(L).applyMatrix4(S),H=this.swing[P];(!H||!(t>0)||t>.2||H.at.distanceTo(B)>F*4+.5)&&(H=this.swing[P]={at:B.clone().setY(B.y-F),v:new z});let Q=Math.max(1,Math.ceil(t/.01)),$=t/Q;for(let V=0;V<Q&&$>0;V++)H.v.y-=9.8*$,H.v.x+=U*ne(this.time,1.3,this.luck)*$,H.v.z+=U*ne(this.time,.9,this.luck+1)*$,H.v.multiplyScalar(Math.exp(-k*$)),Rn.copy(H.at).addScaledVector(H.v,$).sub(B).setLength(F).add(B),H.v.subVectors(Rn,H.at).divideScalar($),H.at.copy(Rn);return rr.copy(H.at).applyMatrix4(b).sub(L)},w=(P,L)=>{let F=P>0?K.handL:K.handR;return L.set(-P*.014,-.075*r.k,.018).applyQuaternion(e[F].quaternion).add(e[F].position)};this.palm=w;let v=w(-a.lampHand,e[K.lamp].position),E=R("lamp",v,.34,3.4,.1);if(Fn(rs,0,this.now[at.py]+this.now[at.sy],0),Rn.set(0,0,1).applyQuaternion(rs),ss(e[K.lamp].quaternion,E,Rn),a.scarf){let P=e[K.tail];P.position.copy(Ze.copy(s[K.tail]).sub(s[K.chest]).applyQuaternion(e[K.chest].quaternion).add(e[K.chest].position));let L=new z(0,0,1).applyQuaternion(e[K.chest].quaternion),F=($,V)=>{let Y=$.dot(L);return Y<V&&$.addScaledVector(L,V-Y),$},k=s[K.tail].distanceTo(s[K.tail2]),U=F(R("tail",P.position,k,3,.7).clone(),.03*r.k+a.belly*.03),B=s[K.tail2].clone().sub(s[K.tail]);ss(P.quaternion,U,L).multiply(ss(Gn,B,zp).invert());let H=e[K.tail2];H.position.copy(Ze.copy(B).applyQuaternion(P.quaternion).add(P.position));let Q=F(R("tail2",H.position,k,3,1.2).clone(),-.01);ss(H.quaternion,Q,L).multiply(ss(Gn,B.setX(0).setZ(0),zp).invert())}if(a.cup||a.stick){let P=e[K.tool];w(-1,P.position);let L=[...this.layers,...this.above].reduce((F,k)=>["write","carry","sleep"].includes(k.name)?Math.max(F,Ls(k.w)*k.k):F,this.holdR);if(P.scale.setScalar(Math.max(1e-4,1-xt(.2,.6,L))),a.cup)P.position.add(Ze.set(.03,.03,.02).applyQuaternion(this.yawQ)),Fn(P.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let F=r.hip*.93,k=this.layers.find(H=>H.name==="walk")?.w??0,U=Math.sin(ke*(this.phase-.1))*.17*Ls(k)+.05;Fn(P.quaternion,U,this.now[at.py]*.5,.05);let B=P.position.y-Math.cos(U)*F;(B<0||k<.5)&&(P.position.y-=B)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},ty=new Zt,zp=new z(0,0,1);function Hu(n={}){if(n.who==="plumb")return ey(n);let{detail:t=1,pointLight:e=!1}=n,i=Y1(n),{clay:s,J:r}=Z1(i,t),a=new ku(i,r),{group:o,bones:l}=a;o.name=n.who??"somebody";let c=s.slots.length,h=new Ue,u=new Float32Array(c*3),p=new Float32Array(c*2),f=Hp.map(V=>new qt(i.colors[V]));for(let V=0;V<c;V++){let Y=f[s.slots[V]],et=s.shades[V];u.set([Y.r*et,Y.g*et,Y.b*et],V*3),p.set([s.slots[V]===ct.glass?1:0,s.warms[V]],V*2)}h.setAttribute("position",new $t(s.points,3)),h.setAttribute("normal",new $t(s.normals,3)),h.setAttribute("color",new dn(u,3)),h.setAttribute("wear",new dn(p,2)),h.setAttribute("skinIndex",new za(s.bones,4)),h.setAttribute("skinWeight",new $t(s.weights,4));let g=s.index.findIndex(V=>V>=s.lampFrom);h.setIndex(s.index);let M=n.material??Vp(new ns({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),m=new Ga(h,M);m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;let d=l.map(V=>new Zt().makeTranslation(V.position.clone().negate()));d[K.lamp].identity(),d[K.tool].identity(),o.add(m),m.bind(new Wa(l,d),new Zt);let y=new Wr(new Zs({map:Gp(),color:ca,blending:kn,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,l[K.lamp].add(y),y.position.y=-.17;let S=e?new jr(ca,0,9,1.7):void 0;S&&(M.userData.dress&&(M.userData.dress.lampSelf.value=.3),l[K.lamp].add(S),S.position.y=-.17);let b={left:new sn,right:new sn,both:new sn};o.add(b.left,b.right,b.both);let R={},w=!1,v=0,E,P,L,F,k=new z(1/0),U=0,B=_o(i.seed)()*90,H=(V,Y)=>V.head?V.head(Y):V.userData?.person?V.userData.person.head(Y):V.isObject3D?V.getWorldPosition(Y):Y.copy(V),Q={get light(){return v},set light(V){v=V,V>0&&(w=!0)},get visible(){return w},set visible(V){w=V,V||(v=0)},color:M.userData.dress?.lampColor.value??ca.clone(),pointLight:S,position:(V=new z)=>l[K.lamp].localToWorld(V.set(0,-.17,0))},$={who:n.who,group:o,mesh:m,material:M,lantern:Q,rig:a,height:i.height,colors:i.colors,speed:void 0,pose(V,Y=1,{seconds:et=.55,seat:pt}={}){if(!zu[V])throw new Error(`No pose is called ${V}`);pt!==void 0&&(a.seat=pt);let _t=a.layers.at(-1);return _t.name===V?_t.goal=Y:(V==="walk"&&(a.phase=.86),a.layers.push({name:V,w:0,k:Y,goal:Y,seconds:et})),$},over(V,Y=1,{seconds:et=.5}={}){for(let _t of a.above)_t.leaves=_t.name!==V;if(!V)return $;let pt=a.above.find(_t=>_t.name===V);return pt?Object.assign(pt,{goal:Y,seconds:et}):a.above.push({name:V,w:0,k:Y,goal:Y,seconds:et}),$},lookAt(V){return P=V??void 0,$},reachFor(V){return L=V??void 0,$},go(V,Y,et=1.1*Math.sqrt(r.hip/.86)){return F?.done(!1),new Promise(pt=>{F={x:V,z:Y,speed:et,v:0,done:pt},$.pose("walk")})},hold(V,Y="right"){let et=R[Y];return et&&b[Y].remove(et),R[Y]=V??void 0,V&&b[Y].add(V),et},hand(V,Y=new z){return o.localToWorld(a.palm(V==="left"?1:-1,Y))},head(V=new z){return l[K.head].localToWorld(V.set(0,r.skull*.75,0))},update(V){if(F){let[nt,gt]=[F.x-o.position.x,F.z-o.position.z],St=Math.hypot(nt,gt);F.v+=ue(Math.min(F.speed,.25+St*1.6)-F.v,-V*2.4,V*2.4);let Nt=Math.min(St,F.v*V);if(St>.02){let Xt=(Math.atan2(nt,gt)-o.rotation.y+Math.PI*3)%ke-Math.PI;o.rotation.y+=Xt*(1-Math.exp(-V*6)),o.position.x+=nt/St*Nt,o.position.z+=gt/St*Nt}else{let{done:bt}=F;F=void 0,$.pose("stand",1,{seconds:.45}),bt(!0)}}o.updateMatrixWorld();let Y=Ze.setFromMatrixPosition(o.matrixWorld);if(V>0&&k.x!==1/0){let nt=Math.hypot(Y.x-k.x,Y.z-k.z)/V/o.scale.x;U=nt<12?mt(U,nt,1-Math.exp(-V*9)):U}k.copy(Y),a.pace=$.speed??(U>.04?U:1.1*Math.sqrt(r.hip/.86)),a.lampK+=((w?1:0)-a.lampK)*(1-Math.exp(-V*7));for(let[nt,gt]of[["holdL",R.left||R.both],["holdR",R.right||R.both],["holdBoth",R.both]])a[nt]+=((gt?1:0)-a[nt])*(1-Math.exp(-V*8));if(a.eye.w+=((P?1:0)-a.eye.w)*(1-Math.exp(-V*5)),P){H(P,pe),o.worldToLocal(pe).sub(l[K.head].position),pe.y-=r.skull;let nt=1-Math.exp(-V*7);a.eye.yaw+=(Math.atan2(pe.x,pe.z)-a.eye.yaw)*nt,a.eye.pitch+=(-Math.atan2(pe.y,Math.hypot(pe.x,pe.z))-a.eye.pitch)*nt}let et=[...a.layers,...a.above].find(nt=>["reach","lift","wave"].includes(nt.name)&&!nt.leaves),pt=!et||et.name==="reach"?a.giving:et.name==="lift"?a.raises:a.waves;for(let[nt,gt]of[["goalL",1],["goalR",-1]]){let St=a[nt]??={at:new z,w:0};St.w+=((L&&et&&gt===pt?et.w*et.k:0)-St.w)*(1-Math.exp(-V*9)),L&&gt===pt&&(H(L,pe),o.worldToLocal(pe),pe.y+=.05,St.w<.05?St.at.copy(pe):St.at.lerp(pe,1-Math.exp(-V*12)))}a.update(V),b.left.position.copy(a.palm(1,Ze)),b.right.position.copy(a.palm(-1,Ze)),b.both.position.copy(b.left.position).add(b.right.position).multiplyScalar(.5),Fn(rs,0,a.now[at.py]+a.now[at.sy],0);for(let nt of Object.values(b))nt.quaternion.copy(rs);E!==w&&(E=w,h.setDrawRange(0,w?1/0:g));let _t=a.time*1+B,Ht=v*(1+.035*Math.sin(_t*11.3)*Math.sin(_t*7.1)+.03*Math.sin(_t*3.7));M.userData.dress&&(M.userData.dress.lampLight.value=Ht,l[K.lamp].updateWorldMatrix(!1,!1),Q.position(M.userData.dress.lampAt.value)),y.visible=Ht>.004,y.material.opacity=Math.min(1,Ht)*.6,S&&(S.intensity=Ht*1.5)},dispose(){h.dispose(),n.material||M.dispose(),y.material.dispose(),o.removeFromParent()}};return o.userData.person=$,$.update(0),$}function ey({height:n=.34,seed:t=3,pointLight:e=!1}={}){let i=new sn;i.name="plumb";let s=new sn;i.add(s);let r=n/.34,a=(B,H,Q)=>{let $=Mi(B);return new Ja(Array.from({length:Q+1},(V,Y)=>{let[et,pt]=$(Y/Q);return new At(Math.max(0,pt)*r,et*r)}),H)},o=new ns({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};o.onBeforeCompile=B=>{B.uniforms.uFire=l,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=Vp(new ns({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new he(a([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),o)),s.add(new he(a([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new he(a([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let h=new he(new Ka(.0125*r,.0032*r,8,20),c);h.position.y=.136*r,s.add(h);for(let B of s.children)B.castShadow=!0;let u=new Wr(new Zs({map:Gp(),color:ca,blending:kn,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let p=new he(new Za(.0011*r,.0017*r,.34*r,5,8,!0),new Xr({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:kn,vertexColors:!0})),f=p.geometry.attributes.position;p.geometry.setAttribute("color",new $t(Array.from({length:f.count},(B,H)=>{let Q=ue(.5-f.getY(H)/(.34*r))**1.6;return[Q,Q,Q]}).flat(),3)),p.position.y=.318*r,s.add(p);let g=e?new jr(ca,2,8,1.7):void 0;g&&s.add(g);let M=1,[m,d]=["stand",1],y,S,b=t*3.7,R,w=new z(1/0),[v,E,P,L]=Wp(4),F=new sn;s.add(F);let k=1.25,U={who:"plumb",group:i,mesh:s,height:n,lantern:{get light(){return M},set light(B){M=B},visible:!0,pointLight:g,position:(B=new z)=>s.getWorldPosition(B)},speed:void 0,pose(B,H=1){return m=B,d=H,U},over(B,H=1){return B&&U.pose(B,H),U},lookAt(B){return y=B??void 0,U},reachFor(B){return S=B??void 0,U},go(B,H,Q=1.2){return new Promise($=>{R={x:B,z:H,v:Q,done:$}})},hold(B){let H=F.children[0];return F.clear(),B&&F.add(B),H},hand:(B,H=new z)=>s.localToWorld(H.set(0,-.2*r,0)),head:(B=new z)=>s.getWorldPosition(B),update(B){b+=B;let H=b;if(R){let[pt,_t]=[R.x-i.position.x,R.z-i.position.z],Ht=Math.hypot(pt,_t),nt=Math.min(Ht,Math.min(R.v,Ht*2+.05)*B);if(Ht>.01)i.position.x+=pt/Ht*nt,i.position.z+=_t/Ht*nt;else{let{done:gt}=R;R=void 0,gt(!0)}}i.updateMatrixWorld(),Ze.setFromMatrixPosition(i.matrixWorld),B>0&&w.x!==1/0&&v.lerp(pe.subVectors(Ze,w).divideScalar(B).clampLength(0,6),1-Math.exp(-B*6)),w.copy(Ze),P.set(.05*ne(H,.7),k+.05*ne(H,1.3)+.02*ne(H,2.9),.05*ne(H,.9,1));let[Q,$,V]=[.05*ne(H,1.1),.05*ne(H,.8,2),1];(m==="sleep"||m==="sit")&&(P.y=mt(k,m==="sleep"?.3:.75,d)+.02*ne(H,.8),V=m==="sleep"?.35+.08*ne(H,.9):1),m==="bow"&&(Q=.75*d),m==="wave"&&($=.45*d*ne(H,7)),m==="look"&&(Q=-.35*d),m==="lift"&&(P.y+=.5*d),m==="reach"&&(P.z+=.35*d),m==="sing"&&(P.y+=.08*ne(H,1.57),V=1+.25*ne(H,1.57)),m==="write"&&(P.x+=d*(.16*ne(H,.8)+.02*ne(H,9)),P.z+=.2+.03*ne(H,7.3),P.y-=.12,$=.12*ne(H,9)),S&&P.lerp(i.worldToLocal(kp(S,L)).setY(L.y+.2*r),d),y&&(i.worldToLocal(kp(y,L)).sub(P).normalize(),Q+=.22*L.z,$-=.22*L.x),pe.copy(v).applyQuaternion(i.getWorldQuaternion(rs).invert()),Q+=ue(pe.z*.2,-.6,.6),$-=ue(pe.x*.2,-.6,.6);let Y=B>0?1-Math.exp(-B*5):1;s.position.lerp(P,Y),E.x+=(Q-E.x)*(B>0?1-Math.exp(-B*7):1),E.z+=($-E.z)*(B>0?1-Math.exp(-B*7):1),s.rotation.set(E.x,H*.25,E.z);let et=M*V*(1+.03*ne(H,9));l.value=et,u.material.opacity=ue(et)*.55,p.material.opacity=.7*ue(et),g&&(g.intensity=2.2*et)},dispose(){s.traverse(B=>{B.geometry?.dispose(),B.material?.dispose?.()}),i.removeFromParent()}};return i.userData.person=U,U.update(0),U}var kp=(n,t)=>n.head?n.head(t):n.userData?.person?n.userData.person.head(t):n.isObject3D?n.getWorldPosition(t):t.copy(n);var Ou=4;var pw=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Ou-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Ou*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Ou.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var Ne=matchMedia("(prefers-reduced-motion: reduce)").matches,Qn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),He=(n,t,e)=>n+(t-n)*e,ti=n=>(n=Qn(n))*n*(3-2*n),Wn=n=>(n=Qn(n))*n*n*(n*(n*6-15)+10);var qp=(n,t=1.5)=>1+(t+1)*(Qn(n)-1)**3+t*(Qn(n)-1)**2,Ps=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Vu=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function ny(){Vu>=3||(location.replace(`#gently-${Vu+1}`),location.reload())}function Xp({step:n=()=>{},draw:t=()=>{},resize:e=()=>{},highest:i=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,i)*.6**Vu),a=[],o=!1,l,c=[],h=0,u,p={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){p.idle=0},during(d,y=()=>{}){return new Promise(S=>a.push({t:0,seconds:d,fn:y,done:S}))},wait:d=>p.during(d),until(d,y=1/0){return new Promise(S=>a.push({t:0,seconds:y,test:d,done:S}))},async run(d,y=1/30){for(let S=0;S<d;S+=y){g(y);for(let b=0;b<4;b++)await null}t(y)},sharpen(d=2){o=!0,r=d,f()},start(){f(),addEventListener("resize",f),addEventListener("webglcontextlost",ny,{capture:!0});for(let d of["pointerdown","pointermove","keydown","wheel"])addEventListener(d,y=>(d!=="pointermove"||y.buttons||y.pointerType==="mouse")&&p.touched(),{capture:!0,passive:!0});requestAnimationFrame(m)}};function f(){p.W=innerWidth,p.H=innerHeight,p.isTall=innerWidth<innerHeight*.95,p.ratio=r,e({W:p.W,H:p.H,ratio:r})}function g(d){p.time+=d,p.idle+=d;let y=a;a=[];for(let S of y){if(S.t+=d,S.test){let b=!!S.test();b||S.t>=S.seconds?S.done(b):a.push(S);continue}S.fn(S.seconds>0?Qn(S.t/S.seconds):1,S.t),S.t>=S.seconds?S.done():a.push(S)}n(d,p.time)}function M(d){if(o||d>.4||(h+=d,c.push(d)<30&&(c.length<9||h<.8)))return;let y=c.sort((S,b)=>S-b)[c.length>>1];c=[],h=0,u&&y>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,o=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):y>.026&&r>s?(u={ratio:r,usual:y},r=Math.max(s,r*Qn(Math.sqrt(.018/y),.5,.85)),f()):u=void 0}function m(d){let y=l===void 0?0:(d-l)/1e3;l=d,y>0&&M(y),g(Math.min(.05,y)),t(Math.min(.05,y)),requestAnimationFrame(m)}return p}var Yp=[62,69,71,66],Wu=[67,69,64,62];var iy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},as=n=>440*2**((n-69)/12),It,Fc,bo,So,ha,Mo=!1,Zp=[],bi={chord:"alone",loud:0,open:500},Gu=new Map,Ve=(n,t)=>{let e=new GainNode(It,{gain:n});return t&&e.connect(t),e};function sy(n){let t=Float32Array.from({length:4097},(i,s)=>{let r=(s/2048-1)*2,a=Math.abs(r);return a<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((a-.7)/.27))}),e=new WaveShaperNode(It,{curve:t});return e.connect(n),Ve(.5,e)}function ry(){It=new AudioContext({latencyHint:"interactive"});let n=new DynamicsCompressorNode(It,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});n.connect(sy(It.destination)),Fc=Ve(Mo?0:.85,n),bo=Ve(1,Fc);let t=Math.floor(It.sampleRate*4.6),e=It.createBuffer(2,t,It.sampleRate);ha=It.createBuffer(1,It.sampleRate*3,It.sampleRate);let i=ha.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;for(let r of[0,1]){let a=e.getChannelData(r),o=0;for(let l=0;l<t;l++){let c=l/It.sampleRate;c<.018||(o+=(Math.random()*2-1-o)*(.12+.55*Math.exp(-c*1.5)),a[l]=o*Math.exp(-c*1.35)*(1-l/t))}}let s=new ConvolverNode(It,{buffer:e});So=Ve(1,s),s.connect(Ve(.9,Fc));for(let r=0;r<7;r++){let a=Ve(0,bo);a.connect(Ve(.6,So));let o=new BiquadFilterNode(It,{type:"lowpass",frequency:500,Q:.3});o.connect(a);let l=[-6,5].map((c,h)=>{let u=new OscillatorNode(It,{type:h?"triangle":"sawtooth",frequency:110,detune:c});return u.connect(Ve(h?.9:.42,o)),u.start(),u});Zp.push({loud:a,filter:o,tones:l})}Uc(.05)}function Uc(n){if(!It)return;let t=Array.isArray(bi.chord)?bi.chord:iy[bi.chord];Zp.forEach((e,i)=>{let s=t[i];if(e.loud.gain.setTargetAtTime(s===void 0?0:bi.loud*.055/(1+i*.28),It.currentTime,n),e.filter.frequency.setTargetAtTime(bi.open,It.currentTime,n),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(as(s),It.currentTime,.35)})}function ay(n,t){let e=`${n}:${t}`;if(Gu.has(e))return Gu.get(e);let i=It.sampleRate,s=Math.round(i/as(n)),r=It.createBuffer(1,i*3,i),a=r.getChannelData(0),o=0;for(let l=0;l<s;l++)a[l]=o+=(Math.random()*2-1-o)*(1-t);for(let l=s;l<a.length;l++)a[l]=(a[l-s]*.5+a[l-s+1>=0?l-s+1:0]*.5)*.9965;return Gu.set(e,r),r}var $p={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},oy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},ly={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function yo(n,t,e,i){let s=Ve(t),r=new StereoPannerNode(It,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(bo),r.connect(Ve(i,So)),s}var Pt={wake(){It||ry(),It.state!=="running"&&!document.hidden&&It.resume()},get isAwake(){return!!It&&It.state==="running"},get inside(){return It?{audio:It,dry:bo,hall:So,noise:ha,gain:Ve}:void 0},toggle(){return Mo=!Mo,Fc?.gain.setTargetAtTime(Mo?0:.85,It.currentTime,.08),!Mo},mood(n,{loud:t=.5,open:e=700,seconds:i=1.6}={}){bi={chord:n,loud:t,open:e},Uc(i)},hush(n=.25){bi={...bi,loud:0},Uc(n)},rest(){bi={...bi,loud:bi.loud*.35},Uc(2.5)},note(n,t,{loud:e=.3,pan:i=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!It||It.state!=="running")return;let l=It.currentTime+s;if(n in $p){let{partials:c,attack:h}=$p[n],u=yo(l,e,i,a);for(let[p,f,g]of c){let M=as(t)*p;if(M>15e3)continue;let m=new OscillatorNode(It,{frequency:M}),d=Ve(0,u),y=g*Math.min(1.4,(440/as(t))**.35);d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(f,l+h),d.gain.exponentialRampToValueAtTime(1e-4,l+h+y),m.connect(d),m.start(l),m.stop(l+h+y+.05)}}else if(n==="pluck"||n==="paper"){let c=yo(l,e*1.5,i,a),h=new AudioBufferSourceNode(It,{buffer:ay(t,n==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=n==="voice",{waves:h,cut:u,attack:p,shake:f,air:g}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:oy[n],M=yo(l,e*(c?1.4:1),i,a),m=Ve(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+p),m.gain.setValueAtTime(1,l+Math.max(p,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(p,r-.1),.18);let d=new BiquadFilterNode(It,{type:"lowpass",frequency:u,Q:.4});if(c)for(let[S,b,R]of ly[o])d.connect(new BiquadFilterNode(It,{type:"bandpass",frequency:S,Q:R})).connect(Ve(b,m));else d.connect(m);m.connect(M);let y=l+r+1.4;for(let[S,b,R]of h){let w=new OscillatorNode(It,{type:S,frequency:as(t)*b});if(w.connect(Ve(R,d)),f){let v=new OscillatorNode(It,{frequency:f}),E=Ve(0,w.detune);E.gain.setValueAtTime(0,l),E.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),v.connect(E),v.start(l),v.stop(y)}w.start(l),w.stop(y)}if(g){let S=new AudioBufferSourceNode(It,{buffer:ha,loop:!0});S.connect(new BiquadFilterNode(It,{type:"bandpass",frequency:as(t)*2,Q:4})).connect(Ve(g,m)),S.start(l),S.stop(y)}}},theme(n,{beat:t=.62,loud:e=.34,answer:i=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let l=i?[...Yp,...Wu]:Yp,c=l.map((h,u)=>u*t+(u>=4?t*.5:0));return l.forEach((h,u)=>Pt.note(n,h+s,{loud:e,pan:a,wet:o,late:r+c[u],long:u%4===3?t*2.2:t*1.05})),r+c.at(-1)+t*2.5},air({from:n=800,to:t=n,seconds:e=.5,loud:i=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:l="bandpass",wet:c=.35}={}){if(!It||It.state!=="running")return;let h=It.currentTime+r,u=Ve(0,yo(h,1,s,c));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(i,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+e);let p=new BiquadFilterNode(It,{type:l,frequency:n,Q:a});p.frequency.setValueAtTime(n,h),p.frequency.exponentialRampToValueAtTime(t,h+o+e);let f=new AudioBufferSourceNode(It,{buffer:ha,loop:!0});f.connect(p).connect(u),f.start(h,Math.random()*2),f.stop(h+o+e+.1)},thump({note:n=38,loud:t=.8,seconds:e=1.4,late:i=0}={}){if(!It||It.state!=="running")return;let s=It.currentTime+i,r=Ve(0,yo(s,Ne?t*.5:t,0,.3)),a=new OscillatorNode(It,{frequency:as(n)*2.4});a.frequency.setValueAtTime(as(n)*2.4,s),a.frequency.exponentialRampToValueAtTime(as(n),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(r),a.start(s),a.stop(s+e)},bed({frequency:n=500,loud:t=0,q:e=.5,type:i="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:n,loud:t,pan:a},l,c=()=>{if(l||!It)return;let h=new StereoPannerNode(It,{pan:a});h.connect(bo),h.connect(Ve(r,So));let u=Ve(0,h),p=new BiquadFilterNode(It,{type:i,frequency:n,Q:e}),f=new AudioBufferSourceNode(It,{buffer:ha,loop:!0});if(f.connect(p).connect(u),f.start(0,Math.random()*2),s){let g=new OscillatorNode(It,{frequency:s}),M=Ve(1,h);u.disconnect(),u.connect(M),g.connect(Ve(.45,M.gain)),g.start()}l={level:u,filter:p,side:h}};return{set(h,u=.15){o={...o,...h},c(),l&&(l.level.gain.setTargetAtTime(o.loud,It.currentTime,u),l.filter.frequency.setTargetAtTime(o.frequency,It.currentTime,u),l.side.pan.setTargetAtTime(o.pan,It.currentTime,u))}}}};for(let n of["pointerdown","pointerup","keydown"])addEventListener(n,()=>Pt.wake(),{capture:!0});document.addEventListener("visibilitychange",()=>It&&void(document.hidden?It.suspend():It.resume()));var ua=Object.assign(document.createElement("div"),{id:"together-night"}),Oc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(ua,Oc);var ki=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),qu=document.querySelector("#together-wait");function Jp(){let n=qu;qu=null,n&&(n.style.opacity=0,setTimeout(()=>n.remove(),500))}var os={...ki(),light:0,turn:0};function ls(n){os={...os,...n},Oc.style.transform=`translate(${os.x}px, ${os.y}px) rotate(${os.turn}rad) scale(${Math.max(1e-4,os.size/86)})`,Oc.style.opacity=os.light,Oc.style.visibility=os.light>.003?"visible":"hidden",qu&&os.light>.97&&Jp()}ls({});var Kp=(n,t,e,i)=>{let s=Math.sin(e*Math.PI)*i;return{x:He(n.x,t.x,e)+s*(t.y-n.y)*.35,y:He(n.y,t.y,e)-s*Math.abs(t.x-n.x)*.35,size:n.size*(t.size/n.size)**e}};async function jp(n,{to:t=ki,hold:e=1,seconds:i=1.7,bend:s=.6,stays:r=!1}={}){let a=()=>typeof t=="function"?t():t;await n.during(.5,o=>ls({...ki(),light:o,turn:0,size:ki().size*He(.86,1,Wn(o))})),await n.during(e,o=>ls({...ki(),light:1,size:ki().size*(1+Math.sin(o*Math.PI)*(Ne?0:.05))})),await n.during(Ne?.9:i,o=>{let l=Wn(o);ls({...Kp(ki(),a(),Ne?o<.5?0:1:l,s),light:Ne?Math.abs(o*2-1):1,turn:Ne?0:l*Math.PI*.5}),ua.style.opacity=1-Wn(Qn((o-.25)/.75))}),ua.style.opacity=0,r||await n.during(.5,o=>ls({...a(),light:1-o}))}async function Qp(n,{from:t=ki,seconds:e=2.2,bend:i=-.5}={}){let s=typeof t=="function"?t():t;await n.during(.6,r=>ls({...s,light:Wn(r),turn:0})),await n.during(Ne?1:e,r=>{let a=Wn(r);ls({...Kp(s,ki(),Ne?r<.5?0:1:a,i),light:Ne?Math.abs(r*2-1):1,turn:Ne?0:a*Math.PI*.5}),ua.style.opacity=Wn(Qn(r/.8))}),ls({...ki(),light:1,turn:0}),ua.style.opacity=1}function Xu(){Jp(),ua.style.opacity=0,ls({light:0})}var t0={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},ar=(n,t,e={})=>Object.assign(document.createElement(n),{id:t,...e});function e0(n,t,e,i=()=>{}){let s=ar("p","together-line");s.setAttribute("aria-live","polite");let r=ar("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={...t0.en,...e.en},l,c=0,h=!0,u=()=>{r.setAttribute("aria-label",h?o.soundOff:o.soundOn),r.setAttribute("aria-pressed",String(h))};r.onclick=()=>{t.wake(),h=t.toggle(),u()};function p(g){let[M]=g.map(m=>m.slice(0,2).toLowerCase()).filter(m=>e[m]);a=M??"en",o={...t0[a],...e[a]},document.documentElement.lang=a,document.title=o.title??"",l&&(s.textContent=typeof o[l]=="function"?o[l](f.fill):o[l]),u(),i(a,o)}let f={fill:{},get language(){return a},of:g=>o[g],async say(g,{seconds:M,at:m="low",fill:d={}}={}){let y=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await n.wait(.7),y!==c))return;if(!(g in o))throw new Error(`No line is called ${g}`);l=g,f.fill=d;let S=typeof o[g]=="function"?o[g](d):o[g];s.dataset.at=m,s.textContent=S,s.classList.add("shown");let b=M??Math.max(3.2,1.6+S.length*.062);b!==1/0&&(await n.wait(b),y===c&&(s.classList.remove("shown"),await n.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:g,again:M=()=>location.reload()}={}){f.hush(),t.rest?.(),await Qp(n,{from:g});let m=ar("div","together-end"),d=ar("button","together-ask",{type:"button",textContent:o.truth}),y=ar("button","together-again",{type:"button",textContent:o.again,hidden:!0}),S=ar("dialog","together-truth"),b=ar("button","together-back",{type:"button",textContent:o.back}),R=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});S.append(R,...o.truth_.map(v=>Object.assign(document.createElement("p"),{textContent:v})),b),S.setAttribute("aria-label",o.truth),m.append(d,y),document.body.append(m,S),requestAnimationFrame(()=>m.classList.add("shown"));let w=!0;d.onclick=()=>{w=!1,S.showModal(),R.focus({preventScroll:!0}),S.scrollTop=0},b.onclick=()=>S.close(),S.oncancel=v=>v.stopPropagation(),S.addEventListener("keydown",v=>v.key==="Escape"&&(v.preventDefault(),S.close())),S.onclose=()=>w=!0,y.onclick=M,await n.wait(6.5),await n.until(()=>w),f.isOver=!0,globalThis.ascent?.finished().catch(v=>console.warn(v.message)),y.hidden=!1}};for(let g of Object.values(e))g.truth_??=g.truth,delete g.truth;return globalThis.ascent?ascent.onLanguages(p):p(navigator.languages),f}var nd={};cm(nd,{SUN:()=>Ku,air:()=>Hi,bridge:()=>p0,camera:()=>fn,drawGorge:()=>ed,fitGorge:()=>td,middleAt:()=>ma,pencil:()=>Vi,scene:()=>hs});var or=document.querySelector("#stage"),Je=new Pc({canvas:or,powerPreference:"high-performance",antialias:!1});Je.outputColorSpace=$s;Je.setClearColor(0,1);Je.autoClear=!1;var Yu=new he(new oi(2,2));Yu.frustumCulled=!1;var cy=new Ks(-1,1,1,-1,0,1),hy="varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }",Ns=(n,t,e={})=>new De({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:hy,fragmentShader:`varying vec2 at;
${n}`,...e});function Ds(n,t){Yu.material=n,Je.setRenderTarget(t),Je.render(Yu,cy)}var da=n=>new Pn(4,4,{type:Vn,depthBuffer:!1,...n}),lr=(()=>{let t=new Uint8Array(262144),e=11,i=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let a=new Float32Array(65536);for(let c=8,h=1;c<=128;c*=2,h*=.55){let u=Float32Array.from({length:c*c},i),p=Float32Array.from({length:256},(f,g)=>(M=>M*M*(3-2*M))(g/256*c%1));for(let f=0;f<256;f++){let g=Math.floor(f/256*c),[M,m]=[g*c,(g+1)%c*c];for(let d=0;d<256;d++){let y=Math.floor(d/256*c),S=(y+1)%c,[b,R]=[p[d],p[f]];a[f*256+d]+=h*((u[M+y]*(1-b)+u[M+S]*b)*(1-R)+(u[m+y]*(1-b)+u[m+S]*b)*R)}}}let[o,l]=[9,-9];for(let c of a)[o,l]=[Math.min(o,c),Math.max(l,c)];for(let c=0;c<a.length;c++)t[c*4+r]=255*(a[c]-o)/(l-o)}let s=new ri(t,256,256);return s.wrapS=s.wrapT=Qi,s.magFilter=rn,s.minFilter=_i,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),cr=da(),$u=6,wo=Array.from({length:$u},()=>da()),kc=Array.from({length:$u-1},()=>da()),Bc=Ns(`uniform sampler2D from; uniform vec2 one; uniform float first;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
vec3 tame(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b)) * .22 * first); }
void main(){
  vec3 c = (tame(t(-1.,-1.)) + tame(t(1.,-1.)) + tame(t(-1.,1.)) + tame(t(1.,1.))) * .125;
  c += tame(t(0.,0.)) * .125;
  c += (t(-2.,-2.) + t(2.,-2.) + t(-2.,2.) + t(2.,2.)) * .03125 / (1. + first * .8);
  c += (t(0.,-2.) + t(0.,2.) + t(-2.,0.) + t(2.,0.)) * .0625 / (1. + first * .8);
  gl_FragColor = vec4(min(c, vec3(40.)), 1.);
}`,{from:{value:null},one:{value:new At},first:{value:0}}),zc=Ns(`uniform sampler2D from, own; uniform vec2 one; uniform float wide;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
void main(){
  vec3 c = t(0.,0.) * 4. + (t(1.,0.) + t(-1.,0.) + t(0.,1.) + t(0.,-1.)) * 2. + t(1.,1.) + t(-1.,1.) + t(1.,-1.) + t(-1.,-1.);
  gl_FragColor = vec4(mix(texture2D(own, at).rgb, c / 16., wide), 1.);
}`,{from:{value:null},own:{value:null},one:{value:new At},wide:{value:.62}}),tn={picture:{value:cr.texture},glow:{value:kc[0].texture},time:{value:0},shape:{value:1.6},bloom:{value:.16},exposure:{value:1},white:{value:0},whiteIs:{value:new qt(.93,.9,.84)},split:{value:.0016},dim:{value:0},warm:{value:0}},uy=Ns(`uniform sampler2D picture, glow; uniform float time, shape, bloom, exposure, white, split, dim, warm; uniform vec3 whiteIs;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 d = at - .5; vec2 e = d * (shape > 1. ? vec2(1., 1. / shape * 1.25) : vec2(shape * 1.25, 1.)); float r = dot(e, e);
  vec2 s = d * r * split * 6.;
  vec3 c = vec3(texture2D(picture, at - s).r, texture2D(picture, at).g, texture2D(picture, at + s).b);
  c = mix(c, texture2D(glow, at).rgb, bloom) * exposure;
  c *= 1. - smoothstep(.10, .62, r) * mix(.62, .35, warm);
  c *= 1. - dim * .72;
  // Very bright light runs over into white, as on film.
  float top = max(c.r, max(c.g, c.b));
  c = mix(c, vec3(top), smoothstep(1.6, 9., top) * .55);
  c = film(c * 1.05);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  c = mix(c, whiteIs, white);
  float g = hash(gl_FragCoord.xy + fract(time * 7.13) * 531.) - .5;
  c += g * .032 * (1. - .5 * dot(c, vec3(.333)));
  gl_FragColor = vec4(c, 1.);
}`,tn);function n0(n,t){cr.setSize(n,t),tn.shape.value=n/t;for(let[e,i]of wo.entries())i.setSize(Math.max(2,n>>e+1),Math.max(2,t>>e+1));for(let[e,i]of kc.entries())i.setSize(wo[e].width,wo[e].height)}function Hc(){let n=cr;for(let[t,e]of wo.entries())Bc.uniforms.from.value=n.texture,Bc.uniforms.one.value.set(1/n.width,1/n.height),Bc.uniforms.first.value=t===0?1:0,Ds(Bc,e),n=e;for(let t=$u-2;t>=0;t--)zc.uniforms.from.value=n.texture,zc.uniforms.own.value=wo[t].texture,zc.uniforms.one.value.set(1/n.width,1/n.height),Ds(zc,kc[t]),n=kc[t];Ds(uy,null)}var we=n=>.74-2.2*(n/46)**2,fa=n=>-.12-13*(n/46)**2,i0=[],Si=(n,t,e,i,s)=>i0.push({kind:n,a:t,b:e,wide:i,high:s}),Fs=Array.from({length:63},(n,t)=>(t-31)*1.48);for(let n of[-1,1]){let t=n*.8,e=t*.86;for(let i=-8;i<8;i++){let[s,r]=[i*5.85,(i+1)*5.85];Si("beam",[s,we(s)-.19,e],[r,we(r)-.19,e],.16,.28)}for(let i=-22;i<22;i++){let[s,r]=[i*46/22,(i+1)*46/22];Si("arch",[s,fa(s),e],[r,fa(r),e],.3,.66)}for(let i of Fs)Si("post",[i,we(i)-.36,t+n*.07],[i,we(i)+1.06,t+n*.07],.095,.095);for(let i=0;i+1<Fs.length;i++){let[s,r]=[Fs[i],Fs[i+1]];Si("rail",[s-.02,we(s)+1.09,t+n*.07],[r+.02,we(r)+1.09,t+n*.07],.15,.065),Si("lath",[s,we(s)+.16,t+n*.02],[r,we(r)+.16,t+n*.02],.045,.09);let a=i<31?[we(s)+.2,we(r)+1.02]:[we(s)+1.02,we(r)+.2];Si("lath",[s+.05,a[0],t+n*.02],[r-.05,a[1],t+n*.02],.045,.075)}}var s0=Fs.filter((n,t)=>(t-31)%3===0&&Math.abs(n)>9);for(let n of s0)for(let t of[-1,1])Si("strut",[n,fa(n)+.25,t*.8*.86],[n,we(n)-.3,t*.8*.86],.2,.2);for(let n of s0)if(Math.abs(n)>18){let[t,e]=[fa(n)+.5,we(n)-.45];for(let i of[-1,1])Si("cross",[n,t,-i*.8*.8],[n,e,i*.8*.8],.09,.12)}for(let n=1;n<Fs.length;n+=2){let[t,e]=[Fs[n-1],Fs[n]];Si("cross",[t,we(t)-.36,-.8*.8],[e,we(e)-.36,.8*.8],.09,.07),Si("cross",[t,we(t)-.43,.8*.8],[e,we(e)-.43,-.8*.8],.09,.07)}for(let n=-10;n<=10;n++)Si("cross",[n*4.18,fa(n*4.18),-.8*.95],[n*4.18,fa(n*4.18),.8*.95],.2,.24);var pa=i0,r0=Array.from({length:451},(n,t)=>(t-225)*.205);var o0=77,Eo=()=>(o0=o0*16807%2147483647)/2147483647,Zu=n=>(t,{vertex:e="",move:i="",pars:s="",paint:r="",through:a=""})=>{let o=new ns({roughness:.9,metalness:0,...t});return o.onBeforeCompile=l=>{Object.assign(l.uniforms,n),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform float time;
${e}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i||"at_ = position;"}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform sampler2D noise; uniform float time;
${s}
vec4 three(vec3 p, vec3 n){ n = pow(abs(n), vec3(4.)); n /= n.x + n.y + n.z; return texture2D(noise, p.yz) * n.x + texture2D(noise, p.xz) * n.y + texture2D(noise, p.xy) * n.z; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ ${r} }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${a}`)},o.customProgramCacheKey=()=>r+a+i,o};function dy(){let[n,t,e,i,s]=[[],[],[],[],[]],r=(o,l,c,h,u=[0,1,0],p=Eo())=>{let[f,g]=[new z(...o),new z(...l)],M=f.distanceTo(g),m=g.clone().sub(f).normalize(),d=new z().crossVectors(m,new z(...Math.abs(m.y)>.99?[1,0,0]:u)).normalize(),y=new z().crossVectors(d,m),S=Math.min(c,h)*.09,[b,R]=[c/2,h/2],w=[[b,R-S],[b-S,R],[-b+S,R],[-b,R-S],[-b,-R+S],[-b+S,-R],[b-S,-R],[b,-R+S]],v=(E,P,L,F,k)=>{let U=f.clone().addScaledVector(m,E).addScaledVector(d,P).addScaledVector(y,L);return n.push(U.x,U.y,U.z),t.push(F.x,F.y,F.z),e.push(E,P,L),i.push(p,k),n.length/3-1};for(let E=0;E<8;E++){let[P,L]=[w[E],w[(E+1)%8]],F=new z().addScaledVector(d,L[1]-P[1]).addScaledVector(y,P[0]-L[0]).normalize(),k=[v(0,...P,F,0),v(M,...P,F,0),v(M,...L,F,0),v(0,...L,F,0)];s.push(k[0],k[2],k[1],k[0],k[3],k[2])}for(let[E,P]of[[0,-1],[M,1]]){let L=m.clone().multiplyScalar(P),F=w.map(([k,U])=>v(E,k,U,L,1));for(let k=1;k<7;k++)s.push(...P>0?[F[0],F[k],F[k+1]]:[F[0],F[k+1],F[k]])}};for(let{a:o,b:l,wide:c,high:h}of pa)r(o,l,c,h);for(let o of r0){let l=we(o)-.022+(Eo()-.5)*.008,c=-4.4*o/46**2;r([o,l,-.8-.02-Eo()*.03],[o+(Eo()-.5)*.008,l,.8+.02+Eo()*.03],.196,.045,[-c,1,0])}let a=new Ue;return a.setAttribute("position",new $t(n,3)),a.setAttribute("normal",new $t(t,3)),a.setAttribute("grain",new $t(e,3)),a.setAttribute("piece",new $t(i,2)),a.setIndex(s),a}function l0(n){let t=Zu(n)({roughness:.6,side:$e},{vertex:"attribute vec3 grain; attribute vec2 piece; varying vec3 grain_; varying vec2 piece_;",move:"at_ = position; grain_ = grain; piece_ = piece;",pars:"varying vec3 grain_; varying vec2 piece_;",paint:`
  float k = piece_.x; vec3 g = grain_ + vec3(k * 37., 0., 0.);
  float bow = texture2D(noise, vec2(g.x * .12, k * 7.)).r - .5;
  vec2 heart = g.yz + vec2((k - .5) * .34, -.12 - fract(k * 17.) * .16) + bow * .035;
  float r = length(heart) * 62. + texture2D(noise, vec2(g.x * .22, k * 3. + g.y * .6)).g * 3.;
  float px = fwidth(r); float rings = mix(pow(.5 + .5 * sin(r * 6.2831 * .55), 2.2), .35, smoothstep(.35, 1.4, px));
  float hair = texture2D(noise, vec2(g.x * .55, g.y * 9. + g.z * 7. + k * 5.)).b;
  float broad = texture2D(noise, vec2(g.x * .16 + k * 9., g.y * 1.4 + g.z)).a;
  vec3 pale = vec3(.62, .385, .19), dark = vec3(.33, .155, .065);
  vec3 c = mix(pale, dark, rings * .62 + (hair - .5) * .5) * (.72 + .5 * broad) * (.78 + .44 * fract(k * 91.));
  c = mix(c, vec3(.52, .30, .17), .18);
  if (piece_.y > .5) c *= .74;
  diffuseColor.rgb = c;
  float bump = hair * .5 - rings * .5; normal = normalize(normal - (dFdx(bump) * normalize(dFdx(-vViewPosition)) + dFdy(bump) * normalize(dFdy(-vViewPosition))) * .55 * smoothstep(1.2, .3, px));
  // Dew: it shines where the sun lies flat on it.
  roughnessFactor = mix(.34, .72, hair) + rings * .1;`}),e=new he(dy(),t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e}var c0=9,Oe=()=>(c0=c0*16807%2147483647)/2147483647,cs=(n,t,e)=>n+(t-n)*e,d0=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Us=(n,t,e)=>(e=d0((e-n)/(t-n)),e*e*(3-2*e)),h0=(n,t,e)=>{let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)};function hr(n,t,e){let[i,s,r]=[Math.floor(n),Math.floor(t),Math.floor(e)],[a,o,l]=[n-i,t-s,e-r].map(h=>h*h*(3-2*h)),c=(h,u)=>cs(h0(i,s+h,r+u),h0(i+1,s+h,r+u),a);return cs(cs(c(0,0),c(1,0),o),cs(c(0,1),c(1,1),o),l)-.5}var Vc=(n,t,e)=>hr(n,t,e)+hr(n*2.1,t*2.1,e*2.1)*.5+hr(n*4.3,t*4.3,e*4.3)*.25,Ku=new z(.36,.17,-1).normalize(),hs=new ts,fn=new un(34,1,.3,900),li=new so(new qt(1,.6,.34),5.6);li.position.copy(Ku).multiplyScalar(80);li.target.position.set(0,0,0);li.castShadow=!0;li.shadow.mapSize.set(...matchMedia("(pointer: coarse)").matches?[2048,768]:[4096,1536]);Object.assign(li.shadow.camera,{left:-48,right:48,top:17,bottom:-19,near:1,far:160});li.shadow.bias=-6e-4;li.shadow.normalBias=.03;li.shadow.radius=2;var fy=new eo(new qt(.5,.56,.78),new qt(.24,.17,.15),.85);hs.add(li,li.target,fy);var Ro={time:{value:0},noise:{value:lr}},ju=Zu(Ro),ma=n=>n>0?0:.0042*n*n*Us(0,40,-n)*(1/(1+-n/110)),Qu=n=>46-Us(9,80,-n)*21+Us(90,260,-n)*26+Us(8,60,n)*6,py=we(46)-.02,Gc=[[90,30],[52,15],[30,7],[19,3],[13,.7],[10.6,.12],[9.3,.02],[9,-.35],[8.95,-2],[8.8,-4.6],[8.3,-9],[7.4,-16],[5.8,-26],[3.6,-34],[0,-36]];function qc(n,t,e){let i=t*(Gc.length-1),s=Math.min(Gc.length-2,Math.floor(i)),[r,a]=[Gc[s],Gc[s+1]],[o,l]=[cs(r[0],a[0],i-s),cs(r[1],a[1],i-s)],c=Us(.2,-1.2,l),h=1-Math.exp(-((e/5)**2))*.92,u=Qu(e);o=o>3.6?u+(o-9)*(o>9?1:2.2):o/3.6*(u-11.9);let p=l*.55+Vc(e*.05,l*.05,n)*3,f=Us(0,.35,p-Math.floor(p))-.5,g=Vc(e*.075+n*9,l*.06,n*3)*(4.2*h+.7),M=Vc(e*.42,l*.3,n*5)*1.1+hr(e*1.3,l*1.5,n)*.35;return o+=c*(g+M*(.4+.6*h)+f*.55),l+=(1-c)*(Vc(e*.09,o*.09,n*7)*3.2*Us(12,24,o-u+9)+hr(e*.7,o*.7,n)*.22*Us(1.2,3,Math.abs(e))),[ma(e)+n*o,l+py,e]}function my(n){let t=Array.from({length:190},(a,o)=>34-300*(.3*(o/189)+.7*(o/189)**2.6)*1.15),e=150,i=[];for(let a of t)for(let o=0;o<=e;o++){let l=o/e;i.push(...qc(n,d0(.5+(l-.5)*(.72+1.12*(l-.5)**2)),a))}let s=[];for(let a=0;a+1<t.length;a++)for(let o=0;o<e;o++){let l=a*(e+1)+o,c=l+e+1;s.push(...n>0?[l,c,l+1,l+1,c,c+1]:[l,l+1,c,l+1,c+1,c])}let r=new Ue;return r.setAttribute("position",new $t(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var gy=ju({roughness:.95},{paint:`
  vec3 flat_ = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
  vec3 n = inverseTransformDirection(normal, viewMatrix);
  vec4 a = three(at_ * .16, n), b = three(at_ * .62 + .3, n), c = three(at_ * 2.3, n);
  float grass = smoothstep(.55, .85, n.y + (a.r - .5) * .5) * smoothstep(-3.7, -1.7, at_.y + a.g * 2.);
  float bump = (b.r - .5) * .9 + (c.g - .5) * .6;
  vec3 slope = vec3(dFdx(bump), dFdy(bump), 0.);
  normal = normalize(mix(normal, flat_, .55 * (1. - grass)) - (slope.x * normalize(dFdx(-vViewPosition)) + slope.y * normalize(dFdy(-vViewPosition))) * 2.2 * (1. - grass * .7));
  float seam = smoothstep(.42, .58, texture2D(noise, vec2(at_.y * .22 + a.b * .5, at_.z * .012)).r);
  vec3 stone = mix(vec3(.115, .098, .092), vec3(.25, .215, .19), b.g * .7 + c.r * .4) * mix(.55, 1.15, seam) * (.6 + a.g * .8);
  float moss = smoothstep(.52, .75, a.b + n.y * .55 + b.a * .2 - .12) * smoothstep(-16., -1., at_.y);
  stone = mix(stone, vec3(.075, .095, .030) * (.6 + c.g), moss * .8);
  vec3 turf = mix(vec3(.050, .075, .022), vec3(.13, .125, .045), b.g * .6 + c.b * .5) * (.6 + c.r * .8);
  diffuseColor.rgb = mix(stone * smoothstep(-34., -6., at_.y), turf, grass);
  // Trodden earth where the bridge begins
  float path = smoothstep(1.5, .5, abs(at_.z + (a.r - .5) * 1.6)) * smoothstep(-1.9, -1.5, at_.y) * smoothstep(62., 47., abs(at_.x));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.21, .145, .095) * (.6 + c.g * .8), path * .85);
  roughnessFactor = mix(.62 + b.r * .4, .95, grass);`});for(let n of[-1,1]){let t=new he(my(n),gy);t.receiveShadow=!0,t.frustumCulled=!1,hs.add(t)}var To=matchMedia("(pointer: coarse)").matches,Ju=new Map,f0=(n,t)=>{let[e,i]=[n*3,t*3],[s,r]=[Math.floor(e),Math.floor(i)],a=(o,l)=>{let c=o*100003+l;return Ju.has(c)||Ju.set(c,xy(o/3,l/3)),Ju.get(c)};return cs(cs(a(s,r),a(s+1,r),e-s),cs(a(s,r+1),a(s+1,r+1),e-s),i-r)},xy=(n,t)=>{let e=Math.sign(n-ma(t))||1,[i,s]=[0,.42],r=Math.abs(n-ma(t));for(let a=0;a<16;a++){let o=(i+s)/2;Math.abs(qc(e,o,t)[0]-ma(t))>r?i=o:s=o}return qc(e,i,t)[1]},p0=l0(Ro);hs.add(p0);function Wc(n,t,e=.2){let[i,s,r,a]=[[],[],[],[]];for(let c=0;c<n;c++){let h=c/n,u=.09+h*.89,p=(1-h)**.8*.2*(.84+Oe()*.32)+.008,f=Math.max(5,Math.round(t*(1-h*.55))),g=Oe()*6.28;for(let M=0;M<f;M++){let m=g+(M+Oe()*.6)/f*Math.PI*2,d=p*(.6+Oe()*.55),y=d*(.26+(1-h)*.3)+Oe()*.01,S=d*e*(.85+Oe()*.3)+.003,[b,R]=[Math.cos(m),Math.sin(m)],w=i.length/3;for(let v=0;v<=3;v++){let E=v/3,P=.022*(1-h)*(1-E)-y*(E*.55+E*E*.45)+(E>.9?d*.05:0);for(let L of[-1,0,1])i.push(b*d*E-R*L*S,u+P-Math.abs(L)*S*.42,R*d*E+b*L*S),s.push(b*.55-R*L*.5,.75-E*.25,R*.55+b*L*.5),r.push(E,L,Oe())}for(let v=0;v<3;v++)for(let E of[0,1]){let P=w+v*3+E;a.push(P,P+1,P+3,P+1,P+4,P+3)}}}let o=i.length/3;for(let c=0;c<6;c++)for(let h of[-.06,.96]){let u=c/6*6.283;i.push(Math.cos(u)*.011*(1.05-h),h,Math.sin(u)*.011*(1.05-h)),s.push(Math.cos(u),0,Math.sin(u)),r.push(0,0,2)}for(let c=0;c<6;c++){let[h,u]=[o+c*2,o+(c+1)%6*2];a.push(h,h+1,u,u,h+1,u+1)}let l=new Ue;return l.setAttribute("position",new $t(i,3)),l.setAttribute("normal",new $t(s,3)),l.setAttribute("twig",new $t(r,3)),l.setIndex(a),l}var vy=ju({side:$e,roughness:1},{vertex:"attribute vec3 twig; varying vec3 twig_;",move:"at_ = position; twig_ = twig; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); float sway = sin(time * .7 + w.x * .3) * .006 + sin(time * 1.7 + w.z) * .003; transformed.x += sway * position.y * position.y; }",pars:"varying vec3 twig_;",paint:`
  bool isTrunk = twig_.z > 1.5;
  if (!isTrunk) {
    // Needles: a comb that runs out towards the tip
    float v = abs(twig_.y), u = twig_.x, px = fwidth(u * 26.);
    float comb = mix(abs(fract((u + v * .13) * 26. + twig_.z) - .5) * 2., .5, clamp(px * 3.2 - .5, 0., 1.));
    float side = (1. - u * u * .86) * mix(.55 + .45 * fract(twig_.z * 7. + floor(u * 5.) * .37), .8, clamp(px * 2., 0., 1.));
    if (v > .10 && (v > side || comb < .28 + v * .42)) discard;
  }
  diffuseColor.rgb = isTrunk ? vec3(.075, .05, .038) : mix(vec3(.013, .024, .018), vec3(.036, .056, .030), twig_.x) * (.6 + .8 * texture2D(noise, at_.xz * 6. + at_.y).r);`,through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 6.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.15, .10, .03) * t * twig_.x * .4; }"});function u0(n,t){let e=new $r(n,vy,t.length),i=new an;for(let[s,[r,a,o]]of t.entries())i.position.set(r,f0(r,a)-.25,a),i.rotation.set((Oe()-.5)*.06,Oe()*6.28,(Oe()-.5)*.06),i.scale.set(o*(.85+Oe()*.35),o,o*(.85+Oe()*.35)),i.updateMatrix(),e.setMatrixAt(s,i.matrix);e.frustumCulled=!1,e.castShadow=t.length<40,hs.add(e)}{let n=[];for(let t=0;t<(To?330:520);t++){let e=4-250*Oe()**1.5,i=Oe()<.5?-1:1,s=ma(e)+i*(Qu(e)+1.6+Oe()**1.5*46);Math.abs(e)<5&&Math.abs(s)<60||n.push([s,e,7+Oe()*12])}u0(To?Wc(26,9,.17):Wc(38,12,.14),n),u0(To?Wc(60,20,.14):Wc(96,27,.115),[[-15.2,-6.2,13],[-19,-3.4,16],[-13.4,-11,11],[19.5,-4.4,17],[15.2,-11.5,8.5],[22,3.5,15],[-23,2.5,17],[21,-17,13],[-18.5,-15,16],[-12.8,-5,3.2],[13.2,-4.6,2.4],[25,-9,16]].map(([t,e,i])=>[t+Math.sign(t)*37,e,i]))}{let n=To?7e3:15e3,t=new Ue;t.setAttribute("position",new $t([-.5,0,0,.5,0,0,-.42,.45,0,.42,.45,0,-.22,.8,0,.22,.8,0,0,1,0],3)),t.setAttribute("normal",new $t(Array.from({length:7},()=>[0,.9,.4]).flat(),3)),t.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]);let e=ju({side:$e,roughness:.7},{vertex:"varying float tone;",move:`at_ = position; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); tone = fract(sin(dot(w.xz, vec2(12.98, 78.2))) * 4375.5);
      transformed.z += position.y * position.y * (.38 + tone * .5 + .10 * sin(time * 1.3 + w.x * .8 + w.z * .5) + .05 * sin(time * 3.1 + w.x * 4.)); transformed.y -= position.y * position.y * .16; }`,pars:"varying float tone;",paint:"diffuseColor.rgb = mix(vec3(.030, .050, .014), mix(vec3(.13, .15, .035), vec3(.26, .19, .07), step(.72, tone)), at_.y) * (.7 + tone * .6);",through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 3.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.30, .26, .06) * at_.y * (t * .5 + .06); }"}),i=new $r(t,e,n),s=new an,r=0;for(let a=0;r<n&&a<n*4;a++){let o=9-24*Oe()**1.2,c=(Oe()<.62?-1:1)*(Qu(o)+.1+Oe()**2*9);if(Math.abs(o)<1.15+hr(c,o,3)*.6||hr(c*.7,o*.7,5)+Oe()*.5<.05)continue;s.position.set(c,f0(c,o)-.03,o),s.rotation.set(0,Oe()*6.28,0);let h=.16+Oe()**2*.42;s.scale.set(.014+Oe()*.012,h,h),s.updateMatrix(),i.setMatrixAt(r++,s.matrix)}i.count=r,i.frustumCulled=!1,i.receiveShadow=!0,hs.add(i)}var Xc=da({depthBuffer:!0,samples:4,depthTexture:new vi(4,4,Jn)}),Hi={picture:{value:Xc.texture},depth:{value:Xc.depthTexture},noise:{value:lr},back:{value:new Zt},eye:{value:new z},toSun:{value:Ku},shade:{value:null},shadeAt:{value:null},time:Ro.time,thick:{value:1},steps:{value:To?15:22},lampAt:{value:new z(0,-99,0)},lamp:{value:0}},Ao=da(),_y=`vec3 skyAt(vec3 d){
  float up = max(d.y, 0.), a = max(dot(d, toSun), 0.);
  vec3 c = mix(vec3(.40, .24, .19), vec3(.19, .21, .32), smoothstep(-.02, .22, up)); c = mix(c, vec3(.07, .105, .22), smoothstep(.12, .7, up));
  c += vec3(1., .50, .20) * (pow(a, 5.) * .22 + pow(a, 26.) * .5) + vec3(1., .74, .42) * (pow(a, 260.) * 1.2 + smoothstep(.99955, .9997, a) * 9.);
  float cloud = texture2D(noise, d.xz / (up + .22) * .10 + time * .0006).r * .6 + texture2D(noise, d.xz / (up + .22) * .27).g * .4;
  c += vec3(1., .55, .32) * smoothstep(.52, .86, cloud) * .32 * smoothstep(.02, .2, up) * (.35 + a);
  return c;
}
// Three far ranges, one behind the other
vec4 ranges(vec3 d){
  float w = atan(d.x, -d.z); vec4 sum = vec4(0.);
  for (int i = 0; i < 3; i++) {
    float f = float(i); float h = .035 + f * .034 + (texture2D(noise, vec2(w * (.42 - f * .07) + f * .31 + .13, .3 + f * .2)).r - .42) * (.24 + f * .05) + (texture2D(noise, vec2(w * 1.9 + f, .7)).g - .5) * .035;
    float s = smoothstep(.0016, -.0016, d.y - h) * (1. - sum.a);
    float a = max(dot(d, toSun), 0.);
    vec3 c = mix(vec3(.105, .10, .15), vec3(.20, .175, .23), f * .42) + vec3(1., .46, .18) * pow(a, 9.) * (.20 + f * .12);
    c = mix(vec3(.34, .24, .22) + vec3(.9, .42, .16) * pow(a, 6.) * .35, c, smoothstep(-.03, h, d.y) * .8 + .1);
    sum += vec4(c, 1.) * s;
  }
  return sum;
}
`,yy=Ns(`uniform sampler2D picture, depth, noise; uniform highp sampler2DShadow shade; uniform mat4 back, shadeAt; uniform vec3 eye, toSun, lampAt; uniform float time, thick, steps, lamp;
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float z = texture2D(depth, at).r; vec4 p4 = back * vec4(vec3(at, z) * 2. - 1., 1.);
  vec3 ray = p4.xyz / p4.w - eye; float far = length(ray); ray /= far;
  if (z >= 1.) far = 400.;
  float a = dot(ray, toSun);
  float phase = .022 + .40 * pow(max(a * .5 + .5, 0.), 9.) + .9 * pow(max(a, 0.), 40.);
  vec3 cool = mix(vec3(.085, .125, .20), vec3(.20, .19, .25), clamp(ray.y * .5 + .5, 0., 1.)) * .62;
  float j = dither(gl_FragCoord.xy + mod(floor(time * 24.), 8.) * 5.588238);
  float clear = 1.; vec3 sum = vec3(0.);
  float end = min(far, 260.), before = 0.;
  for (int i = 0; i < 40; i++) {
    if (float(i) >= steps) break;
    float k = (float(i) + j) / steps; float t = 1. + (end - 1.) * k * k * (.35 + .65 * k); float dt = t - before; before = t;
    vec3 p = eye + ray * t;
    float bank = texture2D(noise, p.xz * .011 + vec2(time * .0022, p.y * .016)).r * .6 + texture2D(noise, p.xz * .034 - vec2(time * .0034, p.y * .03)).g * .4;
    float low = exp(-max(p.y + 9.5 + (bank - .5) * 9., 0.) * .30);
    float d = low * .085 + .0013 * smoothstep(12., -14., p.z) + .010 * smoothstep(.50, .78, bank) * smoothstep(5., -9., p.y) * smoothstep(9., -6., p.z);
    d *= thick * smoothstep(.6, 5., t);
    float lit = 1.;
    vec3 s = (shadeAt * vec4(p, 1.)).xyz;
    if (all(greaterThan(s.xy, vec2(.01))) && all(lessThan(s.xy, vec2(.99)))) lit = texture(shade, vec3(s.xy, s.z - .001));
    // The rock of the gorge keeps the sun out below.
    lit *= smoothstep(-26., -6., p.y + p.z * .02);
    vec3 v = lampAt - p;
    vec3 glow = vec3(1., .57, .33) * (phase * 2.2) * lit + cool + vec3(1., .55, .2) * lamp * .5 / (.25 + dot(v, v));
    float q = 1. - exp(-d * dt); sum += clear * q * glow; clear *= 1. - q;
  }
  gl_FragColor = vec4(sum, clear);
}`,Hi),m0=Ns(`uniform sampler2D picture, depth, noise, mist; uniform mat4 back; uniform vec3 eye, toSun; uniform float time; uniform vec2 cell;
${_y}
float farOf(vec2 p){ return 1. / (1.0009 - texture2D(depth, p).r); }
void main(){
  float z = texture2D(depth, at).r; vec3 c = texture2D(picture, at).rgb;
  if (z >= 1.) { vec4 p4 = back * vec4(at * 2. - 1., 1., 1.); vec3 ray = normalize(p4.xyz / p4.w - eye); c = skyAt(ray); vec4 r = ranges(ray); c = c * (1. - r.a) + r.rgb; }
  float mine = farOf(at), whole = 0.; vec4 sum = vec4(0.);
  for (int y = -2; y <= 1; y++) for (int x = -2; x <= 1; x++) {
    vec2 p = (floor(at / cell) + vec2(float(x), float(y)) + .5 + fract(at / cell) * 0.) * cell;
    float w = 1. / (.02 + abs(farOf(p) - mine) / mine); w *= w;
    sum += texture2D(mist, p) * w; whole += w;
  }
  sum /= whole;
  gl_FragColor = vec4(c * sum.a + sum.rgb, 1.);
}`,{...Hi,mist:{value:Ao.texture},cell:{value:new At}});function td(n,t,e){Xc.setSize(n,t);let i=Math.min(.5,720/Math.max(n,t));Ao.setSize(Math.round(n*i),Math.round(t*i)),m0.uniforms.cell.value.set(1/Ao.width,1/Ao.height),fn.aspect=e,fn.updateProjectionMatrix()}Je.shadowMap.enabled=!0;Je.shadowMap.type=Qs;function ed(n){Ro.time.value=n,fn.updateMatrixWorld(),Je.setRenderTarget(Xc),Je.clear(),Je.render(hs,fn),Hi.shade.value=li.shadow.map.depthTexture,Hi.shadeAt.value=li.shadow.matrix,Hi.eye.value.copy(fn.position),Hi.back.value.multiplyMatrices(fn.matrixWorld,fn.projectionMatrixInverse),Ds(yy,Ao),Ds(m0,cr)}var Vi={reveal:{value:0},strong:{value:0},screen:{value:new At(1,1)},time:Ro.time};{let[n,t,e,i]=[[],[],[],[]],s=(c,h,u)=>{for(let p=0;p<(u<.65?1:2);p++){let f=Oe(),g=n.length/3,M=6;for(let m=0;m<=M;m++)for(let d of[-1,1])n.push(...c),t.push(...h),e.push(m/M,d,f,u*(p?.55:1));for(let m=0;m<M;m++)i.push(...[0,1,2,2,1,3].map(d=>g+m*2+d))}},r={lath:.4,cross:.4,post:.6,strut:.7,arch:1.15};for(let{a:c,b:h,high:u,wide:p,kind:f}of pa){let g=Math.hypot(h[0]-c[0],h[1]-c[1]);if(g<.01)continue;let[M,m]=[-(h[1]-c[1])/g*u*.5,(h[0]-c[0])/g*u*.5];for(let d of[-1,1])s([c[0]+M*d,c[1]+m*d,c[2]+p/2],[h[0]+M*d,h[1]+m*d,h[2]+p/2],r[f]??.8)}for(let c of[-1,1]){let h;for(let u=0;u<60;u++){let p=qc(c,.3+u/59*.42,.9);h&&s(h,p,1.3),h=p}}let a=new Ue;a.setAttribute("position",new $t(n,3)),a.setAttribute("other",new $t(t,3)),a.setAttribute("how",new $t(e,4)),a.setIndex(i);let o=new he(a,new De({uniforms:Vi,transparent:!0,side:$e,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 other; attribute vec4 how; uniform vec2 screen; uniform float reveal; varying vec3 v;
void main(){
  float fine = min(screen.y / 800., screen.x / 1150.);
  vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.), b = projectionMatrix * modelViewMatrix * vec4(other, 1.);
  vec2 d = normalize((b.xy / b.w - a.xy / a.w) * screen + 1e-4); vec2 n = vec2(-d.y, d.x);
  float mine = clamp((reveal * 1.5 - (position.x + 52.) / 104. * .8 - how.z * .3) / .3, 0., 1.);
  vec4 p = mix(a, b, how.x * mine);
  float bend = sin(how.x * 3.14159) * (how.z - .5) * 3.2 + (how.z - .5) * 1.6;
  p.xy += (n * (how.y * how.w * fine * .8 + bend * fine) + d * (how.x - .5) * how.z * 6.) / screen * 2. * p.w;
  v = vec3(how.x * length((b.xy / b.w - a.xy / a.w) * screen), how.z, step(.001, mine));
  gl_Position = p;
}`,fragmentShader:"uniform float strong; varying vec3 v; void main(){ float g = fract(sin(floor(v.x * .5) * 12.9 + v.y * 78.) * 4375.5); gl_FragColor = vec4(.19, .175, .18, (.42 + .4 * g) * strong * v.z); }"}));o.frustumCulled=!1;let l=new ts;l.add(o),Vi.draw=()=>{Vi.strong.value<.004||(Je.setRenderTarget(null),Je.render(l,fn))}}var My={gather:[[50,57,62,64],[47,57,62,66],[43,55,62,66],[45,57,61,64]],whole:[[50,62,66,69],[47,62,66,71],[43,59,62,67],[45,61,64,69]],broken:[[47,54,62,64],[47,54,61,64]]},by=[0,2,1,3,2,1,3,2],gn={figure:null,loud:0,beat:.31,up:0},Yc=0,ur=0,Sy=Pt.bed({frequency:70,q:1.1,wet:.1}),wy=Pt.bed({frequency:700,type:"bandpass",q:.6,breath:.09,wet:.5}),Ey=Pt.bed({frequency:900,q:.4,breath:.13,wet:.35}),ni={low:Sy,wind:wy,river:Ey};function ga(n,{loud:t=.12,beat:e=.31,up:i=0}={}){n!==gn.figure&&(Yc=ur=0),Object.assign(gn,{figure:n,loud:t,beat:e,up:i})}function x0(n){if(!(!gn.figure||gn.loud<.004))for(Yc-=n;Yc<=0;){Yc+=gn.beat;let t=My[gn.figure],e=t[Math.floor(ur/16)%t.length],i=ur%8,s=e[by[i]]+12+(ur%16>7&&i>4?12:0)+gn.up;Pt.note("organ",s,{loud:gn.loud*(i%4===0?1:.62),long:gn.beat*1.5,pan:Math.sin(ur*.39)*.6,wet:.9}),ur%16===0&&Pt.note("organ",e[0]-12,{loud:gn.loud*1.5,long:gn.beat*15.5,wet:.5}),ur++}}var g0=[62,66,69,71,74,78,81,83,86,88,90];function $c(n){let t=g0[Math.min(n,g0.length-1)];Pt.note("organ",t,{loud:.17,long:.7,wet:1}),Pt.note("glass",t+12,{loud:.09,wet:.9}),Pt.thump({note:33,loud:.26+Math.min(.3,n*.03),seconds:.7})}var v0=(n,t)=>Pt.air({from:380,to:1500+n*260,seconds:.4,loud:.05+n*.012,pan:t});function _0(){Pt.thump({note:21,loud:1,seconds:4.2}),Pt.thump({note:33,loud:.8,seconds:2.2,late:.02}),Pt.air({from:2400,to:60,seconds:3.4,loud:.34,wet:.9}),Pt.note("gong",38,{loud:.4,wet:1});for(let[n,t]of[26,38,45,50,57,62].entries())Pt.note("organ",t,{loud:.2-n*.018,long:6.5,wet:.9})}function y0(n){for(let t=0;t<n;t+=.07+Math.random()*.13)Pt.air({from:2600+Math.random()*2600,to:3400+Math.random()*2e3,seconds:.05+Math.random()*.14,loud:.022+Math.random()*.02,late:t,pan:-.5+t/n,q:1.4,wet:.12})}function M0(n,t,e=0){let i=88+e;for(let[s,r]of[0,5,3,7,3].entries())Pt.note("whistle",i+r-12,{loud:.016,late:n+s*.13,long:.07,pan:t,wet:1})}var id=(n=0)=>Pt.note("wood",45+Math.random()*5,{loud:.09,late:n,wet:.3});var pn=128,us=64,Os=.8,sd=60,Jc=34,T0=130,Kc=Jc+T0,b0=3,jc=new Float32Array(pn*us),Qc=new ri(jc,pn,us,ia,mn);Qc.minFilter=Qc.magFilter=Pe;var Zc=new Float32Array(Kc*pn),S0=new Float32Array(Kc),Ty=Float32Array.from({length:us},(n,t)=>Os*(sd/Os)**(t/(us-1))),[w0,E0]=[0,-1];function A0(n,t){let e=Math.max(t,.001);if(Math.abs(n-w0)<.001&&Math.abs(e-E0)<1e-4)return;[w0,E0]=[n,e];let i=Math.sqrt(1-e/n),s=Math.asin(Math.min(1,2.598*e*i/n)),r=2*Math.PI/(pn-1)/b0;for(let a=0;a<Kc;a++){let o=a<Jc?s*(.002+.9985*a/Jc):s+2e-5*((Math.PI-s-.01)/2e-5)**((a-Jc)/(T0-1));S0[a]=o;let l=1/n,c=l*i/Math.tan(o),h=n;for(let u=0;u<pn;u++)if(Zc[a*pn+u]=h,!(h===0||h===1/0))for(let p=0;p<b0;p++){let f=r,g=v=>-v+1.5*e*v*v,[M,m]=[c,g(l)],[d,y]=[c+f/2*m,g(l+f/2*M)],[S,b]=[c+f/2*y,g(l+f/2*d)],[R,w]=[c+f*b,g(l+f*S)];if(l+=f/6*(M+2*d+2*S+R),c+=f/6*(m+2*y+2*b+w),l<=5e-4){h=1/0;break}if(l*e>1||l>40){h=0;break}h=1/l}}for(let a=0;a<pn;a++){let o=a/(pn-1)*2*Math.PI,l=o<=Math.PI,c=(u,p)=>S0[u]-(l?p===1/0?Math.PI-o:Math.atan2(p*Math.sin(o),n-p*Math.cos(o)):0),h=0;for(let u=0;u<us;u++){if(a===0){jc[u*pn]=0;continue}let p=Ty[u];for(;h<Kc-2&&Zc[(h+1)*pn+a]<p;)h++;let[f,g]=[Zc[h*pn+a],Zc[(h+1)*pn+a]],M=g===1/0?f>0?1-f/p:1:g>f?(p-f)/(g-f):0;jc[u*pn+a]=f===0&&l?c(h+1,g):c(h,f)+(c(h+1,g)-c(h,f))*Math.min(1,Math.max(0,M))}}Qc.needsUpdate=!0}var Be={time:{value:0},heavy:{value:0},eye:{value:new z(0,10,16)},table:{value:Qc},screen:{value:new At(1280,800)}},dr=`
uniform sampler2D table; uniform vec3 eye; uniform float heavy;
float look(float phi, float r){
  float x = clamp(phi / 6.2831853, 0., 1.) * ${pn-1}., y = clamp(log(r / ${Os}) / ${Math.log(sd/Os).toFixed(6)}, 0., 1.) * ${us-1}.;
  ivec2 i = ivec2(min(floor(x), ${pn-2}.), min(floor(y), ${us-2}.)); vec2 f = vec2(x, y) - vec2(i);
  float a = texelFetch(table, i, 0).r, b = texelFetch(table, i + ivec2(1, 0), 0).r, c = texelFetch(table, i + ivec2(0, 1), 0).r, d = texelFetch(table, i + 1, 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float under(float phi, float r, float far){
  float straight = atan(r * sin(phi), far - r * cos(phi));
  return phi <= 3.14159 ? look(phi, r) + straight : look(phi, r);
}
vec3 see(vec3 p, float second, out float angle, out vec3 axis, out float phi){
  float far = length(eye), r = max(length(p), ${Os}); vec3 c = eye / far, n = p / max(length(p), 1e-4);
  float along = clamp(dot(n, c), -.99999, .99999);
  phi = acos(along); vec3 e = normalize(n - c * along); axis = cross(c, e);
  if (second > .5) { phi = 6.2831853 - phi; e = -e; }
  angle = under(phi, r, far);
  return normalize(-c * cos(angle) + e * sin(angle));
}`,[Ay,Ry]=[new z,new z];function R0(n,t=Be.eye.value){let e=t.length(),i=Math.max(Os,n.length()),s=Ay.copy(t).divideScalar(e),r=Math.min(.99999,Math.max(-.99999,n.dot(s)/Math.max(1e-4,n.length()))),a=Math.acos(r),o=Math.min(pn-1.001,a/2/Math.PI*(pn-1)),l=Math.min(us-1.001,Math.max(0,Math.log(i/Os)/Math.log(sd/Os)*(us-1))),[c,h]=[Math.floor(o),Math.floor(l)],[u,p]=[o-c,l-h],f=(m,d)=>jc[(h+d)*pn+c+m],g=(f(0,0)*(1-u)+f(1,0)*u)*(1-p)+(f(0,1)*(1-u)+f(1,1)*u)*p+Math.atan2(i*Math.sin(a),e-i*Math.cos(a)),M=Ry.copy(n).divideScalar(Math.max(1e-4,n.length())).addScaledVector(s,-r).normalize();return new z().addScaledVector(s,-Math.cos(g)).addScaledVector(M,Math.sin(g))}var On={...Be,spun:{value:0},come:{value:0},fall:{value:0},inner:{value:3},shake:{value:0},glow:{value:1},wave:{value:new At(0,0)}},rd=`
vec3 lantern(vec2 q, float wide, vec3 tint, float soft){
  float r = length(q);
  vec3 halo = tint * (exp(-r * r * 26.) * 1.1 + max(0., exp(-r * 5.2) - .0055) * .34);
  float detail = smoothstep(9., 26., wide) * (1. - soft);
  if (detail < .01) return halo + (tint + vec3(.3, .22, .12) * dot(tint, vec3(.4))) * exp(-r * r * 60.) * 1.1;
  vec2 b = q * 3.6; float x = b.x, y = b.y;
  float half_ = .52 + .10 * sqrt(max(0., 1. - y * y));
  float px = 7.2 / wide;
  float glass = (1. - smoothstep(half_ - px, half_ + px, abs(x))) * (1. - smoothstep(.72 - px, .72 + px, abs(y)));
  float cap = (1. - smoothstep(.40 - px, .40 + px, abs(x) + max(0., abs(y) - .74) * 1.2)) * smoothstep(.70 - px, .70 + px, abs(y)) * (1. - smoothstep(.90 - px, .90 + px, abs(y)));
  float ribs = smoothstep(.05 + px, .05, abs(abs(x) - .30)) * .55 + smoothstep(.04 + px, .04, abs(abs(x) - half_)) * .6;
  float flame = exp(-dot(vec2(x * 2.6, (y + .22) * 1.9), vec2(x * 2.6, (y + .22) * 1.9)));
  vec3 lamp = tint * (.55 + .7 * exp(-dot(b, b) * 1.4)) + (tint * .8 + vec3(.25, .17, .08) * dot(tint, vec3(.4))) * flame * 2.6;
  lamp *= 1. - ribs * .8;
  float grip = smoothstep(.035 + px, .035, abs(length(b - vec2(0., .92)) - .26)) * step(.86, y);
  vec3 c = halo * (1. - glass) * (1. - cap * .9) + lamp * glass + tint * .10 * (cap + grip);
  return mix(halo, c, detail);
}`;function C0(n){let t=new Float32Array(n*4),e=new Float32Array(n*4),i=5,s=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<n;o++){let l;do l=3.12+9.4*s()**1.35;while(s()>.45+.55*Math.sin(l*4.1+Math.sin(l*1.7)*2)**2);t.set([l,s()*Math.PI*2,o/n,s()],o*4),e.set([(s()+s()+s()-1.5)*.03*l,.62+s()**3*.85,s(),s()],o*4)}let r=new Es;r.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("seed",new ai(t,4)),r.setAttribute("more",new ai(e,4)),r.instanceCount=n;let a=new sn;for(let o of[0,1]){let l=new he(r,new De({uniforms:{...On,second:{value:o}},transparent:!0,depthWrite:!1,depthTest:!1,blending:kn,vertexShader:`
attribute vec4 seed, more; uniform float spun, come, fall, inner, second, time, shake, glow; uniform vec2 screen, wave;
varying vec2 at; varying vec3 tint; varying float wide, soft;
${dr}
void main(){
  float k = clamp((come * 1.25 - seed.z) / .25, 0., 1.); float e = 1. - pow(1. - k, 2.2);
  float down = clamp(fall * 1.7 - more.w * .7, 0., 1.); down *= down;
  float r = mix(46., seed.x, e) * (1. - down * .97);
  float a = seed.y + spun / pow(seed.x, 1.5) - pow(1. - e, .8) * 5.4 + down * 9.;
  float y = more.x * mix(5., 1., e) * (1. - down) + sin(time * (.5 + more.z) + seed.y * 7.) * .012 * r;
  r *= 1. + shake * .075 * sin(a * 3. + time * 9. + seed.w * 6.);
  y += shake * .16 * sin(a * 5. - time * 13. + seed.w * 3.);
  vec3 p = vec3(cos(a) * r, y, sin(a) * r);
  float angle, phi; vec3 axis; vec3 d = see(p, second, angle, axis, phi);
  float away = max(length(p - eye), .5);
  vec4 middle = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  // Which way the light left decides how bright it is: the exact shift for a thing on a circle.
  float far = length(eye), b = far * sin(angle) / sqrt(1. - heavy / far), orbit = sqrt(heavy * .5) / pow(max(r, inner), 1.5);
  float shift = sqrt(max(1. - 1.5 * heavy / max(r, inner), .05)) / max(1. - orbit * b * -axis.y * -1., .3);
  float size = .125 * more.y;
  float blur = clamp((5.2 - away) / 4.2, 0., 1.) * .30;
  float scale = projectionMatrix[1][1] * screen.y * .5 / away;
  wide = size * 2. * scale; soft = smoothstep(.02, .10, blur);
  float full_ = (size * 2. + blur * .55) * scale, least = max(full_, second > .5 ? 2.2 : 3.);
  float power = pow(size * 2. * scale / least, 2.) * (soft > 0. ? 1.7 : 1.);
  float heat = clamp(pow(inner / max(r, inner), .55) * shift * .82 + (seed.w - .5) * .34, 0., 1.35);
  tint = mix(vec3(.95, .20, .025), vec3(1., .47, .12), smoothstep(.2, .62, heat));
  tint = mix(tint, vec3(1., .80, .52), smoothstep(.62, 1.2, heat));
  float flicker = .86 + .14 * sin(time * (2. + more.z * 5.) + seed.y * 40.);
  tint *= power * pow(shift, 2.) * flicker * (.95 + .25 * smoothstep(8., 3., r)) * smoothstep(0., .06, k) * (1. - smoothstep(.75, 1., down)) * glow;
  tint *= 1. + wave.y * 5. * exp(-pow((r - wave.x) * .55, 2.)) + shake * .5 * sin(a * 7. + time * 21.);
  if (second > .5) {
    // The second picture is squeezed against the edge of the shadow: as much smaller, as much darker.
    float close = abs(under(phi - .06, r, far) - under(phi, r, far)) / .06 * sin(angle);
    float psi = 6.2831853 - phi, a0 = atan(r * sin(psi), far - r * cos(psi)), a1 = atan(r * sin(psi + .06), far - r * cos(psi + .06));
    float open_ = abs(a1 - a0) / .06 * max(sin(a0), .02);
    tint *= heavy < .05 ? 0. : clamp(close / open_, 0., 1.) * .5;
  }
  at = position.xy;
  middle.xy += position.xy * least * 1.9 / screen * 2. * .5 * middle.w * vec2(1., 1.);
  bool isOut = k <= 0. || angle > 2.2 || away < .55 || max(tint.r, tint.g) < .002;
  gl_Position = isOut ? vec4(2., 2., 2., 1.) : middle;
}`,fragmentShader:`varying vec2 at; varying vec3 tint; varying float wide, soft;
${rd}
void main(){
  vec3 c = lantern(at, wide * 1.9, tint, soft);
  // Out of focus: a disc of light with a bright rim.
  float r = length(at); vec3 disc = tint * (smoothstep(.62, .52, r) * (.13 + .12 * smoothstep(.30, .56, r)));
  gl_FragColor = vec4(mix(c, disc, soft), 1.);
}`}));l.frustumCulled=!1,a.add(l)}return a.setCount=o=>r.instanceCount=o,a}var Bs=56,wi=44,Cn={strength:14,slow:1},ds=[],xa=ds,Co=0;function Gi({at:n,speed:t=new z,state:e="free",tint:i=[1,.62,.24],size:s=1,light:r=1,ring:a=3.4+Math.random()*4.2,trail:o=1,onCatch:l}={}){ds.length>=Bs&&ds.splice(ds.findIndex(h=>h.state==="orbit"&&!h.isKept)||0,1);let c={p:n.clone(),v:t.clone(),state:e,tint:i,size:s,light:r,ring:a,trail:o,onCatch:l,shown:0,path:[],last:0,born:Co,isCaught:!1,closest:1e9,spin:1};return ds.push(c),c}var[I0,ad]=[new z,new z];function L0(n,t){Co+=n;let e=Cn.strength;for(let i=ds.length-1;i>=0;i--){let s=ds[i];if(s.shown+=((s.state==="gone"?0:1)-s.shown)*(1-Math.exp(-n*(s.state==="gone"?1.6:5))),s.state==="gone"&&s.shown<.01){ds.splice(i,1);continue}if(s.state==="free"||s.state==="gone"){let a=n*Cn.slow/4;for(let l=0;l<4;l++){let c=s.p.length();if(I0.copy(s.p).multiplyScalar(-e/(c*c+.5)**1.5),s.v.addScaledVector(I0,a),s.state==="free"){let h=s.isCaught?.9:c<9?.16:0;h&&(ad.set(-s.p.z,0,s.p.x).multiplyScalar(Math.sqrt(e/c)/c),ad.addScaledVector(s.p,(s.ring-c)/c*(s.isCaught?.55:0)),s.v.lerp(ad,1-Math.exp(-a*h)),s.v.y-=s.p.y*a*1.5)}s.p.addScaledVector(s.v,a)}let o=s.p.length();s.state==="free"&&(!s.isCaught&&(o>s.closest+.05||o<2.4)&&s.closest<11&&Co-s.born>.3&&(s.isCaught=!0,s.onCatch?.(s)),s.closest=Math.min(s.closest,o),s.isCaught&&Math.abs(o-s.ring)<.12&&Math.abs(s.v.dot(s.p))/o<.16&&(s.state="orbit",s.r=o,s.phase=Math.atan2(s.p.z,s.p.x)-t/o**1.5),o>30&&(s.state="gone"))}else if(s.state==="orbit"){s.r+=(s.ring-s.r)*(1-Math.exp(-n*.6))*0;let r=s.phase+t/s.r**1.5;s.p.set(Math.cos(r)*s.r,s.p.y*Math.exp(-n),Math.sin(r)*s.r)}Co-s.last>.022&&(s.last=Co,s.path.unshift(s.p.clone()),s.path.length>wi&&s.path.pop())}}var Io={at:new Float32Array(Bs*4),tint:new Float32Array(Bs*4)},va=new Es;va.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));va.setIndex([0,1,2,0,2,3]);va.setAttribute("place",new ai(Io.at,4).setUsage(sa));va.setAttribute("tone",new ai(Io.tint,4).setUsage(sa));var P0=new he(va,new De({uniforms:Be,transparent:!0,depthTest:!1,depthWrite:!1,blending:kn,vertexShader:`attribute vec4 place, tone; uniform vec2 screen; uniform float time; varying vec2 at; varying vec3 tint; varying float wide;
${dr}
void main(){
  float angle, phi; vec3 axis; vec3 d = see(place.xyz, 0., angle, axis, phi); float away = max(length(place.xyz - eye), .4);
  vec4 c = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  wide = max(.36 * place.w * projectionMatrix[1][1] * screen.y * .5 / away, 9. * place.w * screen.y / 800.);
  tint = tone.rgb * tone.a * (.93 + .07 * sin(time * 5. + place.w * 40.)); at = position.xy;
  c.xy += position.xy * wide * 3.4 / screen * c.w; gl_Position = tone.a < .004 ? vec4(2., 2., 2., 1.) : c;
}`,fragmentShader:`varying vec2 at; varying vec3 tint; varying float wide;
${rd}
void main(){ float r = length(at); gl_FragColor = vec4(lantern(at * 1.8, wide * 1.9, tint, 0.) + tint * (exp(-r * 6.) - .0025) * .10 * step(r, 1.), 1.); }`}));P0.frustumCulled=!1;var D0=new Float32Array(Bs*wi*2*3),N0=new Float32Array(Bs*wi*2*3),od=new Float32Array(Bs*wi*2*4),th=new Ue;for(let[n,t,e]of[["position",D0,3],["next",N0,3],["how",od,4]])th.setAttribute(n,new dn(t,e).setUsage(sa));{let n=[];for(let t=0;t<Bs;t++)for(let e=0;e+1<wi;e++)n.push(...[0,1,2,2,1,3].map(i=>(t*wi+e)*2+i));th.setIndex(n)}var F0=new he(th,new De({uniforms:Be,transparent:!0,depthTest:!1,depthWrite:!1,side:$e,blending:kn,vertexShader:`attribute vec3 next; attribute vec4 how; uniform vec2 screen; varying vec4 v;
${dr}
vec4 put(vec3 p){ float angle, phi; vec3 axis; vec3 d = see(p, 0., angle, axis, phi); return projectionMatrix * viewMatrix * vec4(eye + d * max(length(p - eye), .4), 1.); }
void main(){
  vec4 a = put(position), b = put(next); vec2 d = (b.xy / b.w - a.xy / a.w) * screen; d = length(d) > 1e-3 ? normalize(d) : vec2(1., 0.);
  float w = (1. - how.y) * 3.4 * how.w * screen.y / 800. + .6;
  a.xy += vec2(-d.y, d.x) * how.x * w / screen * 2. * a.w;
  v = vec4(how.x, how.y, how.z, 1.); gl_Position = a;
}`,fragmentShader:"varying vec4 v; void main(){ float fade = pow(1. - v.y, 1.8) * v.z; gl_FragColor = vec4(mix(vec3(1., .30, .05), vec3(1., .72, .36), pow(1. - v.y, 3.)) * fade * (1. - v.x * v.x) * 1.5, 1.); }"}));F0.frustumCulled=!1;var U0=new sn().add(F0,P0);function O0(){for(let n=0;n<Bs;n++){let t=ds[n];if(!t){Io.tint[n*4+3]=0,od.fill(0,n*wi*8,(n+1)*wi*8);continue}Io.at.set([t.p.x,t.p.y,t.p.z,t.size],n*4),Io.tint.set([...t.tint,t.light*t.shown*1.5],n*4);let e=t.p;for(let i=0;i<wi;i++){let s=i===0?t.p:t.path[i-1]??e,r=t.path[i]??s;for(let a of[0,1]){let o=(n*wi+i)*2+a;D0.set([s.x,s.y,s.z],o*3),N0.set([r.x,r.y,r.z],o*3),od.set([a*2-1,i/(wi-1),t.light*t.shown*t.trail,t.size],o*4)}e=s}}for(let n of["place","tone"])va.attributes[n].needsUpdate=!0;for(let n of["position","next","how"])th.attributes[n].needsUpdate=!0}var Ge={...Be,noise:{value:lr},milky:{value:null},turn:{value:null},open:{value:null},steps:{value:90},fine:{value:.1},spun:{value:0},gas:{value:1},inner:{value:3},outer:{value:11.5},stars:{value:1},ring:{value:0},pixel:{value:.001}},B0=Ns(`
uniform sampler2D noise, milky; uniform mat3 turn; uniform vec2 open; uniform vec3 eye;
uniform float pixel, time, heavy, steps, fine, spun, gas, inner, outer, stars, ring;
float hash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 cells(vec3 d, float many, float share, float size, float bright){
  vec3 a = abs(d); vec2 q; float face;
  if (a.x > a.y && a.x > a.z) { q = d.yz / a.x; face = d.x > 0. ? 1. : 2.; }
  else if (a.y > a.z) { q = d.xz / a.y; face = d.y > 0. ? 3. : 4.; }
  else { q = d.xy / a.z; face = d.z > 0. ? 5. : 6.; }
  q *= many; vec2 i = floor(q); vec2 f = q - i;
  float h = hash(vec3(i, face)); if (h > share) return vec3(0.);
  float k = h / share;
  vec2 c = .3 + .4 * vec2(hash(vec3(i, face + 11.)), hash(vec3(i, face + 23.)));
  float r = length(f - c) / (many * size);
  float twinkle = .82 + .18 * sin(time * (1.3 + k * 2.) + k * 90.);
  float m = bright * pow(k, 7.) + bright * .045;
  vec3 tint = mix(vec3(1., .74, .48), vec3(.66, .80, 1.), hash(vec3(i, face + 31.)));
  return tint * m * twinkle * (exp(-r * r * 3.5) + .05 * exp(-r * 1.1));
}
vec3 sky(vec3 d){
  // The real Milky Way, turned so that it stands behind the hole like a slope.
  vec3 m = vec3(d.x * .5 + d.y * .62 - d.z * .605, d.y * .70 + d.z * .714 - d.x * .0, d.x * .866 - d.y * .36 + d.z * .35);
  m = normalize(m);
  vec2 at = vec2(atan(m.z, m.x) / 6.2831853 + .5, asin(clamp(m.y, -1., 1.)) / 3.14159265 + .5);
  vec3 way = textureLod(milky, at, 0.).rgb; way *= way;
  vec3 c = mix(vec3(dot(way, vec3(.33))), way, .4) * vec3(.250, .235, .29) * .40;
  c += vec3(.0011, .0016, .0036);
  c += cells(d, 26., .50, .0011, 4.) + cells(d.zxy, 58., .42, .00075, 1.1);
  return c * stars;
}
// Threads of glowing dust. Each radius goes round at its own pace, so they are drawn out into spirals; two states take turns before they get too thin.
float threads(float r, float a, float spin, float blur){
  a = fract(a - spin); float l = log(r);
  float broad = textureLod(noise, vec2(a * 2., l * 1.1), 1.).r;
  // Seen from far or flat the finest threads run into each other.
  float thin = textureLod(noise, vec2(a, l * 7.), max(blur - 1.6, 0.)).g;
  float hair = mix(textureLod(noise, vec2(a * 3. + .3, l * 25.), max(blur, 0.)).b, .5, smoothstep(1.5, 4., blur));
  float knots = textureLod(noise, vec2(a * 9., l * 5.), 0.).a;
  float v = broad * .55 + thin * .8 + hair * .5 + knots * .28;
  return pow(smoothstep(.70, 1.66, v), 1.35) * (.45 + hair * 1.3);
}
vec4 disk(vec3 p, float turning, float blur){
  float r = length(p.xz);
  if (r < inner * .9 || r > outer * 1.3) return vec4(0.);
  float a = atan(p.z, p.x) / 6.2831853;
  float pace = 1. / pow(r, 1.5) / 6.2831853;
  float wind = 26., u = spun / wind, k = fract(u), j = fract(u + .5);
  float one = threads(r, a, pace * (k - .5) * wind, blur), two = threads(r, a + .37, pace * (j - .5) * wind, blur);
  float t = mix(two, one, smoothstep(.1, .9, 1. - abs(k * 2. - 1.)));
  float edge = smoothstep(inner * .93, inner * 1.12, r) * (1. - smoothstep(outer * .42, outer * 1.25, r));
  // Hotter towards the inside, and the side that comes towards us is brighter and whiter (Doppler).
  float orbit = sqrt(heavy * .5) / pow(r, 1.5);
  float shift = sqrt(max(1. - 1.5 * heavy / r, .02)) / max(1. - orbit * turning, .25);
  float heat = pow(inner / r, .8) * shift;
  vec3 tint = mix(vec3(.62, .10, .012), vec3(1., .36, .07), smoothstep(.18, .52, heat));
  tint = mix(tint, vec3(1., .60, .24), smoothstep(.5, 1.05, heat));
  tint = mix(tint, vec3(1., .88, .70), smoothstep(1.1, 1.7, heat));
  float bright = pow(inner / r, 1.5) * pow(shift, 2.7);
  float dense = edge * t;
  return vec4(tint * dense * bright * 3.0 * gas, clamp(dense * .95 + edge * .22, 0., .93) * gas);
}
void main(){
  vec3 d = turn * vec3((at * 2. - 1.) * open, 1.); d = normalize(d);
  float far = length(eye); vec3 c = eye / far;
  vec3 v = d - c * dot(d, c) * (1. - sqrt(max(1. - heavy / far, .01)));
  vec3 p = eye; vec3 l = cross(p, v); float h = dot(l, l);
  float whole = sqrt(max(dot(v, v) - heavy * h / (far * far * far), .01));
  float turning = l.y / whole;
  vec3 sum = vec3(0.); float clear = 1.; bool isGone = false;
  float r = far; vec3 pull = -1.5 * heavy * h * p / pow(r, 5.);
  float near = far;
  for (int i = 0; i < 160; i++) {
    if (float(i) >= steps) break;
    float go = clamp(fine * (r - heavy * .55), .015 + .02 * heavy, 6.) / length(v);
    v += pull * go * .5; vec3 q = p + v * go; float s = length(q);
    pull = -1.5 * heavy * h * q / (s * s * s * s * s); v += pull * go * .5;
    if (gas > .001) {
      if (p.y * q.y < 0.) {
        vec3 hit = mix(p, q, p.y / (p.y - q.y));
        // How many cells of the finest noise lie under one pixel here.
        float slant = abs(q.y - p.y) / length(q - p);
        float blur = log2(pixel * length(hit - eye) / max(slant, .02) * 25. * 256. / length(hit.xz));
        vec4 g = disk(hit, turning, blur);
        sum += clear * g.rgb; clear *= 1. - g.a;
      }
      // A thin warm haze over and under it, summed exactly along the step.
      float rr = length((p.xz + q.xz) * .5);
      if (rr < outer * 1.6 && rr > inner * .7) {
        float high = .10 + rr * .035; float ya = p.y / high, yb = q.y / high;
        float fa = sign(ya) * (1. - exp(-abs(ya))), fb = sign(yb) * (1. - exp(-abs(yb)));
        float part = abs(yb - ya) > 1e-3 ? high * abs(fb - fa) / abs(q.y - p.y) : exp(-abs(ya));
        float amount = part * length(q - p) * pow(inner / rr, 2.) * smoothstep(inner * .7, inner * 1.3, rr) * (1. - smoothstep(outer * .5, outer * 1.6, rr));
        sum += clear * vec3(1., .42, .11) * amount * .075 * gas;
      }
    }
    p = q; near = min(near, s);
    if (s < heavy * 1.02) { isGone = true; break; }
    if (s > r && s > 14. && s > far * .8) break;
    if (clear < .02) break;
    r = s;
  }
  if (!isGone && near > heavy * 1.0) sum += clear * sky(normalize(v));
  gl_FragColor = vec4(sum, 1.);
}`,Ge);var ld=new ts,cd=new ts,oe=new un(40,1,.05,400),_e={far:21,high:1.02,round:.6,roll:0,x:0,y:0,shake:0};Ge.turn.value=new Wt;Ge.open.value=new At;new Js().load("milkyway.webp",n=>{n.wrapS=Qi,Ge.milky.value=n});function hd(n){let{far:t,high:e,round:i,roll:s,shake:r}=_e;oe.position.set(Math.cos(e)*Math.sin(i),Math.sin(e),Math.cos(e)*Math.cos(i)).multiplyScalar(t),oe.up.set(0,1,0),oe.lookAt(0,0,0),oe.rotateZ(s+r*.012*Math.sin(n*31)),oe.rotateX(_e.y+r*.01*Math.sin(n*47)),oe.rotateY(_e.x+r*.01*Math.sin(n*39+1)),oe.updateMatrixWorld(),Be.eye.value.copy(oe.position),A0(t,Be.heavy.value)}function k0(){let n=oe.matrixWorld.elements;Ge.turn.value.set(n[0],n[4],-n[8],n[1],n[5],-n[9],n[2],n[6],-n[10]);let t=Math.tan(oe.fov*Math.PI/360);Ge.open.value.set(t*oe.aspect,t),Ds(B0,cr),Je.render(ld,oe),Hc(),Je.setRenderTarget(null),Je.render(cd,oe)}function H0(n,t,e){Be.screen.value.set(n,t),Ge.pixel.value=2*Math.tan(oe.fov*Math.PI/360)/t,oe.aspect=e,oe.updateProjectionMatrix()}var eh=new z;function _a(n){let t=n.distanceTo(oe.position);return eh.copy(R0(n)).multiplyScalar(t).add(oe.position).project(oe),{x:(eh.x*.5+.5)*innerWidth,y:(.5-eh.y*.5)*innerHeight,size:oe.projectionMatrix.elements[5]*innerHeight/2/t,isAhead:eh.z<1}}var z0=new js;function ud(n,t,e=new z){z0.setFromCamera(new At(n/innerWidth*2-1,1-t/innerHeight*2),oe);let{origin:i,direction:s}=z0.ray,r=-i.y/s.y;return(!(r>0)||r>60)&&(r=60),e.copy(i).addScaledVector(s,r).setY(0),e.clampLength(1.4,17)}var Cy=new Js;function V0({file:n,ring:t,phase:e,high:i=.55,size:s=1}){let r={...Be,picture:{value:null},shape:{value:1.6},ring:{value:new z(9,0,0)},near:{value:0},box:{value:new fe(0,0,1,1)},shown:{value:0},lit:{value:0},wide:{value:s},crop:{value:1}},a=new he(new oi(2,2,36,26),new De({uniforms:r,transparent:!0,depthTest:!1,depthWrite:!1,side:$e,vertexShader:`uniform vec3 ring; uniform vec4 box; uniform float shape, near, wide; varying vec2 at; varying float front;
${dr}
void main(){
  at = position.xy * 1.14; vec2 p = at;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  // In the ring it stands upright on its way and looks half at us, half ahead.
  vec3 along = normalize(vec3(-ring.z, 0., ring.x)); if (dot(along, right) < 0.) along = -along;
  vec3 r = normalize(mix(right, along, .45)); vec3 u = normalize(mix(up, vec3(0., 1., 0.), .6));
  float s = .62 * wide; vec3 w = ring + r * p.x * s * sqrt(shape) + u * p.y * s / sqrt(shape);
  float angle, phi; vec3 axis; vec3 d = see(w, 0., angle, axis, phi); float away = max(length(w - eye), .5);
  vec4 bent = viewMatrix * vec4(eye + d * away, 1.); front = angle;
  // Before our eyes: box is the middle and half the size, in halves of the screen.
  float e = near; vec4 straight = vec4((box.xy + p * box.zw) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]) * 3., -3., 1.);
  float curl = sin(e * 3.14159); straight.z -= curl * p.x * p.x * .5; bent.xyz = mix(bent.xyz, straight.xyz, e); bent.y += curl * .22 * (1. + p.x * .5);
  gl_Position = projectionMatrix * vec4(bent.xyz, 1.);
}`,fragmentShader:`uniform sampler2D picture; uniform float shape, near, shown, lit, crop; varying vec2 at; varying float front;
void main(){
  vec2 h = vec2(shape, 1.); float round_ = .055; vec2 q = abs(at) * h - h + round_; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - round_;
  float px = fwidth(d) + .002; float inside = 1. - smoothstep(-px, px, d);
  vec3 c = textureLod(picture, vec2(at.x * .5 + .5, 1. - (.5 - at.y * .5) * crop), 0.).rgb; if (fwidth(at.x) > .004) c = texture2D(picture, vec2(at.x * .5 + .5, 1. - (.5 - at.y * .5) * crop)).rgb;
  c = mix(c * vec3(1.06, .92, .74) * (.80 + lit * .35), c, near);
  float rim = smoothstep(.022 + px, .0, abs(d + .004)); c += vec3(1., .66, .30) * rim * mix(.75, .28, near);
  float glow = exp(-max(d, 0.) * mix(14., 9., near)) * (1. - inside) * smoothstep(1.14, 1.03, max(abs(at.x), abs(at.y))) * (.16 + lit * .22);
  float a = max(inside, glow); vec3 sum = mix(vec3(1., .58, .22), c, inside);
  gl_FragColor = vec4(sum, a * shown);
}`}));a.frustumCulled=!1,cd.add(a);let o={mesh:a,uniforms:r,ring:t,phase:e,high:i,near:0,isSeen:!1,file:n,at:new z};return o.load=l=>Cy.load(l,c=>{c.colorSpace=jn,c.generateMipmaps=!0,c.minFilter=_i,c.anisotropy=8,r.picture.value=c,Je.initTexture(c),o.shape=c.image.width/c.image.height}),o.load(n),o.move=l=>{let c=e+l/t**1.5;o.at.set(Math.cos(c)*t,i,Math.sin(c)*t),r.ring.value.copy(o.at)},o.fit=(l,c,h)=>{let[u,p]=h?[l*.9,c*.53]:[l*.62,c*(c<520?.53:.62)],f=Math.max(o.shape??1.6,h?.72:.62),g=Math.min(u,p*f);r.shape.value=f,r.crop.value=Math.min(1,(o.shape??1.6)/f),r.box.value.set(0,h?.14:c<520?.24:.12,g/l,g/f/c)},o}var vn=2048,Ei=1448,dd=3,Ee=()=>(dd=dd*16807%2147483647)/2147483647,xn=n=>(Ee()-.5)*n,Iy={A:"0,6 2,0 4,6|0.8,4 3.2,4",B:"0,6 0,0 2.6,0.2 3,1.6 2.2,2.8 0,3|2.2,2.8 3.6,4 3,5.8 0,6",C:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.9,5",D:"0,0 0,6 2.4,5.7 3.8,3 2.4,0.3 0,0",E:"3.6,0 0,0 0,6 3.7,6|0,3 2.8,2.9",F:"3.6,0 0,0 0,6|0,3 2.8,2.9",G:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.8,5 3.8,3.3 2.3,3.3",H:"0,0 0,6|3.6,0 3.6,6|0,3 3.6,2.9",I:"1.2,0 1.2,6",J:"3,0 3,4.8 2,6 0.6,5.4",K:"0,0 0,6|3.6,0 0,3.4 3.8,6",L:"0,0 0,6 3.4,6",M:"0,6 0.4,0 2.2,3.8 4,0 4.4,6",N:"0,6 0,0 3.6,6 3.6,0",O:"2,0 0.5,1 0,3 0.6,5.2 2,6 3.5,5 4,3 3.4,0.9 2,0",P:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3.1 0,3.3",R:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3 0,3.2|1.8,3.1 3.7,6",S:"3.6,0.8 2.2,0 0.6,0.6 0.5,2.1 3.2,3.6 3.4,5.2 2,6 0.2,5.2",T:"0,0 4,0|2,0 2,6",U:"0,0 0,4.6 1.6,6 3.2,5 3.6,0",V:"0,0 2,6 4,0",W:"0,0 1.2,6 2.5,1.6 3.8,6 5,0",X:"0,0 3.8,6|3.8,0 0,6",Y:"0,0 2,3 4,0|2,3 2,6",Z:"0,0 3.8,0 0,6 3.9,6",0:"1.8,0 0.4,1.2 0,3 0.6,5.2 1.8,6 3.2,5 3.6,3 3.1,0.9 1.8,0",1:"0.4,1.4 1.8,0 1.8,6",2:"0.2,1.4 1.4,0 3,0.4 3.2,1.9 0,6 3.7,6",3:"0.2,0.6 2,0 3.2,1.2 1.6,2.8 3.4,4 2.6,5.8 0.2,5.5",4:"2.8,6 2.8,0 0,4 3.9,4",5:"3.4,0 0.6,0 0.3,2.6 2.4,2.4 3.5,4 2.4,5.9 0.1,5.6",6:"3,0 0.8,2.2 0.2,4.4 1.4,6 3,5.4 3.3,3.9 1.8,3.1 0.4,4",7:"0,0 3.8,0 1.4,6",8:"1.8,0 0.5,1.2 1.4,2.7 3.2,4.2 2.7,5.8 1.2,5.9 0.3,4.6 2.9,1.8 1.8,0",9:"3.2,1.8 1.8,3.1 0.4,2 0.9,0.4 2.4,0 3.3,1.4 2.4,6",".":"0.4,5.8 0.6,6",",":"0.6,5.6 0.2,6.8","-":"0.4,3.2 2.6,3.1","?":"0.2,1 1.6,0 3,1 1.7,2.9 1.6,4.2|1.6,5.8 1.7,6","/":"0,6.4 2.6,-0.4",\u00C4:"0,6 2,0 4,6|0.8,4 3.2,4|1.1,-1.3 1.2,-1.5|2.8,-1.3 2.9,-1.5",\u00DC:"0,0 0,4.6 1.6,6 3.2,5 3.6,0|1.1,-1.3 1.2,-1.5|2.6,-1.3 2.7,-1.5"};function G0(n,t){dd=3,Object.assign(n,{width:vn,height:Ei});let e=n.getContext("2d");e.lineCap=e.lineJoin="round";let i=e.createLinearGradient(0,0,vn,Ei);i.addColorStop(0,"#efe5cd"),i.addColorStop(.55,"#e9dcbf"),i.addColorStop(1,"#dfcda9"),e.fillStyle=i,e.fillRect(0,0,vn,Ei);for(let f=0;f<9e3;f++){e.strokeStyle=Ee()<.5?`rgba(120,92,52,${Ee()*.07})`:`rgba(255,250,235,${Ee()*.12})`,e.lineWidth=.6+Ee();let[g,M,m,d]=[Ee()*vn,Ee()*Ei,Ee()*6.28,6+Ee()*26];e.beginPath(),e.moveTo(g,M),e.quadraticCurveTo(g+Math.cos(m)*d*.5+xn(8),M+Math.sin(m)*d*.5+xn(8),g+Math.cos(m)*d,M+Math.sin(m)*d),e.stroke()}let s=(f,g,M,m,d)=>{let y=e.createRadialGradient(f,g,0,f,g,M);y.addColorStop(0,`rgba(${m},${d})`),y.addColorStop(1,`rgba(${m},0)`),e.fillStyle=y,e.fillRect(f-M,g-M,2*M,2*M)};for(let f=0;f<34;f++)s(Ee()*vn,Ee()*Ei,60+Ee()*260,"118,82,38",.03+Ee()*.05);for(let[f,g]of[[0,0],[vn,0],[0,Ei],[vn,Ei]])s(f,g,420,"104,66,26",.28);for(let f=0;f<26;f++)s(140+Ee()*(vn-280),700+xn(700),20+Ee()*40,"70,60,50",.05);for(let[f,g,M,m]of[[1690,1120,118,.26],[1722,1098,117,.13]])for(let d=0;d<260;d++){let y=d/260*6.28,S=.35+.65*Math.abs(Math.sin(y*.5+M))**2;e.strokeStyle=`rgba(112,66,22,${m*S*(.7+Ee()*.5)})`,e.lineWidth=3+S*6,e.beginPath(),e.arc(f,g,M+xn(2.4),y,y+.03),e.stroke()}let r=16.6,a=(f,g)=>[vn/2+f*r,560-g*r],o=(f,g,M,m,{strong:d=.75,wide:y=2.3,over:S=5,twice:b=.6}={})=>{let R=Math.hypot(M-f,m-g)||1,[w,v]=[(M-f)/R,(m-g)/R];for(let E=0;E<(Ee()<b?2:1);E++){let[P,L]=[f-w*Ee()*S+xn(1.5),g-v*Ee()*S+xn(1.5)],[F,k]=[M+w*Ee()*S+xn(1.5),m+v*Ee()*S+xn(1.5)],U=Math.max(2,Math.ceil(R/14)),B=xn(Math.min(3.4,R*.01));for(let H=0;H<U;H++){let[Q,$]=[H/U,(H+1)/U],V=Y=>[P+(F-P)*Y-v*Math.sin(Y*3.14)*B,L+(k-L)*Y+w*Math.sin(Y*3.14)*B];e.strokeStyle=`rgba(48,44,46,${d*(.62+Ee()*.38)*(E?.5:1)})`,e.lineWidth=y*(.75+Ee()*.4),e.beginPath(),e.moveTo(...V(Q)),e.lineTo(...V($)),e.stroke()}}},l=(f,g,M,m,{strong:d=.8,wide:y=m*.1,slant:S=-.12}={})=>{let b=m/6;for(let R of f.toUpperCase()){if(R===" "){g+=b*3.6;continue}let w=0,v=xn(m*.05);for(let E of Iy[R].split("|")){let P=E.split(" ").map(L=>L.split(",").map(Number));w=Math.max(w,...P.map(([L])=>L)),e.strokeStyle=`rgba(48,44,46,${d*(.8+Ee()*.2)})`,e.lineWidth=y*(.85+Ee()*.3),e.beginPath();for(let[L,F]of P)e.lineTo(g+L*b+(F-6)*b*S+xn(b*.24),M+F*b+v+xn(b*.24));e.stroke()}g+=(w+1.7)*b}return g};for(let f of[-46,-46/2,0,46/2,46])o(...a(f,15),...a(f,-29),{strong:.17,wide:1.5,over:30,twice:0});for(let f of[1.83,.74,-13.1])o(...a(-55,f),...a(55,f),{strong:.15,wide:1.5,over:30,twice:0});for(let f=0;f<40;f++){let[g,M]=[-46+f*92/40,-46+(f+1)*92/40],m=d=>-.6-21*(d/46)**2;o(...a(g,m(g)),...a(M,m(M)),{strong:.12,wide:3,over:0,twice:0})}s(...a(5,-12),380,"243,235,214",.35);for(let f of[-1,1]){let[g,M]=[f*57.5,-.6];for(let[m,d]of[[52,-1.3],[47,-1.4],[46.1,-2.6],[46.9,-5.5],[45.2,-9],[46,-13.4],[44,-18],[44.8,-22],[42,-26],[41,-31]]){let[y,S]=[f*m+xn(.4),d+xn(.4)];o(...a(g,M),...a(y,S),{wide:3.4,over:2,strong:.85}),[g,M]=[y,S]}for(let m=0;m<84;m++){let d=-2.6-Ee()*26,y=f*(47.5+Ee()**1.6*10);o(...a(y,d),...a(y+f*1.9,d-1.9),{strong:.13+Ee()*.26,wide:1.8,over:8,twice:0})}for(let[m,d]of[[49.6,6],[53,9.4],[55.4,7]]){o(...a(f*m,-1.2),...a(f*m,-1.2+d),{strong:.4,wide:1.6,twice:0});for(let y=1;y<9;y++){let[S,b]=[-1.2+d*(.12+y*.1),(1-y/9.6)*d*.2];o(...a(f*m-b,S-.45),...a(f*m+b,S-.45+xn(.3)),{strong:.34,wide:1.5,over:3,twice:0})}}}for(let{a:f,b:g,high:M,kind:m}of pa){if(f[2]<0||f[2]!==g[2])continue;let d=Math.hypot(g[0]-f[0],g[1]-f[1]),[y,S]=[-(g[1]-f[1])/d*M*.5,(g[0]-f[0])/d*M*.5];if(m!=="arch"){o(...a(f[0],f[1]),...a(g[0],g[1]),m==="lath"?{wide:1.3,strong:.42,over:1,twice:0}:{wide:2.4,strong:.85,over:3,twice:.4});continue}o(...a(f[0]+y,f[1]+S),...a(g[0]+y,g[1]+S),{wide:3.4,strong:.9,over:6}),o(...a(f[0]-y,f[1]-S),...a(g[0]-y,g[1]-S),{wide:3.4,strong:.9,over:6});for(let R=1;R<d*1.6;R++){let w=R/(d*1.6),[v,E]=[f[0]+(g[0]-f[0])*w,f[1]+(g[1]-f[1])*w];o(...a(v-y*.8,E-S*.8),...a(v+y*.8+.06,E+S*.8),{strong:.22,wide:1.4,over:1,twice:0})}}{let[f,g]=a(.35,we(0)),M=1.72*r;e.strokeStyle=e.fillStyle="rgba(48,44,46,.95)",e.lineWidth=2.6,e.beginPath(),e.arc(f,g-M*.9,3.4,0,6.4),e.fill(),e.beginPath(),e.moveTo(f,g-M*.8),e.lineTo(f+.6,g-M*.45),e.lineTo(f-3.6,g),e.moveTo(f+.6,g-M*.45),e.lineTo(f+4.2,g),e.moveTo(f,g-M*.74),e.lineTo(f+7,g-M*.6),e.stroke()}let c=1206,[h]=a(-46,0),[u]=a(46,0);o(h,c,u,c,{strong:.6,wide:1.8});for(let f of[h,u])o(f-12,c+14,f+12,c-14,{wide:2.6});l("92 M",vn/2-190,c-62,50,{wide:5}),l(t.span,vn/2-2,c-46,28,{strong:.5}),l(t.title,96,92,74,{wide:7}),l("N. LIND",100,200,38,{strong:.65}),l(t.wood,1310,262,32,{strong:.6}),o(1300,290,...a(9,2.2),{strong:.4,wide:1.6}),l(t.walk,vn/2-t.walk.length*10,1010,32,{strong:.55});let p=1270;for(let[f,g]of["2015","2016","2018","2021","2024"].entries()){let M=p;p=l(g,p,96,36,{strong:.5+f*.06})+18,o(M-8,118+xn(8),p-24,110+xn(8),{strong:.7,wide:3})}return l("2026",1270,164,46,{wide:5.4,strong:.9}),n}var W0=document.createElement("canvas"),nh=new Xa(W0);nh.colorSpace=jn;nh.anisotropy=8;var Bn={drawing:{value:nh},noise:{value:lr},lampAt:{value:new z(3,3,2)},lamp:{value:1},round:{value:0},pale:{value:0},curl:{value:1},time:{value:0},glow:{value:0},shown:{value:1}};function q0(n){G0(W0,n),nh.needsUpdate=!0}var Ly=`uniform float curl, time;
vec3 shape(vec2 p){
  float z = 0.;
  z += curl * (.055 * sin(p.x * 2.3 + p.y * 1.1 + time * .55) + .035 * sin(p.y * 3.7 - time * .8 + p.x));
  z += curl * .10 * pow(max(0., p.x * .8 + p.y * 1.1 - .55), 2.) * 1.6 + curl * .07 * pow(max(0., -p.x * .9 - p.y * 1.2 - .58), 2.) * 2.;
  // The folds never went out again.
  z += .0062 * (abs(fract((p.x / ${(vn/Ei).toFixed(4)} + .5) * 2.) - .5) - .25) * 2. - .0050 * (abs(fract((p.y + .5) * 2. + .5) - .5) - .25) * 2.;
  return vec3(p, z);
}`,ci=new he(new oi(vn/Ei,1,72,52),new De({uniforms:Bn,side:$e,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 at; varying vec3 where, face;
${Ly}
void main(){
  vec2 p = position.xy; vec3 a = shape(p), b = shape(p + vec2(.01, 0.)), c = shape(p + vec2(0., .01));
  at = uv; face = normalize(mat3(modelMatrix) * cross(b - a, c - a)); vec4 w = modelMatrix * vec4(a, 1.); where = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec2 at; varying vec3 where, face; uniform sampler2D drawing, noise; uniform vec3 lampAt; uniform float lamp, round, glow, shown, pale;
void main(){
  // Worn edges
  vec2 e = min(at, 1. - at) * vec2(${(vn/Ei).toFixed(3)}, 1.); float worn = (texture2D(noise, at * 3.).b - .4) * .010 + (texture2D(noise, at * 11.).g - .5) * .004;
  float edge = min(e.x, e.y) - max(worn, 0.); float a = smoothstep(0., .0016 + fwidth(edge), edge); if (a < .01) discard;
  vec3 c = texture2D(drawing, at).rgb;
  // Seen small, a pencil line would fade into the paper: it is drawn harder then.
  vec3 bare = vec3(.93, .87, .74); float small = fwidth(at.x) * ${vn.toFixed(1)};
  c = bare * pow(c / bare, vec3(1. + clamp(small - 1., 0., 4.) * .34)); c *= c;
  vec3 n = normalize(face), v = normalize(cameraPosition - where); if (dot(n, v) < 0.) { n = -n; c = mix(vec3(.80, .70, .52), c, .28); }
  float rough = texture2D(noise, at * 5.).r - .5; float fine = texture2D(noise, at * 23.).g - .5;
  n = normalize(n + (rough * .16 + fine * .13) * vec3(.7, .3, .5));
  vec3 l = lampAt - where; float d = length(l); l /= d;
  float front = max(dot(n, l), 0.), behind = max(dot(-n, l), 0.);
  float fall = 1. / (1. + d * d * .035);
  vec3 lit = vec3(1., .74, .46) * lamp * fall * (pow(front, .8) * 1.9 + behind * .6) + vec3(.030, .038, .062);
  lit += vec3(1., .58, .25) * round + vec3(.40, .47, .62) * pale * (.35 + 1.1 * pow(abs(dot(n, normalize(vec3(-.45, .75, .5)))), 1.6));
  // The folds are worn and pale.
  float fold = exp(-pow(abs(at.x - .5) * 260., 1.)) + exp(-pow(abs(at.y - .5) * 200., 1.)) + .6 * exp(-abs(at.x - .25) * 300.) + .6 * exp(-abs(at.x - .75) * 300.);
  c = mix(c, vec3(.90, .82, .66), clamp(fold, 0., 1.) * .35);
  vec3 sum = c * lit + vec3(1., .66, .32) * glow * c;
  gl_FragColor = vec4(sum, a * shown);
}`}));ci.frustumCulled=!1;var Wi={light:{value:0},screen:{value:1.6},size:{value:1}},fd=new he(new oi(2,2),new De({uniforms:Wi,transparent:!0,depthTest:!1,depthWrite:!1,blending:kn,vertexShader:"varying vec2 at; uniform float size; void main(){ at = position.xy; vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * 5. * size; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 at; uniform float light; void main(){ float r = length(at); if (r > 1. || light < .003) discard;
  float rays = exp(-abs(at.x) * 90.) * exp(-abs(at.y) * 9.) + exp(-abs(at.y) * 90.) * exp(-abs(at.x) * 9.);
  vec3 c = vec3(1., .90, .72) * exp(-r * r * 900.) * 8. + vec3(1., .62, .26) * (exp(-r * 17.) * 1.3 + rays * .9) + vec3(1., .36, .08) * exp(-r * 6.) * .16;
  gl_FragColor = vec4(c * light * (1. - r), 1.); }`}));fd.frustumCulled=!1;var X0={en:{title:"Give It Gravity",notes:{title:"FOOTBRIDGE",span:"MEASURED FOUR TIMES",wood:"LARCH",walk:"1 MINUTE INSTEAD OF 40"},years:"Nora has carried this around for eleven years.",go:"Let it go.",nothing:"An idea weighs nothing.",throw:"Throw it a light.",somebody:"Every light in there is somebody.",idea:"She said it out loud. That was the hard part.",job:"She builds it. The sums are not her thing.",offer:"For somebody else they are.",contract:"Both sign. Each gets what they want more.",paid:"Delivered, checked, paid.",rated:"That stays with both their names.",broken:"Somebody breaks their word.",seen:"Everyone can see that. Somebody else comes.",name:"This is Horizon.",bring:"Bring something you've been carrying around.",doLet:"Let the drawing go",doThrow:"Throw a light",doCatch:"Catch the next picture",truth:["The arch of light over the hole is the disk behind it. Gravity bends its light over the top towards you. Every pixel and every lantern was followed through that bent space while you watched.","The side that turns towards you is brighter. In nature even more so. Your lights flew by Newton's law. The colours, the pace and the dust are ours.","Horizon works in these steps: a problem, an idea, a job, an offer, a contract both sign, the payment, a good name. The pictures are from the app, the people in them are made up.","People trade when each wants what the other has more than what they give. Carl Menger wrote that down in 1871.","One honest limit: there is no judge in Horizon yet. A signed contract shows what was agreed. It does not force anybody to keep it."]},de:{title:"Gib ihr Gewicht",notes:{title:"STEG",span:"VIERMAL GEMESSEN",wood:"L\xC4RCHE",walk:"1 MINUTE STATT 40"},years:"Elf Jahre tr\xE4gt Nora das schon mit sich herum.",go:"Lass es los.",nothing:"Eine Idee wiegt nichts.",throw:"Wirf ihr ein Licht zu.",somebody:"Jedes Licht da drin ist jemand.",idea:"Sie hat es laut gesagt. Das war das Schwerste.",job:"Bauen kann sie. Rechnen soll jemand anders.",offer:"Jemand, der genau das gern macht.",contract:"Beide unterschreiben. Jeder bekommt, was er lieber hat.",paid:"Geliefert, gepr\xFCft, bezahlt.",rated:"Das bleibt bei beiden Namen stehen.",broken:"Einer h\xE4lt sein Wort nicht.",seen:"Das sehen alle. Und jemand anders kommt.",name:"Das ist Horizon.",bring:"Bring mit, was du schon lange mit dir herumtr\xE4gst.",doLet:"Die Zeichnung loslassen",doThrow:"Ein Licht werfen",doCatch:"Das n\xE4chste Bild fangen",truth:["Der Lichtbogen \xFCber dem Loch ist die Scheibe dahinter. Die Schwerkraft biegt ihr Licht oben her\xFCber, bis zu dir. Jeder Bildpunkt und jede Laterne wurde durch diesen gekr\xFCmmten Raum verfolgt, w\xE4hrend du zugesehen hast.","Die Seite, die sich auf dich zudreht, ist heller. In der Natur noch st\xE4rker. Deine Lichter sind nach Newtons Gesetz geflogen. Farben, Tempo und Staub sind von uns.","Horizon geht in diesen Schritten: ein Problem, eine Idee, ein Auftrag, ein Angebot, ein Vertrag, den beide unterschreiben, die Bezahlung, ein guter Ruf. Die Bilder sind aus der App, die Leute darin erfunden.","Getauscht wird, wenn jeder das des anderen lieber hat als das, was er hergibt. Das hat Carl Menger 1871 aufgeschrieben.","Und ehrlich: Einen Schiedsrichter gibt es in Horizon noch nicht. Ein unterschriebener Vertrag zeigt, was ausgemacht war. Er zwingt niemanden, sich daran zu halten."]}},Y0={en:{over:"I'd come over every day.",school:"My school is over there.",sats:"2,100 sats from me.",larch:"I have larch, dry since spring.",weekend:"I'm free on Saturday.",weigh:"What does it weigh?",rope:"I can hold a rope.",brother:"My brother lives over there.",me:"Count me in.",plumb:"Plumb: checked the joints, 4:10 a.m.",need:"I need the sums.",love:"I'd love to do these.",left:"promised, never delivered",kept:"37 jobs, 37 kept"},de:{over:"Ich k\xE4me jeden Tag r\xFCber.",school:"Meine Schule ist da dr\xFCben.",sats:"2.100 Sats von mir.",larch:"Ich hab L\xE4rche, trocken seit dem Fr\xFChjahr.",weekend:"Samstag hab ich Zeit.",weigh:"Was wiegt die eigentlich?",rope:"Ich kann ein Seil halten.",brother:"Mein Bruder wohnt dr\xFCben.",me:"Ich bin dabei.",plumb:"Plumb: Knoten gepr\xFCft, 4:10 Uhr.",need:"Mir fehlt die Statik.",love:"Genau das mach ich gern.",left:"versprochen, nie geliefert",kept:"37 Auftr\xE4ge, 37 gehalten"}};var be=(n=0,t=0,e=0)=>new z(n,t,e),ya=matchMedia("(pointer: coarse)").matches,Py=C0(ya?3e3:5600);ld.add(fd,ci,Py,U0);var Ke="sheet",ih=0,Xi={heavy:0,slow:1},Lo=new Map;function jt(n,t,e,i=Wn){let s={};for(let r of Object.keys(t))s[r]=n[r],Lo.has(n)||Lo.set(n,{}),Lo.get(n)[r]=t;return dt.during(e,r=>{for(let[a,o]of Object.entries(t))Lo.get(n)?.[a]===t&&(n[a]=He(s[a],o,i(r)))})}var Te={fall:0,held:0,x:0,y:0,vx:0,vy:0,turn:0,scale:1},$0=be(),rh={x:0,y:0},ps=Hu({who:"nora",detail:ya?1:1.4}),qn=Hu({who:"elif",detail:ya?1:1.4,pointLight:!0});for(let n of[ps,qn])hs.add(n.group),n.group.traverse(t=>t.isMesh&&(t.castShadow=t.receiveShadow=!0));var en={x:0,y:1.2,z:32,tx:0,ty:0,tz:0,fov:34},dt=Xp({step(n,t){if(Be.time.value=tn.time.value=Bn.time.value=t,x0(n),Ke==="bridge"){ps.update(n),qn.update(n),qn.lantern.position(Hi.lampAt.value),Hi.lamp.value=qn.lantern.light*.5;return}Cn.slow=Ps(Cn.slow,Xi.slow,n,1.2),ih+=n*Math.sqrt(Cn.strength)*Cn.slow,Ge.spun.value=On.spun.value=ih,L0(n,ih),Be.heavy.value=Ke==="hole"?Be.heavy.value:Ps(Be.heavy.value,Xi.heavy,n,2.2);for(let i of qi)i.move(ih);let e=Ne?.3:1;_e.x=Ps(_e.x,-rh.x*.03*e,n,1.6),_e.y=Ps(_e.y,(dt.isTall,0-rh.y*.02*e),n,1.6),_e.round+=n*.006*e,hd(t),Dy(n,t)},draw(n){Ke==="bridge"?(fn.position.set(en.x,en.y,en.z),fn.lookAt(en.tx,en.ty,en.tz),fn.fov!==en.fov&&(fn.fov=en.fov,fn.updateProjectionMatrix()),ed(dt.time),Hc(),Vi.draw()):(O0(),k0()),Fy()},resize({W:n,H:t,ratio:e}){Je.setPixelRatio(e),Je.setSize(n,t,!1);let[i,s]=[Math.round(n*e),Math.round(t*e)];n0(i,s),H0(i,s,n/t),td(i,s,n/t),Vi.screen.value.set(i,s);let r=i*s;Ge.steps.value=r>26e5&&ya?64:ya?74:104,Ge.fine.value=ya?.135:.1;for(let a of qi)a.fit(n,t,dt.isTall);zs&&tm(zs)}}),Do=Object.assign(document.createElement("button"),{id:"hand",type:"button"});document.body.append(Do);var j0,cn=e0(dt,Pt,X0,(n,t)=>{j0=t,q0(t.notes),Ma()}),pr=n=>n*(dt.isTall?1.62:1),_n=Gi({at:be(0,99,0),state:"led",trail:0,size:.32});_n.isKept=!0;var[Z0,J0]=[new Ye,new Ye];function Dy(n,t){let e=Math.tan(oe.fov*Math.PI/360),i=Math.max(1/(2*e*.54),1.414/(2*e*oe.aspect*.9));Te.x=Ps(Te.x,Te.held?Te.toX:0,n,7),Te.y=Ps(Te.y,Te.held?Te.toY:0,n,7);let s=Te.fall;$0.set(Te.x*e*i*oe.aspect,(Te.y+(dt.isTall?.12:.1))*e*i,-i).applyMatrix4(oe.matrixWorld),ci.position.lerpVectors($0,be(),s),Z0.setFromEuler(new Dn(-.2+Math.sin(t*.5)*.05-Te.y*.4,.3+Math.sin(t*.37)*.09+Te.x*.5,-.045+Math.sin(t*.43)*.02)).premultiply(oe.quaternion),J0.setFromEuler(new Dn(-1.15+Math.sin(t*.3)*.22,Te.turn,.2+Math.sin(t*.24)*.2,"YXZ")),Te.turn+=n*.12,ci.quaternion.slerpQuaternions(Z0,J0,ti(s*1.15));let r=Math.sin(s*3.14159);ci.position.addScaledVector(be(Math.sin(s*9),0,Math.cos(s*7)),r*.9),ci.scale.setScalar(He(1,dt.isTall?3.7:4.5,s)*Te.scale),Bn.curl.value=1+r*2.2+Te.held*.5,Ke==="sheet"&&!_n.isFree&&_n.p.set((dt.isTall?-.42:-.6)*e*i*oe.aspect,(dt.isTall?.52:.55)*e*i,-i*.8).applyMatrix4(oe.matrixWorld),Bn.lampAt.value.copy(_n.p).add(be(0,.15,0)),_n.light=Ps(_n.light,Bn.lamp.value>.02?.5:_n.light,n,1)}var md=Object.assign(document.createElement("div"),{id:"voices"});document.body.append(md);var sh=[];function mr(n,t,e=3.4,{side:i,down:s=0}={}){let r=Object.assign(document.createElement("p"),{textContent:Y0[cn.language][t]});md.append(r);let a={one:n,p:r,side:i,down:s};sh.push(a),dt.wait(.05).then(()=>r.classList.add("shown")),dt.wait(e).then(async()=>{r.classList.remove("shown"),await dt.wait(.9),r.remove(),sh.splice(sh.indexOf(a),1)})}var Ny=be();function Fy(){for(let n of sh){let{x:t,y:e}=_a(n.one.p),i=n.p.offsetWidth;n.side??=t>innerWidth/2?1:-1;let s=n.side>0?t+22:t-22-i,r=e-34+n.down;if(Ke==="throw"){let a=_a(Ny),o=ci.scale.x*.72*innerHeight/(2*Math.tan(oe.fov*Math.PI/360)*oe.position.length());a.x-o-34>i+14?s=n.side>0?Math.max(s,a.x+o+20):Math.min(s,a.x-o-20-i):r=n.side>0?Math.max(r,a.y+o+14):Math.min(r,a.y-o-44)}s=Qn(s,14,innerWidth-i-14),r=Qn(r,84,innerHeight*.76),n.x=n.x===void 0?s:He(n.x,s,.055),n.y=n.y===void 0?r:He(n.y,r,.055),n.p.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`}}var ie={one:void 0,path:[],canThrow:!1,count:0,voice:0},K0=["school","sats","larch","weekend","weigh","rope","brother","me"];function Uy(n){ie.count++,$c(ie.count),Ke==="throw"&&((ie.count%2===1||ie.count<4)&&mr(n,K0[ie.voice++%K0.length],2.8),gd())}function gd(){let n=ie.count;Xi.heavy=.012+.27*Math.min(1,n/10)**1.7,jt(Cn,{strength:16+n*4.2},1.4),jt(Bn.round,{value:Math.min(1.1,.14+n*.1)},.8),jt(Te,{scale:He(1,.52,ti(Math.min(1,(n-1)/7)))},1.4),jt(Bn.pale,{value:Math.max(0,.8-n*.12)},1.4),Bn.glow.value+=.7,jt(Bn.glow,{value:n*.03},1.6),jt(Wi.light,{value:.05+n*.035},1),ni.low.set({loud:.05+n*.02},1)}function Q0(n,t){let e=n.p.length(),i=Math.sqrt(2*Cn.strength/e)*.96;t.length()<.5&&t.set(-n.p.z,0,n.p.x).setLength(i*.38),t.setY(0).clampLength(.3,i);let s=t.clone().cross(n.p).y/e;Math.abs(s)<i*.28&&t.addScaledVector(be(-n.p.z,0,n.p.x).normalize(),i*.3),n.v.copy(t),n.state="free",n.born=-1,n.onCatch=Uy,v0(t.length(),Qn(n.p.x/10,-.8,.8))}function oh(){let n=_e.round+Math.random()*6.28,t=Gi({at:be(Math.sin(n),0,Math.cos(n)).multiplyScalar(dt.isTall?9:11)});return Q0(t,be(-t.p.z,0,t.p.x).setLength(Math.sqrt(Cn.strength/11)*(.55+Math.random()*.3)).addScaledVector(t.p,-.09)),t}var Oy=(n,t)=>{let e=new js;return e.setFromCamera(new At(n/innerWidth*2-1,1-t/innerHeight*2),oe),e.intersectObject(ci).length>0},ms=!1;or.addEventListener("pointerdown",n=>{Pt.wake();let{clientX:t,clientY:e}=n;if(or.setPointerCapture(n.pointerId),Ke==="sheet"&&!ms&&dt.isReady&&Oy(t,e)){Object.assign(Te,{held:1,fromX:t,fromY:e,toX:0,toY:0}),Pt.air({from:1800,to:3200,seconds:.18,loud:.06});return}if(zs)return void(zs.isDone=!0);let i=Ke==="hole"&&qi.filter(s=>s.uniforms.shown.value>.5).map(s=>[s,_a(s.at)]).find(([,s])=>Math.hypot(s.x-t,s.y-e)<Math.max(44,s.size*.7));if(i)return void(fs=i[0]);ie.canThrow&&(ie.one=Gi({at:ud(t,e),state:"held"}),ie.path=[{p:ie.one.p.clone(),t:n.timeStamp}],Pt.note("glass",74,{loud:.05}))});or.addEventListener("pointermove",n=>{rh.x=n.clientX/innerWidth*2-1,rh.y=n.clientY/innerHeight*2-1,Te.held&&Object.assign(Te,{toX:(n.clientX-Te.fromX)/innerWidth*2,toY:-(n.clientY-Te.fromY)/innerHeight*2}),ie.one&&(ud(n.clientX,n.clientY,ie.one.p),ie.path.push({p:ie.one.p.clone(),t:n.timeStamp}),ie.path.length>6&&ie.path.shift())});for(let n of["pointerup","pointercancel"])or.addEventListener(n,t=>{if(Pt.wake(),Te.held&&(Te.held=0,ms=!0),!ie.one)return;let[e,i]=[ie.path[0],ie.path.at(-1)],s=Math.max(.016,(i.t-e.t)/1e3);Q0(ie.one,t.timeStamp-i.t>90?be():i.p.clone().sub(e.p).divideScalar(s*2.6)),ie.one=void 0});function Ma(){Do.textContent=j0[Ke==="sheet"?"doLet":Ke==="hole"?"doCatch":"doThrow"],Do.hidden=Ke==="bridge"||Ke==="fall"}Do.onclick=()=>{Pt.wake(),Ke==="sheet"?ms=dt.isReady||ms:zs?zs.isDone=!0:Ke==="hole"?fs=qi.find(n=>!n.isSeen):ie.canThrow&&oh()};or.addEventListener("keydown",n=>(n.key===" "||n.key==="Enter")&&(n.preventDefault(),Do.click()));document.addEventListener("visibilitychange",()=>!document.hidden&&Pt.wake());var ah=["idea","job","offer","contract","paid","rated"],qi=ah.map((n,t)=>Object.assign(V0({file:`shots/${t+1}${innerHeight>innerWidth?"-phone":""}.webp`,ring:6.5,phase:-t*1.047+.4,high:.7+t%2*.45}),{key:n})),Po=Object.assign(new Image,{id:"sharp",alt:"Horizon",decoding:"async"});document.body.append(Po);function tm(n){let{x:t,y:e,z:i,w:s}=n.uniforms.box.value;Object.assign(Po.style,{width:`${i*dt.W}px`,height:`${s*dt.H}px`,left:`${(1+t-i)/2*dt.W}px`,top:`${(1-e-s)/2*dt.H}px`,borderRadius:`${s*dt.H*.0275}px`})}var fs,zs;async function em(n,t){zs=n,n.isSeen=!0,n.isDone=!1,n.fit(dt.W,dt.H,dt.isTall),n.mesh.renderOrder=10,Po.src=n.file,tm(n),Pt.air({from:300,to:1400,seconds:.7,loud:.09,wet:.7}),Pt.note("organ",[62,64,66,69,71,74][ah.indexOf(n.key)],{loud:.14,long:1.4,wet:1}),jt(tn.dim,{value:.72},.9),await jt(n.uniforms.near,{value:1},Ne?.5:1.15,Wn),Po.classList.add("shown"),cn.say(n.key,{seconds:t-.8}),await dt.until(()=>n.isDone,t),Po.classList.remove("shown"),cn.hush(),Pt.air({from:1300,to:260,seconds:.6,loud:.06,wet:.7}),jt(tn.dim,{value:0},.9),jt(n.uniforms.shown,{value:0},1.5),await jt(n.uniforms.near,{value:0},Ne?.4:1,Wn),n.mesh.renderOrder=0,zs=void 0}async function By(){Ke="sheet",Ma(),Object.assign(_e,{far:pr(21),high:1.02,round:.6,roll:0}),Bn.lamp.value=dt.isTall?.66:.9,Ge.stars.value=.35,Ge.gas.value=0,await dt.wait(.05),await jp(dt,{to:()=>({..._a(_n.p),size:26}),hold:.8}),Pt.mood("alone",{loud:.35,open:380}),dt.isReady=!0,dt.wait(1.1).then(()=>!ms&&cn.say("years")),dt.wait(6.6).then(()=>!ms&&cn.say("go",{seconds:7})),await dt.until(()=>ms,11),ms=!0,cn.hush(),dt.touched(),Pt.air({from:900,to:180,seconds:2.6,loud:.1,wet:.8}),Pt.hush(1.4),_n.isFree=!0,jt(Bn.lamp,{value:.5},3),dt.during(2.6,n=>_n.p.addScaledVector(be(-Math.cos(_e.round),.2,Math.sin(_e.round)),n*.07)),jt(Ge.stars,{value:1},5),jt(Bn.pale,{value:1.25},2.2),await jt(Te,{fall:1},Ne?3:3.9,n=>1-(1-ti(n))**1.6)}async function zy(){Ke="throw",Ma(),_n.shown=0,_n.light=0,cn.say("nothing",{seconds:3}),await dt.wait(1.5);let n=be(Math.cos(_e.round),0,-Math.sin(_e.round)),t=be(-Math.sin(_e.round),0,-Math.cos(_e.round)),e=be().addScaledVector(n,dt.isTall?7:14).addScaledVector(t,9),i=n.clone().multiplyScalar(-2).addScaledVector(t,-.35);for(let s=0;s<2e3&&e.length()>(dt.isTall?9:10.5);s++)i.addScaledVector(e,-Cn.strength/e.length()**3*.01),e.addScaledVector(i,.01);Object.assign(_n,{p:e,v:i,state:"free",light:1,trail:1,size:1,ring:3.6,path:[],born:-1}),_n.onCatch=s=>{ie.count=1,$c(0),gd(),mr(s,"over",4.6),Pt.mood("night",{loud:.4,open:520,seconds:3})},Pt.note("organ",57,{loud:.06,long:4,wet:1,pan:.7}),await dt.until(()=>_n.isCaught,14),await dt.wait(2.4)}async function ky(){ie.canThrow=!0,dt.touched(),cn.say("throw",{seconds:6});let n=dt.time-2,t=7,e=9;for(;ie.count<e;){let i=ie.count;await dt.until(()=>ie.count>i||dt.idle>t&&dt.time-n>1.7),ie.count===i&&(n=dt.time,t=2.2,oh()),ie.count>2&&cn.hush(),ie.count===4&&Pt.mood("open",{loud:.45,open:620,seconds:2.5}),ie.count===5&&ga("gather",{loud:.035,beat:.42}),ie.count>=5&&jt(On.come,{value:.004*(ie.count-4)},2)}}async function Hy(){cn.hush(),Pt.mood("lift",{loud:.55,open:900,seconds:4}),ga("gather",{loud:.05,beat:.36}),jt(_e,{high:.62,far:pr(19.5),roll:dt.isTall?-.5:-.09},14),jt(Cn,{strength:62},9),Xi.heavy=.42,jt(Te,{scale:.05},9,n=>n*n),dt.during(9,n=>Bn.glow.value=n*n*5),jt(Wi.light,{value:1.5},9,n=>n*n),jt(Ge.gas,{value:.75},14,n=>n**2.4),dt.wait(3).then(()=>mr(xa.at(-1)??_n,"plumb",3)),await dt.during(14,n=>{On.come.value=Math.max(On.come.value,.02+.98*n**2.1),gn.loud=He(.05,.13,n),gn.beat=He(.36,.21,n),ni.low.set({loud:He(.2,.55,n*n),frequency:He(70,130,n)},.4),ni.wind.set({loud:.1*n*n,frequency:He(300,1500,n*n)},.4),_e.shake=Ne?0:n**4*.5})}async function Vy(){gn.figure=null,ie.canThrow=!1,Pt.hush(.12);for(let e of[ni.low,ni.wind])e.set({loud:0},.12);_e.shake=0,Ke="hole",document.body.classList.add("busy"),Ma(),jt(tn.exposure,{value:.16},.7),jt(Wi.light,{value:0},1.1),ci.visible=!1,Xi.slow=.12;let n=Gi({at:be(1.9,0,0),state:"led",size:.5,light:1.8,trail:2});n.isKept=!0,await dt.during(2.3,(e,i)=>{let s=_e.round*-1+2.4+ti(e)*11,r=He(4.6,1.55,ti(e));n.p.set(Math.cos(s)*r,0,Math.sin(s)*r)}),Object.assign(n,{state:"gone",light:0}),_0();let t=Be.heavy.value;tn.exposure.value=2.1,jt(tn.exposure,{value:1},1.8,e=>1-(1-e)**3),Ge.gas.value=1,Xi.slow=.42,dt.during(Ne?.8:2.4,e=>Be.heavy.value=He(t,1,Ne?ti(e):qp(e,1.1))),dt.during(3.2,e=>{On.wave.value.set(He(.5,26,1-(1-e)**2),1-e),_e.shake=Ne?0:(1-e)**2*2.4}),jt(_e,{high:.105,far:pr(15.6),roll:dt.isTall?-.94:-.2},9.5),await dt.wait(1.5),Pt.mood("home",{loud:.8,open:1500,seconds:1.2}),ni.low.set({loud:.35,frequency:90},2),await dt.wait(.8),Pt.theme("organ",{beat:1.05,loud:.42,answer:!1,wet:1}),Pt.theme("organ",{beat:1.05,loud:.2,answer:!1,up:-12,wet:1}),await dt.wait(5.4),ga("whole",{loud:.07,beat:.26}),ie.canThrow=!0,await cn.say("somebody")}function Gy(n,t){for(let e of["key","file","shape"])[n[e],t[e]]=[t[e],n[e]];[n.uniforms.picture.value,t.uniforms.picture.value]=[t.uniforms.picture.value,n.uniforms.picture.value]}async function Wy(){for(let[n,t]of qi.entries())dt.wait(n*.35).then(()=>jt(t.uniforms.shown,{value:1},1.4));for(Pt.mood("warm",{loud:.55,open:1e3,seconds:3}),dt.touched(),await dt.wait(2.6);qi.some(n=>!n.isSeen);){let n=qi.filter(e=>!e.isSeen).sort((e,i)=>ah.indexOf(e.key)-ah.indexOf(i.key))[0];jt(n.uniforms.lit,{value:1},1),await dt.until(()=>fs&&!fs.isSeen,n.key==="idea"?3.4:1.1);let t=fs&&!fs.isSeen?fs:n;fs=void 0,t!==n&&Gy(t,n),t.key==="contract"?await qy(t):await em(t,4.6)}}async function qy(n){n.isSeen=!0;let t=oe.position.clone().multiplyScalar(.47),e=be(1,0,0).applyQuaternion(oe.quaternion),i=be(0,1,0).applyQuaternion(oe.quaternion);t.addScaledVector(i,.62);let s=[0,1].map(l=>Gi({at:t.clone().addScaledVector(e,l?4:-4),state:"led",tint:l?[1,.8,.52]:[1,.5,.16],light:.7,size:1.35}));for(let l of s)l.isKept=!0;jt(tn.dim,{value:.5},1.4);let r={r:3.6,a:.15,light:.9},a=!0;(async()=>{for(;a;)await dt.during(.05,()=>{r.a+=.016*(2.6/Math.max(r.r,.7))**1.1,s.forEach((l,c)=>{let h=r.a+c*Math.PI;l.p.copy(t).addScaledVector(e,Math.cos(h)*r.r).addScaledVector(i,Math.sin(h)*r.r*.42).addScaledVector(oe.position,.02*Math.sin(h)),l.light=r.light})})})(),Pt.note("organ",57,{loud:.16,long:3,pan:-.6,wet:1}),Pt.note("organ",64,{loud:.14,long:3,pan:.6,wet:1,late:.5}),mr(s[0],"need",3.4,{side:1,down:-18}),dt.wait(.8).then(()=>mr(s[1],"love",3.2,{side:-1,down:44})),await jt(r,{r:.85},3.4,ti);let o=[Gi({at:s[0].p,state:"led",size:.4}),Gi({at:s[1].p,state:"led",size:.4})];await dt.during(.9,l=>o.forEach((c,h)=>c.p.lerpVectors(s[h].p,s[1-h].p,Wn(l)).addScaledVector(i,Math.sin(l*3.14)*(h?-.3:.3))));for(let l of o)l.state="gone";Pt.thump({note:38,loud:.5});for(let[l,c]of[50,57,62,66,69,74].entries())Pt.note("organ",c,{loud:.13,long:3.4,wet:1,late:l*.03});Pt.note("glass",86,{loud:.12,wet:1}),dt.during(.5,l=>r.light=He(.9,4.2,l)).then(()=>jt(r,{light:2.4},1.4)),await dt.wait(1.7),await em(n,5.2),a=!1,await dt.wait(.1);for(let l of s)Object.assign(l,{state:"free",isCaught:!0,born:-1,ring:4+Math.random(),v:be(-l.p.z,0,l.p.x).setLength(2.4)})}async function Xy(){cn.hush(),fs=void 0,Pt.mood("tense",{loud:.55,open:800,seconds:1.2}),ga("broken",{loud:.05,beat:.3});let n=Math.PI/2-_e.round-.5,t=Gi({at:be(Math.cos(n),0,Math.sin(n)).multiplyScalar(6.4),state:"led",light:2.2,size:1.5,trail:2,tint:[1,.34,.1]});t.isKept=!0;let e=Math.sqrt(Cn.strength/6.4)*Cn.slow;await dt.during(1.6,(o,l)=>{let c=n+l*e/6.4;t.p.set(Math.cos(c)*6.4,.1,Math.sin(c)*6.4)}),Pt.air({from:260,to:3e3,seconds:.9,loud:.24,wet:.7}),Pt.note("gong",37,{loud:.3,wet:1});let i=t.p.clone(),s=be(-.92,1,.1).applyQuaternion(oe.quaternion).normalize();jt(On.shake,{value:Ne?.25:1},.5),dt.during(7,(o,l)=>{t.p.copy(i).addScaledVector(s,l*.8+l*l*.26),t.light=2.2*(1-o*.85)}).then(()=>t.state="gone"),mr(t,"left",4.6),dt.during(1.6,o=>_e.shake=Ne?0:(1-o)*1.1),await dt.wait(.7),await cn.say("broken",{seconds:3.1});let r=Math.PI/2-_e.round+1.15,a=Gi({at:be(Math.cos(r),.12,Math.sin(r)).multiplyScalar(13),state:"led",light:2,size:1.15,trail:2.4,tint:[1,.78,.46]});a.isKept=!0,cn.say("seen",{seconds:4.6}),mr(a,"kept",5),Pt.note("organ",57,{loud:.16,long:3,wet:1}),await dt.during(3.6,o=>{let l=He(13,5.6,ti(o)),c=r-ti(o)*2+0;a.p.set(Math.cos(c)*l,.12,Math.sin(c)*l)}),jt(On.shake,{value:0},1.2),$c(6),Pt.mood("home",{loud:.7,open:1300,seconds:.8}),ga("whole",{loud:.08,beat:.25}),dt.during(1.6,o=>On.wave.value.set(He(4,22,o),(1-o)*.6)),Object.assign(a,{state:"free",isCaught:!0,born:-1,ring:5.6,v:be(a.p.z,0,-a.p.x).setLength(1.6)}),await dt.wait(3.2)}async function Yy(){cn.hush(),Ke="fall",Ma(),ie.canThrow=!1;for(let t of qi)jt(t.uniforms.shown,{value:0},.8);Pt.mood("lift",{loud:.8,open:1800,seconds:2}),gn.beat=.17,ni.wind.set({loud:.16,frequency:1800},2.5),Xi.heavy=1;for(let t of xa)Object.assign(t,{state:"led"}),jt(t,{trail:0},1.1),jt(t,{light:0},3,e=>e*e);let n=xa.map(t=>t.p.clone());dt.during(3,t=>xa.forEach((e,i)=>n[i]&&e.p.copy(n[i]).multiplyScalar(Math.max(.02,1-ti(t))).applyAxisAngle(be(0,1,0),-t*t*9))),jt(Ge.gas,{value:0},3.4,t=>t**1.5),jt(_e,{far:pr(12),high:.2},4.2,t=>t*t),await jt(On.fall,{value:1},4,t=>t**1.35),gn.figure=null,Pt.hush(.08);for(let t of[ni.low,ni.wind])t.set({loud:0},.08);Ge.stars.value=.25,On.glow.value=0,Wi.light.value=.035,await dt.wait(1.7),tn.bloom.value=.3,dt.during(.9,t=>(Wi.light.value=.035+t*t*26,Wi.size.value=1+t*7)),Pt.note("glass",81,{loud:.06,wet:1}),await jt(tn.white,{value:1},1,t=>t**2.2)}function $y(){if(Ke="bridge",Ma(),md.replaceChildren(),document.body.classList.replace("busy","morning"),document.body.classList.add("morning","white"),Object.assign(tn.bloom,{value:.12}),tn.exposure.value=.74,tn.split.value=7e-4,tn.warm.value=.6,tn.dim.value=0,ps.group.position.set(0,we(0),.05),ps.group.rotation.y=2.55,ps.pose("stand"),qn.group.position.set(14.2,we(14.2),0),qn.group.rotation.y=-Math.PI/2,qn.lantern.light=1,qn.pose("walk"),dt.isTall)return void Object.assign(en,{x:0,y:5,z:47/(Math.tan(74*Math.PI/360)*fn.aspect),tx:0,ty:18,tz:0,fov:74});let n=Math.tan(34*Math.PI/360);Object.assign(en,{x:0,y:.4,z:Math.max(60,50.5/(n*fn.aspect)),tx:0,ty:-3.4,tz:0,fov:34})}function Zy(n,t,e=Wn){let[i,s]=[be(en.x,en.y,en.z),be(n.x,n.y,n.z)],[r,a]=[be(en.tx,en.ty,en.tz),be(n.tx,n.ty,n.tz)],[o,l]=[i.clone().sub(r),s.clone().sub(a)],[c,h]=[o.length(),l.length()],[u,p,f]=[en.fov,be(),be()];return dt.during(t,g=>{let M=e(g),m=c*(h/c)**M,d=(c-m)/(c-h);p.lerpVectors(r,a,d),f.copy(o).normalize().lerp(l.clone().normalize(),M).setLength(m).add(p),Object.assign(en,{x:f.x,y:f.y,z:f.z,tx:p.x,ty:p.y,tz:p.z,fov:He(u,34,M)})})}async function Jy(){$y(),tn.white.value=1,await dt.wait(.7),y0(3),Vi.strong.value=1,await dt.during(Ne?1.5:3.4,i=>Vi.reveal.value=i),await dt.wait(.7),Pt.mood("open",{loud:.35,open:700,seconds:4}),ni.river.set({loud:.035},4),ni.wind.set({loud:.02,frequency:520},4);for(let[i,s]of[1.6,4.4,8.3,13,19].entries())M0(s,i%3-1,i%2*3);jt(tn.white,{value:0},5.4,ti),dt.wait(1.9).then(()=>jt(Vi.strong,{value:0},3.2)),dt.wait(2.4).then(()=>document.body.classList.remove("white")),await dt.wait(3.1);let n=dt.isTall?{x:-3.1,y:1.9,z:8.2,tx:.55,ty:1.45,tz:0}:{x:-3.4,y:1.75,z:7.6,tx:1.05,ty:1.55,tz:0};Zy(n,Ne?3:12.5),await dt.wait(4.2),id(1);let t=dt.during(15.5,(i,s)=>{let r=Math.max(1.42,14.2-s*.86);qn.group.position.set(r,we(r),0)});for(let i=0;i<11;i++)id(5.4+i*.66);await dt.wait(5.2),ps.lookAt(qn.group),await dt.wait(2.2),dt.during(2.4,i=>ps.group.rotation.y=He(2.55,1.5,Wn(i))),await t,qn.pose("stand"),qn.lookAt(ps.group),Wu.forEach((i,s)=>{Pt.note("organ",i,{loud:.2,long:s===3?4:1.1,late:s*1.05,wet:1}),Pt.note("organ",i-12,{loud:.1,long:s===3?4:1.1,late:s*1.05,wet:1})}),Pt.mood("home",{loud:.5,open:1e3,seconds:3}),qn.pose("lift",.55),dt.wait(1.4).then(()=>ps.pose("reach",.7)),jt(en,dt.isTall?{x:-1.5,y:1.95,z:7.2,tx:.8,ty:1.45}:{x:-1.7,y:1.85,z:6.2,tx:.95,ty:1.55},12,ti),await dt.wait(5.6),await cn.say("name",{seconds:3.4}),await dt.wait(.6),await cn.say("bring",{seconds:4.6}),await dt.wait(.6);let e=qn.lantern.position(be()).project(fn);document.body.classList.remove("morning"),ni.river.set({loud:0},2),await cn.end({from:{x:(e.x*.5+.5)*innerWidth,y:(.5-e.y*.5)*innerHeight,size:60}})}var fr={throw(){Xu(),ms=dt.isReady=!0,Ke="throw",Te.fall=1,Bn.pale.value=1.25,_n.isFree=!0,Ge.gas.value=0,Object.assign(_e,{far:pr(21),high:1.02,round:.6,roll:0})},grow(){fr.throw(),ie.count=9,gd(),ie.canThrow=!0;for(let n=0;n<9;n++)oh()},stand(){fr.grow(),Object.assign(_e,{high:.62,far:pr(19.5),roll:dt.isTall?-.5:-.09}),Cn.strength=62,Xi.heavy=Be.heavy.value=.42,On.come.value=1,Ge.gas.value=.75,Wi.light.value=1.5},moments(){fr.stand(),Lo.clear(),Ke="hole",document.body.classList.add("busy"),ci.visible=!1,Wi.light.value=0,Be.heavy.value=Ge.gas.value=1,Cn.slow=Xi.slow=.42,Object.assign(_e,{high:.105,far:pr(15.6),roll:dt.isTall?-.94:-.2})}},pd={sheet:By,first:zy,throw:ky,grow:Hy,stand:Vy,moments:Wy,trouble:Xy,fall:Yy,bridge:Jy};async function Ky(n){let t=Object.keys(pd);n!=="sheet"&&(fr[n]??{first:fr.throw,trouble:fr.moments,fall:fr.moments,bridge:()=>Xu()}[n])();for(let e of t.slice(t.indexOf(n)))dt.act=e,globalThis.ascent?.bookmark(e).catch(()=>{}),await pd[e]()}dt.start();hd(0);var nm;globalThis.ascent?.onSpot?.(n=>nm=Object.hasOwn(pd,n)?n:void 0);globalThis.film=Object.assign(dt,{view:_e,space:Be,hole:Ge,swarm:On,look:tn,cam:en,gorge:nd,pictures:qi,hand:ie,guests:xa,words:cn,throwOne:oh,to:Xi,onPage:_a,paper:ci,get state(){return Ke},get seen(){return qi.filter(n=>n.isSeen).length}});await dt.wait(.25);Ky(nm??"sheet");
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
