await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var l0=0,Ju=1,h0=2;var Cr=1,u0=2,Do=3,Ks=0,Wn=1,Pt=2,Ir=0,No=1,_i=2,Ku=3,ju=4,Al=5;var Lr=100,d0=101,f0=102,p0=103,m0=104,g0=200,Rl=201,x0=202,v0=203,Qu=204,Ia=205,y0=206,_0=207,b0=208,M0=209,w0=210,S0=211,E0=212,T0=213,A0=214,tl=0,nl=1,il=2,xo=3,sl=4,rl=5,ol=6,al=7,ed=0,R0=1,C0=2,Ji=0,td=1,nd=2,id=3,sd=4,rd=5,od=6,ad=7,ku="attached",I0="detached",cd=300,ys=301,js=302,La=303,Pa=304,gs=1e3,qi=1001,cl=1002,Ht=1003,Cl=1004;var ld=1005;var cn=1006,L0=1007;var Di=1008;var Kn=1009,hd=1010,ud=1011,Uo=1012,Il=1013,oi=1014,Mn=1015,jn=1016,Ll=1017,Pl=1018,Pr=1020,dd=35902,fd=35899,pd=1021,md=1022,ai=1023,Yi=1026,Ki=1027,Fo=1028,Dl=1029,Qs=1030,Nl=1031;var Ul=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Hl=37492,Vl=37496,Gl=37488,Wl=37489,Oa=37490,ql=37491,Xl=37808,Yl=37809,Zl=37810,$l=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,ch=36495,lh=36283,hh=36284,Ba=36285,uh=36286;var la=2300,ll=2301,jc=2302,Hu=2303,Vu=2400,Gu=2401,Wu=2402;var P0=3200;var dh=0,D0=1,qn="",Vn="srgb",Mr="srgb-linear",ha="linear",Mt="srgb";var Qc=7680;var N0=519,U0=512,F0=513,O0=514,gd=515,B0=516,z0=517,xd=518,vd=519,yd=35044,Oo=35048;var _d="300 es",xi=2e3,vo=2001;function $x(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jx.Float16Array=Float16Array);function Kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=yo("canvas");return i.style.display="block",i}var Sp={},_o=null;function ua(...i){let e="THREE."+i.shift();_o?_o("log",e,...i):console.log(e,...i)}function H0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=H0(i);let e="THREE."+i.shift();if(_o)_o("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=H0(i);let e="THREE."+i.shift();if(_o)_o("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xi(...i){let e=i.join(" ");e in Sp||(Sp[e]=!0,We(...i))}function V0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var G0={[tl]:tl,[il]:ol,[sl]:sl,[xo]:rl,[nl]:nl,[ol]:il,[al]:al,[rl]:xo},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fu=Math.PI/180,hl=180/Math.PI;function er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function jx(i,e){return(i%e+e)%e}function pu(i,e,t){return(1-t)*i+t*e}function fh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function q0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*y;p<0&&(f=-f,d=-d,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);m=Math.sin(m*_)/w,a=Math.sin(a*_)/w,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+y*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+y*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new G,Ep=new $t,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],_=s[1],w=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=o*y+a*_+c*T,r[3]=o*p+a*w+c*S,r[6]=o*m+a*M+c*v,r[1]=l*y+h*_+u*T,r[4]=l*p+h*w+u*S,r[7]=l*m+h*M+u*v,r[2]=f*y+d*_+g*T,r[5]=f*p+d*w+g*S,r[8]=f*m+d*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new Ze,Tp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var ut=Qx();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jr===void 0&&(Jr=yo("canvas")),Jr.width=e.width,Jr.height=e.height;let s=Jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e1=0,bo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var t1=0,vu=new G,Dn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qi,s=qi,r=cn,o=Di,a=ai,c=Kn,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=er(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=cd;Dn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(d+1)/2,T=(m+1)/2,S=(h+f)/4,v=(u+y)/4,E=(g+p)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,y,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n1,e,i1)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),zs.crossVectors(n,ti),zs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),zs.crossVectors(n,ti)),zs.normalize(),Mc.crossVectors(ti,zs),s[0]=zs.x,s[4]=Mc.x,s[8]=ti.x,s[1]=zs.y,s[5]=Mc.y,s[9]=ti.y,s[2]=zs.z,s[6]=Mc.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],w=n[7],M=n[11],T=n[15],S=s[0],v=s[4],E=s[8],I=s[12],L=s[1],U=s[5],B=s[9],C=s[13],D=s[2],O=s[6],Y=s[10],W=s[14],z=s[3],V=s[7],Z=s[11],le=s[15];return r[0]=o*S+a*L+c*D+l*z,r[4]=o*v+a*U+c*O+l*V,r[8]=o*E+a*B+c*Y+l*Z,r[12]=o*I+a*C+c*W+l*le,r[1]=h*S+u*L+f*D+d*z,r[5]=h*v+u*U+f*O+d*V,r[9]=h*E+u*B+f*Y+d*Z,r[13]=h*I+u*C+f*W+d*le,r[2]=g*S+y*L+p*D+m*z,r[6]=g*v+y*U+p*O+m*V,r[10]=g*E+y*B+p*Y+m*Z,r[14]=g*I+y*C+p*W+m*le,r[3]=_*S+w*L+M*D+T*z,r[7]=_*v+w*U+M*O+T*V,r[11]=_*E+w*B+M*Y+T*Z,r[15]=_*I+w*C+M*W+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15],_=c*d-l*f,w=a*d-l*u,M=a*f-c*u,T=o*d-l*h,S=o*f-c*h,v=o*u-a*h;return t*(y*_-p*w+m*M)-n*(g*_-p*T+m*S)+s*(g*w-y*T+m*v)-r*(g*M-y*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],_=t*a-n*o,w=t*c-s*o,M=t*l-r*o,T=n*c-s*a,S=n*l-r*a,v=s*l-r*c,E=h*y-u*g,I=h*p-f*g,L=h*m-d*g,U=u*p-f*y,B=u*m-d*y,C=f*m-d*p,D=_*C-w*B+M*U+T*L-S*I+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(a*C-c*B+l*U)*O,e[1]=(s*B-n*C-r*U)*O,e[2]=(y*v-p*S+m*T)*O,e[3]=(f*S-u*v-d*T)*O,e[4]=(c*L-o*C-l*I)*O,e[5]=(t*C-s*L+r*I)*O,e[6]=(p*M-g*v-m*w)*O,e[7]=(h*v-f*M+d*w)*O,e[8]=(o*B-a*L+l*E)*O,e[9]=(n*L-t*B-r*E)*O,e[10]=(g*S-y*M+m*_)*O,e[11]=(u*M-h*S-d*_)*O,e[12]=(a*I-o*U-c*E)*O,e[13]=(t*U-n*I+s*E)*O,e[14]=(y*w-g*T-p*_)*O,e[15]=(h*T-u*w+f*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,p=o*u,m=a*u,_=c*l,w=c*h,M=c*u,T=n.x,S=n.y,v=n.z;return s[0]=(1-(y+m))*T,s[1]=(d+M)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+w)*v,s[9]=(p-_)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Kr.set(s[0],s[1],s[2]).length(),a=Kr.set(s[4],s[5],s[6]).length(),c=Kr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let l=1/o,h=1/a,u=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===xi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new G,Ei=new Je,n1=new G(0,0,0),i1=new G(1,1,1),zs=new G,Mc=new G,ti=new G,Rp=new Je,Cp=new $t,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s1=0,Ip=new G,jr=new $t,hs=new Je,wc=new G,jo=new G,r1=new G,o1=new $t,Lp=new G(1,0,0),Pp=new G(0,1,0),Dp=new G(0,0,1),Np={type:"added"},a1={type:"removed"},Qr={type:"childadded",child:null},yu={type:"childremoved",child:null},_u=!0,bu=!0,Kt=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Nn,n=new $t,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ze}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=_u,this.matrixWorldAutoUpdate=bu,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Lp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Dp,e)}translateOnAxis(e,t){return Ip.copy(e).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wc.copy(e):wc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(jo,wc,this.up):hs.lookAt(wc,jo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(hs),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Np),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Np),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,r1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,o1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu=e}};Kt.DEFAULT_UP=new G(0,1,0);var Zt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=jx(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mu(o,r,e+1/3),this.g=Mu(o,r,e),this.b=Mu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=X0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return ut.workingToColorSpace(Pn.copy(this),e),Math.round(lt(Pn.r*255,0,255))*65536+Math.round(lt(Pn.g*255,0,255))*256+Math.round(lt(Pn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Vn){ut.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(xr),Ti.s===0&&(Ti.h=xr.h),xr.s===0&&(xr.h=Ti.h);let n=pu(Ti.h,xr.h,t),s=pu(Ti.s,xr.s,t),r=pu(Ti.l,xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ve;Ve.NAMES=X0;var Ii=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new G,us=new G,wu=new G,ds=new G,eo=new G,to=new G,Up=new G,Su=new G,Eu=new G,Tu=new G,Au=new pt,Ru=new pt,Cu=new pt,So=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),us.subVectors(n,t),wu.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(us),c=Ai.dot(wu),l=us.dot(us),h=us.dot(wu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(o,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(e,t),Ru.fromBufferAttribute(e,n),Cu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Au,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Cu,r.z),o}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),us.subVectors(e,t),Ai.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ai.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;eo.subVectors(s,n),to.subVectors(r,n),Su.subVectors(e,n);let c=eo.dot(Su),l=to.dot(Su);if(c<=0&&l<=0)return t.copy(n);Eu.subVectors(e,s);let h=eo.dot(Eu),u=to.dot(Eu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(eo,o);Tu.subVectors(e,r);let d=eo.dot(Tu),g=to.dot(Tu);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(to,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Up.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Up,a);let m=1/(p+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(eo,o).addScaledVector(to,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qo),Ec.subVectors(this.max,Qo),no.subVectors(e.a,Qo),io.subVectors(e.b,Qo),so.subVectors(e.c,Qo),!Iu(l1,no,io,so,Ec)))return!1;ks.subVectors(io,no),Hs.subVectors(so,io),vr.subVectors(no,so);let t=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-vr.z,vr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,vr.z,0,-vr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-vr.y,vr.x,0];return Iu(t,no,io,so,Ec)?(Tc.crossVectors(ks,Hs),t=[Tc.x,Tc.y,Tc.z],Iu(t,no,io,so,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new G,new G,new G,new G,new G,new G,new G,new G],Ri=new G,Sc=new Li,no=new G,io=new G,so=new G,ks=new G,Hs=new G,vr=new G,Qo=new G,Ec=new G,Tc=new G,yr=new G,l1=[1,0,0,0,1,0,0,0,1];function Iu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yr.fromArray(i,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),c=e.dot(yr),l=t.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nn=new G,Ac=new Le,h1=0,gn=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):q0(e,this.array)}};var pa=class extends gn{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ma=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},u1=new Li,ea=new G,Lu=new G,$i=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Lu)),this.expandByPoint(ea.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},d1=0,gi=new Je,Pu=new Kt,ro=new G,ni=new Li,ta=new Li,Gi=new G,Rc=new G,Cc=new G,Ft=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($x(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Rc.addVectors(this.boundingBox.min,ni.min),Cc.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Rc),this.boundingBox.expandByPoint(Cc)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Rc.addVectors(ni.min,ta.min),Cc.addVectors(ni.max,ta.max),ni.expandByPoint(Rc),ni.expandByPoint(Cc)):(ni.expandByPoint(ta.min),ni.expandByPoint(ta.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gi.fromBufferAttribute(a,l),c&&(ro.fromBufferAttribute(e,l),Gi.add(ro)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,c[I]=new G;let h=new G,u=new G,f=new G,d=new Le,g=new Le,y=new Le,p=new G,m=new G;function _(I,L,U){l[I]=l[L]=l[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,U),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,L),y.fromBufferAttribute(r,U),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(B),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(B),a[I].add(p),a[L].add(p),a[U].add(p),c[I].add(m),c[L].add(m),c[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,L=w.length;I<L;++I){let U=w[I],B=U.start,C=U.count;for(let D=B,O=Math.min(e.count,B+C);D<O;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new G,T=new G,S=new G,v=new G;function E(I){S.fromBufferAttribute(s,I),v.copy(S);let L=a[I];M.copy(L),M.sub(S.multiplyScalar(S.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,L);let B=T.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,L=n.count;I<L;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new gn(f,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=er()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new G,xa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ph(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):q0(e,this.data.array)}},Du=new G,f1=new G,p1=new Ze,Ci=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Du.subVectors(n,t).cross(f1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p1.getNormalMatrix(e),s=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m1=0,xs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=er(),this.name="",this.type="Material",this.blending=No,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=Ia,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qc,this.stencilZFail=Qc,this.stencilZPass=Qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wr=class extends xs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo,na=new G,ao=new G,co=new G,lo=new Le,ia=new Le,Y0=new Je,Ic=new G,sa=new G,Lc=new G,Op=new Le,Nu=new Le,Bp=new Le,Eo=class extends Kt{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fl(t,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new xa(n,3,0,!1)),oo.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=oo,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),Y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pc(Ic.set(-.5,-.5,0),co,o,ao,s,r),Pc(sa.set(.5,-.5,0),co,o,ao,s,r),Pc(Lc.set(.5,.5,0),co,o,ao,s,r),Op.set(0,0),Nu.set(1,0),Bp.set(1,1);let a=e.ray.intersectTriangle(Ic,sa,Lc,!1,na);if(a===null&&(Pc(sa.set(-.5,.5,0),co,o,ao,s,r),Nu.set(0,1),a=e.ray.intersectTriangle(Ic,Lc,sa,!1,na),a===null))return;let c=e.ray.origin.distanceTo(na);c<e.near||c>e.far||t.push({distance:c,point:na.clone(),uv:So.getInterpolation(na,Ic,sa,Lc,Op,Nu,Bp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pc(i,e,t,n,s,r){lo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*lo.x-s*lo.y,ia.y=s*lo.x+r*lo.y):ia.copy(lo),i.copy(e),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(Y0)}var ps=new G,Uu=new G,Dc=new G,Nc=new G,To=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uu.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Nc.copy(this.origin).sub(Uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dc),a=Nc.dot(this.direction),c=-Nc.dot(Dc),l=Nc.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uu).addScaledVector(Dc,f),d}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,w=n.z-o.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(h),v,E,I,L,U,B,C,D,O,Y,W,z;if(M>=T&&M>=S?(I=c,B=u,O=g,z=m,c>=0?(v=l,E=h,L=f,U=d,C=y,D=p,Y=_,W=w):(v=h,E=l,L=d,U=f,C=p,D=y,Y=w,W=_)):T>=S?(I=l,B=f,O=y,z=_,l>=0?(v=h,E=c,L=d,U=u,C=p,D=g,Y=w,W=m):(v=c,E=h,L=u,U=d,C=g,D=p,Y=m,W=w)):(I=h,B=d,O=p,z=w,h>=0?(v=c,E=l,L=u,U=f,C=g,D=y,Y=m,W=_):(v=l,E=c,L=f,U=u,C=y,D=g,Y=_,W=m)),I===0)return null;let V=v/I,Z=E/I,le=1/I,de=L-V*B,Ue=U-Z*B,Q=C-V*O,he=D-Z*O,xe=Y-V*z,Ae=W-Z*z,ve=xe*he-Ae*Q,Pe=de*Ae-Ue*xe,gt=Q*Ue-he*de;if(s){if(ve<0||Pe<0||gt<0)return null}else if((ve<0||Pe<0||gt<0)&&(ve>0||Pe>0||gt>0))return null;let ze=ve+Pe+gt;if(ze===0)return null;let rt=le*(ve*B+Pe*O+gt*z);return(ze>0?rt<0:rt>0)?null:this.at(rt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ao=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zp=new Je,_r=new To,Uc=new $i,kp=new G,Fc=new G,Oc=new G,Bc=new G,Hp=new G,Vp=new G,Gp=new G,zc=new Le,kc=new Le,Hc=new Le,Fu=new pt,Vc=new pt,Wp=new G,Gc=new G,Ke=class extends Kt{constructor(e=new Ft,t=new Ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Vc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Fu.fromBufferAttribute(o[l],t),a?Vc.addScaledVector(Fu,u):Vc.addScaledVector(Fu.sub(n),u))}n.add(Vc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(Uc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Uc,kp)===null||_r.origin.distanceToSquared(kp)>(e.far-e.near)**2))&&(zp.copy(r).invert(),_r.copy(e.ray).applyMatrix4(zp),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){let S=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=Wc(this,m,e,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);s=Wc(this,o,e,n,l,h,u,_,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){let S=M,v=M+1,E=M+2;s=Wc(this,m,e,n,l,h,u,S,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=p,w=p+1,M=p+2;s=Wc(this,o,e,n,l,h,u,_,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function g1(i,e,t,n,s,r,o,a){let c;if(e.side===Wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ks,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gc);return l<t.near||l>t.far?null:{distance:l,point:Gc.clone(),object:i}}function Wc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Fc),i.getVertexAttribute("position",c,Oc),i.getVertexAttribute("position",l,Bc);let h=g1(i,e,t,n,Fc,Oc,Bc,Wp);if(h){let u=new G;So.getBarycoord(Wp,Fc,Oc,Bc,u),s&&(i.getVertexAttribute("uv",a,zc),i.getVertexAttribute("uv",c,kc),i.getVertexAttribute("uv",l,Hc),h.uv=new Le().addScaledVector(zc,u.x).addScaledVector(kc,u.y).addScaledVector(Hc,u.z)),r&&(i.getVertexAttribute("uv1",a,zc),i.getVertexAttribute("uv1",c,kc),i.getVertexAttribute("uv1",l,Hc),h.uv1=new Le().addScaledVector(zc,u.x).addScaledVector(kc,u.y).addScaledVector(Hc,u.z)),o&&(i.getVertexAttribute("normal",a,Hp),i.getVertexAttribute("normal",c,Vp),i.getVertexAttribute("normal",l,Gp),h.normal=new G().addScaledVector(Hp,u.x).addScaledVector(Vp,u.y).addScaledVector(Gp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};So.getNormal(Fc,Oc,Bc,f.normal),h.face=f,h.barycoord=u}return h}var ra=new pt,qp=new pt,Xp=new pt,Yp=new pt,oa=new pt,qc=new G,Ou=new $i,Zp=new Je,Bu=new To,va=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qc),this.boundingSphere.expandByPoint(qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(s),e.ray.intersectsSphere(Ou)!==!1&&(Zp.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===I0?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;qp.fromBufferAttribute(s.attributes.skinIndex,e),Xp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ra.copy(t),t.set(0,0,0,0)):(ra.set(t.x,t.y,t.z,1),t.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xp.getComponent(r);if(o!==0){let a=qp.getComponent(r);Yp.copy(ra).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Yp,o)}}return t.isVector4&&(t.w=ra.w),t.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ht,h=Ht,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=new Je,x1=new Je,ya=class i{constructor(e=[],t=[]){this.uuid=er(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:x1;$p.multiplyMatrices(a,t[r]),$p.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,ai,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(We("Skeleton: No bone found with UUID:",r),o=new Ro),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},yi=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new Je,Jp=new Je,Xc=[],Kp=new Li,v1=new Je,aa=new Ke,ca=new $i,Gs=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),Kp.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(Kp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),ca.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),Jp.multiplyMatrices(n,ho),aa.matrixWorld=Jp,aa.raycast(e,Xc);for(let o=0,a=Xc.length;o<a;o++){let c=Xc[o];c.instanceId=r,c.object=this,t.push(c)}Xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Fo,Mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new $i,y1=new Le(.5,.5),Yc=new G,Ws=class{constructor(e=new Ci,t=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],_=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,m-g,T-_).normalize(),s[1].setComponents(l+o,d+h,m+g,T+_).normalize(),s[2].setComponents(l+a,d+u,m+y,T+w).normalize(),s[3].setComponents(l-a,d-u,m-y,T-w).normalize(),n)s[4].setComponents(c,f,p,M).normalize(),s[5].setComponents(l-c,d-f,m-p,T-M).normalize();else if(s[4].setComponents(l-c,d-f,m-p,T-M).normalize(),t===xi)s[5].setComponents(l+c,d+f,m+p,T+M).normalize();else if(t===vo)s[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=y1.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yc.x=s.normal.x>0?e.max.x:e.min.x,Yc.y=s.normal.y>0?e.max.y:e.min.y,Yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new Je,pl=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Dn{constructor(e=[],t=ys,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Dn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Dn{constructor(e,t,n=oi,s,r,o,a=Ht,c=Ht,l,h=Yi,u=1){if(h!==Yi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Pi{constructor(e,t=oi,n=ys,s,r,o=Ht,a=Ht,c,l=Yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qs=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(y,p,m,_,w,M,T,S,v,E,I){let L=M/v,U=T/E,B=M/2,C=T/2,D=S/2,O=v+1,Y=E+1,W=0,z=0,V=new G;for(let Z=0;Z<Y;Z++){let le=Z*U-C;for(let de=0;de<O;de++){let Ue=de*L-B;V[y]=Ue*_,V[p]=le*w,V[m]=D,l.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(de/v),u.push(1-Z/E),W+=1}}for(let Z=0;Z<E;Z++)for(let le=0;le<v;le++){let de=f+le+O*Z,Ue=f+le+O*(Z+1),Q=f+(le+1)+O*(Z+1),he=f+(le+1)+O*Z;c.push(de,Ue,he),c.push(Ue,Q,he),z+=6}a.addGroup(d,z,I),d+=z,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sr=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],p=n/2,m=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function _(){let M=new G,T=new G,S=0,v=(t-e)/n;for(let E=0;E<=r;E++){let I=[],L=E/r,U=L*(t-e)+e;for(let B=0;B<=s;B++){let C=B/s,D=C*c+a,O=Math.sin(D),Y=Math.cos(D);T.x=U*O,T.y=-L*n+p,T.z=U*Y,u.push(T.x,T.y,T.z),M.set(O,v,Y).normalize(),f.push(M.x,M.y,M.z),d.push(C,1-L),I.push(g++)}y.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let L=y[I][E],U=y[I+1][E],B=y[I+1][E+1],C=y[I][E+1];(e>0||I!==0)&&(h.push(L,U,C),S+=3),(t>0||I!==r-1)&&(h.push(U,B,C),S+=3)}l.addGroup(m,S,0),m+=S}function w(M){let T=g,S=new Le,v=new G,E=0,I=M===!0?e:t,L=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*L,0),f.push(0,L,0),d.push(.5,.5),g++;let U=g;for(let B=0;B<=s;B++){let D=B/s*c+a,O=Math.cos(D),Y=Math.sin(D);v.x=I*Y,v.y=p*L,v.z=I*O,u.push(v.x,v.y,v.z),f.push(0,L,0),S.x=O*.5+.5,S.y=Y*.5*L+.5,d.push(S.x,S.y),g++}for(let B=0;B<s;B++){let C=T+B,D=U+B;M===!0?h.push(D,D+1,C):h.push(D+1,D,C),E+=3}l.addGroup(m,E,M===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wa=class i extends Ft{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new G,f=new Le,d=new G,g=new G,y=new G,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=t;_++){let w=n+_*h*s,M=Math.sin(w),T=Math.cos(w);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let v=c[3*S+0]*M,E=c[3*S+1],I=c[3*S+0]*T;l.push(v,E,I)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let M=w+_*e.length,T=M,S=M+e.length,v=M+e.length+1,E=M+1;r.push(T,S,E),r.push(v,E,S)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ii=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let w=0;w<l;w++){let M=w*u-r;g.push(M,-_,0),y.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let w=_+l*m,M=_+l*(m+1),T=_+1+l*(m+1),S=_+1+l*m;d.push(w,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new G,d=new G,g=new G;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,_=(s+1)*(y-1)+p-1,w=(s+1)*(y-1)+p,M=(s+1)*y+p;c.push(m,_,M),c.push(_,w,M)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qp(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Z0={clone:Dr,merge:Un},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sa=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-n;break;case Wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,c=2*n-t;break;case Wu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*y+.5*g,M=d*p-d*y;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+_*o[l+T]+w*o[c+T]+M*o[u+T];return r}},xl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},vl=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Xs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*y+o[c+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let y=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],w=u[m+1],M=e*f+g*2,T=h[M],S=h[M+1],v=S1(n,t,_,T,s);r[g]=$0(v,y,w,S,p)}return r}};function $0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function w1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function S1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=w1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uo(t,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uo(e.times,Array),values:uo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zc(e.settings)&&(n.settings={inTangents:uo(e.settings.inTangents,Array),outTangents:uo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case jc:t=this.InterpolantFactoryMethodSmooth;break;case Hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return jc;case this.InterpolantFactoryMethodBezier:return Hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zc(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zc(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ge("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Kx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function e0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ll;var Ys=class extends ri{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=la;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var bl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="number";var Ml=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)$t.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ta=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends ri{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=la;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};wl.prototype.ValueTypeName="vector";var el={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(n0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!n0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function n0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},J0=new Sl,Co=class{constructor(e){this.manager=e!==void 0?e:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new WeakMap,El=class extends Co{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=el.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=fo.get(o);u===void 0&&(u=[],fo.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=yo("img");function c(){h(),t&&t(this);let u=fo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}fo.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),el.remove(`image:${e}`);let f=fo.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}fo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),el.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Tr=class extends Co{constructor(e){super(e)}load(e,t,n,s){let r=new Dn,o=new El(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Io=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ar=class extends Io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zu=new Je,i0=new G,s0=new G,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===vo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$c=new G,Jc=new $t,Wi=new G,Ra=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($c,Jc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Jc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($c,Jc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Jc,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new G,r0=new Le,o0=new Le,sn=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,r0,o0),t.subVectors(o0,r0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qu=class extends Aa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Lo=class extends Io{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rr=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends Aa{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var po=-90,mo=1,Po=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(po,mo,e,t);s.layers=this.layers,this.add(s);let r=new sn(po,mo,e,t);r.layers=this.layers,this.add(r);let o=new sn(po,mo,e,t);o.layers=this.layers,this.add(o);let a=new sn(po,mo,e,t);a.layers=this.layers,this.add(a);let c=new sn(po,mo,e,t);c.layers=this.layers,this.add(c);let l=new sn(po,mo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",E1=new RegExp("["+Md+"]","g"),wd="[^"+Md+"]",T1="[^"+Md.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",wd),R1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),L1=new RegExp("^"+A1+R1+C1+I1+"$"),P1=["material","materials","bones","map"],Kc=["__proto__","constructor","prototype"],Yu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(e){let t=L1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kc.includes(n)||Kc.includes(t.objectIndex)||Kc.includes(s)||Kc.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Yu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wS=new Float32Array(1);var a0=new Je,Ca=class{constructor(e,t,n=0,s=1/0){this.ray=new To(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return a0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a0),this}intersectObject(e,t=!0,n=[]){return Zu(e,this,n,t),n.sort(c0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zu(e[s],this,n,t);return n.sort(c0),n}};function c0(i,e){return i.distance-e.distance}function Zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zu(r[o],e,t,!0)}}var $u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Sd(i,e,t,n){let s=D1(n);switch(t){case pd:return i*e;case Fo:return i*e/s.components*s.byteLength;case Dl:return i*e/s.components*s.byteLength;case Qs:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case md:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Hl:case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Oa:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D1(i){switch(i){case Kn:case hd:return{byteLength:1,components:1};case Uo:case ud:case jn:return{byteLength:2,components:1};case Ll:case Pl:return{byteLength:2,components:4};case oi:case Il:case Mn:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function O1(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let y=f[d],p=f[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,y=f.length;g<y;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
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
} // validated`,K1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ANISOTROPY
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Uv=`uniform sampler2D dfgLUT;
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
}`,Fv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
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
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,By=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Wy=`#if DEPTH_PACKING == 3200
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
}`,qy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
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
}`,$y=`uniform float scale;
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
}`,Ky=`#include <common>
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:B1,alphahash_pars_fragment:z1,alphamap_fragment:k1,alphamap_pars_fragment:H1,alphatest_fragment:V1,alphatest_pars_fragment:G1,aomap_fragment:W1,aomap_pars_fragment:q1,batching_pars_vertex:X1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:$1,bsdfs:J1,iridescence_fragment:K1,bumpmap_pars_fragment:j1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Cv,envmap_vertex:yv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:wv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:qv,map_particle_fragment:Xv,map_particle_pars_fragment:Yv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Jv,morphcolor_vertex:Kv,morphnormal_vertex:jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ey,normal_fragment_begin:ty,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:ly,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:dy,premultiplied_alpha_fragment:fy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:by,shadowmask_pars_fragment:My,skinbase_vertex:wy,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Iy,transmission_fragment:Ly,transmission_pars_fragment:Py,uv_pars_fragment:Dy,uv_pars_vertex:Ny,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:Oy,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:ky,cube_vert:Hy,cube_frag:Vy,depth_vert:Gy,depth_frag:Wy,distance_vert:qy,distance_frag:Xy,equirect_vert:Yy,equirect_frag:Zy,linedashed_vert:$y,linedashed_frag:Jy,meshbasic_vert:Ky,meshbasic_frag:jy,meshlambert_vert:Qy,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:c_,meshtoon_vert:l_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Ha=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Ir});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=cn),new Po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Po(1,10,null),this._boxMesh=new Ke(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ys||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(i,e,t){return new Ha(i,{minFilter:Di,generateMipmaps:e,type:jn,colorSpace:Mr,depthBuffer:t})}function zo(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Wn,blending:Ir,depthTest:!1,depthWrite:!1})}function K0(i){return zo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(i){return zo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x_=256,Q0=256,v_=512,Ad=class{constructor(e){this._cubeMapGenerator=new xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fh(6/r),16),x_),a=Math.min(2*o,Q0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vh(o,!1,!1),n.texture.minFilter=cn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=y_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ys||e.mapping===js?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fh(s),Q0),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function y_(){return zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Qi={basic:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Un([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Un([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ve(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Un([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Un([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Un([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Un([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Un([Ee.common,Ee.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Un([Ee.lights,Ee.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qi.physical={uniforms:Un([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var mh={r:0,b:0,g:0},__=new Je,ym=new Ze;ym.set(-1,0,0,0,1,0,0,0,1);function b_(i,e,t,n,s,r){let o=new Ve(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,g=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===ys||v===js||v===La||v===Pa)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){let S=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let E=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==E){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Ad(i)),v.renderTarget=g.fromTexture(S,E,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function m(T){let S=!1,v=y(T);v===null?w(o,a):v&&v.isColor&&(w(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let v=y(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ke(new qs(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Dr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ym),l.material.toneMapped=ut.getTransfer(v.colorSpace)!==Mt,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new ii(2,2),new Ot({name:"BackgroundMaterial",uniforms:Dr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,S){T.getRGB(mh,bd(i)),t.buffers.color.setClear(mh.r,mh.g,mh.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:m,addToRenderList:_,dispose:M}}function M_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(U,B,C,D,O){let Y=!1,W=u(U,D,C,B);r!==W&&(r=W,l(r.object)),Y=d(U,D,C,O),Y&&g(U,D,C,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(U,B,C,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,B,C,D){let O=D.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let W=U.isInstancedMesh===!0?U.id:0,z=Y[W];z===void 0&&(z={},Y[W]=z);let V=z[C.id];V===void 0&&(V={},z[C.id]=V);let Z=V[O];return Z===void 0&&(Z=f(c()),V[O]=Z),Z}function f(U){let B=[],C=[],D=[];for(let O=0;O<t;O++)B[O]=0,C[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:C,attributeDivisors:D,object:U,attributes:{},index:null}}function d(U,B,C,D){let O=r.attributes,Y=B.attributes,W=0,z=C.getAttributes();for(let V in z)if(z[V].location>=0){let le=O[V],de=Y[V];if(de===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(de=U.instanceColor)),le===void 0||le.attribute!==de||de&&le.data!==de.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(U,B,C,D){let O={},Y=B.attributes,W=0,z=C.getAttributes();for(let V in z)if(z[V].location>=0){let le=Y[V];le===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(le=U.instanceColor));let de={};de.attribute=le,le&&le.data&&(de.data=le.data),O[V]=de,W++}r.attributes=O,r.attributesNum=W,r.index=D}function y(){let U=r.newAttributes;for(let B=0,C=U.length;B<C;B++)U[B]=0}function p(U){m(U,0)}function m(U,B){let C=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;C[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),O[U]!==B&&(i.vertexAttribDivisor(U,B),O[U]=B)}function _(){let U=r.newAttributes,B=r.enabledAttributes;for(let C=0,D=B.length;C<D;C++)B[C]!==U[C]&&(i.disableVertexAttribArray(C),B[C]=0)}function w(U,B,C,D,O,Y,W){W===!0?i.vertexAttribIPointer(U,B,C,O,Y):i.vertexAttribPointer(U,B,C,D,O,Y)}function M(U,B,C,D){y();let O=D.attributes,Y=C.getAttributes(),W=B.defaultAttributeValues;for(let z in Y){let V=Y[z];if(V.location>=0){let Z=O[z];if(Z===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let le=Z.normalized,de=Z.itemSize,Ue=e.get(Z);if(Ue===void 0)continue;let Q=Ue.buffer,he=Ue.type,xe=Ue.bytesPerElement,Ae=he===i.INT||he===i.UNSIGNED_INT||Z.gpuType===Il;if(Z.isInterleavedBufferAttribute){let ve=Z.data,Pe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,gt=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ze=0;ze<V.locationSize;ze++)m(V.location+ze,ve.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ze=0;ze<V.locationSize;ze++)p(V.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ze=0;ze<V.locationSize;ze++)w(V.location+ze,de/V.locationSize,he,le,Pe*xe,(gt+de/V.locationSize*ze)*xe,Ae)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve,Z.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ve=0;ve<V.locationSize;ve++)w(V.location+ve,de/V.locationSize,he,le,de*xe,de/V.locationSize*ve*xe,Ae)}}else if(W!==void 0){let le=W[z];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(V.location,le);break;case 3:i.vertexAttrib3fv(V.location,le);break;case 4:i.vertexAttrib4fv(V.location,le);break;default:i.vertexAttrib1fv(V.location,le)}}}}_()}function T(){I();for(let U in n){let B=n[U];for(let C in B){let D=B[C];for(let O in D){let Y=D[O];for(let W in Y)h(Y[W].object),delete Y[W];delete D[O]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let C in B){let D=B[C];for(let O in D){let Y=D[O];for(let W in Y)h(Y[W].object),delete Y[W];delete D[O]}}delete n[U.id]}function v(U){for(let B in n){let C=n[B];for(let D in C){let O=C[D];if(O[U.id]===void 0)continue;let Y=O[U.id];for(let W in Y)h(Y[W].object),delete Y[W];delete O[U.id]}}}function E(U){for(let B in n){let C=n[B],D=U.isInstancedMesh===!0?U.id:0,O=C[D];if(O!==void 0){for(let Y in O){let W=O[Y];for(let z in W)h(W[z].object),delete W[z];delete O[Y]}delete C[D],Object.keys(C).length===0&&delete n[B]}}}function I(){L(),o=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function w_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function S_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ai&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Kn&&v!==Mn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:S}}function E_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ci,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,w=_*4,M=m.clippingState||null;c.value=M,M=h(g,f,w,d);for(let T=0;T!==w;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=d;w!==y;++w,M+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var em=256,T_=3,A_=20,_m=256,bm=16,R_=3,C_=new G,I_=new Ve,yh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=C_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(I_));let p=new Po(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(em,fh(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===js?this._setSize(e.image.length===0?em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-T_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=P_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-R_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L_(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function P_(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function D_(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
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
	`)}function N_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Pa)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Ha(g.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===La||d===Pa,y=d===ys||d===js;if(g||y){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new yh(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new yh(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===La?f.mapping=ys:d===Pa&&(f.mapping=js),f}function c(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function U_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,w=p.count>=65535?ga:ma,M=new w(Math.ceil(_/3)*6,1),T=M.array;if(y!==null){let v=y.array;m=y.version;for(let E=0,I=0;E<_;E+=3){let L=v[E+0],U=v[E+1],B=v[E+2];T[I++]=L,T[I++]=U,T[I++]=U,T[I++]=B,T[I++]=B,T[I++]=L}}else{m=p.version;for(let v=0,E=0;v<_;v+=3){let I=v+0,L=v+1,U=v+2;T[E++]=I,T[E++]=L,T[E++]=L,T[E++]=U,T[E++]=U,T[E++]=I}}M.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,M)}function f(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function O_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function B_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*u),v=new da(S,M,T,u);v.type=Mn,v.needsUpdate=!0;let E=w*4;for(let L=0;L<u;L++){let U=p[L],B=m[L],C=_[L],D=M*T*4*L;for(let O=0;O<U.count;O++){let Y=O*E;d===!0&&(s.fromBufferAttribute(U,O),S[D+Y+0]=s.x,S[D+Y+1]=s.y,S[D+Y+2]=s.z,S[D+Y+3]=0),g===!0&&(s.fromBufferAttribute(B,O),S[D+Y+4]=s.x,S[D+Y+5]=s.y,S[D+Y+6]=s.z,S[D+Y+7]=0),y===!0&&(s.fromBufferAttribute(C,O),S[D+Y+8]=s.x,S[D+Y+9]=s.y,S[D+Y+10]=s.z,S[D+Y+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Le(M,T)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k_(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var H_={[td]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[sd]:"ACES_FILMIC_TONE_MAPPING",[od]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};function V_(i,e,t,n,s,r){let o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ft;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(h,u),d=new Rr(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,_=null,w=[],M=!1,T=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),c!==null&&c.setSize(S,v);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let v=o.width,E=o.height;w.length>0&&a===null&&(a=new Gn(v,E,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(v,E,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(L=>L.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Pi(v,E),r===!0&&(l.format=Ki,l.type=Pr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let L=0;L<w.length;L++){let U=w[L];U.setSize&&U.setSize(v,E),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(S,v){if(p||S.toneMapping===Ji&&w.length===0)return!1;if(_=v,v!==null){let E=v.width,I=v.height;(o.width!==E||o.height!==I)&&this.setSize(E,I)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Ji,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let v=performance.now(),E=(v-T)/1e3;T=v;let I=o,L=a;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(S,L,I,E),B.needsSwap!==!1&&(I=L,L=L===a?c:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,u.defines={},ut.getTransfer(g)===Mt&&(u.defines.SRGB_TRANSFER="");let U=H_[y];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Mm=new Dn,wm=new Pi(1,1),Sm=new ba(1),Em=new da,Tm=new fa,Am=new _a,tm=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bh(i,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;rm.set(n),i.uniformMatrix2fv(this.addr,!1,rm),hn(t,n)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;sm.set(n),i.uniformMatrix3fv(this.addr,!1,sm),hn(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),hn(t,n)}}function J_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Mh(i){return i.version===0&&(i.compareFunction=vd,i.needsUpdate=!0),i}function sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mh(wm):r=Mm,t.setTexture2D(e||r,s)}function rb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tm,s)}function ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mh(Sm):r=Am,t.setTextureCube(e||r,s)}function ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Em,s)}function cb(i){switch(i){case 5126:return G_;case 35664:return W_;case 35665:return q_;case 35666:return X_;case 35674:return Y_;case 35675:return Z_;case 35676:return $_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return j_;case 35669:case 35673:return Q_;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(i,e){i.uniform1fv(this.addr,e)}function hb(i,e){let t=ko(e,this.size,2);i.uniform2fv(this.addr,t)}function ub(i,e){let t=ko(e,this.size,3);i.uniform3fv(this.addr,t)}function db(i,e){let t=ko(e,this.size,4);i.uniform4fv(this.addr,t)}function fb(i,e){let t=ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pb(i,e){let t=ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mb(i,e){let t=ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gb(i,e){i.uniform1iv(this.addr,e)}function xb(i,e){i.uniform2iv(this.addr,e)}function vb(i,e){i.uniform3iv(this.addr,e)}function yb(i,e){i.uniform4iv(this.addr,e)}function _b(i,e){i.uniform1uiv(this.addr,e)}function bb(i,e){i.uniform2uiv(this.addr,e)}function Mb(i,e){i.uniform3uiv(this.addr,e)}function wb(i,e){i.uniform4uiv(this.addr,e)}function Sb(i,e,t){let n=this.cache,s=e.length,r=bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mh(wm):o=Mm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Eb(i,e,t){let n=this.cache,s=e.length,r=bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tm,r[o])}function Tb(i,e,t){let n=this.cache,s=e.length,r=bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mh(Sm):o=Am;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ab(i,e,t){let n=this.cache,s=e.length,r=bh(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Rb(i){switch(i){case 5126:return lb;case 35664:return hb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return xb;case 35668:case 35672:return vb;case 35669:case 35673:return yb;case 5125:return _b;case 36294:return bb;case 36295:return Mb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cb(t.type)}},Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rb(t.type)}},Id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function om(i,e){i.seq.push(e),i.map[e.id]=e}function Cb(i,e,t){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){om(t,l===void 0?new Rd(a,i,e):new Cd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Id(a),om(t,u)),t=u}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Cb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ib=37297,Lb=0;function Pb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cm=new Ze;function Db(i){ut._getMatrix(cm,ut.workingColorSpace,i);let e=`mat3( ${cm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pb(i.getShaderSource(e),a)}else return r}function Nb(i,e){let t=Db(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ub={[td]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[sd]:"ACESFilmic",[od]:"AgX",[ad]:"Neutral",[rd]:"Custom"};function Fb(i,e){let t=Ub[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gh=new G;function Ob(){ut.getLuminanceCoefficients(gh);let i=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function zb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ka(i){return i!==""}function hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function um(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(Hb,Vb)}function Vb(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ld(t)}var Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(i){return i.replace(Gb,Wb)}function Wb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qb={[Cr]:"SHADOWMAP_TYPE_PCF",[Do]:"SHADOWMAP_TYPE_VSM"};function Xb(i){return qb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yb={[js]:"ENVMAP_MODE_REFRACTION"};function Zb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $b={[ed]:"ENVMAP_BLENDING_MULTIPLY",[R0]:"ENVMAP_BLENDING_MIX",[C0]:"ENVMAP_BLENDING_ADD"};function Jb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$b[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zb(t),u=Jb(t),f=Bb(t),d=zb(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(y=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?je.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=Ld(o),o=hm(o,t),o=um(o,t),a=Ld(a),a=hm(a,t),a=um(a,t),o=dm(o),a=dm(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+y+o,w=m+p+a,M=am(s,s.VERTEX_SHADER,_),T=am(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(L){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",D=U.trim(),O=B.trim(),Y=C.trim(),W=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let V=lm(s,M,"vertex"),Z=lm(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+V+`
`+Z)}else D!==""?We("WebGLProgram: Program Info Log:",D):(O===""||Y==="")&&(z=!1);z&&(L.diagnostics={runnable:W,programLog:D,vertexShader:{log:O,prefix:y},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new Bo(s,g),E=kb(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ib)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var jb=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dd(e),t.set(e,n)),n}},Dd=class{constructor(e){this.id=jb++,this.code=e,this.usedTimes=0}};function Qb(i){return i===Qs||i===Oa||i===Ba}function eM(i,e,t,n,s,r){let o=new Mo,a=new Pd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,E,I,L,U,B){let C=L.fog,D=U.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||O,Y),z=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=Z!==void 0?Z.length:0,de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let Ue,Q,he,xe;if(z){let Se=Qi[z];Ue=Se.vertexShader,Q=Se.fragmentShader}else{Ue=v.vertexShader,Q=v.fragmentShader;let Se=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,Se,tt),he=Se.id,xe=tt.id}let Ae=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,ze=!!v.map,rt=!!v.matcap,_t=!!W,it=_t&&W.isPMREMTexture===!0,Gt=!!v.aoMap,Et=!!v.lightMap,$e=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,en=!!v.displacementMap,ct=!!v.emissiveMap,Rn=!!v.metalnessMap,Xt=!!v.roughnessMap,zn=v.anisotropy>0,X=v.clearcoat>0,pn=v.diffuseRoughness>0,Ct=v.dispersion>0,It=v.retroreflectivity>0,ye=v.iridescence>0,Tt=v.sheen>0,N=v.transmission>0,F=zn&&!!v.anisotropyMap,b=X&&!!v.clearcoatMap,x=X&&!!v.clearcoatNormalMap,R=X&&!!v.clearcoatRoughnessMap,H=pn&&!!v.diffuseRoughnessMap,k=ye&&!!v.iridescenceMap,ee=ye&&!!v.iridescenceThicknessMap,ie=Tt&&!!v.sheenColorMap,$=Tt&&!!v.sheenRoughnessMap,J=!!v.specularMap,oe=!!v.specularColorMap,ae=!!v.specularIntensityMap,P=N&&!!v.transmissionMap,se=N&&!!v.thicknessMap,ue=!!v.gradientMap,fe=!!v.alphaMap,ge=v.alphaTest>0,be=!!v.alphaHash,Be=!!v.extensions,pe=Ji;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(pe=i.toneMapping);let et=it?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Oe={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:Q,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:rt,envMap:_t,envMapMode:_t&&W.mapping,envMapPMREM:it,envMapMaxLod:it?et.length-1:null,envMapSize:it?et[0].width:null,aoMap:Gt,lightMap:Et,bumpMap:$e,normalMap:bt,displacementMap:en,emissiveMap:ct,normalMapObjectSpace:bt&&v.normalMapType===D0,normalMapTangentSpace:bt&&v.normalMapType===dh,packedNormalMap:bt&&v.normalMapType===dh&&Qb(v.normalMap.format),metalnessMap:Rn,roughnessMap:Xt,anisotropy:zn,anisotropyMap:F,clearcoat:X,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:pn,diffuseRoughnessMap:H,dispersion:Ct,retroreflection:It,iridescence:ye,iridescenceMap:k,iridescenceThicknessMap:ee,sheen:Tt,sheenColorMap:ie,sheenRoughnessMap:$,specularMap:J,specularColorMap:oe,specularIntensityMap:ae,transmission:N,transmissionMap:P,thicknessMap:se,gradientMap:ue,opaque:v.transparent===!1&&v.blending===No&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:be,combine:v.combine,mapUv:ze&&d(v.map.channel),aoMapUv:Gt&&d(v.aoMap.channel),lightMapUv:Et&&d(v.lightMap.channel),bumpMapUv:$e&&d(v.bumpMap.channel),normalMapUv:bt&&d(v.normalMap.channel),displacementMapUv:en&&d(v.displacementMap.channel),emissiveMapUv:ct&&d(v.emissiveMap.channel),metalnessMapUv:Rn&&d(v.metalnessMap.channel),roughnessMapUv:Xt&&d(v.roughnessMap.channel),anisotropyMapUv:F&&d(v.anisotropyMap.channel),clearcoatMapUv:b&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:k&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:J&&d(v.specularMap.channel),specularColorMapUv:oe&&d(v.specularColorMap.channel),specularIntensityMapUv:ae&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:se&&d(v.thicknessMap.channel),alphaMapUv:fe&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||zn),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(ze||fe),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:de,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:ct&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pt,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Be&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&v.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)E.push(I),E.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(E,v),m(E,v)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let E=f[v.type],I;if(E){let L=Qi[E];I=Z0.clone(L.uniforms)}else I=v.uniforms;return I}function w(v,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new Kb(i,E,v,s),l.push(I),h.set(E,I)),I}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function tM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,y,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function c(f,d,g,y,p,m,_){_.reversedDepth===!0&&(p=-p);let w=a(f,d,g,y,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(f,d,g,y,p,m){let _=a(f,d,g,y,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||nM),n.length>1&&n.sort(d||pm),s.length>1&&s.sort(d||pm)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function iM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new mm,i.set(n,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function rM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oM=0;function aM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cM(i){let e=new sM,t=rM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0,d=0,g=0,y=0,p=0,m=0,_=0,w=0,M=0,T=0,S=0,v=0,E=0,I=0;l.sort(aM);for(let U=0,B=l.length;U<B;U++){let C=l[U],D=C.color,O=C.intensity,Y=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qs?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,Z=t.get(C);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=W;let le=V.getViewportCount();for(let de=0;de<le;de++)n.sunShadowMatrix[y+de]=V.getMatrix(de),n.sunShadowCascade[y+de]=V._cascadeData[de];y+=le,g++}n.sun[d]=z,d++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,Z=t.get(C);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=z,p++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(O),z.distance=Y,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;let V=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,V.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[_]=V.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar(O),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=z,w++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let V=C.shadow,Z=t.get(C);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=z,m++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(O),z.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[M]=z,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==w||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==T||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,L.sunLength=d,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=w,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=T,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=E,n.version=oM++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let M=l[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function gm(i){let e=new cM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(i),e.set(s,[a])):r>=o.length?(a=new gm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`,dM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],fM=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],xm=new Je,za=new G,Td=new G;function pM(i,e,t){let n=new Ws,s=new Le,r=new Le,o=new pt,a=new Sa,c=new Ea,l={},h=t.maxTextureSize,u={[Ks]:Wn,[Wn]:Ks,[Pt]:Pt},f=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ke(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(S,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===u0&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ir),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=S.length;D<O;D++){let Y=S[D],W=Y.shadow;if(W===void 0){We("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let z=W.getFrameExtents();s.multiply(z),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Do){if(Y.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Gn(s.x,s.y,{format:Qs,type:jn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Pi(s.x,s.y,Mn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Yi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht}else Y.isPointLight?(W.map=new Ha(s.x),W.map.depthTexture=new ba(s.x,oi)):(W.map=new Gn(s.x,s.y),W.map.depthTexture=new Pi(s.x,s.y,oi)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Yi,this.type===Cr?(W.map.depthTexture.compareFunction=V?xd:gd,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,E);let le=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let de=0;de<Z;de++){let Ue=W.getCamera(de);if(Y.isPointLight){let Q=W.camera,he=W.matrix,xe=Y.distance||Q.far;xe!==Q.far&&(Q.far=xe,Q.updateProjectionMatrix()),za.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(za),Td.copy(Q.position),Td.add(dM[de]),Q.up.copy(fM[de]),Q.lookAt(Td),Q.updateMatrixWorld(),he.makeTranslation(-za.x,-za.y,-za.z),xm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(xm,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,de),i.clear();else{de===0&&(i.setRenderTarget(W.map),i.clear());let Q=W.getViewport(de);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(o)}n=W.getFrustum(de),M(v,E,Ue,Y,le,this.type)}W.isPointLightShadow!==!0&&this.type===Do&&_(W,E),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,L,U)};function _(S,v){let E=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(s.x,s.y,{format:Qs,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,E,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,E,d,y,null)}function w(S,v,E,I){let L=null,U=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)L=U;else if(L=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=L.uuid,C=v.uuid,D=l[B];D===void 0&&(D={},l[B]=D);let O=D[C];O===void 0&&(O=L.clone(),D[C]=O,v.addEventListener("dispose",T)),L=O}if(L.visible=v.visible,L.wireframe=v.wireframe,I===Do?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let B=i.properties.get(L);B.light=E}return L}function M(S,v,E,I,L,U){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Do)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=e.update(S),O=S.material;if(Array.isArray(O)){let Y=D.groups;for(let W=0,z=Y.length;W<z;W++){let V=Y[W],Z=O[V.materialIndex];if(Z&&Z.visible){let le=w(S,Z,I,U);S.onBeforeShadow(i,S,v,E,D,le,V),i.renderBufferDirect(E,null,D,le,S,V),S.onAfterShadow(i,S,v,E,D,le,V)}}}else if(O.visible){let Y=w(S,O,I,U);S.onBeforeShadow(i,S,v,E,D,Y,null),i.renderBufferDirect(E,null,D,Y,S,null),S.onAfterShadow(i,S,v,E,D,Y,null)}}let C=S.children;for(let D=0,O=C.length;D<O;D++)M(C[D],v,E,I,L,U)}function T(S){S.target.removeEventListener("dispose",T);for(let E in l){let I=l[E],L=S.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function mM(i,e){function t(){let P=!1,se=new pt,ue=null,fe=new pt(0,0,0,0);return{setMask:function(ge){ue!==ge&&!P&&(i.colorMask(ge,ge,ge,ge),ue=ge)},setLocked:function(ge){P=ge},setClear:function(ge,be,Be,pe,et){et===!0&&(ge*=pe,be*=pe,Be*=pe),se.set(ge,be,Be,pe),fe.equals(se)===!1&&(i.clearColor(ge,be,Be,pe),fe.copy(se))},reset:function(){P=!1,ue=null,fe.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,ue=null,fe=null,ge=null;return{setReversed:function(be){if(se!==be){let Be=e.get("EXT_clip_control");be?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),se=be;let pe=ge;ge=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(be){be?ve(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(be){ue!==be&&!P&&(i.depthMask(be),ue=be)},setFunc:function(be){if(se&&(be=G0[be]),fe!==be){switch(be){case tl:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=be}},setLocked:function(be){P=be},setClear:function(be){ge!==be&&(ge=be,se&&(be=1-be),i.clearDepth(be))},reset:function(){P=!1,ue=null,fe=null,ge=null,se=!1}}}function s(){let P=!1,se=null,ue=null,fe=null,ge=null,be=null,Be=null,pe=null,et=null;return{setTest:function(Oe){P||(Oe?ve(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Oe){se!==Oe&&!P&&(i.stencilMask(Oe),se=Oe)},setFunc:function(Oe,Se,tt){(ue!==Oe||fe!==Se||ge!==tt)&&(i.stencilFunc(Oe,Se,tt),ue=Oe,fe=Se,ge=tt)},setOp:function(Oe,Se,tt){(be!==Oe||Be!==Se||pe!==tt)&&(i.stencilOp(Oe,Se,tt),be=Oe,Be=Se,pe=tt)},setLocked:function(Oe){P=Oe},setClear:function(Oe){et!==Oe&&(i.clearStencil(Oe),et=Oe)},reset:function(){P=!1,se=null,ue=null,fe=null,ge=null,be=null,Be=null,pe=null,et=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,w=null,M=null,T=null,S=null,v=null,E=new Ve(0,0,0),I=0,L=!1,U=null,B=null,C=null,D=null,O=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=z>=2);let Z=null,le={},de=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Q=new pt().fromArray(de),he=new pt().fromArray(Ue);function xe(P,se,ue,fe){let ge=new Uint8Array(4),be=i.createTexture();i.bindTexture(P,be),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ue;Be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(se+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return be}let Ae={};Ae[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(xo),bt(!1),en(Ju),ve(i.CULL_FACE),Et(Ir);function ve(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Pe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function gt(P,se){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[P]===se?!1:(i.bindFramebuffer(P,se),f[P]=se,!0)}function ze(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function rt(P,se){let ue=g,fe=!1;if(P){ue=d.get(se),ue===void 0&&(ue=[],d.set(se,ue));let ge=P.textures;if(ue.length!==ge.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Be=ge.length;be<Be;be++)ue[be]=i.COLOR_ATTACHMENT0+be;ue.length=ge.length,fe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ue)}function _t(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let it={[Lr]:i.FUNC_ADD,[d0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};it[p0]=i.MIN,it[m0]=i.MAX;let Gt={[g0]:i.ZERO,[Rl]:i.ONE,[x0]:i.SRC_COLOR,[Qu]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[b0]:i.DST_COLOR,[y0]:i.DST_ALPHA,[v0]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[M0]:i.ONE_MINUS_DST_COLOR,[_0]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[E0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(P,se,ue,fe,ge,be,Be,pe,et,Oe){if(P===Ir){p===!0&&(Pe(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),P!==Al){if(P!==m||Oe!==L){if((_!==Lr||T!==Lr)&&(i.blendEquation(i.FUNC_ADD),_=Lr,T=Lr),Oe)switch(P){case No:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",P);break}else switch(P){case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",P);break}w=null,M=null,S=null,v=null,E.set(0,0,0),I=0,m=P,L=Oe}return}ge=ge||se,be=be||ue,Be=Be||fe,(se!==_||ge!==T)&&(i.blendEquationSeparate(it[se],it[ge]),_=se,T=ge),(ue!==w||fe!==M||be!==S||Be!==v)&&(i.blendFuncSeparate(Gt[ue],Gt[fe],Gt[be],Gt[Be]),w=ue,M=fe,S=be,v=Be),(pe.equals(E)===!1||et!==I)&&(i.blendColor(pe.r,pe.g,pe.b,et),E.copy(pe),I=et),m=P,L=!1}function $e(P,se){P.side===Pt?Pe(i.CULL_FACE):ve(i.CULL_FACE);let ue=P.side===Wn;se&&(ue=!ue),bt(ue),P.blending===No&&P.transparent===!1?Et(Ir):Et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;a.setTest(fe),fe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Rn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function en(P){P!==l0?(ve(i.CULL_FACE),P!==B&&(P===Ju?i.cullFace(i.BACK):P===h0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),B=P}function ct(P){P!==C&&(W&&i.lineWidth(P),C=P)}function Rn(P,se,ue){P?(ve(i.POLYGON_OFFSET_FILL),(D!==se||O!==ue)&&(D=se,O=ue,o.getReversed()&&(se=-se,ue=-ue),i.polygonOffset(se,ue))):Pe(i.POLYGON_OFFSET_FILL)}function Xt(P){P?ve(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function zn(P){P===void 0&&(P=i.TEXTURE0+Y-1),Z!==P&&(i.activeTexture(P),Z=P)}function X(P,se,ue){ue===void 0&&(Z===null?ue=i.TEXTURE0+Y-1:ue=Z);let fe=le[ue];fe===void 0&&(fe={type:void 0,texture:void 0},le[ue]=fe),(fe.type!==P||fe.texture!==se)&&(Z!==ue&&(i.activeTexture(ue),Z=ue),i.bindTexture(P,se||Ae[P]),fe.type=P,fe.texture=se)}function pn(){let P=le[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function ye(){try{i.texSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function b(){try{i.texStorage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function R(){try{i.texImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function H(){try{i.texImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function k(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ee(P,se){u[P]!==se&&(i.pixelStorei(P,se),u[P]=se)}function ie(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function $(P){he.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),he.copy(P))}function J(P,se){let ue=l.get(se);ue===void 0&&(ue=new WeakMap,l.set(se,ue));let fe=ue.get(P);fe===void 0&&(fe=i.getUniformBlockIndex(se,P.name),i.uniformBlockBinding(se,fe,fe),ue.set(P,fe))}function oe(P,se,ue){let ge=l.get(se).get(P);c[ge]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ue),c[ge]=ue)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,le={},f={},c={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,w=null,M=null,T=null,S=null,v=null,E=new Ve(0,0,0),I=0,L=!1,U=null,B=null,C=null,D=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Pe,bindFramebuffer:gt,getBoundFramebuffer:ze,drawBuffers:rt,useProgram:_t,setBlending:Et,setMaterial:$e,setFlipSided:bt,setCullFace:en,setLineWidth:ct,setPolygonOffset:Rn,setScissorTest:Xt,activeTexture:zn,bindTexture:X,unbindTexture:pn,compressedTexImage2D:Ct,compressedTexImage3D:It,texImage2D:R,texImage3D:H,pixelStorei:ee,getParameter:k,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:b,texStorage3D:x,texSubImage2D:ye,texSubImage3D:Tt,compressedTexSubImage2D:N,compressedTexSubImage3D:F,scissor:ie,viewport:$,reset:ae}}function gM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return p?new OffscreenCanvas(b,x):yo("canvas")}function _(b,x,R){let H=1,k=F(b);if((k.width>R||k.height>R)&&(H=R/Math.max(k.width,k.height)),H<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ee=Math.floor(H*k.width),ie=Math.floor(H*k.height);f===void 0&&(f=m(ee,ie));let $=x?m(ee,ie):f;return $.width=ee,$.height=ie,$.getContext("2d").drawImage(b,0,0,ee,ie),We("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ee+"x"+ie+")."),$}else return"data"in b&&We("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),b;return b}function w(b){return b.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function M(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,x,R,H,k,ee=!1){if(b!==null){if(i[b]!==void 0)return i[b];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ie;H&&(ie=e.get("EXT_texture_norm16"),ie||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(R===i.FLOAT&&($=i.R32F),R===i.HALF_FLOAT&&($=i.R16F),R===i.UNSIGNED_BYTE&&($=i.R8),R===i.UNSIGNED_SHORT&&ie&&($=ie.R16_EXT),R===i.SHORT&&ie&&($=ie.R16_SNORM_EXT)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&($=i.R8UI),R===i.UNSIGNED_SHORT&&($=i.R16UI),R===i.UNSIGNED_INT&&($=i.R32UI),R===i.BYTE&&($=i.R8I),R===i.SHORT&&($=i.R16I),R===i.INT&&($=i.R32I)),x===i.RG&&(R===i.FLOAT&&($=i.RG32F),R===i.HALF_FLOAT&&($=i.RG16F),R===i.UNSIGNED_BYTE&&($=i.RG8),R===i.UNSIGNED_SHORT&&ie&&($=ie.RG16_EXT),R===i.SHORT&&ie&&($=ie.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&($=i.RG8UI),R===i.UNSIGNED_SHORT&&($=i.RG16UI),R===i.UNSIGNED_INT&&($=i.RG32UI),R===i.BYTE&&($=i.RG8I),R===i.SHORT&&($=i.RG16I),R===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&($=i.RGB8UI),R===i.UNSIGNED_SHORT&&($=i.RGB16UI),R===i.UNSIGNED_INT&&($=i.RGB32UI),R===i.BYTE&&($=i.RGB8I),R===i.SHORT&&($=i.RGB16I),R===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&($=i.RGBA8UI),R===i.UNSIGNED_SHORT&&($=i.RGBA16UI),R===i.UNSIGNED_INT&&($=i.RGBA32UI),R===i.BYTE&&($=i.RGBA8I),R===i.SHORT&&($=i.RGBA16I),R===i.INT&&($=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_SHORT&&ie&&($=ie.RGB16_EXT),R===i.SHORT&&ie&&($=ie.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let J=ee?ha:ut.getTransfer(k);R===i.FLOAT&&($=i.RGBA32F),R===i.HALF_FLOAT&&($=i.RGBA16F),R===i.UNSIGNED_BYTE&&($=J===Mt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&ie&&($=ie.RGBA16_EXT),R===i.SHORT&&ie&&($=ie.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(b,x){let R;return b?x===null||x===oi||x===Pr?R=i.DEPTH24_STENCIL8:x===Mn?R=i.DEPTH32F_STENCIL8:x===Uo&&(R=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===Pr?R=i.DEPTH_COMPONENT24:x===Mn?R=i.DEPTH_COMPONENT32F:x===Uo&&(R=i.DEPTH_COMPONENT16),R}function E(b,x){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ht&&b.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function I(b){let x=new WeakRef(b);n.get(b).__ref=x,g.add(x),y.register(b,x,x)}function L(b){let x=n.get(b).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function U(b){C(b.target)}function B(b){D(b.target)}function C(b){b.removeEventListener("dispose",U),L(b),Y(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function D(b){b.removeEventListener("dispose",B),L(b),z(b)}function O(){for(let b of g){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):C(x))}g.clear(),u.clear()}function Y(b){let x=n.get(b);if(x.__webglInit===void 0)return;let R=b.source,H=d.get(R);if(H){let k=H[x.__cacheKey];k.usedTimes--,k.usedTimes===0&&W(b),Object.keys(H).length===0&&d.delete(R)}n.remove(b)}function W(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let R=b.source,H=d.get(R);delete H[x.__cacheKey],o.memory.textures--}function z(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=b.depthTexture;if(R&&R.renderTarget===b&&C(R),b.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(x.__webglFramebuffer[k]))for(let ee=0;ee<x.__webglFramebuffer[k].length;ee++)i.deleteFramebuffer(x.__webglFramebuffer[k][ee]);else i.deleteFramebuffer(x.__webglFramebuffer[k]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[k])}else{if(Array.isArray(x.__webglFramebuffer))for(let k=0;k<x.__webglFramebuffer.length;k++)i.deleteFramebuffer(x.__webglFramebuffer[k]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let k=0;k<x.__webglColorRenderbuffer.length;k++)x.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=b.textures;for(let k=0,ee=H.length;k<ee;k++){let ie=n.get(H[k]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(H[k])}n.remove(b)}let V=0;function Z(){V=0}function le(){return V}function de(b){V=b}function Ue(){let b=V;return b>=s.maxTextures&&We("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,b}function Q(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function he(b,x){let R=n.get(b);if(b.isVideoTexture&&Tt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&R.__version!==b.version){let H=b.image;if(H===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(R,b,x);return}}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function xe(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Et(R,b,x);return}else b.isExternalTexture&&(R.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function Ae(b,x){let R=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&R.__version!==b.version){Et(R,b,x);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function ve(b,x){let R=n.get(b);if(b.version>0&&R.__version!==b.version){$e(R,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let Pe={[gs]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},gt={[Ht]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[ld]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[L0]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ze={[U0]:i.NEVER,[vd]:i.ALWAYS,[F0]:i.LESS,[gd]:i.LEQUAL,[O0]:i.EQUAL,[xd]:i.GEQUAL,[B0]:i.GREATER,[z0]:i.NOTEQUAL};function rt(b,x){let R=x.magFilter,H=x.minFilter;if(x.type===Mn&&x.format!==Yi&&x.format!==Ki&&e.has("OES_texture_float_linear")===!1&&((R!==Ht||H!==Ht&&H!==Cl)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=Ht,H=H!==Ht&&H!==cn&&x.mipmaps.length>0?Cl:Ht),i.texParameteri(b,i.TEXTURE_WRAP_S,Pe[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Pe[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Pe[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,gt[R]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,gt[H]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ze[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ht||x.minFilter!==ld&&x.minFilter!==Di||x.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function _t(b,x){let R=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",U),I(x));let H=x.source,k=d.get(H);k===void 0&&(k={},d.set(H,k));let ee=Q(x);if(ee!==b.__cacheKey){k[ee]===void 0&&(k[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),k[ee].usedTimes++;let ie=k[b.__cacheKey];ie!==void 0&&(k[b.__cacheKey].usedTimes--,ie.usedTimes===0&&W(x)),b.__cacheKey=ee,b.__webglTexture=k[ee].texture}return R}function it(b,x,R){return Math.floor(Math.floor(b/R)/x)}function Gt(b,x,R,H){let ee=b.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,H,x.data);else{ee.sort((ae,P)=>ae.start-P.start);let ie=0;for(let ae=1;ae<ee.length;ae++){let P=ee[ie],se=ee[ae],ue=P.start+P.count,fe=it(se.start,x.width,4),ge=it(P.start,x.width,4);se.start<=ue+1&&fe===ge&&it(se.start+se.count-1,x.width,4)===fe?P.count=Math.max(P.count,se.start+se.count-P.start):(++ie,ee[ie]=se)}ee.length=ie+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ae=0,P=ee.length;ae<P;ae++){let se=ee[ae],ue=Math.floor(se.start/4),fe=Math.ceil(se.count/4),ge=ue%x.width,be=Math.floor(ue/x.width),Be=fe,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,ge,be,Be,pe,R,H,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Et(b,x,R){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let k=_t(b,x),ee=x.source;t.bindTexture(H,b.__webglTexture,i.TEXTURE0+R);let ie=n.get(ee);if(ee.version!==ie.__version||k===!0){if(t.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let pe=ut.getPrimaries(ut.workingColorSpace),et=x.colorSpace===qn?null:ut.getPrimaries(x.colorSpace),Oe=x.colorSpace===qn||pe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=_(x.image,!1,s.maxTextureSize);J=N(x,J);let oe=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),P=S(x.internalFormat,oe,ae,x.normalized,x.colorSpace,x.isVideoTexture);rt(H,x);let se,ue=x.mipmaps,fe=x.isVideoTexture!==!0,ge=ie.__version===void 0||k===!0,be=ee.dataReady,Be=E(x,J);if(x.isDepthTexture)P=v(x.format===Ki,x.type),ge&&(fe?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,oe,ae,null));else if(x.isDataTexture)if(ue.length>0){fe&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,ue[0].width,ue[0].height);for(let pe=0,et=ue.length;pe<et;pe++)se=ue[pe],fe?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,oe,ae,se.data):t.texImage2D(i.TEXTURE_2D,pe,P,se.width,se.height,0,oe,ae,se.data);x.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,J.width,J.height),be&&Gt(x,J,oe,ae)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,oe,ae,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,ue[0].width,ue[0].height,J.depth);for(let pe=0,et=ue.length;pe<et;pe++)if(se=ue[pe],x.format!==ai)if(oe!==null)if(fe){if(be)if(x.layerUpdates.size>0){let Oe=Sd(se.width,se.height,x.format,x.type);for(let Se of x.layerUpdates){let tt=se.data.subarray(Se*Oe/se.data.BYTES_PER_ELEMENT,(Se+1)*Oe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Se,se.width,se.height,1,oe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,J.depth,oe,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,P,se.width,se.height,J.depth,0,se.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,J.depth,oe,ae,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,P,se.width,se.height,J.depth,0,oe,ae,se.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,P,ue[0].width,ue[0].height);for(let pe=0,et=ue.length;pe<et;pe++)se=ue[pe],x.format!==ai?oe!==null?fe?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,oe,se.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,P,se.width,se.height,0,se.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,se.width,se.height,oe,ae,se.data):t.texImage2D(i.TEXTURE_2D,pe,P,se.width,se.height,0,oe,ae,se.data)}else if(x.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,J.width,J.height,J.depth),be)if(x.layerUpdates.size>0){let pe=Sd(J.width,J.height,x.format,x.type);for(let et of x.layerUpdates){let Oe=J.data.subarray(et*pe/J.data.BYTES_PER_ELEMENT,(et+1)*pe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,oe,ae,Oe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,ae,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,oe,ae,J.data);else if(x.isData3DTexture)fe?(ge&&t.texStorage3D(i.TEXTURE_3D,Be,P,J.width,J.height,J.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,ae,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,oe,ae,J.data);else if(x.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(i.TEXTURE_2D,Be,P,J.width,J.height);else{let pe=J.width,et=J.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,P,pe,et,0,oe,ae,null),pe>>=1,et>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==pe){pe.appendChild(J),u.add(x),pe.onpaint=tt=>{let tn=tt.changedElements;for(let wi of u)tn.includes(wi.image)&&(wi.needsUpdate=!0)},pe.requestPaint();return}let et;try{et=pe.getElementImageDefaultSize(J)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;pe.requestPaint();return}let Oe=Math.ceil(et.width),Se=Math.ceil(et.height);if(Oe===0||Se===0)return;(ge||b.__width!==Oe||b.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Oe,b.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Oe,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(fe&&ge){let pe=F(ue[0]);t.texStorage2D(i.TEXTURE_2D,Be,P,pe.width,pe.height)}for(let pe=0,et=ue.length;pe<et;pe++)se=ue[pe],fe?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,oe,ae,se):t.texImage2D(i.TEXTURE_2D,pe,P,oe,ae,se);x.generateMipmaps=!1}else if(fe){if(ge){let pe=F(J);t.texStorage2D(i.TEXTURE_2D,Be,P,pe.width,pe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ae,J)}else t.texImage2D(i.TEXTURE_2D,0,P,oe,ae,J);w(x)&&x.mipmapsAutoUpdate===!0&&M(H),ie.__version=ee.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function $e(b,x,R){if(x.image.length!==6)return;let H=_t(b,x),k=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+R);let ee=n.get(k);if(k.version!==ee.__version||H===!0){t.activeTexture(i.TEXTURE0+R);let ie=ut.getPrimaries(ut.workingColorSpace),$=x.colorSpace===qn?null:ut.getPrimaries(x.colorSpace),J=x.colorSpace===qn||ie===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let oe=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Se=0;Se<6;Se++)!oe&&!ae?P[Se]=_(x.image[Se],!0,s.maxCubemapSize):P[Se]=ae?x.image[Se].image:x.image[Se],P[Se]=N(x,P[Se]);let se=P[0],ue=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),ge=S(x.internalFormat,ue,fe,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,Be=ee.__version===void 0||H===!0,pe=k.dataReady,et=E(x,se);rt(i.TEXTURE_CUBE_MAP,x);let Oe;if(x.isDepthTexture){if(ge=v(x.format===Ki,x.type),Be)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,se.width,se.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,se.width,se.height,0,ue,fe,null)}else if(oe){be&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ge,se.width,se.height);for(let Se=0;Se<6;Se++){Oe=P[Se].mipmaps;for(let tt=0;tt<Oe.length;tt++){let tn=Oe[tt];x.format!==ai?ue!==null?be?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,tn.width,tn.height,ue,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,ge,tn.width,tn.height,0,tn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,tn.width,tn.height,ue,fe,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,ge,tn.width,tn.height,0,ue,fe,tn.data)}}}else{if(Oe=x.mipmaps,be&&Be){Oe.length>0&&et++;let Se=F(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,ge,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(ae){be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,P[Se].width,P[Se].height,ue,fe,P[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,P[Se].width,P[Se].height,0,ue,fe,P[Se].data);for(let tt=0;tt<Oe.length;tt++){let wi=Oe[tt].image[Se].image;be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,wi.width,wi.height,ue,fe,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,ge,wi.width,wi.height,0,ue,fe,wi.data)}}else{be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ue,fe,P[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,ue,fe,P[Se]);for(let tt=0;tt<Oe.length;tt++){let tn=Oe[tt];be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,ue,fe,tn.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,ge,ue,fe,tn.image[Se])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ee.__version=k.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function bt(b,x,R,H,k,ee){let ie=r.convert(R.format,R.colorSpace),$=r.convert(R.type),J=S(R.internalFormat,ie,$,R.normalized,R.colorSpace),oe=n.get(x),ae=n.get(R);if(ae.__renderTarget=x,!oe.__hasExternalTextures){let P=Math.max(1,x.width>>ee),se=Math.max(1,x.height>>ee);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,ee,J,P,se,x.depth,0,ie,$,null):t.texImage2D(k,ee,J,P,se,0,ie,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,k,ae.__webglTexture,0,It(x)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,k,ae.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(b,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let H=x.depthTexture,k=H&&H.isDepthTexture?H.type:null,ee=v(x.stencilBuffer,k),ie=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(x),ee,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,b)}else{let H=x.textures;for(let k=0;k<H.length;k++){let ee=H[k],ie=r.convert(ee.format,ee.colorSpace),$=r.convert(ee.type),J=S(ee.internalFormat,ie,$,ee.normalized,ee.colorSpace);ye(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(x),J,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(b,x,R){let H=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(x.depthTexture);k.__renderTarget=x;let ee=H?x.depthTexture.image[0]:x.depthTexture.image;(!k.__webglTexture||ee.width!==x.width||ee.height!==x.height)&&(ee.width=x.width,ee.height=x.height,x.depthTexture.needsUpdate=!0),H?ve(x.depthTexture,0):he(x.depthTexture,0);let ie=k.__webglTexture,$=It(x),J=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,oe=x.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yi)ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ie,0);else if(x.depthTexture.format===Ki)ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ie,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(b){let x=n.get(b),R=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let H=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let k=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",k)};H.addEventListener("dispose",k),x.__depthDisposeCallback=k}x.__boundDepthTexture=H}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let H=0;H<6;H++)ct(x.__webglFramebuffer[H],b,H);else b.texture.mipmaps.length>0?ct(x.__webglFramebuffer[0],b,0):ct(x.__webglFramebuffer,b,0);else if(R){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),en(x.__webglDepthbuffer[H],b,!1);else{let k=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ee)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),en(x.__webglDepthbuffer,b,!1);else{let k=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(b,x,R){let H=n.get(b);x!==void 0&&bt(H.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Rn(b)}function zn(b){let x=b.texture,R=n.get(b),H=n.get(x);b.addEventListener("dispose",B),I(b);let k=b.textures,ee=b.isWebGLCubeRenderTarget===!0,ie=k.length>1;if(ie||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,o.memory.textures++),ee){R.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){R.__webglFramebuffer[$]=[];for(let J=0;J<x.mipmaps.length;J++)R.__webglFramebuffer[$][J]=i.createFramebuffer()}else R.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)R.__webglFramebuffer[$]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(ie)for(let $=0,J=k.length;$<J;$++){let oe=n.get(k[$]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ye(b)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let $=0;$<k.length;$++){let J=k[$];R.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[$]);let oe=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),P=S(J.internalFormat,oe,ae,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),se=It(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,P,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,R.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),en(R.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),rt(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)bt(R.__webglFramebuffer[$][J],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else bt(R.__webglFramebuffer[$],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let $=0,J=k.length;$<J;$++){let oe=k[$],ae=n.get(oe),P=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ae.__webglTexture),rt(P,oe),bt(R.__webglFramebuffer,b,oe,i.COLOR_ATTACHMENT0+$,P,0),w(oe)&&M(P)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,H.__webglTexture),rt($,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)bt(R.__webglFramebuffer[J],b,x,i.COLOR_ATTACHMENT0,$,J);else bt(R.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,$,0);w(x)?M($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Rn(b)}function X(b){let x=b.textures;for(let R=0,H=x.length;R<H;R++){let k=x[R];if(w(k)&&k.mipmapsAutoUpdate===!0){let ee=T(b),ie=n.get(k).__webglTexture;t.bindTexture(ee,ie),M(ee),t.unbindTexture()}}}let pn=[];function Ct(b){if(b.samples>0){if(ye(b)===!1){let x=b.textures,R=b.width,H=b.height,k=i.COLOR_BUFFER_BIT,ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(b),$=x.length>1;if($)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[oe]);let ae=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,R,H,0,0,R,H,k,i.NEAREST),c===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+oe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&pn.push(ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ie.__webglColorRenderbuffer[oe]);let ae=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function It(b){return Math.min(s.maxSamples,b.samples)}function ye(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Tt(b){let x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function N(b,x){let R=b.colorSpace,H=b.format,k=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||R!==Mr&&R!==qn&&(ut.getTransfer(R)===Mt?(H!==ai||k!==Kn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",R)),x}function F(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=Z,this.getTextureUnits=le,this.setTextureUnits=de,this.setTexture2D=he,this.setTexture2DArray=xe,this.setTexture3D=Ae,this.setTextureCube=ve,this.rebindTextures=Xt,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ye,this.dispose=O}function xM(i,e){function t(n,s=qn){let r,o=ut.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===ud)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===pd)return i.ALPHA;if(n===md)return i.RGB;if(n===ai)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Oa||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Hl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ah||n===ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===hh||n===Ba||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:vM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new Nd,m={},_=t.getContextAttributes(),w=null,M=null,T=[],S=[],v=new Le,E=null,I=null,L=new sn;L.viewport=new pt;let U=new sn;U.viewport=new pt;let B=[L,U],C=new Tl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let he=T[Q];return he===void 0&&(he=new wo,T[Q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Q){let he=T[Q];return he===void 0&&(he=new wo,T[Q]=he),he.getGripSpace()},this.getHand=function(Q){let he=T[Q];return he===void 0&&(he=new wo,T[Q]=he),he.getHandSpace()};function Y(Q){let he=S.indexOf(Q.inputSource);if(he===-1)return;let xe=T[he];xe!==void 0&&(xe.update(Q.inputSource,Q.frame,l||o),xe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<T.length;Q++){let he=S[Q];he!==null&&(S[Q]=null,T[Q].disconnect(he))}D=null,O=null,p.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ae=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?Ki:Yi,Ae=_.stencil?Pr:oi);let Pe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:ai,type:Kn,depthTexture:new Pi(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Q){for(let he=0;he<Q.removed.length;he++){let xe=Q.removed[he],Ae=S.indexOf(xe);Ae>=0&&(S[Ae]=null,T[Ae].disconnect(xe))}for(let he=0;he<Q.added.length;he++){let xe=Q.added[he],Ae=S.indexOf(xe);if(Ae===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=S.length){S.push(xe),Ae=Pe;break}else if(S[Pe]===null){S[Pe]=xe,Ae=Pe;break}if(Ae===-1)break}let ve=T[Ae];ve&&ve.connect(xe)}}function V(Q,he){he===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(he.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let he=Q.near,xe=Q.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),C.near=U.near=L.near=he,C.far=U.far=L.far=xe,(D!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,O=C.far),C.layers.mask=Q.layers.mask|6,L.layers.mask=C.layers.mask&-5,U.layers.mask=C.layers.mask&-3;let Ae=Q.parent,ve=C.cameras;V(C,Ae);for(let Pe=0;Pe<ve.length;Pe++)V(ve[Pe],Ae);C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,C,Ae)};function Z(Q,he,xe){xe===null?Q.matrix.copy(he.matrixWorld):(Q.matrix.copy(xe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(he.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=hl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Q){return m[Q]};let le=null;function de(Q,he){if(h=he.getViewerPose(l||o),g=he,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ae=!1;xe.length!==C.cameras.length&&(C.cameras.length=0,Ae=!0);for(let ze=0;ze<xe.length;ze++){let rt=xe[ze],_t=null;if(d!==null)_t=d.getViewport(rt);else{let Gt=u.getViewSubImage(f,rt);_t=Gt.viewport,ze===0&&(e.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(M))}let it=B[ze];it===void 0&&(it=new sn,it.layers.enable(ze),it.viewport=new pt,B[ze]=it),it.matrix.fromArray(rt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(rt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(_t.x,_t.y,_t.width,_t.height),ze===0&&(C.matrix.copy(it.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ae===!0&&C.cameras.push(it)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ze=u.getDepthInformation(xe[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let ze=0;ze<xe.length;ze++){let rt=xe[ze].camera;if(rt){let _t=m[rt];_t||(_t=new Ma,m[rt]=_t);let it=u.getCameraImage(rt);_t.sourceTexture=it}}}}for(let xe=0;xe<T.length;xe++){let Ae=S[xe],ve=T[xe];Ae!==null&&ve!==void 0&&ve.update(Ae,he,l||o)}le&&le(Q,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let Ue=new vm;Ue.setAnimationLoop(de),this.setAnimationLoop=function(Q){le=Q},this.dispose=function(){}}},_M=new Je,Rm=new Ze;Rm.set(-1,0,0,0,1,0,0,0,1);function bM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),w=_.envMap,M=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,e,t,n){let s={},r={};function o(_,w){let M=w.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,w){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let w=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,v=M.length;S<v;S++){let E=M[S];if(Array.isArray(E))for(let I=0,L=E.length;I<L;I++)h(E[I],S,I,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,M,T){if(f(_,w,M,T)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let I=0;I<v.length;I++){let L=v[I],U=y(L,!0);u(L,_.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function f(_,w,M,T){let S=_.value,v=w+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let E=T[v],I=!1;for(let L=0;L<S.length;L++)d(S[L],E,L)===!0&&(I=!0);return I}return d(S,T,v)}function d(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let T=w[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let w=_.uniforms,M=0,T=16;for(let v=0,E=w.length;v<E;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let L=0,U=I.length;L<U;L++){let B=I[L],C=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(w[v])||Array.isArray(B.value),O=M;for(let W=0,z=C.length;W<z;W++){let V=C[W],Z=y(V,D),le=M%T,de=le%Z.boundary,Ue=le+de;M+=de,Ue!==0&&T-Ue<Z.storage&&(M+=T-Ue),W===0&&(O=M),M+=Z.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((M-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let S=M%T;return S>0&&(M+=T-S),_.__size=M,_.__cache={},this}function y(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let w=_.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function SM(){return ji===null&&(ji=new vi(wM,16,16,Qs,jn),ji.name="DFG_LUT",ji.minFilter=cn,ji.magFilter=cn,ji.wrapS=qi,ji.wrapT=qi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var _h=class{constructor(e={}){let{canvas:t=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,p=new Set([Ul,Nl,Dl]),m=new Set([Kn,oi,Uo,Pr,Ll,Pl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],E=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,B=null,C=null,D=null,O=null;this._outputColorSpace=Vn;let Y=0,W=0,z=null,V=-1,Z=null,le=new pt,de=new pt,Ue=null,Q=new Ve(0),he=0,xe=t.width,Ae=t.height,ve=1,Pe=null,gt=null,ze=new pt(0,0,xe,Ae),rt=new pt(0,0,xe,Ae),_t=!1,it=new Ws,Gt=new pl,Et=!1,$e=!1,bt=new Je,en=new G,ct=new pt,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function zn(){return z===null?ve:1}let X=n;function pn(A,q){return t.getContext(A,q)}let Ct,It,ye,Tt,N,F,b,x,R,H,k,ee,ie,$,J,oe,ae,P,se,ue,fe,ge,be;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),X===null){let q="webgl2";if(X=pn(q,A),X===null)throw pn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ge("WebGLRenderer: "+A.message),A}function Be(){Ct=new U_(X),Ct.init(),fe=new xM(X,Ct),It=new S_(X,Ct,e,fe),ye=new mM(X,Ct),It.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),C=X.createFramebuffer(),D=X.createFramebuffer(),O=X.createFramebuffer(),Tt=new B_(X),N=new tM,F=new gM(X,Ct,ye,N,It,fe,Tt),b=new N_(L),x=new O1(X),ge=new M_(X,x),R=new F_(X,x,Tt,ge),H=new k_(X,R,x,ge,Tt),P=new z_(X,It,F),J=new E_(N),k=new eM(L,b,Ct,It,ge,J),ee=new bM(L,N),ie=new iM,$=new lM(Ct),ae=new b_(L,b,ye,H,g,c),oe=new pM(L,H,It),be=new MM(X,Tt,It,ye),se=new w_(X,Ct,Tt),ue=new O_(X,Ct,Tt),Tt.programs=k.programs,L.capabilities=It,L.extensions=Ct,L.properties=N,L.renderLists=ie,L.shadowMap=oe,L.state=ye,L.info=Tt}y!==Kn&&(I=new V_(y,t.width,t.height,a,s,r));let pe=new Ud(L,X);this.xr=pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=Ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(xe,Ae,!1))},this.getSize=function(A){return A.set(xe,Ae)},this.setSize=function(A,q,re=!0){if(pe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Ae=q,t.width=Math.floor(A*ve),t.height=Math.floor(q*ve),re===!0&&(t.style.width=A+"px",t.style.height=q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(xe*ve,Ae*ve).floor()},this.setDrawingBufferSize=function(A,q,re){xe=A,Ae=q,ve=re,t.width=Math.floor(A*re),t.height=Math.floor(q*re),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===Kn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,q,re,te){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,q,re,te),ye.viewport(le.copy(ze).multiplyScalar(zn()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,q,re,te){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,q,re,te),ye.scissor(de.copy(rt).multiplyScalar(zn()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){ye.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Pe=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,re=!0){let te=0;if(A){let ne=!1;if(z!==null){let Me=z.texture.format;ne=p.has(Me)}if(ne){let Me=z.texture.type,De=m.has(Me),we=ae.getClearColor(),Te=ae.getClearAlpha(),ke=we.r,Xe=we.g,ht=we.b;De?(_[0]=ke,_[1]=Xe,_[2]=ht,_[3]=Te,X.clearBufferuiv(X.COLOR,0,_)):(w[0]=ke,w[1]=Xe,w[2]=ht,w[3]=Te,X.clearBufferiv(X.COLOR,0,w))}else te|=X.COLOR_BUFFER_BIT}q&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I!==null&&I.dispose(),ae.dispose(),ie.dispose(),$.dispose(),F.dispose(),N.dispose(),b.dispose(),H.dispose(),R.dispose(),ge.dispose(),be.dispose(),k.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",pp),pe.removeEventListener("sessionend",mp),pr.stop()};function et(A){A.preventDefault(),ua("WebGLRenderer: Context Lost."),U=!0}function Oe(){ua("WebGLRenderer: Context Restored."),U=!1;let A=Tt.autoReset,q=oe.enabled,re=oe.autoUpdate,te=oe.needsUpdate,ne=oe.type;Be(),Tt.autoReset=A,oe.enabled=q,oe.autoUpdate=re,oe.needsUpdate=te,oe.type=ne}function Se(A){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let q=A.target;q.removeEventListener("dispose",tt),tn(q)}function tn(A){wi(A),N.remove(A)}function wi(A){let q=N.get(A).programs;q!==void 0&&(q.forEach(function(re){k.releaseProgram(re)}),(A.isShaderMaterial||A.isNodeMaterial)&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,re,te,ne,Me){q===null&&(q=Rn);let De=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,we=Xx(A,q,re,te,ne);ye.setMaterial(te,De);let Te=re.index,ke=1;if(te.wireframe===!0){if(Te=R.getWireframeAttribute(re),Te===void 0)return;ke=2}let Xe=re.drawRange,ht=re.attributes.position,Fe=Xe.start*ke,ot=(Xe.start+Xe.count)*ke;Me!==null&&(Fe=Math.max(Fe,Me.start*ke),ot=Math.min(ot,(Me.start+Me.count)*ke)),Te!==null?(Fe=Math.max(Fe,0),ot=Math.min(ot,Te.count)):ht!=null&&(Fe=Math.max(Fe,0),ot=Math.min(ot,ht.count));let Yt=ot-Fe;if(Yt<0||Yt===1/0)return;ge.setup(ne,te,we,re,Te);let Ut,Lt=se;if(Te!==null&&(Ut=x.get(Te),Lt=ue,Lt.setIndex(Ut)),ne.isMesh)te.wireframe===!0?(ye.setLineWidth(te.wireframeLinewidth*zn()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(ne.isLine){let Cn=te.linewidth;Cn===void 0&&(Cn=1),ye.setLineWidth(Cn*zn()),ne.isLineSegments?Lt.setMode(X.LINES):ne.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else ne.isPoints?Lt.setMode(X.POINTS):ne.isSprite&&Lt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Cn=ne._multiDrawStarts,Ne=ne._multiDrawCounts,kn=ne._multiDrawCount,yt=Te?x.get(Te).bytesPerElement:1,mr=N.get(te).currentProgram.getUniforms();for(let In=0;In<kn;In++)mr.setValue(X,"_gl_DrawID",In),Lt.render(Cn[In]/yt,Ne[In])}else if(ne.isInstancedMesh)Lt.renderInstances(Fe,Yt,ne.count);else if(re.isInstancedBufferGeometry){let Cn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ne=Math.min(re.instanceCount,Cn);Lt.renderInstances(Fe,Yt,Ne)}else Lt.render(Fe,Yt)};function fp(A,q,re,te){B!==null&&A.isNodeMaterial&&B.setObject(te,A),Et===!0&&J.setState(A,re,!1),A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Ko(A,q,te),A.side=Ks,A.needsUpdate=!0,Ko(A,q,te),A.side=Pt):Ko(A,q,te)}this.compile=function(A,q,re=null){re===null&&(re=A),B!==null&&B.renderStart(A,q,re),S=$.get(re),S.init(q),E.push(S),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),A!==re&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(S.pushLight(ne),ne.castShadow&&S.pushShadow(ne))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),$e=this.localClippingEnabled,Et=J.init(this.clippingPlanes,$e),Et===!0&&J.setGlobalState(this.clippingPlanes,q),B!==null&&oe.render(S.state.shadowsArray,re,q);let te=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Me=ne.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){let we=Me[De];fp(we,re,q,ne),te.add(we)}else fp(Me,re,q,ne),te.add(Me)}),S=E.pop(),B!==null&&B.renderEnd(),te},this.compileAsync=function(A,q,re=null){let te=this.compile(A,q,re);return new Promise(ne=>{function Me(){if(te.forEach(function(De){let Te=N.get(De).currentProgram;(Te===void 0||Te.isReady())&&te.delete(De)}),te.size===0){ne(A);return}setTimeout(Me,10)}Ct.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let uu=null;function Wx(A){uu&&uu(A)}function pp(){pr.stop()}function mp(){pr.start()}let pr=new vm;pr.setAnimationLoop(Wx),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(A){uu=A,pe.setAnimationLoop(A),A===null?pr.stop():pr.start()},pe.addEventListener("sessionstart",pp),pe.addEventListener("sessionend",mp),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(A,q);let re=pe.enabled===!0&&pe.isPresenting===!0,te=I!==null&&(z===null||re)&&I.begin(L,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,q,z),S=$.get(A,E.length),S.init(q),S.state.textureUnits=F.getTextureUnits(),E.push(S),bt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Gt.setFromArrayCamera(q):it.setFromProjectionMatrix(bt,xi,q.reversedDepth),$e=this.localClippingEnabled,Et=J.init(this.clippingPlanes,$e),T=ie.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let De=L.xr.getDepthSensingMesh();De!==null&&du(De,q,-1/0,L.sortObjects)}du(A,q,0,L.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),L.sortObjects===!0&&T.sort(Pe,gt),Xt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Xt&&ae.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Et===!0&&J.beginShadows();let ne=S.state.shadowsArray;if(oe.render(ne,A,q),Et===!0&&J.endShadows(),(te&&I.hasRenderPass())===!1){let De=T.opaque,we=T.transmissive;if(S.setupLights(),q.isArrayCamera){let Te=q.cameras;if(we.length>0)for(let ke=0,Xe=Te.length;ke<Xe;ke++){let ht=Te[ke];xp(De,we,A,ht)}Xt&&ae.render(A);for(let ke=0,Xe=Te.length;ke<Xe;ke++){let ht=Te[ke];gp(T,A,ht,ht.viewport)}}else we.length>0&&xp(De,we,A,q),Xt&&ae.render(A),gp(T,A,q)}z!==null&&W===0&&(F.updateMultisampleRenderTarget(z),F.updateRenderTargetMipmap(z)),te&&I.end(L),A.isScene===!0&&A.onAfterRender(L,A,q),ge.resetDefaultState(),V=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],F.setTextureUnits(S.state.textureUnits),Et===!0&&J.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function du(A,q,re,te){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let De=q.isArrayCamera?Gt:it;if(!A.frustumCulled||A.intersectsFrustum(De)){te&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let we=H.update(A),Te=A.material;Te.visible&&T.push(A,we,Te,re,ct.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let De=q.isArrayCamera?Gt:it;if(!A.frustumCulled||A.intersectsFrustum(De)){let we=H.update(A),Te=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ct.copy(we.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Te)){let ke=we.groups;for(let Xe=0,ht=ke.length;Xe<ht;Xe++){let Fe=ke[Xe],ot=Te[Fe.materialIndex];ot&&ot.visible&&T.push(A,we,ot,re,ct.z,Fe,q)}}else Te.visible&&T.push(A,we,Te,re,ct.z,null,q)}}}let Me=A.children;for(let De=0,we=Me.length;De<we;De++)du(Me[De],q,re,te)}function gp(A,q,re,te){let{opaque:ne,transmissive:Me,transparent:De}=A;S.setupLightsView(re),Et===!0&&J.setGlobalState(L.clippingPlanes,re),te&&ye.viewport(le.copy(te)),ne.length>0&&_c(ne,q,re),Me.length>0&&_c(Me,q,re),De.length>0&&_c(De,q,re),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function xp(A,q,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[te.id]===void 0){let Fe=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[te.id]=new Gn(1,1,{generateMipmaps:!0,type:Fe?jn:Kn,minFilter:Di,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Me=S.state.transmissionRenderTarget[te.id],De=te.viewport||le;Me.setSize(De.z*L.transmissionResolutionScale,De.w*L.transmissionResolutionScale);let we=L.getRenderTarget(),Te=L.getActiveCubeFace(),ke=L.getActiveMipmapLevel();L.setRenderTarget(Me),L.getClearColor(Q),he=L.getClearAlpha(),he<1&&L.setClearColor(16777215,.5),L.clear(),Xt&&ae.render(re);let Xe=L.toneMapping;L.toneMapping=Ji;let ht=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),S.setupLightsView(te),Et===!0&&J.setGlobalState(L.clippingPlanes,te),_c(A,re,te),F.updateMultisampleRenderTarget(Me),F.updateRenderTargetMipmap(Me),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ot=0,Yt=q.length;ot<Yt;ot++){let Ut=q[ot],{object:Lt,geometry:Cn,material:Ne,group:kn}=Ut;if(Ne.side===Pt&&Lt.layers.test(te.layers)){let yt=Ne.side;Ne.side=Wn,Ne.needsUpdate=!0,vp(Lt,re,te,Cn,Ne,kn),Ne.side=yt,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(F.updateMultisampleRenderTarget(Me),F.updateRenderTargetMipmap(Me))}L.setRenderTarget(we,Te,ke),L.setClearColor(Q,he),ht!==void 0&&(te.viewport=ht),L.toneMapping=Xe}function _c(A,q,re){let te=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Me=A.length;ne<Me;ne++){let De=A[ne],{object:we,geometry:Te,group:ke}=De,Xe=De.material;Xe.allowOverride===!0&&te!==null&&(Xe=te),we.layers.test(re.layers)&&vp(we,q,re,Te,Xe,ke)}}function vp(A,q,re,te,ne,Me){B!==null&&ne.isNodeMaterial&&B.setObject(A,ne),A.onBeforeRender(L,q,re,te,ne,Me),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(L,q,re,te,A,Me),ne.transparent===!0&&ne.side===Pt&&ne.forceSinglePass===!1?(ne.side=Wn,ne.needsUpdate=!0,L.renderBufferDirect(re,q,te,ne,A,Me),ne.side=Ks,ne.needsUpdate=!0,L.renderBufferDirect(re,q,te,ne,A,Me),ne.side=Pt):L.renderBufferDirect(re,q,te,ne,A,Me),A.onAfterRender(L,q,re,te,ne,Me)}function yp(A){let q=0;for(let re of A)re.texture!==null&&q++;return q}function Ko(A,q,re){q.isScene!==!0&&(q=Rn);let te=N.get(A),ne=S.state.lights,Me=S.state.shadowsArray,De=ne.state.version,we=k.getParameters(A,ne.state,Me,q,re,S.state.lightProbeGridArray),Te=k.getProgramCacheKey(we),ke=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=b.get(A.envMap||te.environment,Xe),te.envMapRotation=te.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",tt),ke=new Map,te.programs=ke,te.programVariants=new Map);let ht=ke.get(Te);if(ht!==void 0){if(te.currentProgram===ht&&te.lightsStateVersion===De)return bp(A,we),ht}else we.uniforms=k.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,re,we),A.onBeforeCompile(we,L),ht=k.acquireProgram(we,Te),ke.set(Te,ht),te.uniforms=we.uniforms;let Fe=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=J.uniform),bp(A,we),te.needsLights=Zx(A),te.lightsStateVersion=De,te.needsLights&&(Fe.ambientLightColor.value=ne.state.ambient,Fe.sunLights.value=ne.state.sun,Fe.sunLightShadows.value=ne.state.sunShadow,Fe.directionalLights.value=ne.state.directional,Fe.directionalLightShadows.value=ne.state.directionalShadow,Fe.spotLights.value=ne.state.spot,Fe.spotLightShadows.value=ne.state.spotShadow,Fe.rectAreaLights.value=ne.state.rectArea,Fe.ltc_1.value=ne.state.rectAreaLTC1,Fe.ltc_2.value=ne.state.rectAreaLTC2,Fe.pointLights.value=ne.state.point,Fe.pointLightShadows.value=ne.state.pointShadow,Fe.hemisphereLights.value=ne.state.hemi,Fe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Fe.sunShadowCascade.value=ne.state.sunShadowCascade,Fe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Fe.spotLightMatrix.value=ne.state.spotLightMatrix,Fe.spotLightMap.value=ne.state.spotLightMap,Fe.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=yp(S.state.lightProbeGridArray),te.currentProgram=ht,te.uniformsList=null,ht}function qx(A,q,re,te,ne){let Me=N.get(A),De=Me.currentProgram.id+","+te+","+ne,we=Me.programVariants.get(De);return we===void 0?(we=Ko(A,q,re),Me.programVariants.set(De,we)):(Me.currentProgram=we,Me.uniformsList=null,Me.outputColorSpace=te,Me.toneMapping=ne),we}function _p(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Bo.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function bp(A,q){let re=N.get(A);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Xx(A,q,re,te,ne){q.isScene!==!0&&(q=Rn),F.resetTextureUnits();let Me=q.fog,De=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,we=z===null?L.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ut.workingColorSpace,Te=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,ke=b.get(te.envMap||De,Te),Xe=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ht=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Fe=!!re.morphAttributes.position,ot=!!re.morphAttributes.normal,Yt=!!re.morphAttributes.color,Ut=Ji;te.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ut=L.toneMapping);let Lt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Cn=Lt!==void 0?Lt.length:0,Ne=N.get(te),kn=S.state.lights;if(Et===!0&&($e===!0||A!==Z)){let zt=A===Z&&te.id===V;J.setState(te,A,zt)}let yt=!1,mr=!1;te.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==kn.state.version||ne.isBatchedMesh&&Ne.batching===!1||!ne.isBatchedMesh&&Ne.batching===!0||ne.isBatchedMesh&&Ne.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ne.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ne.instancing===!1||!ne.isInstancedMesh&&Ne.instancing===!0||ne.isSkinnedMesh&&Ne.skinning===!1||!ne.isSkinnedMesh&&Ne.skinning===!0||ne.isInstancedMesh&&Ne.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ne.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ne.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ne.instancingMorph===!1&&ne.morphTexture!==null||Ne.envMap!==ke||te.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==J.numPlanes||Ne.numIntersection!==J.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==ht||Ne.morphTargets!==Fe||Ne.morphNormals!==ot||Ne.morphColors!==Yt||Ne.morphTargetsCount!==Cn||Ne.numLightProbeGrids!==yp(S.state.lightProbeGridArray)?yt=!0:(Ne.outputColorSpace!==we||Ne.toneMapping!==Ut)&&(mr=!0):(yt=!0,Ne.__version=te.version);let In=Ne.currentProgram;(yt===!0||mr===!0)&&(In=mr===!0?qx(te,q,ne,we,Ut):Ko(te,q,ne),B&&te.isNodeMaterial&&B.onUpdateProgram(te,In,Ne));let bc=!1,Bs=!1,gr=!1,xt=In.getUniforms(),mn=Ne.uniforms;if(ye.useProgram(In.program)&&(bc=!0,Bs=!0,gr=!0),te.id!==V&&(V=te.id,Bs=!0),bc||Z!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(X,"projectionMatrix",A.projectionMatrix),xt.setValue(X,"viewMatrix",A.matrixWorldInverse);let an=xt.map.cameraPosition;an!==void 0&&an.setValue(X,en.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&xt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&xt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Bs=!0,gr=!0)}if(Ne.needsLights&&(kn.state.sunShadowMap.length>0&&xt.setValue(X,"sunShadowMap",kn.state.sunShadowMap,F),kn.state.directionalShadowMap.length>0&&xt.setValue(X,"directionalShadowMap",kn.state.directionalShadowMap,F),kn.state.spotShadowMap.length>0&&xt.setValue(X,"spotShadowMap",kn.state.spotShadowMap,F),kn.state.pointShadowMap.length>0&&xt.setValue(X,"pointShadowMap",kn.state.pointShadowMap,F)),ne.isSkinnedMesh){xt.setOptional(X,ne,"bindMatrix"),xt.setOptional(X,ne,"bindMatrixInverse");let zt=ne.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(X,"boneTexture",zt.boneTexture,F))}ne.isBatchedMesh&&(xt.setOptional(X,ne,"batchingTexture"),xt.setValue(X,"batchingTexture",ne._matricesTexture,F),xt.setOptional(X,ne,"batchingIdTexture"),xt.setValue(X,"batchingIdTexture",ne._indirectTexture,F),xt.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&xt.setValue(X,"batchingColorTexture",ne._colorsTexture,F));let Si=re.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&P.update(ne,re,In),(Bs||Ne.receiveShadow!==ne.receiveShadow)&&(Ne.receiveShadow=ne.receiveShadow,xt.setValue(X,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(mn.envMapIntensity.value=q.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=SM()),Bs){if(xt.setValue(X,"toneMappingExposure",L.toneMappingExposure),Ne.needsLights&&Yx(mn,gr),Me&&te.fog===!0&&ee.refreshFogUniforms(mn,Me),ee.refreshMaterialUniforms(mn,te,ve,Ae,S.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let zt=M,an=0;for(let Vi of S.state.lightProbeGridArray)Vi.texture!==null&&(zt.textures[an]=Vi.texture,zt.min[an]=Vi.boundingBox.min,zt.max[an]=Vi.boundingBox.max,zt.resolution[an]=Vi.resolution,zt.intensity[an]=Vi.intensity,an++);for(let Vi in zt)zt[Vi].length=an;mn.probesSH.value=zt.textures,mn.probesMin.value=zt.min,mn.probesMax.value=zt.max,mn.probesResolution.value=zt.resolution,mn.probesIntensity.value=zt.intensity}Bo.upload(X,_p(Ne),mn,F)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Bo.upload(X,_p(Ne),mn,F),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&xt.setValue(X,"center",ne.center),xt.setValue(X,"modelViewMatrix",ne.modelViewMatrix),xt.setValue(X,"normalMatrix",ne.normalMatrix),xt.setValue(X,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let zt=te.uniformsGroups;for(let an=0,Vi=zt.length;an<Vi;an++){let wp=zt[an];be.update(wp,In),be.bind(wp,In)}}return In}function Yx(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Zx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,q,re){let te=N.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),N.get(A.texture).__webglTexture=q,N.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let re=N.get(A);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,re=0){z=A,Y=q,W=re;let te=null,ne=!1,Me=!1;if(A){let we=N.get(A);if(we.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(X.FRAMEBUFFER,we.__webglFramebuffer),le.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest,ye.viewport(le),ye.scissor(de),ye.setScissorTest(Ue),V=-1;return}else if(we.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(we.__hasExternalTextures)F.rebindTextures(A,N.get(A.texture).__webglTexture,N.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(we.__boundDepthTexture!==Xe){if(Xe!==null&&N.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let ke=N.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[q])?te=ke[q][re]:te=ke[q],ne=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?te=N.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?te=ke[re]:te=ke,le.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest}else le.copy(ze).multiplyScalar(ve).round(),de.copy(rt).multiplyScalar(ve).round(),Ue=_t;if(re!==0&&(te=C),ye.bindFramebuffer(X.FRAMEBUFFER,te)&&ye.drawBuffers(A,te),ye.viewport(le),ye.scissor(de),ye.setScissorTest(Ue),ne){let we=N.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,we.__webglTexture,re)}else if(Me){let we=q;for(let Te=0;Te<A.textures.length;Te++){let ke=N.get(A.textures[Te]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Te,ke.__webglTexture,re,we)}}else if(A!==null&&re!==0){let we=N.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,we.__webglTexture,re)}V=-1};function Mp(A){let q=N.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=It.textureFormatReadable(A.format),q.__typeReadable=It.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,re,te,ne,Me,De,we=0){if(!(A&&A.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te){let ke=ye.getBoundFramebuffer(X.READ_FRAMEBUFFER);ye.bindFramebuffer(X.READ_FRAMEBUFFER,Te);try{let Xe=A.textures[we],ht=Xe.format,Fe=Xe.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+we);let ot=Mp(Xe);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-te&&re>=0&&re<=A.height-ne&&X.readPixels(q,re,te,ne,fe.convert(ht),fe.convert(Fe),Me)}finally{ye.bindFramebuffer(X.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,q,re,te,ne,Me,De,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=N.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De]),Array.isArray(Te)&&(Te=Te[0]),Te)if(q>=0&&q<=A.width-te&&re>=0&&re<=A.height-ne){let ke=ye.getBoundFramebuffer(X.READ_FRAMEBUFFER);ye.bindFramebuffer(X.READ_FRAMEBUFFER,Te);let Xe=A.textures[we],ht=Xe.format,Fe=Xe.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+we);let ot=Mp(Xe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.bufferData(X.PIXEL_PACK_BUFFER,Me.byteLength,X.STREAM_READ),X.readPixels(q,re,te,ne,fe.convert(ht),fe.convert(Fe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(X.READ_FRAMEBUFFER,ke);let Ut=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await V0(X,Ut,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Me),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Yt),X.deleteSync(Ut),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,re=0){let te=Math.pow(2,-re),ne=Math.floor(A.image.width*te),Me=Math.floor(A.image.height*te),De=q!==null?q.x:0,we=q!==null?q.y:0;F.setTexture2D(A,0),ye.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,De,we,ne,Me),ye.unbindTexture()},this.copyTextureToTexture=function(A,q,re=null,te=null,ne=0,Me=0){let De,we,Te,ke,Xe,ht,Fe,ot,Yt,Ut=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(re!==null)De=re.max.x-re.min.x,we=re.max.y-re.min.y,Te=re.isBox3?re.max.z-re.min.z:1,ke=re.min.x,Xe=re.min.y,ht=re.isBox3?re.min.z:0;else{let xt=Math.pow(2,-ne);De=Math.floor(A.width*xt),we=Math.floor(A.height*xt),A.isDataArrayTexture?Te=Ut.depth:A.isData3DTexture?Te=Math.floor(Ut.depth*xt):Te=1,ke=0,Xe=0,ht=0}te!==null?(Fe=te.x,ot=te.y,Yt=te.z):(Fe=0,ot=0,Yt=0);let Lt=fe.convert(q.format),Cn=fe.convert(q.type),Ne;q.isData3DTexture?(F.setTexture3D(q,0),Ne=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Ne=X.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Ne=X.TEXTURE_2D),ye.activeTexture(X.TEXTURE0),ye.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),ye.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ye.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let kn=ye.getParameter(X.UNPACK_ROW_LENGTH),yt=ye.getParameter(X.UNPACK_IMAGE_HEIGHT),mr=ye.getParameter(X.UNPACK_SKIP_PIXELS),In=ye.getParameter(X.UNPACK_SKIP_ROWS),bc=ye.getParameter(X.UNPACK_SKIP_IMAGES);ye.pixelStorei(X.UNPACK_ROW_LENGTH,Ut.width),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ut.height),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,ke),ye.pixelStorei(X.UNPACK_SKIP_ROWS,Xe),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,ht);let Bs=A.isDataArrayTexture||A.isData3DTexture,gr=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let xt=N.get(A),mn=N.get(q),Si=N.get(xt.__renderTarget),zt=N.get(mn.__renderTarget);ye.bindFramebuffer(X.READ_FRAMEBUFFER,Si.__webglFramebuffer),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let an=0;an<Te;an++)Bs&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,N.get(A).__webglTexture,ne,ht+an),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,N.get(q).__webglTexture,Me,Yt+an)),X.blitFramebuffer(ke,Xe,ke+De,Xe+we,Fe,ot,Fe+De,ot+we,X.DEPTH_BUFFER_BIT,X.NEAREST);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||N.has(A)){let xt=N.get(A),mn=N.get(q);ye.bindFramebuffer(X.READ_FRAMEBUFFER,D),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let Si=0;Si<Te;Si++)Bs?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,xt.__webglTexture,ne,ht+Si):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,xt.__webglTexture,ne),gr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mn.__webglTexture,Me,Yt+Si):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mn.__webglTexture,Me),ne!==0?X.blitFramebuffer(ke,Xe,ke+De,Xe+we,Fe,ot,Fe+De,ot+we,X.COLOR_BUFFER_BIT,X.NEAREST):gr?X.copyTexSubImage3D(Ne,Me,Fe,ot,Yt+Si,ke,Xe,De,we):X.copyTexSubImage2D(Ne,Me,Fe,ot,ke,Xe,De,we);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else gr?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ne,Me,Fe,ot,Yt,De,we,Te,Lt,Cn,Ut.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ne,Me,Fe,ot,Yt,Ut.width,Ut.height,Te,Lt,Ut.data):X.texSubImage3D(Ne,Me,Fe,ot,Yt,De,we,Te,Lt,Cn,Ut):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Me,Fe,ot,De,we,Lt,Cn,Ut.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Me,Fe,ot,Ut.width,Ut.height,Lt,Ut.data):X.texSubImage2D(X.TEXTURE_2D,Me,Fe,ot,De,we,Lt,Cn,Ut);ye.pixelStorei(X.UNPACK_ROW_LENGTH,kn),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,yt),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,mr),ye.pixelStorei(X.UNPACK_SKIP_ROWS,In),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,bc),Me===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Ne),ye.unbindTexture()},this.initRenderTarget=function(A){N.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){Y=0,W=0,z=null,ye.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Vt=matchMedia("(prefers-reduced-motion: reduce)").matches,un=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),dt=(i,e,t)=>i+(e-i)*t,xn=i=>(i=un(i))*i*(3-2*i),li=i=>(i=un(i))*i*i*(i*(i*6-15)+10),Cm=i=>1-(1-un(i))**3,Nr=(i,e=1.5)=>1+(e+1)*(un(i)-1)**3+e*(un(i)-1)**2,Va=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Fd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function EM(){Fd>=3||(location.replace(`#gently-${Fd+1}`),location.reload())}function Im({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Fd),o=[],a=!1,c,l=[],h=0,u,f={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){f.idle=0},during(_,w=()=>{}){return new Promise(M=>o.push({t:0,seconds:_,fn:w,done:M}))},wait:_=>f.during(_),until(_,w=1/0){return new Promise(M=>o.push({t:0,seconds:w,test:_,done:M}))},async run(_,w=1/30){for(let M=0;M<_;M+=w){y(w);for(let T=0;T<4;T++)await null}e(w)},sharpen(_=2){a=!0,r=_,d()},async start(_){d(),addEventListener("resize",d),addEventListener("webglcontextlost",EM,{capture:!0});for(let w of["pointerdown","pointermove","keydown","wheel"])addEventListener(w,M=>(w!=="pointermove"||M.buttons||M.pointerType==="mouse")&&f.touched(),{capture:!0,passive:!0});_&&await g(_),requestAnimationFrame(m)}};function d(){f.W=innerWidth,f.H=innerHeight,f.isTall=innerWidth<innerHeight*.95,f.ratio=r,t({W:f.W,H:f.H,ratio:r})}async function g(_){let{render:w,debug:M}=_;M.checkShaderErrors=!1,_.render=(S,v)=>_.compile(S,v);try{e(0)}finally{_.render=w,_.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!_.info.programs.every(S=>S.isReady());)await new Promise(S=>setTimeout(S,30))}function y(_){f.time+=_,f.idle+=_;let w=o;o=[];for(let M of w){if(M.t+=_,M.test){let T=!!M.test();T||M.t>=M.seconds?M.done(T):o.push(M);continue}M.fn(M.seconds>0?un(M.t/M.seconds):1,M.t),M.t>=M.seconds?M.done():o.push(M)}i(_,f.time)}function p(_){if(a||_>.4||(h+=_,l.push(_)<30&&(l.length<9||h<.8)))return;let w=l.sort((M,T)=>M-T)[l.length>>1];l=[],h=0,u&&w>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),d()):w>.026&&r>s?(u={ratio:r,usual:w},r=Math.max(s,r*un(Math.sqrt(.018/w),.5,.85)),d()):u=void 0}function m(_){let w=c===void 0?0:(_-c)/1e3;c=_,w>0&&p(w);let M=Math.ceil(Math.min(.4,w)/.05)||1;for(let T=0;T<M;T++)y(Math.min(.4,w)/M);e(Math.min(.05,w)),requestAnimationFrame(m)}return f}var Lm=[62,69,71,66],zd=[67,69,64,62];var TM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},_s=i=>440*2**((i-69)/12),AM=1.8,[Bd,RM]=[1.15,.72],Ce,Wa,Dm,Sh,Xa,Ya,Ur,qa=!1,Nm=[],bi={chord:"alone",loud:0,open:500},Od=new Map,Bt=(i,e)=>{let t=new GainNode(Ce,{gain:i});return e&&t.connect(e),t};function CM(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(Ce,{curve:e});return t.connect(i),Bt(.5,t)}function IM(){Ce=new AudioContext({latencyHint:"interactive"}),Wa=Bt(qa?0:1,CM(Ce.destination));let i=new DynamicsCompressorNode(Ce,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(Wa),Dm=Bt(AM,i),Sh=Bt(Bd,Wa);let e=new DynamicsCompressorNode(Ce,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(Sh),Xa=Bt(1,e);let t=Math.floor(Ce.sampleRate*4.6),n=Ce.createBuffer(2,t,Ce.sampleRate);Ur=Ce.createBuffer(1,Ce.sampleRate*3,Ce.sampleRate);let s=Ur.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let c=n.getChannelData(a),l=0;for(let h=0;h<t;h++){let u=h/Ce.sampleRate;u<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-u*1.5)),c[h]=l*Math.exp(-u*1.35)*(1-h/t))}}let r=new ConvolverNode(Ce,{buffer:n});Ya=Bt(1,r),r.connect(Bt(.9,e));for(let a=0;a<7;a++){let c=Bt(0,Xa);c.connect(Bt(.6,Ya));let l=new BiquadFilterNode(Ce,{type:"lowpass",frequency:500,Q:.3});l.connect(c);let h=[-6,5].map((u,f)=>{let d=new OscillatorNode(Ce,{type:f?"triangle":"sawtooth",frequency:110,detune:u});return d.connect(Bt(f?.9:.42,l)),d.start(),d});Nm.push({loud:c,filter:l,tones:h})}let o=new AudioBufferSourceNode(Ce,{buffer:Ur,loop:!0});o.connect(new BiquadFilterNode(Ce,{type:"lowpass",frequency:650,Q:.2})).connect(Bt(.14,Wa)),o.start(),wh(.05)}function wh(i){if(!Ce)return;let e=Array.isArray(bi.chord)?bi.chord:TM[bi.chord];Nm.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:bi.loud*.055/(1+n*.28),Ce.currentTime,i),t.filter.frequency.setTargetAtTime(bi.open,Ce.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(_s(s),Ce.currentTime,.35)})}function LM(i,e){let t=`${i}:${e}`;if(Od.has(t))return Od.get(t);let n=Ce.sampleRate,s=Math.round(n/_s(i)),r=Ce.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let c=0;c<s;c++)o[c]=a+=(Math.random()*2-1-a)*(1-e);for(let c=s;c<o.length;c++)o[c]=(o[c-s]*.5+o[c-s+1>=0?c-s+1:0]*.5)*.9965;return Od.set(t,r),r}var Pm={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},PM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},DM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Ga(i,e,t,n){let s=Bt(e),r=new StereoPannerNode(Ce,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Xa),r.connect(Bt(n,Ya)),s}var Ie={wake(){Ce||IM(),Ce.state!=="running"&&!document.hidden&&Ce.resume()},get isAwake(){return!!Ce&&Ce.state==="running"},get inside(){return Ce?{audio:Ce,out:Dm,dry:Xa,hall:Ya,noise:Ur,gain:Bt}:void 0},toggle(){return qa=!qa,Wa?.gain.setTargetAtTime(qa?0:1,Ce.currentTime,.08),!qa},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){bi={chord:i,loud:e,open:t},wh(n)},duck(i=0){if(!Sh)return;let{gain:e}=Sh;e.cancelAndHoldAtTime?.(Ce.currentTime)??e.cancelScheduledValues(Ce.currentTime),i>0&&e.setTargetAtTime(Bd*RM,Ce.currentTime,.3),e.setTargetAtTime(Bd,Ce.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){bi={...bi,loud:bi.loud*.45},wh(i)},rest(){bi={...bi,loud:bi.loud*.35},wh(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Ce||Ce.state!=="running")return;let c=Ce.currentTime+s;if(i in Pm){let{partials:l,attack:h}=Pm[i],u=Ga(c,t,n,o);for(let[f,d,g]of l){let y=_s(e)*f;if(y>15e3)continue;let p=new OscillatorNode(Ce,{frequency:y}),m=Bt(0,u),_=g*Math.min(1.4,(440/_s(e))**.35);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(d,c+h),m.gain.exponentialRampToValueAtTime(1e-4,c+h+_),p.connect(m),p.start(c),p.stop(c+h+_+.05)}}else if(i==="pluck"||i==="paper"){let l=Ga(c,t*1.5,n,o),h=new AudioBufferSourceNode(Ce,{buffer:LM(e,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:f,shake:d,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:PM[i],y=Ga(c,t*(l?1.4:1),n,o),p=Bt(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+f),p.gain.setValueAtTime(1,c+Math.max(f,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(f,r-.1),.18);let m=new BiquadFilterNode(Ce,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[w,M,T]of DM[a])m.connect(new BiquadFilterNode(Ce,{type:"bandpass",frequency:w,Q:T})).connect(Bt(M,p));else m.connect(p);p.connect(y);let _=c+r+1.4;for(let[w,M,T]of h){let S=new OscillatorNode(Ce,{type:w,frequency:_s(e)*M});if(S.connect(Bt(T,m)),d){let v=new OscillatorNode(Ce,{frequency:d}),E=Bt(0,S.detune);E.gain.setValueAtTime(0,c),E.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),v.connect(E),v.start(c),v.stop(_)}S.start(c),S.stop(_)}if(g){let w=new AudioBufferSourceNode(Ce,{buffer:Ur,loop:!0});w.connect(new BiquadFilterNode(Ce,{type:"bandpass",frequency:_s(e)*2,Q:4})).connect(Bt(g,p)),w.start(c),w.stop(_)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let c=n?[...Lm,...zd]:Lm,l=c.map((h,u)=>u*e+(u>=4?e*.5:0));return c.forEach((h,u)=>Ie.note(i,h+s,{loud:t,pan:o,wet:a,late:r+l[u],long:u%4===3?e*2.2:e*1.05})),r+l.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:c="bandpass",wet:l=.35}={}){if(!Ce||Ce.state!=="running")return;let h=Ce.currentTime+r,u=Bt(0,Ga(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let f=new BiquadFilterNode(Ce,{type:c,frequency:i,Q:o});f.frequency.setValueAtTime(i,h),f.frequency.exponentialRampToValueAtTime(e,h+a+t);let d=new AudioBufferSourceNode(Ce,{buffer:Ur,loop:!0});d.connect(f).connect(u),d.start(h,Math.random()*2),d.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Ce||Ce.state!=="running")return;let s=Ce.currentTime+n,r=Bt(0,Ga(s,Vt?e*.5:e,0,.3)),o=new OscillatorNode(Ce,{frequency:_s(i)*2.4});o.frequency.setValueAtTime(_s(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(_s(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},c,l=()=>{if(c||!Ce)return;let h=new StereoPannerNode(Ce,{pan:o});h.connect(Xa),h.connect(Bt(r,Ya));let u=Bt(0,h),f=new BiquadFilterNode(Ce,{type:n,frequency:i,Q:t}),d=new AudioBufferSourceNode(Ce,{buffer:Ur,loop:!0});if(d.connect(f).connect(u),d.start(0,Math.random()*2),s){let g=new OscillatorNode(Ce,{frequency:s}),y=Bt(1,h);u.disconnect(),u.connect(y),g.connect(Bt(.45,y.gain)),g.start()}c={level:u,filter:f,side:h}};return{set(h,u=.15){a={...a,...h},l(),c&&(c.level.gain.setTargetAtTime(a.loud,Ce.currentTime,u),c.filter.frequency.setTargetAtTime(a.frequency,Ce.currentTime,u),c.side.pan.setTargetAtTime(a.pan,Ce.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Ie.wake(),{capture:!0});Ie.wake();document.addEventListener("visibilitychange",()=>Ce&&void(document.hidden?Ce.suspend():Ce.resume()));var Za=Object.assign(document.createElement("div"),{id:"together-night"}),Eh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Za,Eh);var es=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),kd=document.querySelector("#together-wait");function NM(){let i=kd;kd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var bs={...es(),light:0,turn:0};function tr(i){bs={...bs,...i},Eh.style.transform=`translate(${bs.x}px, ${bs.y}px) rotate(${bs.turn}rad) scale(${Math.max(1e-4,bs.size/86)})`,Eh.style.opacity=bs.light,Eh.style.visibility=bs.light>.003?"visible":"hidden",kd&&bs.light>.97&&NM()}tr({});var Um=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:dt(i.x,e.x,t)+s*(e.y-i.y)*.35,y:dt(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function Fm(i,{to:e=es,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>tr({...es(),light:a,turn:0,size:es().size*dt(.86,1,li(a))})),await i.during(t,a=>tr({...es(),light:1,size:es().size*(1+Math.sin(a*Math.PI)*(Vt?0:.05))})),await i.during(Vt?.9:n,a=>{let c=li(a);tr({...Um(es(),o(),Vt?a<.5?0:1:c,s),light:Vt?Math.abs(a*2-1):1,turn:Vt?0:c*Math.PI*.5}),Za.style.opacity=1-li(un((a-.25)/.75))}),Za.style.opacity=0,r||await i.during(.5,a=>tr({...o(),light:1-a}))}async function Om(i,{from:e=es,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>tr({...s,light:li(r),turn:0})),await i.during(Vt?1:t,r=>{let o=li(r);tr({...Um(s,es(),Vt?r<.5?0:1:o,n),light:Vt?Math.abs(r*2-1):1,turn:Vt?0:o*Math.PI*.5}),Za.style.opacity=li(un(r/.8))}),tr({...es(),light:1,turn:0}),Za.style.opacity=1}function Bm(i,e,t,n){let s=new Map,r,o=0,a=(u,f)=>{let d=`voice/${u}/${f}.mp3`;return s.has(d)||s.set(d,(async()=>{let g=await fetch(d);if(!g.ok)throw new Error(`${d} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await g.arrayBuffer())})().catch(g=>console.warn(g.message))),s.get(d)},c=()=>{r?.stop(),r=void 0};async function l(u){let f=++o;c();let d=await a(t.language,u);if(f!==o||!d||!e.isAwake)return;let{audio:g,out:y,gain:p}=e.inside;r=new AudioBufferSourceNode(g,{buffer:d}),r.connect(p(.55,y)),r.start(),e.duck(d.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(f=>{a(t.language,f)}),async tell(u,{at:f,rest:d=.25,fill:g,isShown:y=!0}={}){let p=n[t.language]?.[u];if(!p)throw new Error(`Nobody has spoken the line ${u}`);l(u),await(y?t.say(u,{seconds:p+d,at:f,fill:g}):i.wait(p+d))},steps(u,f){h.hidden=!1,h.replaceChildren(...u.map((d,g)=>{let y=Object.assign(document.createElement("li"),{textContent:t.of(d)});return g+1===f?y.setAttribute("aria-current","step"):g+1<f&&(y.className="done"),y})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,c(),e.duck()}}}var zm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Fr=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function km(i,e,t,n=()=>{}){let s=Fr("p","together-line");s.setAttribute("aria-live","polite");let r=Fr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...zm.en,...t.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},f=setInterval(()=>{!e.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,e.isAwake&&clearInterval(f)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),h=e.toggle(),u()};function d(y){let[p]=y.map(m=>m.slice(0,2).toLowerCase()).filter(m=>t[m]);o=p??"en",a={...zm[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",c&&(s.textContent=typeof a[c]=="function"?a[c](g.fill):a[c]),u(),n(o,a)}let g={fill:{},get language(){return o},of:y=>a[y],async say(y,{seconds:p,at:m="low",fill:_={}}={}){let w=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),w!==l))return;if(!(y in a))throw new Error(`No line is called ${y}`);c=y,g.fill=_;let M=typeof a[y]=="function"?a[y](_):a[y];s.dataset.at=m,s.textContent=M,s.classList.add("shown");let T=p??Math.max(3.2,1.6+M.length*.062);T!==1/0&&(await i.wait(T),w===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:y,again:p=()=>location.reload()}={}){g.hush(),e.rest?.(),await Om(i,{from:y});let m=Fr("div","together-end"),_=Fr("button","together-ask",{type:"button",textContent:a.truth}),w=Fr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),M=Fr("dialog","together-truth"),T=Fr("button","together-back",{type:"button",textContent:a.back}),S=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});M.append(S,...a.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),T),M.setAttribute("aria-label",a.truth),m.append(_,w),document.body.append(m,M),requestAnimationFrame(()=>m.classList.add("shown"));let v=!0;_.onclick=()=>{v=!1,M.showModal(),S.focus({preventScroll:!0}),M.scrollTop=0},T.onclick=()=>M.close(),M.oncancel=E=>E.stopPropagation(),M.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),M.close())),M.onclose=()=>v=!0,w.onclick=p,await i.wait(6.5),await i.until(()=>v),g.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),w.hidden=!1}};for(let y of Object.values(t))y.truth_??=y.truth,delete y.truth;return globalThis.ascent?ascent.onLanguages(d):d(navigator.languages),g}var UM=document.querySelector("#stage"),St=new _h({canvas:UM,powerPreference:"high-performance",antialias:!1});St.outputColorSpace=Mr;St.setClearColor(0,1);St.autoClear=!1;var Hd=new Ke(new ii(2,2));Hd.frustumCulled=!1;var FM=new Rr(-1,1,1,-1,0,1),OM="varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }",ns=(i,e,t={})=>new Ot({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:OM,fragmentShader:`varying vec2 at;
${i}`,...t});function ts(i,e){Hd.material=i,St.setRenderTarget(e),St.render(Hd,FM)}var nr=i=>new Gn(4,4,{type:jn,depthBuffer:!1,...i}),Or=(()=>{let e=new Uint8Array(262144),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let o=new Float32Array(65536);for(let l=8,h=1;l<=128;l*=2,h*=.55){let u=Float32Array.from({length:l*l},n),f=Float32Array.from({length:256},(d,g)=>(y=>y*y*(3-2*y))(g/256*l%1));for(let d=0;d<256;d++){let g=Math.floor(d/256*l),[y,p]=[g*l,(g+1)%l*l];for(let m=0;m<256;m++){let _=Math.floor(m/256*l),w=(_+1)%l,[M,T]=[f[m],f[d]];o[d*256+m]+=h*((u[y+_]*(1-M)+u[y+w]*M)*(1-T)+(u[p+_]*(1-M)+u[p+w]*M)*T)}}}let[a,c]=[9,-9];for(let l of o)[a,c]=[Math.min(a,l),Math.max(c,l)];for(let l=0;l<o.length;l++)e[l*4+r]=255*(o[l]-a)/(c-a)}let s=new vi(e,256,256);return s.wrapS=s.wrapT=gs,s.magFilter=cn,s.minFilter=Di,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),Ms=nr(),Vd=6,$a=Array.from({length:Vd},()=>nr()),Rh=Array.from({length:Vd-1},()=>nr()),Th=ns(`uniform sampler2D from; uniform vec2 one; uniform float first;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
vec3 tame(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b)) * .22 * first); }
void main(){
  vec3 c = (tame(t(-1.,-1.)) + tame(t(1.,-1.)) + tame(t(-1.,1.)) + tame(t(1.,1.))) * .125;
  c += tame(t(0.,0.)) * .125;
  c += (t(-2.,-2.) + t(2.,-2.) + t(-2.,2.) + t(2.,2.)) * .03125 / (1. + first * .8);
  c += (t(0.,-2.) + t(0.,2.) + t(-2.,0.) + t(2.,0.)) * .0625 / (1. + first * .8);
  gl_FragColor = vec4(min(c, vec3(40.)), 1.);
}`,{from:{value:null},one:{value:new Le},first:{value:0}}),Ah=ns(`uniform sampler2D from, own; uniform vec2 one; uniform float wide;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
void main(){
  vec3 c = t(0.,0.) * 4. + (t(1.,0.) + t(-1.,0.) + t(0.,1.) + t(0.,-1.)) * 2. + t(1.,1.) + t(-1.,1.) + t(1.,-1.) + t(-1.,-1.);
  gl_FragColor = vec4(mix(texture2D(own, at).rgb, c / 16., wide), 1.);
}`,{from:{value:null},own:{value:null},one:{value:new Le},wide:{value:.62}}),Fn={picture:{value:Ms.texture},glow:{value:Rh[0].texture},time:{value:0},shape:{value:1.6},bloom:{value:.16},exposure:{value:1},white:{value:0},whiteIs:{value:new Ve(.93,.9,.84)},split:{value:.0016},dim:{value:0},warm:{value:0}},BM=ns(`uniform sampler2D picture, glow; uniform float time, shape, bloom, exposure, white, split, dim, warm; uniform vec3 whiteIs;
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
}`,Fn);function Hm(i,e){Ms.setSize(i,e),Fn.shape.value=i/e;for(let[t,n]of $a.entries())n.setSize(Math.max(2,i>>t+1),Math.max(2,e>>t+1));for(let[t,n]of Rh.entries())n.setSize($a[t].width,$a[t].height)}function Ch(){let i=Ms;for(let[e,t]of $a.entries())Th.uniforms.from.value=i.texture,Th.uniforms.one.value.set(1/i.width,1/i.height),Th.uniforms.first.value=e===0?1:0,ts(Th,t),i=t;for(let e=Vd-2;e>=0;e--)Ah.uniforms.from.value=i.texture,Ah.uniforms.own.value=$a[e].texture,Ah.uniforms.one.value.set(1/i.width,1/i.height),ts(Ah,Rh[e]),i=Rh[e];ts(BM,null)}var At=i=>.74-2.2*(i/46)**2,Ho=i=>-.12-13*(i/46)**2,Vm=[],Ni=(i,e,t,n,s)=>Vm.push({kind:i,a:e,b:t,wide:n,high:s}),ir=Array.from({length:63},(i,e)=>(e-31)*1.48);for(let i of[-1,1]){let e=i*.8,t=e*.86;for(let n=-8;n<8;n++){let[s,r]=[n*5.85,(n+1)*5.85];Ni("beam",[s,At(s)-.19,t],[r,At(r)-.19,t],.16,.28)}for(let n=-22;n<22;n++){let[s,r]=[n*46/22,(n+1)*46/22];Ni("arch",[s,Ho(s),t],[r,Ho(r),t],.3,.66)}for(let n of ir)Ni("post",[n,At(n)-.36,e+i*.07],[n,At(n)+1.06,e+i*.07],.095,.095);for(let n=0;n+1<ir.length;n++){let[s,r]=[ir[n],ir[n+1]];Ni("rail",[s-.02,At(s)+1.09,e+i*.07],[r+.02,At(r)+1.09,e+i*.07],.15,.065),Ni("lath",[s,At(s)+.16,e+i*.02],[r,At(r)+.16,e+i*.02],.045,.09);let o=n<31?[At(s)+.2,At(r)+1.02]:[At(s)+1.02,At(r)+.2];Ni("lath",[s+.05,o[0],e+i*.02],[r-.05,o[1],e+i*.02],.045,.075)}}var Gm=ir.filter((i,e)=>(e-31)%3===0&&Math.abs(i)>9);for(let i of Gm)for(let e of[-1,1])Ni("strut",[i,Ho(i)+.25,e*.8*.86],[i,At(i)-.3,e*.8*.86],.2,.2);for(let i of Gm)if(Math.abs(i)>18){let[e,t]=[Ho(i)+.5,At(i)-.45];for(let n of[-1,1])Ni("cross",[i,e,-n*.8*.8],[i,t,n*.8*.8],.09,.12)}for(let i=1;i<ir.length;i+=2){let[e,t]=[ir[i-1],ir[i]];Ni("cross",[e,At(e)-.36,-.8*.8],[t,At(t)-.36,.8*.8],.09,.07),Ni("cross",[e,At(e)-.43,.8*.8],[t,At(t)-.43,-.8*.8],.09,.07)}for(let i=-10;i<=10;i++)Ni("cross",[i*4.18,Ho(i*4.18),-.8*.95],[i*4.18,Ho(i*4.18),.8*.95],.2,.24);var Vo=Vm,Wm=Array.from({length:451},(i,e)=>(e-225)*.205);var Xm=77,Ja=()=>(Xm=Xm*16807%2147483647)/2147483647,Gd=i=>(e,{vertex:t="",move:n="",pars:s="",paint:r="",through:o=""})=>{let a=new si({roughness:.9,metalness:0,...e});return a.onBeforeCompile=c=>{Object.assign(c.uniforms,i),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform float time;
${t}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n||"at_ = position;"}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform sampler2D noise; uniform float time;
${s}
vec4 three(vec3 p, vec3 n){ n = pow(abs(n), vec3(4.)); n /= n.x + n.y + n.z; return texture2D(noise, p.yz) * n.x + texture2D(noise, p.xz) * n.y + texture2D(noise, p.xy) * n.z; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ ${r} }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${o}`)},a.customProgramCacheKey=()=>r+o+n,a};function zM(){let[i,e,t,n,s]=[[],[],[],[],[]],r=(a,c,l,h,u=[0,1,0],f=Ja())=>{let[d,g]=[new G(...a),new G(...c)],y=d.distanceTo(g),p=g.clone().sub(d).normalize(),m=new G().crossVectors(p,new G(...Math.abs(p.y)>.99?[1,0,0]:u)).normalize(),_=new G().crossVectors(m,p),w=Math.min(l,h)*.09,[M,T]=[l/2,h/2],S=[[M,T-w],[M-w,T],[-M+w,T],[-M,T-w],[-M,-T+w],[-M+w,-T],[M-w,-T],[M,-T+w]],v=(E,I,L,U,B)=>{let C=d.clone().addScaledVector(p,E).addScaledVector(m,I).addScaledVector(_,L);return i.push(C.x,C.y,C.z),e.push(U.x,U.y,U.z),t.push(E,I,L),n.push(f,B),i.length/3-1};for(let E=0;E<8;E++){let[I,L]=[S[E],S[(E+1)%8]],U=new G().addScaledVector(m,L[1]-I[1]).addScaledVector(_,I[0]-L[0]).normalize(),B=[v(0,...I,U,0),v(y,...I,U,0),v(y,...L,U,0),v(0,...L,U,0)];s.push(B[0],B[2],B[1],B[0],B[3],B[2])}for(let[E,I]of[[0,-1],[y,1]]){let L=p.clone().multiplyScalar(I),U=S.map(([B,C])=>v(E,B,C,L,1));for(let B=1;B<7;B++)s.push(...I>0?[U[0],U[B],U[B+1]]:[U[0],U[B+1],U[B]])}};for(let{a,b:c,wide:l,high:h}of Vo)r(a,c,l,h);for(let a of Wm){let c=At(a)-.022+(Ja()-.5)*.008,l=-4.4*a/46**2;r([a,c,-.8-.02-Ja()*.03],[a+(Ja()-.5)*.008,c,.8+.02+Ja()*.03],.196,.045,[-l,1,0])}let o=new Ft;return o.setAttribute("position",new Ye(i,3)),o.setAttribute("normal",new Ye(e,3)),o.setAttribute("grain",new Ye(t,3)),o.setAttribute("piece",new Ye(n,2)),o.setIndex(s),o}function Ym(i){let e=Gd(i)({roughness:.6,side:Pt},{vertex:"attribute vec3 grain; attribute vec2 piece; varying vec3 grain_; varying vec2 piece_;",move:"at_ = position; grain_ = grain; piece_ = piece;",pars:"varying vec3 grain_; varying vec2 piece_;",paint:`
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
  roughnessFactor = mix(.34, .72, hair) + rings * .1;`}),t=new Ke(zM(),e);return t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}var Zm=9,Wt=()=>(Zm=Zm*16807%2147483647)/2147483647,ws=(i,e,t)=>i+(e-i)*t,Km=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),sr=(i,e,t)=>(t=Km((t-i)/(e-i)),t*t*(3-2*t)),$m=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function Br(i,e,t){let[n,s,r]=[Math.floor(i),Math.floor(e),Math.floor(t)],[o,a,c]=[i-n,e-s,t-r].map(h=>h*h*(3-2*h)),l=(h,u)=>ws($m(n,s+h,r+u),$m(n+1,s+h,r+u),o);return ws(ws(l(0,0),l(1,0),a),ws(l(0,1),l(1,1),a),c)-.5}var Ih=(i,e,t)=>Br(i,e,t)+Br(i*2.1,e*2.1,t*2.1)*.5+Br(i*4.3,e*4.3,t*4.3)*.25,jm=new G(.36,.17,-1).normalize(),rr=new Ii,vn=new sn(34,1,.3,900),Mi=new $s(new Ve(1,.6,.34),5.6);Mi.position.copy(jm).multiplyScalar(80);Mi.target.position.set(0,0,0);Mi.castShadow=!0;Mi.shadow.mapSize.set(...matchMedia("(pointer: coarse)").matches?[2048,768]:[4096,1536]);Object.assign(Mi.shadow.camera,{left:-48,right:48,top:17,bottom:-19,near:1,far:160});Mi.shadow.bias=-6e-4;Mi.shadow.normalBias=.03;Mi.shadow.radius=2;var kM=new Ar(new Ve(.5,.56,.78),new Ve(.24,.17,.15),.85);rr.add(Mi,Mi.target,kM);var ec={time:{value:0},noise:{value:Or}},qd=Gd(ec),Ka=i=>i>0?0:.0042*i*i*sr(0,40,-i)*(1/(1+-i/110)),Xd=i=>46-sr(9,80,-i)*21+sr(90,260,-i)*26+sr(8,60,i)*6,HM=At(46)-.02,Lh=[[90,30],[52,15],[30,7],[19,3],[13,.7],[10.6,.12],[9.3,.02],[9,-.35],[8.95,-2],[8.8,-4.6],[8.3,-9],[7.4,-16],[5.8,-26],[3.6,-34],[0,-36]];function Dh(i,e,t){let n=e*(Lh.length-1),s=Math.min(Lh.length-2,Math.floor(n)),[r,o]=[Lh[s],Lh[s+1]],[a,c]=[ws(r[0],o[0],n-s),ws(r[1],o[1],n-s)],l=sr(.2,-1.2,c),h=1-Math.exp(-((t/5)**2))*.92,u=Xd(t);a=a>3.6?u+(a-9)*(a>9?1:2.2):a/3.6*(u-11.9);let f=c*.55+Ih(t*.05,c*.05,i)*3,d=sr(0,.35,f-Math.floor(f))-.5,g=Ih(t*.075+i*9,c*.06,i*3)*(4.2*h+.7),y=Ih(t*.42,c*.3,i*5)*1.1+Br(t*1.3,c*1.5,i)*.35;return a+=l*(g+y*(.4+.6*h)+d*.55),c+=(1-l)*(Ih(t*.09,a*.09,i*7)*3.2*sr(12,24,a-u+9)+Br(t*.7,a*.7,i)*.22*sr(1.2,3,Math.abs(t))),[Ka(t)+i*a,c+HM,t]}function VM(i){let e=Array.from({length:190},(o,a)=>34-300*(.3*(a/189)+.7*(a/189)**2.6)*1.15),t=150,n=[];for(let o of e)for(let a=0;a<=t;a++){let c=a/t;n.push(...Dh(i,Km(.5+(c-.5)*(.72+1.12*(c-.5)**2)),o))}let s=[];for(let o=0;o+1<e.length;o++)for(let a=0;a<t;a++){let c=o*(t+1)+a,l=c+t+1;s.push(...i>0?[c,l,c+1,c+1,l,l+1]:[c,c+1,l,c+1,l+1,l])}let r=new Ft;return r.setAttribute("position",new Ye(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var Yd=qd({roughness:.95},{paint:`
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
  roughnessFactor = mix(.62 + b.r * .4, .95, grass);`});for(let i of[-1,1]){let e=new Ke(VM(i),Yd);e.receiveShadow=!0,e.frustumCulled=!1,rr.add(e)}var ja=matchMedia("(pointer: coarse)").matches,Wd=new Map,Qm=(i,e)=>{let[t,n]=[i*3,e*3],[s,r]=[Math.floor(t),Math.floor(n)],o=(a,c)=>{let l=a*100003+c;return Wd.has(l)||Wd.set(l,GM(a/3,c/3)),Wd.get(l)};return ws(ws(o(s,r),o(s+1,r),t-s),ws(o(s,r+1),o(s+1,r+1),t-s),n-r)},GM=(i,e)=>{let t=Math.sign(i-Ka(e))||1,[n,s]=[0,.42],r=Math.abs(i-Ka(e));for(let o=0;o<16;o++){let a=(n+s)/2;Math.abs(Dh(t,a,e)[0]-Ka(e))>r?n=a:s=a}return Dh(t,n,e)[1]},WM=Ym(ec);rr.add(WM);function Ph(i,e,t=.2){let[n,s,r,o]=[[],[],[],[]];for(let l=0;l<i;l++){let h=l/i,u=.09+h*.89,f=(1-h)**.8*.2*(.84+Wt()*.32)+.008,d=Math.max(5,Math.round(e*(1-h*.55))),g=Wt()*6.28;for(let y=0;y<d;y++){let p=g+(y+Wt()*.6)/d*Math.PI*2,m=f*(.6+Wt()*.55),_=m*(.26+(1-h)*.3)+Wt()*.01,w=m*t*(.85+Wt()*.3)+.003,[M,T]=[Math.cos(p),Math.sin(p)],S=n.length/3;for(let v=0;v<=3;v++){let E=v/3,I=.022*(1-h)*(1-E)-_*(E*.55+E*E*.45)+(E>.9?m*.05:0);for(let L of[-1,0,1])n.push(M*m*E-T*L*w,u+I-Math.abs(L)*w*.42,T*m*E+M*L*w),s.push(M*.55-T*L*.5,.75-E*.25,T*.55+M*L*.5),r.push(E,L,Wt())}for(let v=0;v<3;v++)for(let E of[0,1]){let I=S+v*3+E;o.push(I,I+1,I+3,I+1,I+4,I+3)}}}let a=n.length/3;for(let l=0;l<6;l++)for(let h of[-.06,.96]){let u=l/6*6.283;n.push(Math.cos(u)*.011*(1.05-h),h,Math.sin(u)*.011*(1.05-h)),s.push(Math.cos(u),0,Math.sin(u)),r.push(0,0,2)}for(let l=0;l<6;l++){let[h,u]=[a+l*2,a+(l+1)%6*2];o.push(h,h+1,u,u,h+1,u+1)}let c=new Ft;return c.setAttribute("position",new Ye(n,3)),c.setAttribute("normal",new Ye(s,3)),c.setAttribute("twig",new Ye(r,3)),c.setIndex(o),c}var qM=qd({side:Pt,roughness:1},{vertex:"attribute vec3 twig; varying vec3 twig_;",move:"at_ = position; twig_ = twig; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); float sway = sin(time * .7 + w.x * .3) * .006 + sin(time * 1.7 + w.z) * .003; transformed.x += sway * position.y * position.y; }",pars:"varying vec3 twig_;",paint:`
  bool isTrunk = twig_.z > 1.5;
  if (!isTrunk) {
    // Needles: a comb that runs out towards the tip
    float v = abs(twig_.y), u = twig_.x, px = fwidth(u * 26.);
    float comb = mix(abs(fract((u + v * .13) * 26. + twig_.z) - .5) * 2., .5, clamp(px * 3.2 - .5, 0., 1.));
    float side = (1. - u * u * .86) * mix(.55 + .45 * fract(twig_.z * 7. + floor(u * 5.) * .37), .8, clamp(px * 2., 0., 1.));
    if (v > .10 && (v > side || comb < .28 + v * .42)) discard;
  }
  diffuseColor.rgb = isTrunk ? vec3(.075, .05, .038) : mix(vec3(.013, .024, .018), vec3(.036, .056, .030), twig_.x) * (.6 + .8 * texture2D(noise, at_.xz * 6. + at_.y).r);`,through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 6.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.15, .10, .03) * t * twig_.x * .4; }"});function Jm(i,e){let t=new Gs(i,qM,e.length),n=new Kt;for(let[s,[r,o,a]]of e.entries())n.position.set(r,Qm(r,o)-.25,o),n.rotation.set((Wt()-.5)*.06,Wt()*6.28,(Wt()-.5)*.06),n.scale.set(a*(.85+Wt()*.35),a,a*(.85+Wt()*.35)),n.updateMatrix(),t.setMatrixAt(s,n.matrix);t.frustumCulled=!1,t.castShadow=e.length<40,rr.add(t)}{let i=[];for(let e=0;e<(ja?330:520);e++){let t=4-250*Wt()**1.5,n=Wt()<.5?-1:1,s=Ka(t)+n*(Xd(t)+1.6+Wt()**1.5*46);Math.abs(t)<5&&Math.abs(s)<60||i.push([s,t,7+Wt()*12])}Jm(ja?Ph(26,9,.17):Ph(38,12,.14),i),Jm(ja?Ph(60,20,.14):Ph(96,27,.115),[[-15.2,-6.2,13],[-19,-3.4,16],[-13.4,-11,11],[19.5,-4.4,17],[15.2,-11.5,8.5],[22,3.5,15],[-23,2.5,17],[21,-17,13],[-18.5,-15,16],[-12.8,-5,3.2],[13.2,-4.6,2.4],[25,-9,16]].map(([e,t,n])=>[e+Math.sign(e)*37,t,n]))}{let i=ja?7e3:15e3,e=new Ft;e.setAttribute("position",new Ye([-.5,0,0,.5,0,0,-.42,.45,0,.42,.45,0,-.22,.8,0,.22,.8,0,0,1,0],3)),e.setAttribute("normal",new Ye(Array.from({length:7},()=>[0,.9,.4]).flat(),3)),e.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]);let t=qd({side:Pt,roughness:.7},{vertex:"varying float tone;",move:`at_ = position; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); tone = fract(sin(dot(w.xz, vec2(12.98, 78.2))) * 4375.5);
      transformed.z += position.y * position.y * (.38 + tone * .5 + .10 * sin(time * 1.3 + w.x * .8 + w.z * .5) + .05 * sin(time * 3.1 + w.x * 4.)); transformed.y -= position.y * position.y * .16; }`,pars:"varying float tone;",paint:"diffuseColor.rgb = mix(vec3(.030, .050, .014), mix(vec3(.13, .15, .035), vec3(.26, .19, .07), step(.72, tone)), at_.y) * (.7 + tone * .6);",through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 3.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.30, .26, .06) * at_.y * (t * .5 + .06); }"}),n=new Gs(e,t,i),s=new Kt,r=0;for(let o=0;r<i&&o<i*4;o++){let a=9-24*Wt()**1.2,l=(Wt()<.62?-1:1)*(Xd(a)+.1+Wt()**2*9);if(Math.abs(a)<1.15+Br(l,a,3)*.6||Br(l*.7,a*.7,5)+Wt()*.5<.05)continue;s.position.set(l,Qm(l,a)-.03,a),s.rotation.set(0,Wt()*6.28,0);let h=.16+Wt()**2*.42;s.scale.set(.014+Wt()*.012,h,h),s.updateMatrix(),n.setMatrixAt(r++,s.matrix)}n.count=r,n.frustumCulled=!1,n.receiveShadow=!0,rr.add(n)}var Nh=nr({depthBuffer:!0,samples:4,depthTexture:new Pi(4,4,oi)}),Ss={picture:{value:Nh.texture},depth:{value:Nh.depthTexture},noise:{value:Or},back:{value:new Je},eye:{value:new G},toSun:{value:jm},shade:{value:null},shadeAt:{value:null},time:ec.time,thick:{value:1},steps:{value:ja?15:22},lampAt:{value:new G(0,-99,0)},lamp:{value:0}},Qa=nr(),XM=`vec3 skyAt(vec3 d){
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
`,YM=ns(`uniform sampler2D picture, depth, noise; uniform highp sampler2DShadow shade; uniform mat4 back, shadeAt; uniform vec3 eye, toSun, lampAt; uniform float time, thick, steps, lamp;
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
}`,Ss),eg=ns(`uniform sampler2D picture, depth, noise, mist; uniform mat4 back; uniform vec3 eye, toSun; uniform float time; uniform vec2 cell;
${XM}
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
}`,{...Ss,mist:{value:Qa.texture},cell:{value:new Le}});function tg(i,e,t){Nh.setSize(i,e);let n=Math.min(.5,720/Math.max(i,e));Qa.setSize(Math.round(i*n),Math.round(e*n)),eg.uniforms.cell.value.set(1/Qa.width,1/Qa.height),vn.aspect=t,vn.updateProjectionMatrix()}St.shadowMap.enabled=!0;St.shadowMap.type=Cr;function ng(i){ec.time.value=i,vn.updateMatrixWorld(),St.setRenderTarget(Nh),St.clear(),St.render(rr,vn),Ss.shade.value=Mi.shadow.map.depthTexture,Ss.shadeAt.value=Mi.shadow.matrix,Ss.eye.value.copy(vn.position),Ss.back.value.multiplyMatrices(vn.matrixWorld,vn.projectionMatrixInverse),ts(YM,Qa),ts(eg,Ms)}var Es={reveal:{value:0},strong:{value:0},screen:{value:new Le(1,1)},time:ec.time};{let[i,e,t,n]=[[],[],[],[]],s=(l,h,u)=>{for(let f=0;f<(u<.65?1:2);f++){let d=Wt(),g=i.length/3,y=6;for(let p=0;p<=y;p++)for(let m of[-1,1])i.push(...l),e.push(...h),t.push(p/y,m,d,u*(f?.55:1));for(let p=0;p<y;p++)n.push(...[0,1,2,2,1,3].map(m=>g+p*2+m))}},r={lath:.4,cross:.4,post:.6,strut:.7,arch:1.15};for(let{a:l,b:h,high:u,wide:f,kind:d}of Vo){let g=Math.hypot(h[0]-l[0],h[1]-l[1]);if(g<.01)continue;let[y,p]=[-(h[1]-l[1])/g*u*.5,(h[0]-l[0])/g*u*.5];for(let m of[-1,1])s([l[0]+y*m,l[1]+p*m,l[2]+f/2],[h[0]+y*m,h[1]+p*m,h[2]+f/2],r[d]??.8)}for(let l of[-1,1]){let h;for(let u=0;u<60;u++){let f=Dh(l,.3+u/59*.42,.9);h&&s(h,f,1.3),h=f}}let o=new Ft;o.setAttribute("position",new Ye(i,3)),o.setAttribute("other",new Ye(e,3)),o.setAttribute("how",new Ye(t,4)),o.setIndex(n);let a=new Ke(o,new Ot({uniforms:Es,transparent:!0,side:Pt,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 other; attribute vec4 how; uniform vec2 screen; uniform float reveal; varying vec3 v;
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
}`,fragmentShader:"uniform float strong; varying vec3 v; void main(){ float g = fract(sin(floor(v.x * .5) * 12.9 + v.y * 78.) * 4375.5); gl_FragColor = vec4(.19, .175, .18, (.42 + .4 * g) * strong * v.z); }"}));a.frustumCulled=!1;let c=new Ii;c.add(a),Es.draw=()=>{Es.strong.value<.004||(St.setRenderTarget(null),St.render(c,vn))}}function Zd(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Go(i,e=""){if(!Number.isSafeInteger(i)||i<0){let t=e&&`"${e}" `;throw new Error(`${t}expected integer >= 0, got ${i}`)}}function rn(i,e,t=""){let n=Zd(i),s=i?.length,r=e!==void 0;if(!n||r&&s!==e){let o=t&&`"${t}" `,a=r?` of length ${e}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function $d(i,e=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(e&&i.finished)throw new Error("Hash#digest() has already been called")}function sg(i,e){rn(i,void 0,"digestInto() output");let t=e.outputLen;if(i.length<t)throw new Error('"digestInto() output" expected to be of length >='+t)}function tc(...i){for(let e=0;e<i.length;e++)i[e].fill(0)}function Uh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ui(i,e){return i<<32-e|i>>>e}var rg=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",$M=Array.from({length:256},(i,e)=>e.toString(16).padStart(2,"0"));function is(i){if(rn(i),rg)return i.toHex();let e="";for(let t=0;t<i.length;t++)e+=$M[i[t]];return e}var Ts={_0:48,_9:57,A:65,F:70,a:97,f:102};function ig(i){if(i>=Ts._0&&i<=Ts._9)return i-Ts._0;if(i>=Ts.A&&i<=Ts.F)return i-(Ts.A-10);if(i>=Ts.a&&i<=Ts.f)return i-(Ts.a-10)}function As(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(rg)return Uint8Array.fromHex(i);let e=i.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(t);for(let s=0,r=0;s<t;s++,r+=2){let o=ig(i.charCodeAt(r)),a=ig(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function og(i){if(typeof i!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(i))}function or(...i){let e=0;for(let n=0;n<i.length;n++){let s=i[n];rn(s),e+=s.length}let t=new Uint8Array(e);for(let n=0,s=0;n<i.length;n++){let r=i[n];t.set(r,s),s+=r.length}return t}function ag(i,e={}){let t=(s,r)=>i(r).update(s).digest(),n=i(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=s=>i(s),Object.assign(t,e),Object.freeze(t)}function nc(i=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(i))}var cg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function lg(i,e,t){return i&e^~i&t}function hg(i,e,t){return i&e^i&t^e&t}var Fh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,s){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(e),this.view=Uh(this.buffer)}update(e){$d(this),rn(e);let{view:t,buffer:n,blockLen:s}=this,r=e.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=Uh(e);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){$d(this),sg(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;t[o++]=128,tc(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)t[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Uh(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:t,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=r,e.length=s,e.pos=a,s%t&&e.buffer.set(n),e}clone(){return this._cloneInto()}},Rs=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var JM=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ar=new Uint32Array(64),Jd=class extends Fh{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[e,t,n,s,r,o,a,c]}set(e,t,n,s,r,o,a,c){this.A=e|0,this.B=t|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(e,t){for(let u=0;u<16;u++,t+=4)ar[u]=e.getUint32(t,!1);for(let u=16;u<64;u++){let f=ar[u-15],d=ar[u-2],g=Ui(f,7)^Ui(f,18)^f>>>3,y=Ui(d,17)^Ui(d,19)^d>>>10;ar[u]=y+ar[u-7]+g+ar[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=Ui(a,6)^Ui(a,11)^Ui(a,25),d=h+f+lg(a,c,l)+JM[u]+ar[u]|0,y=(Ui(n,2)^Ui(n,13)^Ui(n,22))+hg(n,s,r)|0;h=l,l=c,c=a,a=o+d|0,o=r,r=s,s=n,n=d+y|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){tc(ar)}destroy(){this.set(0,0,0,0,0,0,0,0),tc(this.buffer)}},Kd=class extends Jd{A=Rs[0]|0;B=Rs[1]|0;C=Rs[2]|0;D=Rs[3]|0;E=Rs[4]|0;F=Rs[5]|0;G=Rs[6]|0;H=Rs[7]|0;constructor(){super(32)}};var ic=ag(()=>new Kd,cg(1));var Qd=BigInt(0),jd=BigInt(1);function ef(i,e=""){if(typeof i!="boolean"){let t=e&&`"${e}" `;throw new Error(t+"expected boolean, got type="+typeof i)}return i}function KM(i){if(typeof i=="bigint"){if(!QM(i))throw new Error("positive bigint expected, got "+i)}else Go(i);return i}function ug(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?Qd:BigInt("0x"+i)}function Wo(i){return ug(is(i))}function tf(i){return ug(is(jM(rn(i)).reverse()))}function Oh(i,e){Go(e),i=KM(i);let t=As(i.toString(16).padStart(e*2,"0"));if(t.length!==e)throw new Error("number too large");return t}function nf(i,e){return Oh(i,e).reverse()}function jM(i){return Uint8Array.from(i)}function dg(i){return Uint8Array.from(i,(e,t)=>{let n=e.charCodeAt(0);if(e.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[t]}" with code ${n} at position ${t}`);return n})}var QM=i=>typeof i=="bigint"&&Qd<=i;function sf(i){let e;for(e=0;i>Qd;i>>=jd,e+=1);return e}var Bh=i=>(jd<<BigInt(i))-jd;function zh(i,e={},t={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(e,!1),s(t,!0)}function rf(i){let e=new WeakMap;return(t,...n)=>{let s=e.get(t);if(s!==void 0)return s;let r=i(t,...n);return e.set(t,r),r}}var Xn=BigInt(0),On=BigInt(1),zr=BigInt(2),mg=BigInt(3),gg=BigInt(4),xg=BigInt(5),ew=BigInt(7),vg=BigInt(8),tw=BigInt(9),yg=BigInt(16);function Fi(i,e){let t=i%e;return t>=Xn?t:e+t}function ui(i,e,t){let n=i;for(;e-- >Xn;)n*=n,n%=t;return n}function fg(i,e){if(i===Xn)throw new Error("invert: expected non-zero number");if(e<=Xn)throw new Error("invert: expected positive modulus, got "+e);let t=Fi(i,e),n=e,s=Xn,r=On,o=On,a=Xn;for(;t!==Xn;){let l=n/t,h=n%t,u=s-o*l,f=r-a*l;n=t,t=h,s=o,r=a,o=u,a=f}if(n!==On)throw new Error("invert: does not exist");return Fi(s,e)}function af(i,e,t){if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function _g(i,e){let t=(i.ORDER+On)/gg,n=i.pow(e,t);return af(i,n,e),n}function nw(i,e){let t=(i.ORDER-xg)/vg,n=i.mul(e,zr),s=i.pow(n,t),r=i.mul(e,s),o=i.mul(i.mul(r,zr),s),a=i.mul(r,i.sub(o,i.ONE));return af(i,a,e),a}function iw(i){let e=qo(i),t=bg(i),n=t(e,e.neg(e.ONE)),s=t(e,n),r=t(e,e.neg(n)),o=(i+ew)/yg;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),f=a.mul(l,r),d=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,d),h=a.cmov(f,u,g);let y=a.eql(a.sqr(h),c),p=a.cmov(l,h,y);return af(a,p,c),p}}function bg(i){if(i<mg)throw new Error("sqrt is not defined for small field");let e=i-On,t=0;for(;e%zr===Xn;)e/=zr,t++;let n=zr,s=qo(i);for(;pg(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return _g;let r=s.pow(n,e),o=(e+On)/zr;return function(c,l){if(c.is0(l))return l;if(pg(c,l)!==1)throw new Error("Cannot find square root");let h=t,u=c.mul(c.ONE,r),f=c.pow(l,e),d=c.pow(l,o);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let g=1,y=c.sqr(f);for(;!c.eql(y,c.ONE);)if(g++,y=c.sqr(y),g===h)throw new Error("Cannot find square root");let p=On<<BigInt(h-g-1),m=c.pow(u,p);h=g,u=c.sqr(m),f=c.mul(f,u),d=c.mul(d,m)}return d}}function sw(i){return i%gg===mg?_g:i%vg===xg?nw:i%yg===tw?iw(i):bg(i)}var rw=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mg(i){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},t=rw.reduce((n,s)=>(n[s]="function",n),e);return zh(i,t),i}function ow(i,e,t){if(t<Xn)throw new Error("invalid exponent, negatives unsupported");if(t===Xn)return i.ONE;if(t===On)return e;let n=i.ONE,s=e;for(;t>Xn;)t&On&&(n=i.mul(n,s)),s=i.sqr(s),t>>=On;return n}function cf(i,e,t=!1){let n=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return e.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function pg(i,e){let t=(i.ORDER-On)/zr,n=i.pow(e,t),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function aw(i,e){e!==void 0&&Go(e);let t=e!==void 0?e:i.toString(2).length,n=Math.ceil(t/8);return{nBitLength:t,nByteLength:n}}var of=class{ORDER;BITS;BYTES;isLE;ZERO=Xn;ONE=On;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=Xn)throw new Error("invalid field: expected ORDER > 0, got "+e);let n;this.isLE=!1,t!=null&&typeof t=="object"&&(typeof t.BITS=="number"&&(n=t.BITS),typeof t.sqrt=="function"&&(this.sqrt=t.sqrt),typeof t.isLE=="boolean"&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes=="boolean"&&(this._mod=t.modFromBytes));let{nBitLength:s,nByteLength:r}=aw(e,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return Fi(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return Xn<=e&&e<this.ORDER}is0(e){return e===Xn}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&On)===On}neg(e){return Fi(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return Fi(e*e,this.ORDER)}add(e,t){return Fi(e+t,this.ORDER)}sub(e,t){return Fi(e-t,this.ORDER)}mul(e,t){return Fi(e*t,this.ORDER)}pow(e,t){return ow(this,e,t)}div(e,t){return Fi(e*fg(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return fg(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=sw(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?nf(e,this.BYTES):Oh(e,this.BYTES)}fromBytes(e,t=!1){rn(e);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(e.length)||e.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let l=new Uint8Array(s);l.set(e,r?0:l.length-e.length),e=l}if(e.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+e.length);let c=r?tf(e):Wo(e);if(a&&(c=Fi(c,o)),!t&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(e){return cf(this,e)}cmov(e,t,n){return n?t:e}};function qo(i,e={}){return new of(i,e)}function wg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let e=i.toString(2).length;return Math.ceil(e/8)}function cw(i){let e=wg(i);return e+Math.ceil(e/2)}function Sg(i,e,t=!1){rn(i);let n=i.length,s=wg(e),r=cw(e);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=t?tf(i):Wo(i),a=Fi(o,e-On)+On;return t?nf(a,s):Oh(a,s)}var Xo=BigInt(0),kr=BigInt(1);function sc(i,e){let t=e.negate();return i?t:e}function df(i,e){let t=cf(i.Fp,e.map(n=>n.Z));return e.map((n,s)=>i.fromAffine(n.toAffine(t[s])))}function Rg(i,e){if(!Number.isSafeInteger(i)||i<=0||i>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+i)}function lf(i,e){Rg(i,e);let t=Math.ceil(e/i)+1,n=2**(i-1),s=2**i,r=Bh(i),o=BigInt(i);return{windows:t,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Eg(i,e,t){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=t,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=kr);let l=e*n,h=l+Math.abs(a)-1,u=a===0,f=a<0,d=e%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:d,offsetF:l}}var hf=new WeakMap,Cg=new WeakMap;function uf(i){return Cg.get(i)||1}function Tg(i){if(i!==Xo)throw new Error("invalid wNAF")}var kh=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,n=this.ZERO){let s=e;for(;t>Xo;)t&kr&&(n=n.add(s)),s=s.double(),t>>=kr;return n}precomputeWindow(e,t){let{windows:n,windowSize:s}=lf(t,this.bits),r=[],o=e,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(e,t,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=lf(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:d}=Eg(n,a,o);n=c,h?r=r.add(sc(f,t[d])):s=s.add(sc(u,t[l]))}return Tg(n),{p:s,f:r}}wNAFUnsafe(e,t,n,s=this.ZERO){let r=lf(e,this.bits);for(let o=0;o<r.windows&&n!==Xo;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Eg(n,o,r);if(n=a,!l){let u=t[c];s=s.add(h?u.negate():u)}}return Tg(n),s}getPrecomputes(e,t,n){let s=hf.get(t);return s||(s=this.precomputeWindow(t,e),e!==1&&(typeof n=="function"&&(s=n(s)),hf.set(t,s))),s}cached(e,t,n){let s=uf(e);return this.wNAF(s,this.getPrecomputes(s,e,n),t)}unsafe(e,t,n,s){let r=uf(e);return r===1?this._unsafeLadder(e,t,s):this.wNAFUnsafe(r,this.getPrecomputes(r,e,n),t,s)}createCache(e,t){Rg(t,this.bits),Cg.set(e,t),hf.delete(e)}hasCache(e){return uf(e)!==1}};function Ig(i,e,t,n){let s=e,r=i.ZERO,o=i.ZERO;for(;t>Xo||n>Xo;)t&kr&&(r=r.add(s)),n&kr&&(o=o.add(s)),s=s.double(),t>>=kr,n>>=kr;return{p1:r,p2:o}}function Ag(i,e,t){if(e){if(e.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mg(e),e}else return qo(i,{isLE:t})}function Lg(i,e,t={},n){if(n===void 0&&(n=i==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=e[c];if(!(typeof l=="bigint"&&l>Xo))throw new Error(`CURVE.${c} must be positive bigint`)}let s=Ag(e.p,t.Fp,n),r=Ag(e.n,t.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(e[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:s,Fn:r}}function ff(i,e){return function(n){let s=i(n);return{secretKey:s,publicKey:e(s)}}}var Pg=(i,e)=>(i+(i>=0?e:-e)/hw)/e;function lw(i,e,t){let[[n,s],[r,o]]=e,a=Pg(o*i,t),c=Pg(-s*i,t),l=i-a*n-c*r,h=-a*s-c*o,u=l<rc,f=h<rc;u&&(l=-l),f&&(h=-h);let d=Bh(Math.ceil(sf(t)/2))+Vh;if(l<rc||l>=d||h<rc||h>=d)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:f,k2:h}}var rc=BigInt(0),Vh=BigInt(1),hw=BigInt(2),Hh=BigInt(3),uw=BigInt(4);function Dg(i,e={}){let t=Lg("weierstrass",i,e),{Fp:n,Fn:s}=t,r=t.CURVE,{h:o,n:a}=r;zh(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=e;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=fw(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(B,C,D){let{x:O,y:Y}=C.toAffine(),W=n.toBytes(O);if(ef(D,"isCompressed"),D){h();let z=!n.isOdd(Y);return or(dw(z),W)}else return or(Uint8Array.of(4),W,n.toBytes(Y))}function f(B){rn(B,void 0,"Point");let{publicKey:C,publicKeyUncompressed:D}=l,O=B.length,Y=B[0],W=B.subarray(1);if(O===C&&(Y===2||Y===3)){let z=n.fromBytes(W);if(!n.isValid(z))throw new Error("bad point: is not on curve, wrong x");let V=y(z),Z;try{Z=n.sqrt(V)}catch(Ue){let Q=Ue instanceof Error?": "+Ue.message:"";throw new Error("bad point: is not on curve, sqrt error"+Q)}h();let le=n.isOdd(Z);return(Y&1)===1!==le&&(Z=n.neg(Z)),{x:z,y:Z}}else if(O===D&&Y===4){let z=n.BYTES,V=n.fromBytes(W.subarray(0,z)),Z=n.fromBytes(W.subarray(z,z*2));if(!p(V,Z))throw new Error("bad point: is not on curve");return{x:V,y:Z}}else throw new Error(`bad point: got length ${O}, expected compressed=${C} or uncompressed=${D}`)}let d=e.toBytes||u,g=e.fromBytes||f;function y(B){let C=n.sqr(B),D=n.mul(C,B);return n.add(n.add(D,n.mul(B,r.a)),r.b)}function p(B,C){let D=n.sqr(C),O=y(B);return n.eql(D,O)}if(!p(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let m=n.mul(n.pow(r.a,Hh),uw),_=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(m,_)))throw new Error("bad curve params: a or b");function w(B,C,D=!1){if(!n.isValid(C)||D&&n.is0(C))throw new Error(`bad point coordinate ${B}`);return C}function M(B){if(!(B instanceof I))throw new Error("Weierstrass Point expected")}function T(B){if(!c||!c.basises)throw new Error("no endo");return lw(B,c.basises,s.ORDER)}let S=rf((B,C)=>{let{X:D,Y:O,Z:Y}=B;if(n.eql(Y,n.ONE))return{x:D,y:O};let W=B.is0();C==null&&(C=W?n.ONE:n.inv(Y));let z=n.mul(D,C),V=n.mul(O,C),Z=n.mul(Y,C);if(W)return{x:n.ZERO,y:n.ZERO};if(!n.eql(Z,n.ONE))throw new Error("invZ was invalid");return{x:z,y:V}}),v=rf(B=>{if(B.is0()){if(e.allowInfinityPoint&&!n.is0(B.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:D}=B.toAffine();if(!n.isValid(C)||!n.isValid(D))throw new Error("bad point: x or y not field elements");if(!p(C,D))throw new Error("bad point: equation left != right");if(!B.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function E(B,C,D,O,Y){return D=new I(n.mul(D.X,B),D.Y,D.Z),C=sc(O,C),D=sc(Y,D),C.add(D)}class I{static BASE=new I(r.Gx,r.Gy,n.ONE);static ZERO=new I(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,D,O){this.X=w("x",C),this.Y=w("y",D,!0),this.Z=w("z",O),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:D,y:O}=C||{};if(!C||!n.isValid(D)||!n.isValid(O))throw new Error("invalid affine point");if(C instanceof I)throw new Error("projective point not allowed");return n.is0(D)&&n.is0(O)?I.ZERO:new I(D,O,n.ONE)}static fromBytes(C){let D=I.fromAffine(g(rn(C,void 0,"point")));return D.assertValidity(),D}static fromHex(C){return I.fromBytes(As(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,D=!0){return U.createCache(this,C),D||this.multiply(Hh),this}assertValidity(){v(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){M(C);let{X:D,Y:O,Z:Y}=this,{X:W,Y:z,Z:V}=C,Z=n.eql(n.mul(D,V),n.mul(W,Y)),le=n.eql(n.mul(O,V),n.mul(z,Y));return Z&&le}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:D}=r,O=n.mul(D,Hh),{X:Y,Y:W,Z:z}=this,V=n.ZERO,Z=n.ZERO,le=n.ZERO,de=n.mul(Y,Y),Ue=n.mul(W,W),Q=n.mul(z,z),he=n.mul(Y,W);return he=n.add(he,he),le=n.mul(Y,z),le=n.add(le,le),V=n.mul(C,le),Z=n.mul(O,Q),Z=n.add(V,Z),V=n.sub(Ue,Z),Z=n.add(Ue,Z),Z=n.mul(V,Z),V=n.mul(he,V),le=n.mul(O,le),Q=n.mul(C,Q),he=n.sub(de,Q),he=n.mul(C,he),he=n.add(he,le),le=n.add(de,de),de=n.add(le,de),de=n.add(de,Q),de=n.mul(de,he),Z=n.add(Z,de),Q=n.mul(W,z),Q=n.add(Q,Q),de=n.mul(Q,he),V=n.sub(V,de),le=n.mul(Q,Ue),le=n.add(le,le),le=n.add(le,le),new I(V,Z,le)}add(C){M(C);let{X:D,Y:O,Z:Y}=this,{X:W,Y:z,Z:V}=C,Z=n.ZERO,le=n.ZERO,de=n.ZERO,Ue=r.a,Q=n.mul(r.b,Hh),he=n.mul(D,W),xe=n.mul(O,z),Ae=n.mul(Y,V),ve=n.add(D,O),Pe=n.add(W,z);ve=n.mul(ve,Pe),Pe=n.add(he,xe),ve=n.sub(ve,Pe),Pe=n.add(D,Y);let gt=n.add(W,V);return Pe=n.mul(Pe,gt),gt=n.add(he,Ae),Pe=n.sub(Pe,gt),gt=n.add(O,Y),Z=n.add(z,V),gt=n.mul(gt,Z),Z=n.add(xe,Ae),gt=n.sub(gt,Z),de=n.mul(Ue,Pe),Z=n.mul(Q,Ae),de=n.add(Z,de),Z=n.sub(xe,de),de=n.add(xe,de),le=n.mul(Z,de),xe=n.add(he,he),xe=n.add(xe,he),Ae=n.mul(Ue,Ae),Pe=n.mul(Q,Pe),xe=n.add(xe,Ae),Ae=n.sub(he,Ae),Ae=n.mul(Ue,Ae),Pe=n.add(Pe,Ae),he=n.mul(xe,Pe),le=n.add(le,he),he=n.mul(gt,Pe),Z=n.mul(ve,Z),Z=n.sub(Z,he),he=n.mul(ve,xe),de=n.mul(gt,de),de=n.add(de,he),new I(Z,le,de)}subtract(C){return this.add(C.negate())}is0(){return this.equals(I.ZERO)}multiply(C){let{endo:D}=e;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let O,Y,W=z=>U.cached(this,z,V=>df(I,V));if(D){let{k1neg:z,k1:V,k2neg:Z,k2:le}=T(C),{p:de,f:Ue}=W(V),{p:Q,f:he}=W(le);Y=Ue.add(he),O=E(D.beta,de,Q,z,Z)}else{let{p:z,f:V}=W(C);O=z,Y=V}return df(I,[O,Y])[0]}multiplyUnsafe(C){let{endo:D}=e,O=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===rc||O.is0())return I.ZERO;if(C===Vh)return O;if(U.hasCache(this))return this.multiply(C);if(D){let{k1neg:Y,k1:W,k2neg:z,k2:V}=T(C),{p1:Z,p2:le}=Ig(I,O,W,V);return E(D.beta,Z,le,Y,z)}else return U.unsafe(O,C)}toAffine(C){return S(this,C)}isTorsionFree(){let{isTorsionFree:C}=e;return o===Vh?!0:C?C(I,this):U.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=e;return o===Vh?this:C?C(I,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return ef(C,"isCompressed"),this.assertValidity(),d(I,this,C)}toHex(C=!0){return is(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let L=s.BITS,U=new kh(I,e.endo?Math.ceil(L/2):L);return I.BASE.precompute(8),I}function dw(i){return Uint8Array.of(i?2:3)}function fw(i,e){return{secretKey:e.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var qh={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},pw={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},mw=BigInt(0),pf=BigInt(2);function gw(i){let e=qh.p,t=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%e,h=l*l*i%e,u=ui(h,t,e)*h%e,f=ui(u,t,e)*h%e,d=ui(f,pf,e)*l%e,g=ui(d,s,e)*d%e,y=ui(g,r,e)*g%e,p=ui(y,a,e)*y%e,m=ui(p,c,e)*p%e,_=ui(m,a,e)*y%e,w=ui(_,t,e)*h%e,M=ui(w,o,e)*g%e,T=ui(M,n,e)*l%e,S=ui(T,pf,e);if(!Gh.eql(Gh.sqr(S),i))throw new Error("Cannot find square root");return S}var Gh=qo(qh.p,{sqrt:gw}),Yo=Dg(qh,{Fp:Gh,endo:pw});var Ng={};function Wh(i,...e){let t=Ng[i];if(t===void 0){let n=ic(dg(i));t=or(n,n),Ng[i]=t}return ic(or(t,...e))}var gf=i=>i.toBytes(!0).slice(1),xf=i=>i%pf===mw;function mf(i){let{Fn:e,BASE:t}=Yo,n=e.fromBytes(i),s=t.multiply(n);return{scalar:xf(s.y)?n:e.neg(n),bytes:gf(s)}}function Fg(i){let e=Gh;if(!e.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let t=e.create(i*i),n=e.create(t*i+BigInt(7)),s=e.sqrt(n);xf(s)||(s=e.neg(s));let r=Yo.fromAffine({x:i,y:s});return r.assertValidity(),r}var oc=Wo;function Og(...i){return Yo.Fn.create(oc(Wh("BIP0340/challenge",...i)))}function Ug(i){return mf(i).bytes}function xw(i,e,t=nc(32)){let{Fn:n}=Yo,s=rn(i,void 0,"message"),{bytes:r,scalar:o}=mf(e),a=rn(t,32,"auxRand"),c=n.toBytes(o^oc(Wh("BIP0340/aux",a))),l=Wh("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=mf(l),f=Og(h,r,s),d=new Uint8Array(64);if(d.set(h,0),d.set(n.toBytes(n.create(u+f*o)),32),!Bg(d,s,r))throw new Error("sign: Invalid signature produced");return d}function Bg(i,e,t){let{Fp:n,Fn:s,BASE:r}=Yo,o=rn(i,64,"signature"),a=rn(e,void 0,"message"),c=rn(t,32,"publicKey");try{let l=Fg(oc(c)),h=oc(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=oc(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let f=Og(s.toBytes(h),gf(l),a),d=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(f))),{x:g,y}=d.toAffine();return!(d.is0()||!xf(y)||g!==h)}catch{return!1}}var Xh=(()=>{let t=(n=nc(48))=>Sg(n,qh.n);return{keygen:ff(t,Ug),getPublicKey:Ug,sign:xw,verify:Bg,Point:Yo,utils:{randomSecretKey:t,taggedHash:Wh,lift_x:Fg,pointToBytes:gf},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var zg=({pubkey:i,created_at:e,kind:t,tags:n,content:s})=>ic(og(JSON.stringify([0,i,e,t,n,s])));function vf(){let{secretKey:i,publicKey:e}=Xh.keygen(),t=is(e);return n=>{let s={pubkey:t,created_at:Math.floor(Date.now()/1e3),kind:1,tags:[],content:n},r=zg(s);return{...s,id:is(r),sig:is(Xh.sign(r,i))}}}var yf=i=>Xh.verify(As(i.sig),zg(i),As(i.pubkey));function kg({sig:i}){let e=As(i),t=[];for(let s=0;s<11;s++){let[r,o]=[e[s*2]/255,e[s*2+1]/255],a=s%2===0;t.push([5+s*10.6+(r-.5)*9,a?4+o*11*(s?1:.2):21+o*10])}let n=`M${t[0].map(s=>s.toFixed(1)).join(" ")}`;for(let s=1;s<t.length;s++){let[r,o]=[t[s-1],t[s]],a=5+e[24+s]/255*13;n+=` C${(r[0]+a).toFixed(1)} ${r[1].toFixed(1)} ${(o[0]+(s%2?a*.5:-a*.7)).toFixed(1)} ${o[1].toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)}`}return n}var Dt=(i,e="",t="")=>Object.assign(document.createElement(i),{className:e,textContent:t}),_f=(i,e="")=>`<svg class="pen ${e}" viewBox="0 0 122 34" aria-hidden="true"><path pathLength="1" d="${kg(i)}"/></svg>`,bf=new Set;function qt(i,e,t,{className:n="",grow:s=[-.5,-1],event:r}={}){let o=Dt("p",`tag ${n}`);[t()].flat().forEach((c,l)=>o.append(Dt(l?"small":"b","",c))),r&&o.insertAdjacentHTML("beforeend",_f(r)),document.body.append(o);let a={box:o,put:e,lines:t,grow:s,isGone:!1};return bf.add(a),Mf(i),requestAnimationFrame(()=>requestAnimationFrame(()=>a.isGone||o.classList.add("shown"))),a}function dn(...i){for(let e of i)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),setTimeout(()=>(e.box.remove(),bf.delete(e)),600))}function Mf({W:i,H:e}){for(let{box:t,put:n,grow:s}of bf){let{x:r,y:o}=n(),[a,c]=[t.offsetWidth,t.offsetHeight];t.style.transform=`translate(${un(r+a*s[0],10,Math.max(10,i-a-10)).toFixed(1)}px, ${un(o+c*s[1],8,e-c-8).toFixed(1)}px)`}}var vw=["#8a4b2c","#17605a","#b0741a"],cr=Object.assign(Dt("div"),{id:"site"});document.body.append(cr);function Hg({name:i,people:e}){let t=Dt("p","bar");t.append(Dt("i"),Dt("i"),Dt("i"),Dt("b","",i)),cr.replaceChildren(t,...e.map(([n,s],r)=>{let o=Dt("div",`row${r===1?" hers":""}`),a=Dt("span","face",n[0]);a.style.background=vw[r];let c=Dt("p");return c.append(Dt("b","",n),Dt("small","",s)),o.append(a,c,Dt("span","stars","\u2605\u2605\u2605\u2605\u2605")),o}))}var ss=Object.assign(Dt("div"),{id:"find"});document.body.append(ss);function Vg({name:i,title:e,by:t}){let n=Dt("div","hit"),s=Dt("p");s.append(Dt("b","",e),Dt("small","",t)),n.append(Object.assign(Dt("img"),{src:"shots/bridge.webp",alt:""}),s);let r=Dt("p","box");r.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><span></span><i></i>',ss.replaceChildren(Dt("p","bar",i),r,n)}var Oi=Object.assign(Dt("canvas"),{id:"shot"});Oi.setAttribute("role","img");function Gg(i,e){Object.assign(Oi,{width:i.naturalWidth,height:i.naturalHeight}),Oi.getContext("2d").drawImage(i,0,0),Oi.setAttribute("aria-label",e)}var Hr=Object.assign(Dt("div"),{id:"marks"});document.body.append(Oi,Hr);function ac(i,e,t){let n=Dt("p",`mark ${t}`);return n.innerHTML=_f(e),n.append(Dt("small","",i)),Hr.append(n),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("written"))),n}var Bi=Object.assign(Dt("div"),{id:"good"});Bi.innerHTML=`<div class="key"><svg viewBox="0 0 200 76" aria-hidden="true"><defs><linearGradient id="gold" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#ffeab8"/><stop offset=".45" stop-color="#f2b044"/><stop offset="1" stop-color="#9a5410"/></linearGradient></defs>
<path fill="url(#gold)" fill-rule="evenodd" d="M38 4c19 0 34 12 37 28h106l11 7-11 7h-7v15h-9V50h-8v9h-9v-9H75C71 65 57 74 38 74 17 74 3 59 3 39S17 4 38 4Zm-8 23a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z"/></svg><b></b></div><span class="thread"></span><div class="copies"><p></p><p></p><p></p></div><div class="plate"><small class="about"></small><b class="word"></b><q></q><span class="sig"></span><em></em></div><small class="many"></small>`;document.body.append(Bi);var Qn=i=>Bi.querySelector(i);function Wg(i,e){let t=i.of;Qn(".key b").textContent=t("elifKey"),Qn(".about").textContent=t("about"),Qn(".word").textContent=t("positive"),Qn("q").textContent=t("why"),Qn(".sig").innerHTML=_f(e)+"<small></small>",Qn(".sig small").textContent=t("signedNora"),Qn("em").textContent=t("unfit"),Qn(".many").textContent=t("copies")}var yw={gather:[[50,57,62,64],[47,57,62,66],[43,55,62,66],[45,57,61,64]],whole:[[50,62,66,69],[47,62,66,71],[43,59,62,67],[45,61,64,69]],broken:[[47,54,62,64],[47,54,61,64]]},_w=[0,2,1,3,2,1,3,2],wn={figure:null,loud:0,beat:.31,up:0},Yh=0,Vr=0,bw=Ie.bed({frequency:70,q:1.1,wet:.1}),Mw=Ie.bed({frequency:700,type:"bandpass",q:.6,breath:.09,wet:.5}),ww=Ie.bed({frequency:900,q:.4,breath:.13,wet:.35}),di={low:bw,wind:Mw,river:ww};function Zh(i,{loud:e=.12,beat:t=.31,up:n=0}={}){i!==wn.figure&&(Yh=Vr=0),Object.assign(wn,{figure:i,loud:e,beat:t,up:n})}function Xg(i){if(!(!wn.figure||wn.loud<.004))for(Yh-=i;Yh<=0;){Yh+=wn.beat;let e=yw[wn.figure],t=e[Math.floor(Vr/16)%e.length],n=Vr%8,s=t[_w[n]]+12+(Vr%16>7&&n>4?12:0)+wn.up;Ie.note("organ",s,{loud:wn.loud*(n%4===0?1:.62),long:wn.beat*1.5,pan:Math.sin(Vr*.39)*.6,wet:.9}),Vr%16===0&&Ie.note("organ",t[0]-12,{loud:wn.loud*1.5,long:wn.beat*15.5,wet:.5}),Vr++}}var qg=[62,66,69,71,74,78,81,83,86,88,90];function wf(i){let e=qg[Math.min(i,qg.length-1)];Ie.note("organ",e,{loud:.17,long:.7,wet:1}),Ie.note("glass",e+12,{loud:.09,wet:.9}),Ie.thump({note:33,loud:.26+Math.min(.3,i*.03),seconds:.7})}function Yg(){Ie.thump({note:21,loud:1,seconds:4.2}),Ie.thump({note:33,loud:.8,seconds:2.2,late:.02}),Ie.air({from:2400,to:60,seconds:3.4,loud:.34,wet:.9}),Ie.note("gong",38,{loud:.4,wet:1});for(let[i,e]of[26,38,45,50,57,62].entries())Ie.note("organ",e,{loud:.2-i*.018,long:6.5,wet:.9})}function Zg(i){for(let e=0;e<i;e+=.07+Math.random()*.13)Ie.air({from:2600+Math.random()*2600,to:3400+Math.random()*2e3,seconds:.05+Math.random()*.14,loud:.022+Math.random()*.02,late:e,pan:-.5+e/i,q:1.4,wet:.12})}function $g(i,e,t=0){let n=88+t;for(let[s,r]of[0,5,3,7,3].entries())Ie.note("whistle",n+r-12,{loud:.016,late:i+s*.13,long:.07,pan:e,wet:1})}var Sf=(i=0)=>Ie.note("wood",45+Math.random()*5,{loud:.09,late:i,wet:.3});var En=2048,zi=1448,Ef=3,Rt=()=>(Ef=Ef*16807%2147483647)/2147483647,Sn=i=>(Rt()-.5)*i,Sw={A:"0,6 2,0 4,6|0.8,4 3.2,4",B:"0,6 0,0 2.6,0.2 3,1.6 2.2,2.8 0,3|2.2,2.8 3.6,4 3,5.8 0,6",C:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.9,5",D:"0,0 0,6 2.4,5.7 3.8,3 2.4,0.3 0,0",E:"3.6,0 0,0 0,6 3.7,6|0,3 2.8,2.9",F:"3.6,0 0,0 0,6|0,3 2.8,2.9",G:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.8,5 3.8,3.3 2.3,3.3",H:"0,0 0,6|3.6,0 3.6,6|0,3 3.6,2.9",I:"1.2,0 1.2,6",J:"3,0 3,4.8 2,6 0.6,5.4",K:"0,0 0,6|3.6,0 0,3.4 3.8,6",L:"0,0 0,6 3.4,6",M:"0,6 0.4,0 2.2,3.8 4,0 4.4,6",N:"0,6 0,0 3.6,6 3.6,0",O:"2,0 0.5,1 0,3 0.6,5.2 2,6 3.5,5 4,3 3.4,0.9 2,0",P:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3.1 0,3.3",R:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3 0,3.2|1.8,3.1 3.7,6",S:"3.6,0.8 2.2,0 0.6,0.6 0.5,2.1 3.2,3.6 3.4,5.2 2,6 0.2,5.2",T:"0,0 4,0|2,0 2,6",U:"0,0 0,4.6 1.6,6 3.2,5 3.6,0",V:"0,0 2,6 4,0",W:"0,0 1.2,6 2.5,1.6 3.8,6 5,0",X:"0,0 3.8,6|3.8,0 0,6",Y:"0,0 2,3 4,0|2,3 2,6",Z:"0,0 3.8,0 0,6 3.9,6",0:"1.8,0 0.4,1.2 0,3 0.6,5.2 1.8,6 3.2,5 3.6,3 3.1,0.9 1.8,0",1:"0.4,1.4 1.8,0 1.8,6",2:"0.2,1.4 1.4,0 3,0.4 3.2,1.9 0,6 3.7,6",3:"0.2,0.6 2,0 3.2,1.2 1.6,2.8 3.4,4 2.6,5.8 0.2,5.5",4:"2.8,6 2.8,0 0,4 3.9,4",5:"3.4,0 0.6,0 0.3,2.6 2.4,2.4 3.5,4 2.4,5.9 0.1,5.6",6:"3,0 0.8,2.2 0.2,4.4 1.4,6 3,5.4 3.3,3.9 1.8,3.1 0.4,4",7:"0,0 3.8,0 1.4,6",8:"1.8,0 0.5,1.2 1.4,2.7 3.2,4.2 2.7,5.8 1.2,5.9 0.3,4.6 2.9,1.8 1.8,0",9:"3.2,1.8 1.8,3.1 0.4,2 0.9,0.4 2.4,0 3.3,1.4 2.4,6",".":"0.4,5.8 0.6,6",",":"0.6,5.6 0.2,6.8","-":"0.4,3.2 2.6,3.1","?":"0.2,1 1.6,0 3,1 1.7,2.9 1.6,4.2|1.6,5.8 1.7,6","/":"0,6.4 2.6,-0.4",\u00C4:"0,6 2,0 4,6|0.8,4 3.2,4|1.1,-1.3 1.2,-1.5|2.8,-1.3 2.9,-1.5",\u00DC:"0,0 0,4.6 1.6,6 3.2,5 3.6,0|1.1,-1.3 1.2,-1.5|2.6,-1.3 2.7,-1.5"};function Jg(i,e){Ef=3,Object.assign(i,{width:En,height:zi});let t=i.getContext("2d");t.lineCap=t.lineJoin="round";let n=t.createLinearGradient(0,0,En,zi);n.addColorStop(0,"#efe5cd"),n.addColorStop(.55,"#e9dcbf"),n.addColorStop(1,"#dfcda9"),t.fillStyle=n,t.fillRect(0,0,En,zi);for(let d=0;d<9e3;d++){t.strokeStyle=Rt()<.5?`rgba(120,92,52,${Rt()*.07})`:`rgba(255,250,235,${Rt()*.12})`,t.lineWidth=.6+Rt();let[g,y,p,m]=[Rt()*En,Rt()*zi,Rt()*6.28,6+Rt()*26];t.beginPath(),t.moveTo(g,y),t.quadraticCurveTo(g+Math.cos(p)*m*.5+Sn(8),y+Math.sin(p)*m*.5+Sn(8),g+Math.cos(p)*m,y+Math.sin(p)*m),t.stroke()}let s=(d,g,y,p,m)=>{let _=t.createRadialGradient(d,g,0,d,g,y);_.addColorStop(0,`rgba(${p},${m})`),_.addColorStop(1,`rgba(${p},0)`),t.fillStyle=_,t.fillRect(d-y,g-y,2*y,2*y)};for(let d=0;d<34;d++)s(Rt()*En,Rt()*zi,60+Rt()*260,"118,82,38",.03+Rt()*.05);for(let[d,g]of[[0,0],[En,0],[0,zi],[En,zi]])s(d,g,420,"104,66,26",.28);for(let d=0;d<26;d++)s(140+Rt()*(En-280),700+Sn(700),20+Rt()*40,"70,60,50",.05);for(let[d,g,y,p]of[[1690,1120,118,.26],[1722,1098,117,.13]])for(let m=0;m<260;m++){let _=m/260*6.28,w=.35+.65*Math.abs(Math.sin(_*.5+y))**2;t.strokeStyle=`rgba(112,66,22,${p*w*(.7+Rt()*.5)})`,t.lineWidth=3+w*6,t.beginPath(),t.arc(d,g,y+Sn(2.4),_,_+.03),t.stroke()}let r=16.6,o=(d,g)=>[En/2+d*r,560-g*r],a=(d,g,y,p,{strong:m=.75,wide:_=2.3,over:w=5,twice:M=.6}={})=>{let T=Math.hypot(y-d,p-g)||1,[S,v]=[(y-d)/T,(p-g)/T];for(let E=0;E<(Rt()<M?2:1);E++){let[I,L]=[d-S*Rt()*w+Sn(1.5),g-v*Rt()*w+Sn(1.5)],[U,B]=[y+S*Rt()*w+Sn(1.5),p+v*Rt()*w+Sn(1.5)],C=Math.max(2,Math.ceil(T/14)),D=Sn(Math.min(3.4,T*.01));for(let O=0;O<C;O++){let[Y,W]=[O/C,(O+1)/C],z=V=>[I+(U-I)*V-v*Math.sin(V*3.14)*D,L+(B-L)*V+S*Math.sin(V*3.14)*D];t.strokeStyle=`rgba(48,44,46,${m*(.62+Rt()*.38)*(E?.5:1)})`,t.lineWidth=_*(.75+Rt()*.4),t.beginPath(),t.moveTo(...z(Y)),t.lineTo(...z(W)),t.stroke()}}},c=(d,g,y,p,{strong:m=.8,wide:_=p*.1,slant:w=-.12}={})=>{let M=p/6;for(let T of d.toUpperCase()){if(T===" "){g+=M*3.6;continue}let S=0,v=Sn(p*.05);for(let E of Sw[T].split("|")){let I=E.split(" ").map(L=>L.split(",").map(Number));S=Math.max(S,...I.map(([L])=>L)),t.strokeStyle=`rgba(48,44,46,${m*(.8+Rt()*.2)})`,t.lineWidth=_*(.85+Rt()*.3),t.beginPath();for(let[L,U]of I)t.lineTo(g+L*M+(U-6)*M*w+Sn(M*.24),y+U*M+v+Sn(M*.24));t.stroke()}g+=(S+1.7)*M}return g};for(let d of[-46,-46/2,0,46/2,46])a(...o(d,15),...o(d,-29),{strong:.17,wide:1.5,over:30,twice:0});for(let d of[1.83,.74,-13.1])a(...o(-55,d),...o(55,d),{strong:.15,wide:1.5,over:30,twice:0});for(let d=0;d<40;d++){let[g,y]=[-46+d*92/40,-46+(d+1)*92/40],p=m=>-.6-21*(m/46)**2;a(...o(g,p(g)),...o(y,p(y)),{strong:.12,wide:3,over:0,twice:0})}s(...o(5,-12),380,"243,235,214",.35);for(let d of[-1,1]){let[g,y]=[d*57.5,-.6];for(let[p,m]of[[52,-1.3],[47,-1.4],[46.1,-2.6],[46.9,-5.5],[45.2,-9],[46,-13.4],[44,-18],[44.8,-22],[42,-26],[41,-31]]){let[_,w]=[d*p+Sn(.4),m+Sn(.4)];a(...o(g,y),...o(_,w),{wide:3.4,over:2,strong:.85}),[g,y]=[_,w]}for(let p=0;p<84;p++){let m=-2.6-Rt()*26,_=d*(47.5+Rt()**1.6*10);a(...o(_,m),...o(_+d*1.9,m-1.9),{strong:.13+Rt()*.26,wide:1.8,over:8,twice:0})}for(let[p,m]of[[49.6,6],[53,9.4],[55.4,7]]){a(...o(d*p,-1.2),...o(d*p,-1.2+m),{strong:.4,wide:1.6,twice:0});for(let _=1;_<9;_++){let[w,M]=[-1.2+m*(.12+_*.1),(1-_/9.6)*m*.2];a(...o(d*p-M,w-.45),...o(d*p+M,w-.45+Sn(.3)),{strong:.34,wide:1.5,over:3,twice:0})}}}for(let{a:d,b:g,high:y,kind:p}of Vo){if(d[2]<0||d[2]!==g[2])continue;let m=Math.hypot(g[0]-d[0],g[1]-d[1]),[_,w]=[-(g[1]-d[1])/m*y*.5,(g[0]-d[0])/m*y*.5];if(p!=="arch"){a(...o(d[0],d[1]),...o(g[0],g[1]),p==="lath"?{wide:1.3,strong:.42,over:1,twice:0}:{wide:2.4,strong:.85,over:3,twice:.4});continue}a(...o(d[0]+_,d[1]+w),...o(g[0]+_,g[1]+w),{wide:3.4,strong:.9,over:6}),a(...o(d[0]-_,d[1]-w),...o(g[0]-_,g[1]-w),{wide:3.4,strong:.9,over:6});for(let T=1;T<m*1.6;T++){let S=T/(m*1.6),[v,E]=[d[0]+(g[0]-d[0])*S,d[1]+(g[1]-d[1])*S];a(...o(v-_*.8,E-w*.8),...o(v+_*.8+.06,E+w*.8),{strong:.22,wide:1.4,over:1,twice:0})}}{let[d,g]=o(.35,At(0)),y=1.72*r;t.strokeStyle=t.fillStyle="rgba(48,44,46,.95)",t.lineWidth=2.6,t.beginPath(),t.arc(d,g-y*.9,3.4,0,6.4),t.fill(),t.beginPath(),t.moveTo(d,g-y*.8),t.lineTo(d+.6,g-y*.45),t.lineTo(d-3.6,g),t.moveTo(d+.6,g-y*.45),t.lineTo(d+4.2,g),t.moveTo(d,g-y*.74),t.lineTo(d+7,g-y*.6),t.stroke()}let l=1206,[h]=o(-46,0),[u]=o(46,0);a(h,l,u,l,{strong:.6,wide:1.8});for(let d of[h,u])a(d-12,l+14,d+12,l-14,{wide:2.6});c("92 M",En/2-190,l-62,50,{wide:5}),c(e.span,En/2-2,l-46,28,{strong:.5}),c(e.title,96,92,74,{wide:7}),c("N. LIND",100,200,38,{strong:.65}),c(e.wood,1310,262,32,{strong:.6}),a(1300,290,...o(9,2.2),{strong:.4,wide:1.6}),c(e.walk,En/2-e.walk.length*10,1010,32,{strong:.55});let f=1270;for(let[d,g]of["2015","2016","2018","2021","2024"].entries()){let y=f;f=c(g,f,96,36,{strong:.5+d*.06})+18,a(y-8,118+Sn(8),f-24,110+Sn(8),{strong:.7,wide:3})}return c("2026",1270,164,46,{wide:5.4,strong:.9}),i}var Kg=document.createElement("canvas"),$h=new vs(Kg);$h.colorSpace=qn;$h.anisotropy=8;var on={drawing:{value:$h},noise:{value:Or},lampAt:{value:new G(3,3,2)},lamp:{value:1},round:{value:0},pale:{value:0},curl:{value:1},time:{value:0},glow:{value:0},shown:{value:1}};function jg(i){Jg(Kg,i),$h.needsUpdate=!0}var Ew=`uniform float curl, time;
vec3 shape(vec2 p){
  float z = 0.;
  z += curl * (.055 * sin(p.x * 2.3 + p.y * 1.1 + time * .55) + .035 * sin(p.y * 3.7 - time * .8 + p.x));
  z += curl * .10 * pow(max(0., p.x * .8 + p.y * 1.1 - .55), 2.) * 1.6 + curl * .07 * pow(max(0., -p.x * .9 - p.y * 1.2 - .58), 2.) * 2.;
  // The folds never went out again.
  z += .0062 * (abs(fract((p.x / ${(En/zi).toFixed(4)} + .5) * 2.) - .5) - .25) * 2. - .0050 * (abs(fract((p.y + .5) * 2. + .5) - .5) - .25) * 2.;
  return vec3(p, z);
}`,fi=new Ke(new ii(En/zi,1,72,52),new Ot({uniforms:on,side:Pt,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 at; varying vec3 where, face;
${Ew}
void main(){
  vec2 p = position.xy; vec3 a = shape(p), b = shape(p + vec2(.01, 0.)), c = shape(p + vec2(0., .01));
  at = uv; face = normalize(mat3(modelMatrix) * cross(b - a, c - a)); vec4 w = modelMatrix * vec4(a, 1.); where = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec2 at; varying vec3 where, face; uniform sampler2D drawing, noise; uniform vec3 lampAt; uniform float lamp, round, glow, shown, pale;
void main(){
  // Worn edges
  vec2 e = min(at, 1. - at) * vec2(${(En/zi).toFixed(3)}, 1.); float worn = (texture2D(noise, at * 3.).b - .4) * .010 + (texture2D(noise, at * 11.).g - .5) * .004;
  float edge = min(e.x, e.y) - max(worn, 0.); float a = smoothstep(0., .0016 + fwidth(edge), edge); if (a < .01) discard;
  vec3 c = texture2D(drawing, at).rgb;
  // Seen small, a pencil line would fade into the paper: it is drawn harder then.
  vec3 bare = vec3(.93, .87, .74); float small = fwidth(at.x) * ${En.toFixed(1)};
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
}`}));fi.frustumCulled=!1;var[Tf,Af]=[724,512];function Tw(i){let e=Object.assign(document.createElement("canvas"),{width:Tf,height:Af}),t=e.getContext("2d"),n=i.length*97,s=()=>(n=n*16807%2147483647)/2147483647,r=h=>(s()-.5)*h;t.fillStyle="#ecdfc3",t.fillRect(0,0,Tf,Af);for(let h=0;h<1600;h++)t.fillStyle=s()<.5?`rgba(120,92,52,${s()*.08})`:`rgba(255,250,235,${s()*.14})`,t.fillRect(s()*Tf,s()*Af,2+s()*16,1+s()*2);t.lineCap=t.lineJoin="round";let o=(h,u=6)=>{for(let f of[1,.55]){t.strokeStyle=`rgba(48,44,46,${.85*f})`,t.lineWidth=u*(f===1?1:.7),t.beginPath();let[d,g]=[r(5),r(5)];for(let[y,p]of h)t.lineTo(y+d+r(1.6),p+g+r(1.6));t.stroke()}},a=(h,u,f,d,g=0,y=6.4,p=40)=>Array.from({length:p+1},(m,_)=>[h+Math.cos(g+(y-g)*_/p)*f,u+Math.sin(g+(y-g)*_/p)*d]),c=(h,u)=>{t.fillStyle=u,t.beginPath();for(let[f,d]of h)t.lineTo(f,d);t.fill()};if(i==="sign"){o([[110,40],[110,470]],9),o([[110,90],[600,90]],10),o(a(110,200,150,110,-1.57,0,16),6);for(let f of[270,520])o([[f,92],[f,148]],5);let h=[[205,150],[585,150],[605,280],[585,420],[205,420],[185,280],[205,150]];c(h,"rgba(150,96,40,.22)"),o(h,8);let u=[...a(395,300,132,78,3.14,6.28,24),...a(395,300,132,40,0,3.14,24)];c(u,"rgba(178,104,36,.5)"),o(u,7);for(let f of[325,390,455])o(a(f,292,22,52,3.6,5.2,10),6)}else{for(let u of[96,300])for(let f=0;f<5;f++)o([[50,u+f*24],[674,u+f*24]],2.4);for(let u of[96,300])o([[96,u+122],[84,u+104],[100,u+96],[106,u+118],[96,u-14],[112,u-30],[118,u-4],[82,u+56],[92,u+84],[118,u+76],[110,u+48],[94,u+58]],5);let h=[[0,62],[1,69],[2,71],[3,66],[4,67],[5,69],[6,64],[7,62]];for(let[u,f]of h){let[d,g]=[190+u%4*128,(u<4?96:300)+96-(f-62)*8];t.save(),t.translate(d,g),t.rotate(-.35),c(a(0,0,18,12.5),"rgba(40,36,38,.92)"),t.restore(),o([[d+16,g-4],[d+16,g-72]],5),u%4===1&&o([[d+16,g-72],[d+144,g-84]],11)}}let l=new vs(e);return l.anisotropy=8,l.colorSpace=qn,l}var cc=["sign","song"].map(i=>{let e={...on,drawing:{value:Tw(i)},shown:{value:0},lamp:{value:1},curl:{value:1.1}},{vertexShader:t,fragmentShader:n}=fi.material,s=new Ke(fi.geometry,new Ot({uniforms:e,vertexShader:t,fragmentShader:n,side:Pt,transparent:!0,depthWrite:!1,depthTest:!1}));return s.frustumCulled=!1,s.visible=!1,Object.assign(s,{uniforms:e})});var yn=128,Cs=64,lr=.8,Rf=60,Kh=34,ix=130,jh=Kh+ix,Qg=3,Qh=new Float32Array(yn*Cs),eu=new vi(Qh,yn,Cs,Fo,Mn);eu.minFilter=eu.magFilter=Ht;var Jh=new Float32Array(jh*yn),ex=new Float32Array(jh),Aw=Float32Array.from({length:Cs},(i,e)=>lr*(Rf/lr)**(e/(Cs-1))),[tx,nx]=[0,-1];function sx(i,e){let t=Math.max(e,.001);if(Math.abs(i-tx)<.001&&Math.abs(t-nx)<1e-4)return;[tx,nx]=[i,t];let n=Math.sqrt(1-t/i),s=Math.asin(Math.min(1,2.598*t*n/i)),r=2*Math.PI/(yn-1)/Qg;for(let o=0;o<jh;o++){let a=o<Kh?s*(.002+.9985*o/Kh):s+2e-5*((Math.PI-s-.01)/2e-5)**((o-Kh)/(ix-1));ex[o]=a;let c=1/i,l=c*n/Math.tan(a),h=i;for(let u=0;u<yn;u++)if(Jh[o*yn+u]=h,!(h===0||h===1/0))for(let f=0;f<Qg;f++){let d=r,g=v=>-v+1.5*t*v*v,[y,p]=[l,g(c)],[m,_]=[l+d/2*p,g(c+d/2*y)],[w,M]=[l+d/2*_,g(c+d/2*m)],[T,S]=[l+d*M,g(c+d*w)];if(c+=d/6*(y+2*m+2*w+T),l+=d/6*(p+2*_+2*M+S),c<=5e-4){h=1/0;break}if(c*t>1||c>40){h=0;break}h=1/c}}for(let o=0;o<yn;o++){let a=o/(yn-1)*2*Math.PI,c=a<=Math.PI,l=(u,f)=>ex[u]-(c?f===1/0?Math.PI-a:Math.atan2(f*Math.sin(a),i-f*Math.cos(a)):0),h=0;for(let u=0;u<Cs;u++){if(o===0){Qh[u*yn]=0;continue}let f=Aw[u];for(;h<jh-2&&Jh[(h+1)*yn+o]<f;)h++;let[d,g]=[Jh[h*yn+o],Jh[(h+1)*yn+o]],y=g===1/0?d>0?1-d/f:1:g>d?(f-d)/(g-d):0;Qh[u*yn+o]=d===0&&c?l(h+1,g):l(h,d)+(l(h+1,g)-l(h,d))*Math.min(1,Math.max(0,y))}}eu.needsUpdate=!0}var jt={time:{value:0},heavy:{value:0},eye:{value:new G(0,10,16)},table:{value:eu},screen:{value:new Le(1280,800)}},Gr=`
uniform sampler2D table; uniform vec3 eye; uniform float heavy;
float look(float phi, float r){
  float x = clamp(phi / 6.2831853, 0., 1.) * ${yn-1}., y = clamp(log(r / ${lr}) / ${Math.log(Rf/lr).toFixed(6)}, 0., 1.) * ${Cs-1}.;
  ivec2 i = ivec2(min(floor(x), ${yn-2}.), min(floor(y), ${Cs-2}.)); vec2 f = vec2(x, y) - vec2(i);
  float a = texelFetch(table, i, 0).r, b = texelFetch(table, i + ivec2(1, 0), 0).r, c = texelFetch(table, i + ivec2(0, 1), 0).r, d = texelFetch(table, i + 1, 0).r;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float under(float phi, float r, float far){
  float straight = atan(r * sin(phi), far - r * cos(phi));
  return phi <= 3.14159 ? look(phi, r) + straight : look(phi, r);
}
vec3 see(vec3 p, float second, out float angle, out vec3 axis, out float phi){
  float far = length(eye), r = max(length(p), ${lr}); vec3 c = eye / far, n = p / max(length(p), 1e-4);
  float along = clamp(dot(n, c), -.99999, .99999);
  phi = acos(along); vec3 e = normalize(n - c * along); axis = cross(c, e);
  if (second > .5) { phi = 6.2831853 - phi; e = -e; }
  angle = under(phi, r, far);
  return normalize(-c * cos(angle) + e * sin(angle));
}`,[Rw,Cw]=[new G,new G];function rx(i,e=jt.eye.value){let t=e.length(),n=Math.max(lr,i.length()),s=Rw.copy(e).divideScalar(t),r=Math.min(.99999,Math.max(-.99999,i.dot(s)/Math.max(1e-4,i.length()))),o=Math.acos(r),a=Math.min(yn-1.001,o/2/Math.PI*(yn-1)),c=Math.min(Cs-1.001,Math.max(0,Math.log(n/lr)/Math.log(Rf/lr)*(Cs-1))),[l,h]=[Math.floor(a),Math.floor(c)],[u,f]=[a-l,c-h],d=(p,m)=>Qh[(h+m)*yn+l+p],g=(d(0,0)*(1-u)+d(1,0)*u)*(1-f)+(d(0,1)*(1-u)+d(1,1)*u)*f+Math.atan2(n*Math.sin(o),t-n*Math.cos(o)),y=Cw.copy(i).divideScalar(Math.max(1e-4,i.length())).addScaledVector(s,-r).normalize();return new G().addScaledVector(s,-Math.cos(g)).addScaledVector(y,Math.sin(g))}var Is={...jt,spun:{value:0},come:{value:0},fall:{value:0},inner:{value:3},shake:{value:0},glow:{value:1},wave:{value:new Le(0,0)}},Cf=`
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
}`;function ox(i){let e=new Float32Array(i*4),t=new Float32Array(i*4),n=5,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<i;a++){let c;do c=3.12+9.4*s()**1.35;while(s()>.45+.55*Math.sin(c*4.1+Math.sin(c*1.7)*2)**2);e.set([c,s()*Math.PI*2,a/i,s()],a*4),t.set([(s()+s()+s()-1.5)*.03*c,.62+s()**3*.85,s(),s()],a*4)}let r=new Js;r.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("seed",new yi(e,4)),r.setAttribute("more",new yi(t,4)),r.instanceCount=i;let o=new Zt;for(let a of[0,1]){let c=new Ke(r,new Ot({uniforms:{...Is,second:{value:a}},transparent:!0,depthWrite:!1,depthTest:!1,blending:_i,vertexShader:`
attribute vec4 seed, more; uniform float spun, come, fall, inner, second, time, shake, glow; uniform vec2 screen, wave;
varying vec2 at; varying vec3 tint; varying float wide, soft;
${Gr}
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
${Cf}
void main(){
  vec3 c = lantern(at, wide * 1.9, tint, soft);
  // Out of focus: a disc of light with a bright rim.
  float r = length(at); vec3 disc = tint * (smoothstep(.62, .52, r) * (.13 + .12 * smoothstep(.30, .56, r)));
  gl_FragColor = vec4(mix(c, disc, soft), 1.);
}`}));c.frustumCulled=!1,o.add(c)}return o.setCount=a=>r.instanceCount=a,o}var hr=56,ki=44,Ps={strength:14,slow:1},Ls=[],cx=Ls,lc=0;function Pf({at:i,speed:e=new G,state:t="free",tint:n=[1,.62,.24],size:s=1,light:r=1,ring:o=3.4+Math.random()*4.2,trail:a=1,onCatch:c}={}){Ls.length>=hr&&Ls.splice(Ls.findIndex(h=>h.state==="orbit"&&!h.isKept)||0,1);let l={p:i.clone(),v:e.clone(),state:t,tint:n,size:s,light:r,ring:o,trail:a,onCatch:c,shown:0,path:[],last:0,born:lc,isCaught:!1,closest:1e9,spin:1};return Ls.push(l),l}var[ax,If]=[new G,new G];function lx(i,e){lc+=i;let t=Ps.strength;for(let n=Ls.length-1;n>=0;n--){let s=Ls[n];if(s.shown+=((s.state==="gone"?0:1)-s.shown)*(1-Math.exp(-i*(s.state==="gone"?1.6:5))),s.state==="gone"&&s.shown<.01){Ls.splice(n,1);continue}if(s.state==="free"||s.state==="gone"){let o=i*Ps.slow/4;for(let c=0;c<4;c++){let l=s.p.length();if(ax.copy(s.p).multiplyScalar(-t/(l*l+.5)**1.5),s.v.addScaledVector(ax,o),s.state==="free"){let h=s.isCaught?.9:l<9?.16:0;h&&(If.set(-s.p.z,0,s.p.x).multiplyScalar(Math.sqrt(t/l)/l),If.addScaledVector(s.p,(s.ring-l)/l*(s.isCaught?.55:0)),s.v.lerp(If,1-Math.exp(-o*h)),s.v.y-=s.p.y*o*1.5)}s.p.addScaledVector(s.v,o)}let a=s.p.length();s.state==="free"&&(!s.isCaught&&(a>s.closest+.05||a<2.4)&&s.closest<11&&lc-s.born>.3&&(s.isCaught=!0,s.onCatch?.(s)),s.closest=Math.min(s.closest,a),s.isCaught&&Math.abs(a-s.ring)<.12&&Math.abs(s.v.dot(s.p))/a<.16&&(s.state="orbit",s.r=a,s.phase=Math.atan2(s.p.z,s.p.x)-e/a**1.5),a>30&&(s.state="gone"))}else if(s.state==="orbit"){s.r+=(s.ring-s.r)*(1-Math.exp(-i*.6))*0;let r=s.phase+e/s.r**1.5;s.p.set(Math.cos(r)*s.r,s.p.y*Math.exp(-i),Math.sin(r)*s.r)}lc-s.last>.022&&(s.last=lc,s.path.unshift(s.p.clone()),s.path.length>ki&&s.path.pop())}}var hc={at:new Float32Array(hr*4),tint:new Float32Array(hr*4)},Zo=new Js;Zo.setAttribute("position",new Ye([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));Zo.setIndex([0,1,2,0,2,3]);Zo.setAttribute("place",new yi(hc.at,4).setUsage(Oo));Zo.setAttribute("tone",new yi(hc.tint,4).setUsage(Oo));var hx=new Ke(Zo,new Ot({uniforms:jt,transparent:!0,depthTest:!1,depthWrite:!1,blending:_i,vertexShader:`attribute vec4 place, tone; uniform vec2 screen; uniform float time; varying vec2 at; varying vec3 tint; varying float wide;
${Gr}
void main(){
  float angle, phi; vec3 axis; vec3 d = see(place.xyz, 0., angle, axis, phi); float away = max(length(place.xyz - eye), .4);
  vec4 c = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  wide = max(.36 * place.w * projectionMatrix[1][1] * screen.y * .5 / away, 9. * place.w * screen.y / 800.);
  tint = tone.rgb * tone.a * (.93 + .07 * sin(time * 5. + place.w * 40.)); at = position.xy;
  c.xy += position.xy * wide * 3.4 / screen * c.w; gl_Position = tone.a < .004 ? vec4(2., 2., 2., 1.) : c;
}`,fragmentShader:`varying vec2 at; varying vec3 tint; varying float wide;
${Cf}
void main(){ float r = length(at); gl_FragColor = vec4(lantern(at * 1.8, wide * 1.9, tint, 0.) + tint * (exp(-r * 6.) - .0025) * .10 * step(r, 1.), 1.); }`}));hx.frustumCulled=!1;var ux=new Float32Array(hr*ki*2*3),dx=new Float32Array(hr*ki*2*3),Lf=new Float32Array(hr*ki*2*4),tu=new Ft;for(let[i,e,t]of[["position",ux,3],["next",dx,3],["how",Lf,4]])tu.setAttribute(i,new gn(e,t).setUsage(Oo));{let i=[];for(let e=0;e<hr;e++)for(let t=0;t+1<ki;t++)i.push(...[0,1,2,2,1,3].map(n=>(e*ki+t)*2+n));tu.setIndex(i)}var fx=new Ke(tu,new Ot({uniforms:jt,transparent:!0,depthTest:!1,depthWrite:!1,side:Pt,blending:_i,vertexShader:`attribute vec3 next; attribute vec4 how; uniform vec2 screen; varying vec4 v;
${Gr}
vec4 put(vec3 p){ float angle, phi; vec3 axis; vec3 d = see(p, 0., angle, axis, phi); return projectionMatrix * viewMatrix * vec4(eye + d * max(length(p - eye), .4), 1.); }
void main(){
  vec4 a = put(position), b = put(next); vec2 d = (b.xy / b.w - a.xy / a.w) * screen; d = length(d) > 1e-3 ? normalize(d) : vec2(1., 0.);
  float w = (1. - how.y) * 3.4 * how.w * screen.y / 800. + .6;
  a.xy += vec2(-d.y, d.x) * how.x * w / screen * 2. * a.w;
  v = vec4(how.x, how.y, how.z, 1.); gl_Position = a;
}`,fragmentShader:"varying vec4 v; void main(){ float fade = pow(1. - v.y, 1.8) * v.z; gl_FragColor = vec4(mix(vec3(1., .30, .05), vec3(1., .72, .36), pow(1. - v.y, 3.)) * fade * (1. - v.x * v.x) * 1.5, 1.); }"}));fx.frustumCulled=!1;var px=new Zt().add(fx,hx);function mx(){for(let i=0;i<hr;i++){let e=Ls[i];if(!e){hc.tint[i*4+3]=0,Lf.fill(0,i*ki*8,(i+1)*ki*8);continue}hc.at.set([e.p.x,e.p.y,e.p.z,e.size],i*4),hc.tint.set([...e.tint,e.light*e.shown*1.5],i*4);let t=e.p;for(let n=0;n<ki;n++){let s=n===0?e.p:e.path[n-1]??t,r=e.path[n]??s;for(let o of[0,1]){let a=(i*ki+n)*2+o;ux.set([s.x,s.y,s.z],a*3),dx.set([r.x,r.y,r.z],a*3),Lf.set([o*2-1,n/(ki-1),e.light*e.shown*e.trail,e.size],a*4)}t=s}}for(let i of["place","tone"])Zo.attributes[i].needsUpdate=!0;for(let i of["position","next","how"])tu.attributes[i].needsUpdate=!0}var Tn={...jt,noise:{value:Or},milky:{value:null},turn:{value:null},open:{value:null},steps:{value:90},fine:{value:.1},spun:{value:0},gas:{value:1},inner:{value:3},outer:{value:11.5},stars:{value:1},ring:{value:0},pixel:{value:.001}},gx=ns(`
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
}`,Tn);var Df=new Ii,Nf=new Ii,wt=new sn(40,1,.05,400),_n={far:21,high:1.02,round:.6,roll:0,x:0,y:0,shake:0};Tn.turn.value=new Ze;Tn.open.value=new Le;new Tr().load("milkyway.webp",i=>{i.wrapS=gs,Tn.milky.value=i});function Uf(i){let{far:e,high:t,round:n,roll:s,shake:r}=_n;wt.position.set(Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n)).multiplyScalar(e),wt.up.set(0,1,0),wt.lookAt(0,0,0),wt.rotateZ(s+r*.012*Math.sin(i*31)),wt.rotateX(_n.y+r*.01*Math.sin(i*47)),wt.rotateY(_n.x+r*.01*Math.sin(i*39+1)),wt.updateMatrixWorld(),jt.eye.value.copy(wt.position),sx(e,jt.heavy.value)}function xx(i=()=>{}){let e=wt.matrixWorld.elements;Tn.turn.value.set(e[0],e[4],-e[8],e[1],e[5],-e[9],e[2],e[6],-e[10]);let t=Math.tan(wt.fov*Math.PI/360);Tn.open.value.set(t*wt.aspect,t),ts(gx,Ms),St.render(Df,wt),i(),Ch(),St.setRenderTarget(null),St.render(Nf,wt)}function vx(i,e,t){jt.screen.value.set(i,e),Tn.pixel.value=2*Math.tan(wt.fov*Math.PI/360)/e,wt.aspect=t,wt.updateProjectionMatrix()}var nu=new G;function Wr(i){let e=i.distanceTo(wt.position);return nu.copy(rx(i)).multiplyScalar(e).add(wt.position).project(wt),{x:(nu.x*.5+.5)*innerWidth,y:(.5-nu.y*.5)*innerHeight,size:wt.projectionMatrix.elements[5]*innerHeight/2/e,isAhead:nu.z<1}}var Iw=new Tr;function yx({file:i,ring:e,phase:t,high:n=.55,size:s=1}){let r={...jt,picture:{value:null},shape:{value:1.6},ring:{value:new G(9,0,0)},near:{value:0},box:{value:new pt(0,0,1,1)},shown:{value:0},lit:{value:0},wide:{value:s},crop:{value:1}},o=new Ke(new ii(2,2,36,26),new Ot({uniforms:r,transparent:!0,depthTest:!1,depthWrite:!1,side:Pt,vertexShader:`uniform vec3 ring; uniform vec4 box; uniform float shape, near, wide; varying vec2 at; varying float front;
${Gr}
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
}`}));o.frustumCulled=!1,Nf.add(o);let a={mesh:o,uniforms:r,ring:e,phase:t,high:n,near:0,isSeen:!1,file:i,at:new G};return a.load=c=>Iw.load(c,l=>{l.colorSpace=qn,l.generateMipmaps=!0,l.minFilter=Di,l.anisotropy=8,r.picture.value=l,St.initTexture(l),a.shape=l.image.width/l.image.height}),a.load(i),a.move=c=>{let l=a.phase+c/e**1.5;a.at.set(Math.cos(l)*e,a.high,Math.sin(l)*e),r.ring.value.copy(a.at)},a.fit=(c,l,h)=>{let[u,f]=h?[c*.9,l*.53]:[c*.62,l*(l<520?.53:.62)],d=Math.max(a.shape??1.6,h?.72:.62),g=Math.min(u,f*d);r.shape.value=d,r.crop.value=Math.min(1,(a.shape??1.6)/d),r.box.value.set(0,h?.14:l<520?.24:.12,g/c,g/d/l)},a}var vt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),_e=(i,e,t)=>i+(e-i)*t,dr=i=>(i=vt(i))*i*(3-2*i),Re=(i,e,t)=>dr((t-i)/(e-i)),at=(i,e,t)=>Math.exp(-(((i-e)/t)**2)),Qt=Math.PI*2;function fc(i){let e=(Math.floor(i*7919)^2654435769)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var K=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,e)=>[i,e])),uA=Object.keys(K).length,Ex=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],me=Object.fromEntries(Ex.map((i,e)=>[i,e])),Lw={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Pw={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Dw={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},Nw=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Ff=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Uw=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],Fw=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],rs=(i,e)=>i[Math.floor(e*i.length)%i.length];function Ow(i,e){let t=fc(i+11),n=rs(e?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],t()),s=rs(["none","none","flat","beanie","none","hat","flat","none","beanie"],t()),r=!e&&t()<.2,o={skin:rs(Nw,t()),coat:rs(Ff,t()),legs:rs(Uw,t()),accent:rs(Ff,t()),hair:r?"#e9e2d6":rs(Fw,t()),trim:rs(Ff,t()),shoe:rs(["#3b2a22","#5b2f2b","#2b2028"],t())};return{height:e?1.02+t()*.28:_e(1.56,1.84,t())-(r?.08:0),wide:.92+t()*.2,belly:e?.25:t()**3,hunch:r?.4+t()*.5:t()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+t()*.3:.28+t()*.35,flare:n==="jacket"?.03:.05+t()*.09,head:s,hair:rs(["short","bob","bun","long","curls","short"],t()),beard:!e&&n!=="dress"&&s!=="hat"&&t()<.3?.4+t()*.6:0,scarf:t()<.45,shawl:r&&t()<.5,belt:t()<.35,buttons:t()<.4,collar:t()<.6,satchel:t()<.2,apron:n==="dress"&&t()<.25,bands:n==="dress"&&t()<.5,gait:{step:.9+t()*.2,sway:.7+t()*.8,bounce:e?1.7:.7+t()*.6,quick:.94+t()*.14},colors:o}}function Bw({who:i,seed:e=1,child:t=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?Dw[i]:Ow(e,t);if(!a)throw new Error(`Nobody here is called ${i}`);let c={...Lw,...a,...s,child:t};return n&&(c.height=n),o||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...Pw,...a.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=e+(i?i.length*13+i.charCodeAt(0):0),c}function zw(i){let e=i.height,t=i.child?vt((1.5-e)/.5):0,n=_e(.136,.121,t),s=e-n*2,r=s*_e(.606,.575,t),o=s*_e(.958,.945,t),a=e/1.68,c=_e(.158,.142,t)*i.wide*_e(1,a,.8),l=(o-r)*_e(.55,.6,t),h=l*.86,u=1+i.belly*.1,f=[c+l*.16*u,o-.03-l*.985,-.02],d=[f[0]+h*.03,f[1]-h*.985,f[2]+h*.15],g=([w,M,T])=>[-w,M,T],y=.078*_e(1,a,.7)*(1+i.belly*.2),p=.07*_e(1,a,.6),m=_e(p,r,.515),_=[];_[K.pelvis]=[0,r+.03*a,0],_[K.spine]=[0,_e(r,o,.3),-.01],_[K.chest]=[0,_e(r,o,.62),-.015],_[K.neck]=[0,o+.01,-.012],_[K.head]=[0,s+.03*a,0],_[K.armL]=[c,o-.03,-.012],_[K.foreL]=f,_[K.handL]=d,_[K.armR]=g(_[K.armL]),_[K.foreR]=g(f),_[K.handR]=g(d),_[K.legL]=[y,r,0],_[K.shinL]=[y,m,.012],_[K.footL]=[y,p,-.01],_[K.legR]=g(_[K.legL]),_[K.shinR]=g(_[K.shinL]),_[K.footR]=g(_[K.footL]);for(let w of["skirtF","skirtB","skirtL","skirtR"])_[K[w]]=[0,r+.03*a,0];return _[K.skirtF2]=[0,m,.09],_[K.skirtB2]=[0,m,-.09],_[K.tail]=[.05*a,o+.02,.1*a],_[K.tail2]=[.06*a,o-.17*a,.13*a],_[K.lamp]=[0,0,0],_[K.tool]=[0,0,0],{at:_,h:e,k:a,c:t,skull:n,top:s,hip:r,shoulder:o,sw:c,arm:l,fore:h,hx:y,ankle:p,knee:m,thigh:r-m,shin:m-p,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var kf=class{constructor(e,t){this.detail=e,this.random=fc(t+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(e,t=3){return Math.max(Math.max(3,Math.round(t*Math.min(1,this.detail/.3))),Math.round(e*this.detail))}net({cols:e,rows:t,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:c=.0016,from:l=0,to:h=Qt}){let u=Array.isArray(t)?t:Array.from({length:t+1},(w,M)=>M/t),f=a?e+1:e,d=this.points.length/3,g=[];for(let w of u)for(let M=0;M<f;M++)g.push(n(l+(h-l)*M/e,w,M,e));let y=[];for(let w=0;w+1<u.length;w++)for(let M=0;M<e;M++){let T=w*f+M,S=w*f+(M+1)%f,v=T+f,E=S+f,I=(M+w)%2?[T,S,v,S,E,v]:[T,S,E,T,E,v];y.push(...o?I.reverse():I)}let p=()=>{let w=g.map(()=>[0,0,0]);for(let M=0;M<y.length;M+=3){let[T,S,v]=[g[y[M]],g[y[M+1]],g[y[M+2]]],[E,I,L,U,B,C]=[S[0]-T[0],S[1]-T[1],S[2]-T[2],v[0]-T[0],v[1]-T[1],v[2]-T[2]],D=[I*C-L*B,L*U-E*C,E*B-I*U];for(let O=0;O<3;O++)for(let Y=0;Y<3;Y++)w[y[M+O]][Y]+=D[Y]}for(let M of w){let T=Math.hypot(...M)||1;for(let S=0;S<3;S++)M[S]/=T}return w},m=p();c>0&&(g.forEach((w,M)=>{let T=g[M+(M%f===f-1?-1:1)],S=(this.random()-.5)*2*c*vt(Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2])/.009);for(let v=0;v<3;v++)w[v]+=m[M][v]*S}),m=p());let _=0;for(let w of u)for(let M=0;M<f;M++,_++){let T=l+(h-l)*M/e,[S,v=1,E=0]=s(T,w,g[_]);this.points.push(...g[_]),this.normals.push(...m[_]),this.slots.push(S),this.shades.push(v),this.warms.push(E);let I=r(g[_],T,w).filter(([,U])=>U>.004).sort((U,B)=>B[1]-U[1]).slice(0,4),L=I.reduce((U,[,B])=>U+B,0)||1;for(let U=0;U<4;U++)this.bones.push(I[U]?.[0]??0),this.weights.push((I[U]?.[1]??0)/L)}for(let w of y)this.index.push(d+w)}ball(e,t,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:c}){let l=a?new $t().setFromEuler(new Nn(...a)):void 0,h=new G;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:c,at:(u,f)=>{let d=.02+f*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(d)*t[0],-Math.cos(d)*t[1],Math.cos(u)*Math.sin(d)*t[2]),l&&h.applyQuaternion(l),[e[0]+h.x,e[1]+h.y,e[2]+h.z]}})}tube(e,{cols:t=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:c,inside:l=!1}){let h=Ns(e.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[u,f,d,g,y]=[new G,new G,new G,[],[]];this.net({cols:this.count(t,4),rows:n??this.count(e.length*4,e.length-1),paint:s,bind:r,rough:a,flip:!l,at:(p,m)=>{h(m,g),h(Math.min(1,m+.01),y);let _=h(Math.max(0,m-.01),[]);u.set(y[0]-_[0],y[1]-_[1],y[2]-_[2]).normalize(),f.set(1,0,0),Math.abs(u.x)>.9&&f.set(0,1,0),f.addScaledVector(u,-f.dot(u)).normalize(),d.crossVectors(u,f);let w=g[3],M=c?c(p,m):1,[T,S]=[Math.sin(p)*w*M,Math.cos(p)*w*g[4]*o*M];return[g[0]+f.x*T+d.x*S,g[1]+f.y*T+d.y*S,g[2]+f.z*T+d.z*S]}})}patch(e,[t,n],[s,r],{lift:o=.006,cols:a=6,rows:c=6,paint:l,bind:h,round:u=0}){let[f,d]=[this.count(a,2)+2,this.count(c,2)+2],g=.01,y=(m,_)=>vt((m-1)/(_-2)),p=(m,_,w)=>{let M=_e(t,n,m),T=_e(s,r,_);u&&(M=_e(M,(t+n)/2,u*(1-_)**4));let S=e(M,T),[v,E]=[e(M+g,T),e(M,T+g)],[I,L,U,B,C,D]=[v[0]-S[0],v[1]-S[1],v[2]-S[2],E[0]-S[0],E[1]-S[1],E[2]-S[2]],O=[L*D-U*C,U*B-I*D,I*C-L*B],Y=Math.hypot(...O)||1;return S.map((W,z)=>W+O[z]/Y*w)};this.net({cols:f,rows:d,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(m,_)=>{let[w,M]=[Math.round(m*f),Math.round(_*d)],T=w===0||M===0||w===f||M===d;return p(y(w,f),y(M,d),T?-.004:o)}})}};function Ns(i){let e=i.length-1;return(t,n=[])=>{let s=vt(t)*e,r=Math.min(e-1,Math.floor(s)),o=s-r,[a,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(e,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o*o*o);return n}}function kw(i,e){let t=new kf(e,i.seed),n=zw(i),{at:s,k:r,hip:o,shoulder:a,knee:c,ankle:l,top:h,skull:u,sw:f,arm:d,fore:g}=n,y=e>.6,p=fc(i.seed+3),m=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",_=_e(1,r,.75)*_e(1,i.wide,.7),w=(N,F=1,b=0)=>()=>[N,F,b],M=(...N)=>()=>N.map(F=>[F,1/N.length]),T=Math.max(.03,i.hem*o),S=_e(o,a,.7),v=_e(o,a,.36),E=i.belly,I=i.hunch,L=i.garment==="dress"?.93:1,U=i.flare*(m?1.6:1),B=[o+.02,.158+E*.035+U*.35,.122+E*.07+U*.25,.128+E*.02+U*.3,.2],C=[...m?[[T,.165+U,.15+U*.8,.155+U,1],[_e(T,o,.45),.162+U*.75+E*.02,.14+U*.6+E*.035,.148+U*.7,.75]]:[[T,.163+U+E*.03,.128+U+E*.06,.132+U+E*.02,.35]],B,[v,(.138+E*.066)*L,.108+E*.105,.098+E*.01+I*.02,.05],[S,.158+E*.022,.118+E*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+E*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([N,F,b,x,R])=>[N,F*_*(N>S-.01?f/(.158*_):1),b*_,x*_,R]),D=Ns(C),O=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],Y=N=>.55*Math.sin(O[0]*N+O[2])+.45*Math.sin(O[1]*N+O[3]+Math.sin(N)*1.3),W=[],z=(N,F,b=1)=>{D(F,W);let[x,R,H,k,ee]=W,[ie,$]=[Math.sin(N),Math.cos(N)],J=.86,oe=b*(1+ee*(i.garment==="dress"?.1:m?.07:.05)*Y(N));return[Math.sign(ie)*Math.abs(ie)**J*R*oe,x+(m?ee*.012*Y(N+.4):0),Math.sign($)*Math.abs($)**J*($>0?H:k)*oe-.006-I*.012*Re(v,S,x)]},V=N=>{let[F,b]=[0,1];for(let x=0;x<18;x++)D((F+b)/2,W)[0]<N?F=(F+b)/2:b=(F+b)/2;return F},Z=(N,F)=>{let b=N[1],x=Re(_e(o,a,.42),_e(o,a,.75),b),R=Re(o+.02,_e(o,a,.36),b)-x,H=Re(a-.005,a+.05,b)*.7,k=Re(o+.07*r,o-.1*r,b)*(m?1:.8),ee=Re(c+.1*r,c-.07*r,b),[ie,$]=[Math.sin(F)**2,Math.cos(F)],J=$>0?$*$:0,oe=$<0?$*$:0;return[[K.neck,H],[K.chest,x-H],[K.spine,R],[K.pelvis,Math.max(0,1-x-R)*(1-k)],[K.skirtF,k*J*(1-ee)],[K.skirtB,k*oe*(1-ee)],[le(F)?K.skirtL:K.skirtR,k*ie*(1-ee*.88)],[K.skirtF2,k*ee*(J+($>0?ie*.88:0))],[K.skirtB2,k*ee*(oe+($>0?0:ie*.88))]]},le=N=>Math.sin(N)>=0,de=(N,F)=>1-.2*Math.abs(Math.sin(N))**3*Re(o-.1,o+.1,F)*Re(a,S,F),Ue=C.length,Q=me.coat,he=i.belt?[V(v-.022*r),V(v+.022*r)]:[2,2],xe=N=>{if(!i.bands)return!1;let F=(N-T)/r;return F>.045&&F<.075||F>.095&&F<.16||F>.18&&F<.195},Ae=[];if(i.bands)for(let N of[.045,.075,.095,.16,.18,.195])Ae.push(V(T+N*r)-.002,V(T+N*r)+.002);if(i.piping)for(let N of[.018,.038])Ae.push(V(T+N*r)-.002,V(T+N*r)+.002);let ve=Array.from({length:t.count(m?26:20,8)+1},(N,F,b)=>F/t.count(m?26:20,8)),Pe=[...new Set([...ve,...y?Ae:[]])].filter(N=>N>=0&&N<=1).sort((N,F)=>N-F);t.net({cols:t.count(44,9),rows:Pe,at:(N,F)=>z(N,F),bind:Z,rough:.0022*r,paint:(N,F,b)=>{let x=b[1],R=de(N,x)*(.8+.2*Re(T,T+.45*r,x))*(1-.3*gt(Y(N))*Re(o+.05,T,x));if(xe(x-(m?.012*Y(N+.4):0)))return[me.trim,R];let H=x-T-.012*Y(N+.4)*(m?1:0);return i.piping&&H>.018*r&&H<.038*r?[me.trim,R]:[Q,R]}});function gt(N){return vt(-N)}e>.15&&t.net({cols:t.count(28,8),rows:y?2:1,flip:!0,rough:0,at:(N,F)=>{let b=z(N,F*.16,.965);return F===0?z(N,0,1):b},bind:Z,paint:(N,F)=>[me.lining,.9-F*.5]});let ze=(N,F,b,x,R)=>t.patch(z,[b,x],[V(N),V(F)],{bind:Z,...R});if((y||i.belt)&&i.belt&&t.net({cols:t.count(44,9),rows:[0,.2,.8,1],rough:0,bind:Z,at:(N,F)=>z(N,_e(he[0],he[1],F),F===0||F===1?.99:y?1.085:1.12),paint:w(i.garment==="dress"?me.accent:me.trim,.95)}),y){if(i.garment==="coat"||i.garment==="jacket"){ze(T+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:w(me.coat,1.06)});for(let N=0;N<(i.buttons?5:4);N++){let F=z(.085,V(_e(o-.02,a-.07*r,N/(i.buttons?4:3))));t.ball([F[0],F[1],F[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(F,.05),paint:w(i.buttons?me.metal:me.trim,1.1)})}if(i.buttons)for(let N=0;N<5;N++){let F=z(-.42,V(_e(o-.02,a-.07*r,N/4)));t.ball([F[0],F[1],F[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Z(F,-.4),paint:w(me.metal,1.1)})}}if(i.pockets){for(let N of[1,-1]){let F=m?o-.1*r:o-.075*r;ze(F-.02*r,F+.095*r,N*.42,N*1,{lift:.009,paint:(b,x)=>[me.coat,x>.8?.8:1.05],round:.12}),ze(F+.075*r,F+.1*r,N*.4,N*1.02,{lift:.013,rows:2,paint:w(me.trim,1)})}m||ze(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:w(me.coat,1.06)})}}if(i.apron){let N=m?Math.max(T+.1,o*.35):o*.56,F=m?z:(H,k)=>{let ee=_e(N,a-.08*r,k),ie=z(H,V(Math.max(ee,T))),$=vt((o+.06-ee)/(o*.5));return[ie[0]*(1+$*.06),ee,ie[2]+.012+$*.012*(1+Math.sin(H*7))-$*$*.03]},b=(H,k)=>_e(.52,1.18,Re(.78,.66,k))*(H*2-1),x=t.count(16,4)+2,R=t.count(20,5)+2;if(t.net({cols:x,rows:R,open:!0,from:0,to:1,rough:.001,bind:(H,k,ee)=>Z(H,b(k,ee)),at:(H,k)=>{let[ee,ie]=[vt((H*x-1)/(x-2)),vt((k*R-1)/(R-2))],$=H===0||H===1||k===0||k===1,J=F(b(ee,ie),m?_e(V(N),V(S+.02),ie):ie),oe=Math.hypot(J[0],J[2])||1,ae=$?-.004:.012;return[J[0]+J[0]/oe*ae,J[1],J[2]+J[2]/oe*ae]},paint:(H,k)=>[me.apron,(.9+.12*k)*(Math.abs(H-.5)>.47?.92:1)]}),y){m||t.net({cols:30,rows:[0,.3,.7,1],bind:Z,at:(H,k)=>{let ee=z(H,V(v+(k-.5)*.028*r+.005),k===0||k===1?1:1.075);return[ee[0],ee[1],ee[2]+.004]},paint:w(me.apron,.82)});for(let H of[1,-1])t.tube([0,.35,.7,1].map(k=>{let ee=_e(a-.09*r,a+.03*r,k),ie=z(H*_e(.5,1.7,k),V(ee));return[ie[0]*1.03,ie[1]+.006,ie[2]+.012*(1-k),.0085,.6]}),{cols:6,bind:rt(K.chest),paint:w(me.apron,.85)})}}function rt(N){return()=>[[N,1]]}let _t=.062*_*(1+E*.25),it=i.garment==="dress";for(let N of[1,-1]){let[F,b,x]=N>0?[K.legL,K.shinL,K.footL]:[K.legR,K.shinR,K.footR],R=n.hx*N,H=J=>{let oe=Re(c+.05*r,c-.05*r,J[1]);return[[F,1-oe],[b,oe]]},k=it?.7:1;t.tube([[R,o-.01,0,_t*1.12],[R,_e(o,c,.5),.004,_t*1.02*k],[R,c,.012,_t*.9*k],[R,_e(c,l,.5),-.004,_t*.86*k],[R,l+.01,-.012,_t*(it?.6:.88)]],{cols:13,rows:t.count(12,5),bind:H,paint:(J,oe)=>[me.legs,.72+.28*oe-(oe>.97?.3:0)],rough:.002});let ee=.95*_e(1,r,.85),ie=Ns([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),$=[];t.net({cols:t.count(14,6),rows:t.count(13,5),bind:()=>[[x,1]],rough:.001,flip:!0,at:(J,oe)=>{ie(oe,$);let[ae,P]=[Math.sin(J),Math.cos(J)],se=oe>.4?.008*Re(.4,1,oe):0;return[R+ae*$[1]*ee*(P<0?1.04:.95)+N*.012*Re(.3,1,oe),(P>0?$[2]*P**.8*ee+.02:.02+P*.02)+se,($[0]+.004)*ee]},paint:(J,oe,ae)=>[me.shoe,ae[1]<.016?.55:.95+.12*at(oe,.85,.12)]}),t.tube([[R,l+.045*r,-.012,.045*ee],[R,l+.01,-.01,.043*ee],[R,.03,-.004,.036*ee]],{cols:11,rows:y?3:[0,1],bind:()=>[[x,1]],paint:w(me.shoe,.9)})}let Gt=i.sleeves==="rolled",Et=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let N of[1,-1]){let[F,b,x]=N>0?[K.armL,K.foreL,K.handL]:[K.armR,K.foreR,K.handR],[R,H,k]=[s[F],s[b],s[x]],ee=.05*_*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),ie=(fe,ge,be)=>fe.map((Be,pe)=>_e(Be,ge[pe],be)),$=fe=>{let ge=Re(H[1]+.045*r,H[1]-.045*r,fe[1]);return[[F,1-ge],[b,ge]]},oe=[[...[R[0]-N*.05*r,R[1]+.014*r,R[2]],.004],[R[0]-N*.026*r,R[1]-.004*r,R[2],ee*.86,1.2],[...ie(R,H,.13),ee*1.12,1.16],[...ie(R,H,.55),ee*1.04,1.08],[...H,ee*.96],...Gt?[[...ie(H,k,.1),ee*1.08]]:[[...ie(H,k,.5),ee*_e(.92,1.1,Et),_e(1,1.25,Et)],[...ie(H,k,.93),ee*_e(.84,1.25,Et),_e(1,1.6,Et)]]];t.tube(oe,{cols:13,rows:t.count(18,6),bind:$,rough:.002,paint:(fe,ge)=>[me.coat,(.86+.16*Re(0,.4,ge))*(Math.sin(fe)*N<-.3?.82:1)*(Gt&&ge>.93?1.12:1)]});let ae=oe[oe.length-1];if(y){let fe=Gt?ie(H,k,.02):ie(H,k,.78),ge=i.cuffs||i.piping||i.bands?me.trim:me.coat;(!Et||i.bands)&&t.tube([[...fe,ae[3]*.985],[...ie(fe,ae.slice(0,3),.1),ae[3]*1.1],[...ie(fe,ae.slice(0,3),.95),ae[3]*1.1],[...ie(fe,ae.slice(0,3),1.04),ae[3]*.9]].map(be=>[...be,ae[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:$,paint:w(Gt?me.coat:ge,1.05),rough:8e-4}),t.tube([[...ae.slice(0,3),ae[3]*.98,ae[4]??1],[...ie(ae.slice(0,3),H,.06),ae[3]*.8,ae[4]??1],[...ie(ae.slice(0,3),H,.2),.002]],{cols:13,rows:3,bind:$,paint:w(me.lining,.8),rough:0,inside:!0})}t.tube([[...ie(H,k,Gt?.02:.6),.034*_*(Gt?1.05:1)],[...ie(H,k,.6),.032*_],[...k,.0235*_],[k[0],k[1]-.014,k[2]+.002,.024*_]],{cols:10,rows:y?4:[0,1],bind:rt(b),paint:w(me.skin,.96)});let P=1*_e(1,r,.75),se=-N,ue=[[k[0],k[1]+.012,k[2],.021*P,1.05],[k[0],k[1]-.024*P,k[2]+.004,.0205*P,1.75],[k[0]+se*.002,k[1]-.06*P,k[2]+.008,.019*P,2.05],[k[0]+se*.012*P,k[1]-.094*P,k[2]+.012,.0165*P,2],[k[0]+se*.028*P,k[1]-.122*P,k[2]+.012,.0125*P,1.95],[k[0]+se*.036*P,k[1]-.132*P,k[2]+.012,.003,1.6]];t.tube(ue,{cols:14,rows:t.count(12,4),bind:rt(x),rough:8e-4,paint:(fe,ge)=>[me.skin,1-.1*Re(.5,1,ge)*(.5+.5*Math.cos(Math.cos(fe)*9)),.25*Re(.6,1,ge)]}),y&&t.tube([[k[0]+se*.004,k[1]-.018*P,k[2]+.02*P,.012*P],[k[0]+se*.012*P,k[1]-.045*P,k[2]+.041*P,.0125*P],[k[0]+se*.022*P,k[1]-.072*P,k[2]+.047*P,.01*P],[k[0]+se*.026*P,k[1]-.082*P,k[2]+.046*P,.002]],{cols:8,rows:7,bind:rt(x),paint:w(me.skin,.98),rough:5e-4})}let $e=[0,h+u*.98,.012*r],bt=u*.76,en=u*.86,ct=rt(K.head),Rn=i.child,Xt=(N,F,b=0,x=1)=>{let R=Math.sqrt(Math.max(0,1-Math.abs(F)**2.25)),H=Math.cos(N),k=Math.sin(N),ee=Math.atan2(k,H),ie=_e(Rn?.86:.74,1,Re(-1,.05,F)),$=k*bt*R*ie,J=H*en*R*(H>0?_e(.93,1,Re(-1,-.2,F)):_e(.72,1.06,Re(-.9,.2,F)));if(x&&H>0){let ae=at(ee,0,.17)*(F<-.16?Re(-.27,-.16,F):Re(.3,-.16,F))*u*(Rn?.13:.235),P=(at(ee,.4,.2)+at(ee,-.4,.2))*at(F,.02,.12)*u*.014,se=at(ee,0,.75)*at(F,.27,.09)*u*.045,ue=at(ee,0,.3)*(at(F,-.43,.05)-.8*at(F,-.5,.03)+at(F,-.56,.05))*u*.028,fe=at(ee,0,.4)*at(F,-.8,.16)*u*.07,ge=(at(ee,.72,.3)+at(ee,-.72,.3))*at(F,-.2,.2)*u*.03;J+=ae+se+fe+ue-P+ge*.6,$+=Math.sign(k)*ge}let oe=Math.hypot($/bt,J/en,F)||1;return[$e[0]+$+$/bt/oe*b,$e[1]+F*u+F/oe*b,$e[2]+J+J/en/oe*b]},zn=N=>N-.6*Math.sin(N),X=(N,F=1)=>Array.from({length:N+1},(b,x)=>-Math.cos((.02+x/N*(1-.03))*Math.PI)*F);if(t.net({cols:t.count(48,9),rows:X(y?t.count(44,8):t.count(18,6)),rough:3e-4,bind:ct,at:(N,F)=>Xt(zn(N),F),paint:(N,F)=>{let b=zn(N),x=Math.atan2(Math.sin(b),Math.cos(b)),R=(at(x,.4,.17)+at(x,-.4,.17))*at(F,.075,.075),H=y?at(x,0,.19)*at(F,-.5,.03):0,k=(at(x,.62,.28)+at(x,-.62,.28))*at(F,-.2,.17);return[me.skin,1-R*.2-H*.4-.22*Re(-.6,-1,F),k*.62+R*.3+.1+at(x,0,.16)*at(F,-.14,.1)*.5+H*.7]}}),y)for(let N of[1,-1]){t.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([b,x,R])=>[...Xt(N*b,x,3e-4),.0021*R*u/.13]),{cols:6,rows:10,bind:ct,paint:w(me.skin,.2),rough:0});let F=i.moustache||i.beard?1.7:1;(!i.glasses||F>1)&&t.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([b,x,R])=>[...Xt(N*b,x,5e-4),.0031*F*R*u/.13,1.2]),{cols:6,rows:9,bind:ct,paint:w(me.hair,.9),rough:0})}if(t.tube([[0,h+u*.5,-.004,.047*_],[0,a+.02,-.01,.05*_],[0,a-.03,-.012,.062*_]],{cols:14,rows:y?4:[0,1],bind:N=>[[K.neck,.6],[N[1]>a+.05?K.head:K.chest,.4]],paint:(N,F)=>[me.skin,.72+.1*F]}),y&&!["bob","long"].includes(i.hair))for(let N of[1,-1]){let F=Xt(N*1.62,0,.004);t.ball(F,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,N*-.35,N*.12],bind:ct,paint:(b,x)=>[me.skin,.9,.5],rough:4e-4}),i.earrings&&t.ball([F[0]+N*.006,F[1]-u*.33,F[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ct,paint:w(me.trim,1.15),rough:0})}let pn=(N,F,b,{rows:x=36,cols:R=56,paint:H,bind:k=ct,low:ee=-1,move:ie,rough:$=.0018}={})=>{let J=t.count(x,8),oe=ae=>y?ae-.42*Math.sin(ae):ae;t.net({cols:t.count(R,9),rows:X(J).map(ae=>Math.max(ee,ae)),rough:$*(y?1:.5),bind:k,at:(ae,P)=>{ae=oe(ae);let se=Math.atan2(Math.sin(ae),Math.cos(ae)),ue=N(se,P),fe=Xt(ae,P,_e(-.018,typeof F=="function"?F(se,P):F,ue),0);return ie?ie(fe,se,P):fe},paint:H?(ae,P)=>(ae=oe(ae),H(Math.atan2(Math.sin(ae),Math.cos(ae)),P)):(ae,P)=>[b,.86+.16*Re(-.2,.9,P)+.06*Math.sin(ae*13)]})},Ct=(N,F)=>{let b=Math.sin(N)*Math.sqrt(Math.max(0,1-F*F));return Math.abs(b)<.035?-1.6:Math.sin(Math.abs(b)*34+F*2)},It=(N,F=11)=>.0026*Math.sin(N*F+1.3*Math.sin(N*3))*(y?1:0);if(i.hair!=="none"||i.head==="none"){let N=i.hair==="none"?"short":i.hair,F=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(N==="short"&&pn((b,x)=>{let R=Math.abs(b),H=R<.95?.44+.1*Math.sin(b*1.5+.6):R<1.42?_e(.42,-.16,Re(.95,1.3,R)):R<1.85?.2:_e(0,-.62,Re(1.85,2.3,R));return Re(H-.05,H+.09,x)},(b,x)=>u*F*(.11+.12*Re(.2,.8,x)+.1*at(b,.45,.9)*at(x,.66,.26))+(y?.0042*Math.sin(b*7+x*6)*Re(.98,.7,x)*Re(.1,.5,x+Math.abs(b)*.3):0),me.hair,{rows:42,move:(b,x,R)=>[b[0]+.01*Re(.3,1,R),b[1],b[2]],paint:(b,x)=>[me.hair,.88+.1*Re(0,.9,x)+.12*Math.sin(b*7+x*6)*Re(.98,.7,x)]}),N==="bob"||N==="long"){let b=N==="bob"?-.72:-1;pn((x,R)=>{let H=Math.abs(x),k=H<.78?.36:_e(.36,-1.2,Re(.78,.98,H));return Re(k-.03,k+.07,R)},(x,R)=>u*(F*.12+.1*Re(.5,-.5,R)+.05)+It(x,14),me.hair,{rows:40,low:b,move:(x,R,H)=>{let k=Re(.55,.95,Math.abs(R)),ee=Re(0,-1,H)*k,ie=N==="bob"?.02:.85,$=Math.sqrt(Math.max(.02,1-Math.min(0,H)**2)),J=_e(1,vt(.95/$,1,N==="bob"?2.4:2.1),ee);return[x[0]*J,x[1]-ee*u*ie,(x[2]-$e[2])*J+$e[2]-ee*(N==="bob"?0:.012)]},paint:(x,R)=>[me.hair,.9+.3*at(R,.42,.13)+.08*Math.sin(x*14)-(R<-.93?.4:0)]})}N==="bun"&&(pn((b,x)=>{let R=Math.abs(b),H=R<1.25?_e(.5,.2,Re(0,1.2,R)):_e(.1,-.5,Re(1.25,2.2,R));return Re(H-.05,H+.1,x)},(b,x)=>u*(.1+.05*at(x,.55,.3))*F+(y?.003*Ct(b,x):0),me.hair,{rows:44,rough:8e-4,paint:(b,x)=>[me.hair,.9+.09*Ct(b,x)]}),t.ball([0,$e[1]+u*.62,$e[2]-en*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ct,paint:(b,x)=>[me.hair,.9+.12*Math.sin(b*3+x*9)]}),y&&t.tube([[-.05*r,$e[1]+u*.8,$e[2]-en*1.2,.002],[-.045*r,$e[1]+u*.78,$e[2]-en*1.2,.004],[.06*r,$e[1]+u*.45,$e[2]-en*1.12,.0035],[.066*r,$e[1]+u*.43,$e[2]-en*1.12,.002]],{cols:6,rows:5,bind:ct,paint:w(me.trim,1),rough:0})),N==="curls"&&pn((b,x)=>{let R=Math.abs(b),H=R<.9?.42:_e(.42,-.55,Re(.9,1.3,R));return Re(H-.06,H+.12,x)},(b,x)=>u*(F<1?.03+.3*Re(.3,.05,x):1)*(.42+.05*Math.sin(b*7+x*5)+.05*Math.sin(x*13-b*4)),me.hair,{rough:.006})}if(i.beard){let N=i.beard;pn((F,b)=>{let x=Math.abs(F),R=x<.36?-.4+.1*Re(0,.36,x):_e(-.3,.18,Re(.36,1.3,x)),H=at(F,0,.17)*at(b,-.5,.045);return Re(R+.06,R-.08,b)*Re(1.62,1.42,x)*(1-H*.9)},(F,b)=>u*(.1+.3*N*at(b,-.75,.4))+It(F,17),me.hair,{rows:40,move:(F,b,x)=>{let R=Re(-.4,-1,x)*Re(1.4,.5,Math.abs(b));return[F[0]*(1+.1*R),F[1]-R*u*.5*N,F[2]+R*u*.1]},paint:(F,b)=>[me.hair,.94+.09*Math.sin(F*17+b*4)]})}if(i.moustache||i.beard)for(let N of[1,-1]){let F=i.moustache?1.15:1;t.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*F,-.42+(i.moustache?.03:-.05),.04,.012]].map(([b,x,R,H])=>[...Xt(b*N,x,R*u),H*u*F]),{cols:8,rows:t.count(8,3),bind:ct,paint:w(me.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&y){let[N,F]=[Xt(1.45,.2,.008),Xt(2,.24,.02)].map(([R,H,k])=>[-R,H,k]),[b,x]=[N.map((R,H)=>R+(N[H]-F[H])*.62),N.map((R,H)=>R+(N[H]-F[H])*.84)];t.tube([[...F,.0045],[...N,.0045],[...b,.0045]],{cols:6,rows:3,bind:ct,paint:w(me.trim,2.1),rough:0}),t.tube([[...b,.0045],[...x,8e-4]],{cols:6,rows:2,bind:ct,paint:(R,H)=>[H>.9?me.lining:me.paper,1],rough:0})}if(i.glasses)for(let N of[1,-1]){if(!y)break;let F=Xt(N*.42,.06,.018),[b,x]=[u*.235,N*.24];t.tube(Array.from({length:13},(H,k)=>{let ee=k/12*Qt,ie=Math.cos(ee)*b;return[F[0]+ie*Math.cos(x),F[1]+Math.sin(ee)*b*.96,F[2]-ie*Math.sin(x)+.004,.0034]}),{cols:6,rows:26,bind:ct,paint:w(me.metal),rough:0});let R=[F[0]+N*b*Math.cos(x),F[1]+.008,F[2]-b*Math.abs(Math.sin(x))];t.tube([[...R,.003],[N*(bt+.008),$e[1]+.012,$e[2]+.02,.003],[N*(bt+.004),$e[1]+.005,$e[2]-.03,.002]],{cols:5,rows:4,bind:ct,paint:w(me.metal),rough:0}),N>0&&t.tube([[-.016,F[1]+.006,F[2]+.004,.003],[0,F[1]+.012,F[2]+.01,.003],[.016,F[1]+.006,F[2]+.004,.003]],{cols:5,rows:4,bind:ct,paint:w(me.metal),rough:0})}let ye=(N,F,b)=>{let[x,R]=[N[1]-$e[1],N[2]-$e[2]];return[N[0]+b*x,N[1]-F*R-b*N[0],N[2]+F*x]},Tt=(N,{cols:F=30,slot:b,bind:x=ct,turn:R=[0,0],squash:H=[1,1],paint:k,wave:ee=()=>0,rows:ie})=>{let $=Ns(N.map(([oe,ae,P=0])=>[oe,ae,P])),J=[];t.net({cols:t.count(F,7),rows:ie??t.count(N.length*3.2,N.length),bind:x,rough:.0014,at:(oe,ae)=>{$(ae,J);let P=1+ee(oe,ae);return ye([Math.sin(oe)*J[1]*u*H[0]*P,$e[1]+J[0]*u,$e[2]+Math.cos(oe)*J[1]*u*H[1]*P+J[2]*u],...R)},paint:k??((oe,ae)=>[b,.86+.2*ae])})};if(i.head==="flat"){Tt([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:me.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(F,b)=>[me.accent,.78+.26*b+.05*Math.sin(F*8)]});let N=t.count(14,5);for(let F of[0,1])t.net({cols:N,rows:t.count(4,2),open:!0,from:-.95,to:.95,flip:!F,rough:6e-4,bind:ct,at:(b,x)=>[Math.sin(b)*u*.95,$e[1]+u*(.52-x*.16-F*.05),$e[2]+Math.cos(b)*u*(1+x*.4*Math.cos(b))],paint:w(me.accent,F?.45:.9)})}if(i.head==="cap"){Tt([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:me.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(F,b)=>[me.trim,.95]}),Tt([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:me.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(F,b)=>[me.accent,.72+.4*b]});let N=t.count(16,6);for(let F of e>.15?[0,1]:[0])t.net({cols:N,rows:t.count(5,2),open:!0,from:-1.05,to:1.05,flip:!F,rough:6e-4,bind:ct,at:(b,x)=>{let R=.92+x*.52*Math.cos(b*.9)**.7;return ye([Math.sin(b)*u*.95*(.92+x*.1),$e[1]+u*(.42-x*.17-(1-Math.cos(b))*.05-F*.035),$e[2]+Math.cos(b)*u*R*1.1],-.12,0)},paint:w(me.lining,F?.6:1.5)});y&&t.ball(ye([0,$e[1]+u*.86,$e[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ct,paint:w(me.metal,1.1),rough:0})}if(i.head==="toque"&&(Tt([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:me.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(N,F)=>[me.accent,.92]}),Tt([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:me.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(N,F)=>.05*Math.sin(N*9)*at(F,.35,.35),paint:(N,F)=>[me.accent,.78+.26*F+.07*Math.sin(N*9)]})),i.head==="beanie"&&(Tt([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:me.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*24),paint:N=>[me.accent,.85+.1*Math.sin(N*24)]}),Tt([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:me.accent,squash:[.92,1.06],turn:[-.1,0],wave:N=>.012*Math.sin(N*16)}),t.ball([0,$e[1]+u*1.36,$e[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ct,paint:w(me.trim),rough:.004})),i.head==="hat"){let N=(F,b)=>b<.4?.03*Math.sin(F*2+1):0;Tt([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:me.accent,squash:[.95,1.08],turn:[-.14,.05],wave:N,paint:(F,b)=>b>.5&&b<.66?[me.trim,.9]:[me.accent,b<.2?.55:.95]})}if(i.collar&&y&&t.net({cols:34,rows:7,open:!0,from:.3,to:Qt-.3,rough:8e-4,bind:N=>[[K.chest,.7],[K.neck,.3]],at:(N,F)=>{let b=Math.min(N,Qt-N),x=at(b,.42,.28),R=Math.sin(F*Math.PI*.5),H=Math.sin(F*Math.PI)*.034*r;return[Math.sin(N)*(.06+R*.044)*_*1.02,a+.026*r+H-F*F*(.032+.045*x)*r,Math.cos(N)*(.056+R*(.032+.036*x))*_+.004]},paint:(N,F)=>[i.piping?me.trim:me.coat,.85+.22*F]}),i.scarf){let N=t.count(12,5),F=(ee,ie,$,J,oe)=>t.net({cols:t.count(36,8),rows:N,rough:.0025,bind:ae=>[[K.neck,.45],[K.chest,.4],[K.head,.15]],at:(ae,P)=>{let se=P*Qt,ue=J*(1+.1*Math.sin(ae*5+oe)+.08*Math.sin(se*3+ae*4));return[Math.sin(ae)*(ie+Math.cos(se)*ue)*1.05,$+Math.sin(se)*ue*1.15+.012*r*Math.sin(ae*2+oe)-.012*r*Math.cos(ae),Math.cos(ae)*(ie+Math.cos(se)*ue)*1.02-.004]},paint:(ae,P)=>[me.accent,.84+.14*Math.cos(P*Qt)+.08*Math.sin(ae*5+oe+P*12)]});F(0,.084*r,a+.02*r,.04*r,0),F(1,.074*r,a+.07*r,.034*r,2.2);let[b,x,R]=s[K.tail],H=.4*r,k=.42;t.tube([[b-.01,x+.02,R-.02,.012*r,k],[b,x-.01,R+.004,.036*r,.62],[b+.006,x-H*.4,R+.03*r,.046*r,k],[b+.01,x-H*.8,R+.028*r,.05*r,k*.8],[b+.01,x-H*.99,R+.026*r,.05*r,k*.7],[b+.01,x-H,R+.026*r,.004*r,k]],{cols:12,rows:t.count(16,6),bind:ee=>{let ie=Re(x-.12*r,x-.24*r,ee[1]);return[[K.tail,1-ie],[K.tail2,ie]]},shape:(ee,ie)=>1+.07*Math.sin(ee*4+ie*3),paint:(ee,ie)=>y&&(ie>.74&&ie<.79||ie>.84&&ie<.89)?[me.paper,.98]:[me.accent,.86+.14*ie]})}if(i.shawl){let N=[],F=Ns([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[_e(a,o,.4),.262,.162,.185],[_e(a,o,.64),.272,.172,.19],[_e(a,o,.655),.262,.165,.18]].map(([b,...x])=>[b,...x.map(R=>R*_)]));if(t.net({cols:t.count(48,10),rows:t.count(24,7),flip:!0,rough:.0025,at:(b,x)=>{F(x,N);let[R,H]=[Math.sin(b),Math.cos(b)],k=Re(.3,1,x),ee=k*(.24*r*Math.max(0,-H)**5+.13*r*at(Math.atan2(R,H),.16,.34)-.05*r*Math.abs(R)),ie=1+k*.04*Math.sin(b*8+x*2)+.03*at(Math.atan2(R,H)+x*.3,.2,.2);return[R*N[1]*ie,N[0]-ee,H*(H>0?N[2]:N[3])*ie-.012-I*.02*(1-k*.6)]},bind:(b,x)=>{let R=Re(_e(o,a,.3),_e(o,a,.66),b[1]),H=Re(.35,.8,Math.abs(Math.sin(x)))*Re(a+.03,a-.07,b[1])*.9;return[[K.chest,R*(1-H)],[K.spine,(1-R)*(1-H)],[le(x)?K.armL:K.armR,H]]},paint:(b,x)=>{let R=y&&(x>.72&&x<.77||x>.81&&x<.9),H=Math.sin(b*24)>0;return R&&(x<.8||H)?[me.trim,.97]:[me.accent,.8+.2*Re(0,.5,x)+.05*Math.sin(b*8+x*2)]}}),y)for(let b=0;b<44;b++){let x=b/44*Qt,R=Math.cos(x);F(.97,N);let H=.24*r*Math.max(0,-R)**5+.13*r*at(Math.atan2(Math.sin(x),R),.16,.34)-.05*r*Math.abs(Math.sin(x)),k=[Math.sin(x)*N[1]*.985,N[0]-H,R*(R>0?N[2]:N[3])*.985-.014],ee=Re(.35,.8,Math.abs(Math.sin(x)))*.9;t.tube([[...k,.0055],[k[0]*1.01,k[1]-.022*r,k[2]*1.01,.005],[k[0]*1.015,k[1]-.045*r,k[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[K.spine,1-ee],[le(x)?K.armL:K.armR,ee]],paint:w(me.accent,.75)})}}if(i.garment==="cloak"){let N=[],F=Ns([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[v,.255,.165,.19],[_e(o,v,.1),.275,.185,.215],[_e(o,v,.07),.262,.175,.2]].map(([b,...x])=>[b,...x.map(R=>R*_)]));t.net({cols:t.count(40,9),rows:t.count(16,6),flip:!0,rough:.002,at:(b,x)=>{F(x,N);let R=1+.05*Re(.3,1,x)*Math.sin(b*7+1);return[Math.sin(b)*N[1]*R,N[0],Math.cos(b)*(Math.cos(b)>0?N[2]:N[3])*R-.008]},bind:(b,x)=>{let R=Re(_e(o,a,.3),_e(o,a,.7),b[1]),H=Math.sin(x)**2*Re(a,a-.12,b[1])*.45;return[[K.chest,R*(1-H)],[K.spine,(1-R)*(1-H)],[le(x)?K.armL:K.armR,H]]},paint:(b,x)=>[me.coat,1.06-.12*x+.05*Math.sin(b*7+1)]})}if(i.satchel){let N=(.19+i.flare*.5)*_,F=o-.03*r,b=R=>[[K.pelvis,.75],[K.skirtL,.25]],x=(R,H,k,ee,ie,$,J,oe,ae=.35)=>t.net({cols:t.count(20,8),rows:t.count(8,4),rough:.001,bind:b,at:(P,se)=>{let ue=se*Math.PI,[fe,ge]=[Math.sin(P),Math.cos(P)],be=Math.sin(ue)**ae,Be=pe=>Math.sign(pe)*Math.abs(pe)**.4;return[R+Be(fe)*ee*be,H-Be(Math.cos(ue))*ie,k+Be(ge)*$*be]},paint:w(J,oe)});x(N+.02*r,F-.03*r,.01,.036*r,.09*r,.12*r,me.wood,.88),x(N+.032*r,F+.012*r,.01,.034*r,.052*r,.127*r,me.wood,1.08),y&&t.ball([N+.068*r,F-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:b,paint:w(me.trim,2.2),rough:0});for(let[R,H,k]of[[1.25,-.75,1],[1.9,3.85,-1]]){let ee=Array.from({length:9},(ie,$)=>{let J=$/8,oe=_e(F+.05*r,a+.012*r,J),ae=z(_e(R,H,J),V(oe),1.05);return[ae[0]+(J<.15?.012:0),ae[1]+.008*J,ae[2]+k*.004,.0125*r,.35]});t.tube(ee,{cols:6,rows:t.count(20,8),rough:0,bind:ie=>Z(ie,0).filter(([$])=>![K.neck,K.skirtF,K.skirtF2].includes($)).concat([[K.chest,.01]]),paint:w(me.wood,.8)})}}if(i.roll){let N=f+.022*r,F=a-.155*r,b=R=>[N+.02*R,F+R*.1,R-.02],x=()=>[[K.chest,1]];t.tube([[...b(-.27),.03*r],[...b(-.26),.034*r],[...b(0),.0335*r],[...b(.33),.034*r],[...b(.34),.031*r]],{cols:18,rows:t.count(10,4),bind:x,rough:8e-4,paint:(R,H)=>[me.paper,.92+.08*Math.cos(R*1+1)]});for(let[R,H]of[[.34,-.05],[-.27,.05]])t.tube([[...b(R),.031*r],[...b(R+H*.1),.022*r],[...b(R+H),.012*r],[...b(R+H*1.1),.001]],{cols:14,rows:4,bind:x,rough:0,paint:(k,ee)=>[ee>.5?me.lining:me.paper,ee>.3?.55:.8]});if(y)for(let R of[-.12,.2])t.tube([[...b(R),.034*r],[...b(R+.004),.037*r],[...b(R+.012),.037*r],[...b(R+.016),.034*r]],{cols:16,rows:3,bind:x,rough:0,paint:w(me.trim,1.1)})}if(i.cup){let N=rt(K.tool),F=Ns([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),b=[];t.net({cols:t.count(20,8),rows:t.count(20,7),bind:N,rough:4e-4,at:(x,R)=>(F(R,b),[Math.sin(x)*b[1],b[0],Math.cos(x)*b[1]]),paint:(x,R)=>R>.86?[me.wood,.7]:R>.45&&R<.72?[me.accent,.95]:[me.paper,1]}),t.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:N,paint:w(me.paper),rough:0})}if(i.stick){let N=o*.93,F=rt(K.tool);t.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-N*.5,-.01,.0115],[0,-N+.02,0,.01],[0,-N,0,.007]],{cols:8,rows:t.count(24,8),bind:F,paint:(b,x)=>[x>.96?me.lining:me.wood,1-.1*Math.sin(x*40)],rough:.0014})}{let N=i.child?.8:1,F=rt(K.lamp),b=t.points.length/3,x=(R,H,k=16)=>{let ee=Ns(R),ie=[];t.net({cols:t.count(k,6),rows:t.count(R.length*2.4,R.length-1),bind:F,rough:4e-4,at:($,J)=>(ee(J,ie),[Math.sin($)*ie[1]*N,ie[0]*N,Math.cos($)*ie[1]*N]),paint:H})};if(y&&t.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(R=>R.map(H=>H*N)),{cols:6,rows:18,bind:F,paint:w(me.metal,.9),rough:0}),x([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(R,H)=>[me.metal,.75+.5*H]),x([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[me.glass,1]),x([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(R,H)=>[me.metal,.6+.4*H]),y)for(let R=0;R<4;R++){let H=R/4*Qt+.78;t.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([k,ee])=>[Math.sin(H)*ee*N,k*N,Math.cos(H)*ee*N,.0032*N]),{cols:5,rows:4,bind:F,paint:w(me.metal,.8),rough:0})}t.lampFrom=b}return{clay:t,J:n,stick:o*.93}}var Jo=new Ve("#ffb45c"),Hw=`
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
`,_x=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function Tx(i,{rim:e=2.6,wrap:t=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let c={uWrap:{value:t},uRim:{value:e},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Ve(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Jo.clone()},uLampAt:{value:new G},...a?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${Hw}`).replace("#include <lights_physical_pars_fragment>",_x(je.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",_x(je.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var qr;function Ax(){if(qr)return qr;let i=64,e=new Uint8Array(i*i*4);for(let t=0;t<i*i;t++){let n=Math.hypot(t%i-31.5,Math.floor(t/i)-31.5)/31.5,s=vt(1-n);e.set([255,255,255,255*vt(s**3.2*.75+s**14)],t*4)}return qr=new vi(e,i,i),qr.magFilter=qr.minFilter=cn,qr.needsUpdate=!0,qr}var ce=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,e)=>[i,e])),$o=Object.keys(ce).length,Vw=Array.from({length:$o},(i,e)=>e>=ce.Lx&&e<=ce.Rb||e>=ce.np&&e<=ce.nr?1:e>=ce.sp&&e<=ce.sr?.6:0),st=(i,e=1,t=0)=>Math.sin(i*e+t),os=(i,e)=>(st(i,.61,e)+st(i,.37,e*2.3)+st(i,.173,e*1.7))/2.2,Zn=(i,e,t,n,s,r=0,o=0,a=0)=>{let c=e>0?ce.Lx:ce.Rx;i[c]=t,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=o,i[c+5]=a},ur=(i,e,t,n,s,r=0,o=0)=>{let a=e>0?ce.fLx:ce.fRx;i[a]=t,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Of=(i,e,t,...n)=>{let s=t>0?ce.Lx:ce.Rx,r=1-e.busy(t);for(let o=0;o<6;o++)i[s+o]=_e(i[s+o],n[o]??0,r)};function bx(i,e,t){let{one:n}=e;n.roll&&Zn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Zn(i,-1,-.12,-.42+.012*st(t,.9),.55,-.15,.35,-.15),n.stick&&Zn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=e.lampK;if(s>.001){let r=n.lampHand>0?ce.Rx:ce.Lx,o=[.16+e.J.wide,-.82+e.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=_e(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?e.holdL:e.holdR;if(o<.001)continue;let a=r>0?ce.Lx:ce.Rx,c=e.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[a+l]=_e(i[a+l],c[l],o)}}var Hf={stand(i,e,t){let{one:n,luck:s}=e;i.fill(0);let r=vt(os(t*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[ce.hx]=.03*o,i[ce.hy]=-.012-.006*Math.abs(o),i[ce.pr]=.045*o,i[ce.py]=-.05*o,i[ce.sr]=-.06*o+.008*os(t,s+4),i[ce.sy]=.05*o+.03*os(t*.7,s+2),i[ce.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[ce.pp]=n.hunch*.1;let a=os(t*.8,s+9);i[ce.ny]=.42*Math.sign(a)*dr(Math.abs(a)*1.9-.25),i[ce.np]=.05+.05*os(t*.6,s+7)+n.hunch*.12,i[ce.nr]=.05*os(t*.5,s+5)-.02*o,i[ce.breath]=Math.sin(t*1.45+s);for(let c of[1,-1]){let l=vt(-o*c);Zn(i,c,.13+n.belly*.06+.012*st(t,.9,c+s),-.965,.07+.02*st(t,.7,c*2+s)+n.hunch*.12,0,.12,.05),ur(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}bx(i,e,t)},walk(i,e,t){let{one:n,J:s,phase:r}=e,o=n.gait;i.fill(0);let a=Math.max(.05,e.pace),c=vt(a/1.2,.35,1.6),l=e.stride/s.hip,h=.61,u=Math.cos(Qt*(r-.03)),f=Math.sin(Qt*(r-.06));i[ce.hx]=.026*o.sway*f,i[ce.hy]=-.004-.009*o.bounce*c*Math.cos(Qt*2*(r-.045)),i[ce.hz]=.008*Math.sin(Qt*2*r),i[ce.py]=-.13*l*.8*u,i[ce.pr]=.045*o.sway*f,i[ce.pp]=.03+n.hunch*.1,i[ce.sp]=.055*c+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(Qt*2*r),i[ce.sy]=.24*l*.8*Math.cos(Qt*(r-.06)),i[ce.sr]=-.05*o.sway*f,i[ce.np]=.06+n.hunch*.1-.02*Math.cos(Qt*2*r-.6),i[ce.ny]=.1*os(t*.7,e.luck),i[ce.nr]=.02*o.sway*f,i[ce.breath]=Math.sin(t*2.2);for(let d of[1,-1]){let g=((d>0?r:r+.5)%1+1)%1,[y,p,m]=[0,0,0];if(g<h)y=l*(h/2-g),m=-.42*(1-Re(0,.09,g))+.8*Re(.36,h+.03,g)**1.3;else{let M=(g-h)/(1-h),T=-l*(1-h)*.8,[S,v]=[-l*h/2,l*h/2];y=(2*M**3-3*M*M+1)*S+(M**3-2*M*M+M)*T+(-2*M**3+3*M*M)*v+(M**3-M*M)*T,p=.055*o.bounce**.5*Math.sin(Math.PI*M)**1.2*(.6+.4*c),m=_e(.8,-.42,Re(0,.85,M))}ur(i,d,-.018+.02*(o.sway-1),p,y+.015,m,.1);let _=-.52*o.swing*c**.6*Math.cos(Qt*((d>0?r:r+.5)-.045))+.06,w=.965-.12*vt(_+.1)*c;Zn(i,d,.12+n.belly*.07-.1*vt(_),-Math.cos(_)*w,Math.sin(_)*w+n.hunch*.1,0,.15,-.05-.2*_)}if(bx(i,e,t),n.stick){let d=Math.cos(Qt*(r-.05));Zn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(Qt*(r-.05))),.48+.16*d,.1,.4,-.3)}else e.lampK>0&&(i[n.lampHand>0?ce.Rz:ce.Lz]+=.05*e.lampK*Math.cos(Qt*r)*n.lampHand)},sit(i,e,t){let{J:n,one:s}=e,r=e.seat/n.hip,o=n.shin/n.hip;i[ce.hx]*=.2,i[ce.hy]=r+.09-1+.03,i[ce.pr]*=.2,i[ce.pp]=-.06,i[ce.sp]=.1+s.hunch*.4+.02*os(t*.6,e.luck),i[ce.py]=0;let a=vt(o+.085-r-.03,0,.6),c=Math.max(0,r-o-.1);for(let l of[1,-1])ur(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*l,c?.25+.12*st(t,1.6,l):0,.12);for(let l of[1,-1])Of(i,e,l,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Zn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,e,t){let n=e.giving;i[ce.hz]+=.04,i[ce.sp]+=.13-e.one.hunch*.26,i[ce.sy]+=-n*.24,i[ce.np]=.08,i[ce.ny]=n*.05,ur(i,n,.02,0,.12,0,.1),ur(i,-n,.02,0,-.13,.12,.3),Zn(i,n,-.12,-.2+.012*st(t,1.2),.94,.1,1.2,-.25)},lift(i,e,t){let n=e.raises;i[ce.sp]-=.06,i[ce.sr]+=n*.05,i[ce.np]=-.24,i[ce.ny]=n*.22,i[ce.hy]+=.006,Zn(i,n,.48+.02*st(t,.8),.42+.02*st(t,1.3),.66,.1,.4,.3)},look(i,e,t){i[ce.sp]-=.07,i[ce.np]=-.42+.03*os(t,e.luck),i[ce.ny]=.22*os(t*.5,e.luck+1),i[ce.breath]*=1.3},sing(i,e,t){let n=(t*.125+e.luck*.1)%1,s=Re(0,.16,n)*(1-Re(.62,.98,n));i[ce.sp]=e.one.hunch*.3-.02-.08*s,i[ce.hx]=.03*st(t,.785),i[ce.pr]=.04*st(t,.785),i[ce.sr]=-.07*st(t,.785,-.3),i[ce.np]=.02-.3*s,i[ce.ny]=.16*st(t,.39),i[ce.nr]=.07*st(t,.785,.6),i[ce.breath]=2.2*s-.6;for(let r of[1,-1])Of(i,e,r,_e(0,.52,s),_e(-.55,-.26,s),_e(.42,.62,s)+.04*st(t,1.1,r),.35,_e(.6,1.4,s),-.2)},write(i,e,t){i[ce.sp]+=.12,i[ce.np]=.42,i[ce.ny]=-.08,Zn(i,1,-.26,-.46,.5,.2,1.2,0);let n=t*.42%1,s=Re(.86,1,n);Zn(i,-1,_e(-.12,-.42,vt(n/.86)*(1-s))+.012*st(t,17),-.4+.012*st(t,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,e,t){i[ce.sp]-=.05;for(let n of[1,-1])Zn(i,n,-.1,-.5+.008*st(t,1.3),.52,.12,1.25,-.1)},wave(i,e,t){let n=e.waves,s=st(t,7.2);i[ce.sr]+=n*.07,i[ce.np]=-.08,i[ce.nr]=-n*.09,Zn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,e){i[ce.pp]=.42,i[ce.sp]=.62,i[ce.np]=.75,i[ce.ny]=0,i[ce.sy]=0,i[ce.hz]=-.1,i[ce.hy]-=.015,i[ce.hx]=0,i[ce.pr]=0;for(let t of[1,-1])ur(i,t,0,0,0,0,.12),Of(i,e,t,t<0?-.36:.04,t<0?-.42:-.86,t<0?.36:.2,.3,.4,-.2)},sleep(i,e,t){let n=Math.sin(t*1.05);i.fill(0),i[ce.tip]=1,i[ce.sp]=.3+.012*n,i[ce.np]=.38,i[ce.nr]=-.2,i[ce.breath]=n*1.8,ur(i,1,.02,0,.12,.5,0),ur(i,-1,.02,0,0,.5,0),Zn(i,1,-.12,.1,.86,.1,.9,0),Zn(i,-1,-.3,-.36,.5,.2,.5,0)}},Rx=i=>Array.from({length:i},()=>new G),[Jt,mt,Bn,Xr,uc,Bf,Mx]=Rx(7),[Us,ei,dc]=[new $t,new $t,new $t],Gw=new Je,Ww=new Nn,Yn=(i,e,t,n,s="YXZ")=>i.setFromEuler(Ww.set(e,t,n,s));function Ds(i,e,t){return uc.copy(e).negate().normalize(),Bf.copy(t).addScaledVector(uc,-t.dot(uc)).normalize(),Mx.crossVectors(uc,Bf),i.setFromRotationMatrix(Gw.makeBasis(Mx,uc,Bf))}var Vf=class{constructor(e,t){this.one=e,this.J=t,this.luck=fc(e.seed+77)()*40,this.group=new Zt,this.bones=t.at.map((s,r)=>{let o=new Ro;return o.name=Object.keys(K)[r],o.position.set(...s),this.group.add(o),o}),this.rest=t.at.map(s=>new G(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[K.armL,K.foreL,K.handL,1],[K.armR,K.foreR,K.handR,-1],[K.legL,K.shinL,K.footL,1],[K.legR,K.shinR,K.footR,-1]].map(([s,r,o,a],c)=>{let[l,h]=[n(s,r),n(r,o)],u=new G(0,0,1);return{a:s,b:r,c:o,side:a,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:Ds(new $t,l,u).invert(),lq:Ds(new $t,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=e.stick||e.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array($o),this.one1=new Float32Array($o),this.still=new Float32Array($o),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(e){let{one:t}=this;return e<0&&(t.cup||t.stick)||e>0&&t.roll?1:Math.max(t.lampHand===-e?dr(this.lampK):0,dr(e>0?this.holdL:this.holdR))}strideAt(e){return this.J.hip*this.one.gait.step*1.24*vt(e/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(e){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:t,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+e*this.pace/this.stride)%1,Hf.stand(s,this,r),t.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=vt(a.w+(e/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-e*14));let c=dr(a.w)*a.k;if(c<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<$o;h++)t[h]=_e(t[h],s[h],dr(a.w));continue}let l=o===this.above;n.set(l?t:s),Hf[a.name](n,this,r);for(let h=0;h<$o;h++)t[h]=_e(t[h],n[h],c*(l?Vw[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(c=>c.w>=1);a>0&&o.splice(0,a)}}}solve(e){let{J:t,bones:n,now:s,rest:r,one:o}=this,a=t.hip,c=(p,m,_)=>{n[p].position.copy(m),n[p].quaternion.copy(_)},l=(p,m)=>Jt.copy(r[p]).sub(r[m]).applyQuaternion(n[m].quaternion).add(n[m].position),h=s[ce.tip],u=this.tipQ??=new $t;if(Yn(u,0,0,h*-Math.PI*.5),Yn(Us,s[ce.pp],s[ce.py],s[ce.pr]).premultiply(u),mt.set(s[ce.hx]*a,r[K.pelvis].y+s[ce.hy]*a,s[ce.hz]*a),h<.01){let p=1/0;for(let m of[this.limbs[2],this.limbs[3]]){this.ankle(m,Bn);let[_,w]=[Bn.x-(mt.x+r[m.a].x),Bn.z-mt.z],M=Bn.y+Math.sqrt(Math.max(.01,((m.u+m.l)*.994)**2-_*_-w*w));p=p===1/0?M:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-M/.008))}mt.y=Math.min(mt.y,p+r[K.pelvis].y-r[K.legL].y)}mt.y=_e(mt.y,.15*t.k*o.wide+.02,h),mt.x-=h*.3*t.k,c(K.pelvis,mt,Us);let f=s[ce.breath];Yn(ei,s[ce.sp]*.45,s[ce.sy]*.4,s[ce.sr]*.5),n[K.spine].quaternion.copy(Us).multiply(ei),n[K.spine].position.copy(l(K.spine,K.pelvis)),Yn(ei,s[ce.sp]*.55-f*.011,s[ce.sy]*.6,s[ce.sr]*.5),n[K.chest].quaternion.copy(n[K.spine].quaternion).multiply(ei),n[K.chest].position.copy(l(K.chest,K.spine)),n[K.chest].scale.set(1+f*.006,1,1+f*.012);let d=s[ce.py]+s[ce.sy],[g,y]=[s[ce.np],s[ce.ny]];this.eye.w>.001&&(y=_e(y,vt(this.eye.yaw-d,-1.25,1.25),this.eye.w),g=_e(g,vt(this.eye.pitch,-.85,.8),this.eye.w)),Yn(ei,g,d+y,s[ce.nr]+s[ce.sr]*.3).premultiply(u),dc.copy(n[K.chest].quaternion).slerp(ei,.5),c(K.neck,l(K.neck,K.chest),dc),c(K.head,l(K.head,K.neck),ei),Yn(this.yawQ??=new $t,0,d,0).premultiply(u);for(let p of this.limbs){let{side:m}=p;if(p.isArm){let _=m>0?ce.Lx:ce.Rx;mt.set(s[_]*m,s[_+1],s[_+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let w=Re(-.4,.8,s[_+1]);l(p.a,K.chest),Jt.y+=w*.035*t.k+f*.0022,Jt.addScaledVector(Bn.set(m,0,0).applyQuaternion(n[K.chest].quaternion),-w*.022*t.k);let M=m>0?this.goalL:this.goalR;M&&M.w>.001&&mt.lerp(Bn.copy(M.at).sub(Jt),M.w),Bn.set(-m*.42-m*s[_+3],.3+1.4*vt(s[_+1]),.9).applyQuaternion(this.yawQ),this.bend(p,Jt,mt,Bn),ei.copy(n[p.b].quaternion),n[p.c].quaternion.copy(ei).multiply(Yn(dc,-s[_+5],-m*s[_+4],0))}else{let _=m>0?ce.fLx:ce.fRx;this.ankle(p,mt),Yn(ei,s[_+3],s[_+4]*m,0),l(p.a,K.pelvis),h>0&&(Xr.set(r[p.c].x+.01*m,-a*(m<0?.56:.66),a*(.14+s[_+2])).applyQuaternion(u).add(Jt),m<0&&(Xr.y=Math.max(Xr.y,.05)),mt.lerp(Xr,h),ei.slerp(Yn(dc,.5,0,0).premultiply(u),h)),mt.sub(Jt),Bn.set(m*(.12+s[_+4]*.6),.25,1).applyQuaternion(Yn(dc,0,s[ce.py]*.5,0)).normalize(),h>0&&Bn.lerp(Xr.set(0,.3,1).applyQuaternion(u),h),this.bend(p,Jt,mt,Bn),n[p.c].quaternion.copy(ei)}}this.cloth(e)}ankle({side:e,c:t},n){let{now:s,J:r,rest:o}=this,a=e>0?ce.fLx:ce.fRx,c=s[a+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:f}=o[t],[d,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[a]*r.hip*e,s[a+1]*r.hip+u*g+l*d,s[a+2]*r.hip+f+l-l*g+u*d)}bend(e,t,n,s){let{bones:r}=this,{u:o,l:a}=e,c=vt(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),l=Xr.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(o*o-a*a+c*c)/(2*c),f=Math.sqrt(Math.max(0,o*o-u*u))*(e.isArm?-1:1);r[e.a].position.copy(t);let d=r[e.b].position.copy(t).addScaledVector(l,u).addScaledVector(h,f),g=r[e.c].position.copy(t).addScaledVector(l,c),y=new G().subVectors(d,t),p=new G().subVectors(g,d);Ds(r[e.a].quaternion,y,h).multiply(e.uq),Ds(r[e.b].quaternion,p,h).multiply(e.lq)}cloth(e){let{bones:t,skirt:n,rest:s,J:r,one:o}=this,a=(I,L)=>(Jt.copy(t[L].position).sub(t[I].position).applyQuaternion(Us.copy(this.tipQ).invert()),Math.atan2(Jt.z,-Jt.y)),[c,l,h,u]=[a(K.legL,K.shinL),a(K.legR,K.shinR),a(K.shinL,K.footL),a(K.shinR,K.footR)],f=(I,L,U=130,B=15)=>{let C=`v${I}`;if(!(e>0)||e>.2){n[I]=L,n[C]=0;return}let D=Math.ceil(e/.012);for(let O=0;O<D;O++)n[C]+=((L-n[I])*U-n[C]*B)*(e/D),n[I]+=n[C]*(e/D)},d=Math.max(c,l),g=Re(.8,1.3,d);f("f",Math.max(0,d)*_e(.9,.98,g)),f("f2",_e(vt(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let y=Math.min(c,l);f("b",_e(Math.min(0,y)*.85,.2,g)),f("b2",_e(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let p=.012*st(this.time,1.7,this.luck),m=(I,L,U,B=0)=>{let C=I===K.skirtF2||I===K.skirtB2?Jt.copy(s[I]).sub(s[L]).applyQuaternion(t[L].quaternion).add(t[L].position):Jt.copy(s[I]).sub(s[K.pelvis]).applyQuaternion(t[K.pelvis].quaternion).add(t[K.pelvis].position);t[I].position.copy(C),Yn(t[I].quaternion,-U,this.now[ce.py]*.7,B).premultiply(this.tipQ)};m(K.skirtF,K.pelvis,n.f+p),m(K.skirtB,K.pelvis,n.b-p);let _=(c+l)/2;m(K.skirtL,K.pelvis,_e(c*.42+_*.1,d*.9,g),this.now[ce.pr]*.5+g*.05),m(K.skirtR,K.pelvis,_e(l*.42+_*.1,d*.9,g),this.now[ce.pr]*.5-g*.05),m(K.skirtF2,K.skirtF,n.f2+p*2),m(K.skirtB2,K.skirtB,n.b2-p*2);let w=this.group.matrixWorld,M=qw.copy(w).invert(),T=(I,L,U,B,C)=>{let D=mt.copy(L).applyMatrix4(w),O=this.swing[I];(!O||!(e>0)||e>.2||O.at.distanceTo(D)>U*4+.5)&&(O=this.swing[I]={at:D.clone().setY(D.y-U),v:new G});let Y=Math.max(1,Math.ceil(e/.01)),W=e/Y;for(let z=0;z<Y&&W>0;z++)O.v.y-=9.8*W,O.v.x+=C*st(this.time,1.3,this.luck)*W,O.v.z+=C*st(this.time,.9,this.luck+1)*W,O.v.multiplyScalar(Math.exp(-B*W)),Bn.copy(O.at).addScaledVector(O.v,W).sub(D).setLength(U).add(D),O.v.subVectors(Bn,O.at).divideScalar(W),O.at.copy(Bn);return Xr.copy(O.at).applyMatrix4(M).sub(L)},S=(I,L)=>{let U=I>0?K.handL:K.handR;return L.set(-I*.014,-.075*r.k,.018).applyQuaternion(t[U].quaternion).add(t[U].position)};this.palm=S;let v=S(-o.lampHand,t[K.lamp].position),E=T("lamp",v,.34,3.4,.1);if(Yn(Us,0,this.now[ce.py]+this.now[ce.sy],0),Bn.set(0,0,1).applyQuaternion(Us),Ds(t[K.lamp].quaternion,E,Bn),o.scarf){let I=t[K.tail];I.position.copy(Jt.copy(s[K.tail]).sub(s[K.chest]).applyQuaternion(t[K.chest].quaternion).add(t[K.chest].position));let L=new G(0,0,1).applyQuaternion(t[K.chest].quaternion),U=(W,z)=>{let V=W.dot(L);return V<z&&W.addScaledVector(L,z-V),W},B=s[K.tail].distanceTo(s[K.tail2]),C=U(T("tail",I.position,B,3,.7).clone(),.03*r.k+o.belly*.03),D=s[K.tail2].clone().sub(s[K.tail]);Ds(I.quaternion,C,L).multiply(Ds(ei,D,wx).invert());let O=t[K.tail2];O.position.copy(Jt.copy(D).applyQuaternion(I.quaternion).add(I.position));let Y=U(T("tail2",O.position,B,3,1.2).clone(),-.01);Ds(O.quaternion,Y,L).multiply(Ds(ei,D.setX(0).setZ(0),wx).invert())}if(o.cup||o.stick){let I=t[K.tool];S(-1,I.position);let L=[...this.layers,...this.above].reduce((U,B)=>["write","carry","sleep"].includes(B.name)?Math.max(U,dr(B.w)*B.k):U,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-Re(.2,.6,L))),o.cup)I.position.add(Jt.set(.03,.03,.02).applyQuaternion(this.yawQ)),Yn(I.quaternion,0,this.now[ce.py]+this.now[ce.sy]-2.2,0);else{let U=r.hip*.93,B=this.layers.find(O=>O.name==="walk")?.w??0,C=Math.sin(Qt*(this.phase-.1))*.17*dr(B)+.05;Yn(I.quaternion,C,this.now[ce.py]*.5,.05);let D=I.position.y-Math.cos(C)*U;(D<0||B<.5)&&(I.position.y-=D)}}}update(e){this.time+=e,this.blend(e),this.solve(e)}},qw=new Je,wx=new G(0,0,1);function Gf(i={}){if(i.who==="plumb")return Xw(i);let{detail:e=1,pointLight:t=!1}=i,n=Bw(i),{clay:s,J:r}=kw(n,e),o=new Vf(n,r),{group:a,bones:c}=o;a.name=i.who??"somebody";let l=s.slots.length,h=new Ft,u=new Float32Array(l*3),f=new Float32Array(l*2),d=Ex.map(z=>new Ve(n.colors[z]));for(let z=0;z<l;z++){let V=d[s.slots[z]],Z=s.shades[z];u.set([V.r*Z,V.g*Z,V.b*Z],z*3),f.set([s.slots[z]===me.glass?1:0,s.warms[z]],z*2)}h.setAttribute("position",new Ye(s.points,3)),h.setAttribute("normal",new Ye(s.normals,3)),h.setAttribute("color",new gn(u,3)),h.setAttribute("wear",new gn(f,2)),h.setAttribute("skinIndex",new pa(s.bones,4)),h.setAttribute("skinWeight",new Ye(s.weights,4));let g=s.index.findIndex(z=>z>=s.lampFrom);h.setIndex(s.index);let y=i.material??Tx(new si({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new va(h,y);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let m=c.map(z=>new Je().makeTranslation(z.position.clone().negate()));m[K.lamp].identity(),m[K.tool].identity(),a.add(p),p.bind(new ya(c,m),new Je);let _=new Eo(new wr({map:Ax(),color:Jo,blending:_i,depthWrite:!1,transparent:!0,opacity:0}));_.scale.setScalar(.62),_.visible=!1,c[K.lamp].add(_),_.position.y=-.17;let w=t?new Lo(Jo,0,9,1.7):void 0;w&&(y.userData.dress&&(y.userData.dress.lampSelf.value=.3),c[K.lamp].add(w),w.position.y=-.17);let M={left:new Zt,right:new Zt,both:new Zt};a.add(M.left,M.right,M.both);let T={},S=!1,v=0,E,I,L,U,B=new G(1/0),C=0,D=fc(n.seed)()*90,O=(z,V)=>z.head?z.head(V):z.userData?.person?z.userData.person.head(V):z.isObject3D?z.getWorldPosition(V):V.copy(z),Y={get light(){return v},set light(z){v=z,z>0&&(S=!0)},get visible(){return S},set visible(z){S=z,z||(v=0)},color:y.userData.dress?.lampColor.value??Jo.clone(),pointLight:w,position:(z=new G)=>c[K.lamp].localToWorld(z.set(0,-.17,0))},W={who:i.who,group:a,mesh:p,material:y,lantern:Y,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(z,V=1,{seconds:Z=.55,seat:le}={}){if(!Hf[z])throw new Error(`No pose is called ${z}`);le!==void 0&&(o.seat=le);let de=o.layers.at(-1);return de.name===z?de.goal=V:(z==="walk"&&(o.phase=.86),o.layers.push({name:z,w:0,k:V,goal:V,seconds:Z})),W},over(z,V=1,{seconds:Z=.5}={}){for(let de of o.above)de.leaves=de.name!==z;if(!z)return W;let le=o.above.find(de=>de.name===z);return le?Object.assign(le,{goal:V,seconds:Z}):o.above.push({name:z,w:0,k:V,goal:V,seconds:Z}),W},lookAt(z){return I=z??void 0,W},reachFor(z){return L=z??void 0,W},go(z,V,Z=1.1*Math.sqrt(r.hip/.86)){return U?.done(!1),new Promise(le=>{U={x:z,z:V,speed:Z,v:0,done:le},W.pose("walk")})},hold(z,V="right"){let Z=T[V];return Z&&M[V].remove(Z),T[V]=z??void 0,z&&M[V].add(z),Z},hand(z,V=new G){return a.localToWorld(o.palm(z==="left"?1:-1,V))},head(z=new G){return c[K.head].localToWorld(z.set(0,r.skull*.75,0))},update(z){if(U){let[Q,he]=[U.x-a.position.x,U.z-a.position.z],xe=Math.hypot(Q,he);U.v+=vt(Math.min(U.speed,.25+xe*1.6)-U.v,-z*2.4,z*2.4);let Ae=Math.min(xe,U.v*z);if(xe>.02){let Pe=(Math.atan2(Q,he)-a.rotation.y+Math.PI*3)%Qt-Math.PI;a.rotation.y+=Pe*(1-Math.exp(-z*6)),a.position.x+=Q/xe*Ae,a.position.z+=he/xe*Ae}else{let{done:ve}=U;U=void 0,W.pose("stand",1,{seconds:.45}),ve(!0)}}a.updateMatrixWorld();let V=Jt.setFromMatrixPosition(a.matrixWorld);if(z>0&&B.x!==1/0){let Q=Math.hypot(V.x-B.x,V.z-B.z)/z/a.scale.x;C=Q<12?_e(C,Q,1-Math.exp(-z*9)):C}B.copy(V),o.pace=W.speed??(C>.04?C:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((S?1:0)-o.lampK)*(1-Math.exp(-z*7));for(let[Q,he]of[["holdL",T.left||T.both],["holdR",T.right||T.both],["holdBoth",T.both]])o[Q]+=((he?1:0)-o[Q])*(1-Math.exp(-z*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-z*5)),I){O(I,mt),a.worldToLocal(mt).sub(c[K.head].position),mt.y-=r.skull;let Q=1-Math.exp(-z*7);o.eye.yaw+=(Math.atan2(mt.x,mt.z)-o.eye.yaw)*Q,o.eye.pitch+=(-Math.atan2(mt.y,Math.hypot(mt.x,mt.z))-o.eye.pitch)*Q}let Z=[...o.layers,...o.above].find(Q=>["reach","lift","wave"].includes(Q.name)&&!Q.leaves),le=!Z||Z.name==="reach"?o.giving:Z.name==="lift"?o.raises:o.waves;for(let[Q,he]of[["goalL",1],["goalR",-1]]){let xe=o[Q]??={at:new G,w:0};xe.w+=((L&&Z&&he===le?Z.w*Z.k:0)-xe.w)*(1-Math.exp(-z*9)),L&&he===le&&(O(L,mt),a.worldToLocal(mt),mt.y+=.05,xe.w<.05?xe.at.copy(mt):xe.at.lerp(mt,1-Math.exp(-z*12)))}o.update(z),M.left.position.copy(o.palm(1,Jt)),M.right.position.copy(o.palm(-1,Jt)),M.both.position.copy(M.left.position).add(M.right.position).multiplyScalar(.5),Yn(Us,0,o.now[ce.py]+o.now[ce.sy],0);for(let Q of Object.values(M))Q.quaternion.copy(Us);E!==S&&(E=S,h.setDrawRange(0,S?1/0:g));let de=o.time*1+D,Ue=v*(1+.035*Math.sin(de*11.3)*Math.sin(de*7.1)+.03*Math.sin(de*3.7));y.userData.dress&&(y.userData.dress.lampLight.value=Ue,c[K.lamp].updateWorldMatrix(!1,!1),Y.position(y.userData.dress.lampAt.value)),_.visible=Ue>.004,_.material.opacity=Math.min(1,Ue)*.6,w&&(w.intensity=Ue*1.5)},dispose(){h.dispose(),i.material||y.dispose(),_.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function Xw({height:i=.34,seed:e=3,pointLight:t=!1}={}){let n=new Zt;n.name="plumb";let s=new Zt;n.add(s);let r=i/.34,o=(D,O,Y)=>{let W=Ns(D);return new wa(Array.from({length:Y+1},(z,V)=>{let[Z,le]=W(V/Y);return new Le(Math.max(0,le)*r,Z*r)}),O)},a=new si({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};a.onBeforeCompile=D=>{D.uniforms.uFire=c,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=Tx(new si({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new Ke(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new Ke(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new Ke(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new Ke(new Er(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let D of s.children)D.castShadow=!0;let u=new Eo(new wr({map:Ax(),color:Jo,blending:_i,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let f=new Ke(new Sr(.0011*r,.0017*r,.34*r,5,8,!0),new Ao({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:_i,vertexColors:!0})),d=f.geometry.attributes.position;f.geometry.setAttribute("color",new Ye(Array.from({length:d.count},(D,O)=>{let Y=vt(.5-d.getY(O)/(.34*r))**1.6;return[Y,Y,Y]}).flat(),3)),f.position.y=.318*r,s.add(f);let g=t?new Lo(Jo,2,8,1.7):void 0;g&&s.add(g);let y=1,[p,m]=["stand",1],_,w,M=e*3.7,T,S=new G(1/0),[v,E,I,L]=Rx(4),U=new Zt;s.add(U);let B=1.25,C={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return y},set light(D){y=D},visible:!0,pointLight:g,position:(D=new G)=>s.getWorldPosition(D)},speed:void 0,pose(D,O=1){return p=D,m=O,C},over(D,O=1){return D&&C.pose(D,O),C},lookAt(D){return _=D??void 0,C},reachFor(D){return w=D??void 0,C},go(D,O,Y=1.2){return new Promise(W=>{T={x:D,z:O,v:Y,done:W}})},hold(D){let O=U.children[0];return U.clear(),D&&U.add(D),O},hand:(D,O=new G)=>s.localToWorld(O.set(0,-.2*r,0)),head:(D=new G)=>s.getWorldPosition(D),update(D){M+=D;let O=M;if(T){let[le,de]=[T.x-n.position.x,T.z-n.position.z],Ue=Math.hypot(le,de),Q=Math.min(Ue,Math.min(T.v,Ue*2+.05)*D);if(Ue>.01)n.position.x+=le/Ue*Q,n.position.z+=de/Ue*Q;else{let{done:he}=T;T=void 0,he(!0)}}n.updateMatrixWorld(),Jt.setFromMatrixPosition(n.matrixWorld),D>0&&S.x!==1/0&&v.lerp(mt.subVectors(Jt,S).divideScalar(D).clampLength(0,6),1-Math.exp(-D*6)),S.copy(Jt),I.set(.05*st(O,.7),B+.05*st(O,1.3)+.02*st(O,2.9),.05*st(O,.9,1));let[Y,W,z]=[.05*st(O,1.1),.05*st(O,.8,2),1];(p==="sleep"||p==="sit")&&(I.y=_e(B,p==="sleep"?.3:.75,m)+.02*st(O,.8),z=p==="sleep"?.35+.08*st(O,.9):1),p==="bow"&&(Y=.75*m),p==="wave"&&(W=.45*m*st(O,7)),p==="look"&&(Y=-.35*m),p==="lift"&&(I.y+=.5*m),p==="reach"&&(I.z+=.35*m),p==="sing"&&(I.y+=.08*st(O,1.57),z=1+.25*st(O,1.57)),p==="write"&&(I.x+=m*(.16*st(O,.8)+.02*st(O,9)),I.z+=.2+.03*st(O,7.3),I.y-=.12,W=.12*st(O,9)),w&&I.lerp(n.worldToLocal(Sx(w,L)).setY(L.y+.2*r),m),_&&(n.worldToLocal(Sx(_,L)).sub(I).normalize(),Y+=.22*L.z,W-=.22*L.x),mt.copy(v).applyQuaternion(n.getWorldQuaternion(Us).invert()),Y+=vt(mt.z*.2,-.6,.6),W-=vt(mt.x*.2,-.6,.6);let V=D>0?1-Math.exp(-D*5):1;s.position.lerp(I,V),E.x+=(Y-E.x)*(D>0?1-Math.exp(-D*7):1),E.z+=(W-E.z)*(D>0?1-Math.exp(-D*7):1),s.rotation.set(E.x,O*.25,E.z);let Z=y*z*(1+.03*st(O,9));c.value=Z,u.material.opacity=vt(Z)*.55,f.material.opacity=.7*vt(Z),g&&(g.intensity=2.2*Z)},dispose(){s.traverse(D=>{D.geometry?.dispose(),D.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=C,C.update(0),C}var Sx=(i,e)=>i.head?i.head(e):i.userData?.person?i.userData.person.head(e):i.isObject3D?i.getWorldPosition(e):e.copy(i);var zf=4;var dA=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(zf-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(zf*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${zf.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var pc=matchMedia("(pointer: coarse)").matches,mc=new Ii,Zf=22,pi=new sn(Zf,1,.5,200),Qe=Gf({who:"nora",detail:pc?1:1.4,pointLight:!0}),He=Gf({who:"elif",detail:pc?1:1.4,pointLight:!0}),bn={nora:{off:0,turn:1.05,x:0},elif:{off:6,turn:-1.05,x:0}},An={close:0,warm:0,dim:0,shown:1,front:1},Cx=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function iu(i,e,t){let[n,s,r]=[Math.floor(i),Math.floor(e),Math.floor(t)],[o,a,c]=[i-n,e-s,t-r].map(h=>h*h*(3-2*h)),l=(h,u)=>dt(Cx(n,s+h,r+u),Cx(n+1,s+h,r+u),o);return dt(dt(l(0,0),l(1,0),a),dt(l(0,1),l(1,1),a),c)-.5}var su=(i,e,t)=>iu(i,e,t)+iu(i*2.1,e*2.1,t*2.1)*.5+iu(i*4.3,e*4.3,t*4.3)*.25,Yf=17,Px=(i,e,t)=>su(i*.8,t*5,e*.8)*.16*xn((Math.abs(e)-.35)/.8)-.35*(1-xn(i/.5))**2;function Yw(i){let e=new qs(Yf,13,6,pc?90:150,pc?60:100,26),t=e.attributes.position;for(let n=0;n<t.count;n++){let[s,r,o]=[t.getX(n)+Yf/2,t.getY(n)-6.5,t.getZ(n)-1.6],a=-r,c=xn(a/.5),l=a*1.15+su(o*.3,s*.22,i)*1.7,h=xn((l-Math.floor(l))/.4)-.5,u=(su(s*.45+i*9,r*.5,o*.45)*.75+su(s*1.7,r*1.5,o*1.7+i)*.22+h*.24)*c,f=1-xn(s/5);s+=(.05*a**1.25+u)*f,o>.6&&(o+=u*.8-.06*a),r+=Px(s,o,i)*(1-c),t.setXYZ(n,s*i,r,o)}if(i<0)for(let n=0;n<e.index.count;n+=3){let[s,r]=[e.index.getX(n),e.index.getX(n+1)];e.index.setX(n,r),e.index.setX(n+1,s)}return e.computeVertexNormals(),e}var ru=new Ft;ru.setAttribute("position",new Ye([-.5,0,0,.5,0,0,-.3,.6,.06,.3,.6,.06,0,1,.24],3));ru.setAttribute("normal",new Ye(Array.from({length:5},()=>[0,.8,.5]).flat(),3));ru.setIndex([0,1,2,2,1,3,2,3,4]);var Zw=new si({color:3423264,roughness:.8,side:Pt}),Ix=[-1,1].map(i=>{let e=new Zt;e.add(new Ke(Yw(i),Yd));let t=pc?900:2200,n=new Gs(ru,Zw,t),s=new Kt,r=41+i,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<t;a++){let c=.15+o()**1.4*(Yf-1),l=o()<.7?-.55-o()*2.6:.5+o()*.8,h=xn(iu(c*1.3,l*1.3,i)*2+.55);s.position.set(c*i,Px(c,l,i)-.02,l),s.rotation.set(0,o()*6.28,0);let u=(.05+o()**2*.24)*(.25+h);s.scale.set(.012+o()*.012,u,u),s.updateMatrix(),n.setMatrixAt(a,s.matrix)}return n.frustumCulled=!1,e.add(n),mc.add(e),e}),$f=new $s(new Ve(1,.6,.26),0);$f.position.set(0,1.1,-6);var Jf=new $s(new Ve(1,.86,.72),1);Jf.position.set(.5,3.4,7);var $w=new Ar(new Ve(.42,.5,.8),new Ve(.2,.13,.1),.6);mc.add($f,Jf,$w,Qe.group,He.group);var Wf=new si({color:16758344,emissive:16747038,emissiveIntensity:.34,metalness:.3,roughness:.34}),Jw=new Sr(.11,.11,.03,36).rotateX(Math.PI/2),Lx=new Er(.098,.014,8,36),gc=Array.from({length:8},(i,e)=>{let t=new Zt;return t.add(new Ke(Jw,Wf),new Ke(Lx,Wf).translateZ(.014),new Ke(Lx,Wf).translateZ(-.014)),t.rotation.y=e,t.visible=!1,mc.add(t),t}),$n=(()=>{let i=Object.assign(document.createElement("canvas"),{width:512,height:660}),e=i.getContext("2d");e.fillStyle="#f3ead4",e.fillRect(0,0,512,660),Object.assign(e,{strokeStyle:"#33405e",lineWidth:5,lineCap:"round",lineJoin:"round"});let t=23,n=()=>(t=t*16807%2147483647)/2147483647;e.beginPath();for(let o=0;o<=40;o++)e.lineTo(60+o*9.8,190-Math.sin(o/40*Math.PI)*96);e.moveTo(50,92),e.lineTo(462,92);for(let o=1;o<8;o++)e.moveTo(60+o*49,92),e.lineTo(60+o*49,190-Math.sin(o/8*Math.PI)*96);e.stroke(),e.lineWidth=4;for(let o=0;o<8;o++){let a=58,c=262+o*42;for(e.beginPath();a<250+n()*190;){let[l,h]=[n(),n()];e.moveTo(a,c-18*l),e.bezierCurveTo(a+14,c-26,a+12*h,c+4,a+14,c-12*h),e.lineTo(a+6,c),a+=21+(n()<.2?18:0)}e.stroke()}Object.assign(e,{strokeStyle:"#c04a2c",lineWidth:11}),e.beginPath(),e.moveTo(372,592),e.lineTo(400,622),e.lineTo(462,548),e.stroke();let s=new vs(i);s.anisotropy=8,s.colorSpace=Vn;let r=new Ke(new ii(.58,.75),new si({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.32,roughness:.9,side:Pt}));return r.visible=!1,mc.add(r),r})(),Fs={W:1280,H:800};function Kw(){let{W:i,H:e}=Fs,t=i<e*.95,n=e<520;return{wide:t?{tall:10.6,ground:.675,side:.2,edge:.62}:n?{tall:5.4,ground:.64,side:.115,edge:.8}:{tall:6,ground:.655,side:.125,edge:.95},near:t?{tall:7,ground:.66,on:.5}:n?{tall:4.2,ground:.66,on:.72}:{tall:4.3,ground:.67,on:.72}}}function Kf(i,e){let{wide:t,near:n}=Kw(),s=Fs.W/Fs.H,o=t.tall/2*s*(1-2*t.side);if(Ix[0].position.set(-o+t.edge,0,0),Ix[1].position.set(o-t.edge,0,0),!e)return;for(let[u,f,d]of[[Qe,bn.nora,-1],[He,bn.elif,1]])f.x=d*(o+f.off),u.group.position.set(f.x,0,0),u.group.rotation.y=f.turn,u.update(i);let a=An.close,c=dt(t.tall,n.tall,a),l=dt(0,bn.elif.x-(n.on-.5)*n.tall*s,a),h=(dt(t.ground,n.ground,a)-.5)*c;pi.position.set(l,h,c/2/Math.tan(Zf*Math.PI/360)),pi.rotation.set(0,0,0),pi.aspect=s,pi.updateProjectionMatrix(),pi.updateMatrixWorld(),$f.intensity=An.warm*4.2,Jf.intensity=An.front*1.15;for(let u of gc)u.rotation.y+=i*2.6}var qf=new G;function mi(i){return qf.copy(i).project(pi),{x:(qf.x*.5+.5)*Fs.W,y:(.5-qf.y*.5)*Fs.H,metre:pi.projectionMatrix.elements[5]*Fs.H/2/(pi.position.z-i.z)}}function as(i,e,t=0){let n=Math.tan(Zf*Math.PI/360)*(pi.position.z-t);return new G(pi.position.x+(i/Fs.W*2-1)*n*pi.aspect,pi.position.y+(1-e/Fs.H*2)*n,t)}var jf=nr({depthBuffer:!0,samples:4}),Xf=ns(`uniform sampler2D picture; uniform float dim, shown;
void main(){ vec4 c = texture2D(picture, at) * shown; gl_FragColor = vec4(c.rgb, 1. - (1. - clamp(c.a, 0., 1.)) * (1. - dim)); }`,{picture:{value:jf.texture},dim:{value:0},shown:{value:1}},{transparent:!0,blending:Al,blendSrc:Rl,blendDst:Ia});function Dx(){An.shown<.004&&An.dim<.004||(St.setRenderTarget(jf),St.setClearColor(0,0),St.clear(),An.shown>.004&&St.render(mc,pi),St.setClearColor(0,1),Xf.uniforms.dim.value=un(An.dim),Xf.uniforms.shown.value=An.shown,ts(Xf,Ms))}function Nx(i,e,{W:t,H:n}){Fs={W:t,H:n},jf.setSize(i,e)}var Qf={en:{idea:11.18,sites:8.95,pull:10.76,stepOne:5.73,stepTwo:5.83,stepThree:6.23,name:11.04,honest:9.9,take:5.34,next:4.69},de:{idea:9.13,sites:8.35,pull:8.88,stepOne:5.43,stepTwo:5.49,stepThree:5.67,name:10.4,honest:10.71,take:4.4,next:3.7}};var Ux={en:{title:"Give It Gravity",idea:"Nora has had an idea for eleven years: a footbridge over the gorge. It could just as well be a new shop sign, or a song. But she can\u2019t do it alone.",sites:"There are websites where you find people for work. Many of them take a cut of every job. And when you leave, your good reviews stay behind.",pull:"On Horizon, you publish what you want to do. Somebody who can help searches for it, finds it, and answers. A good idea pulls people in, like gravity.",stepOne:"Nora publishes what she needs. It is signed with her key, and everybody can find it.",stepTwo:"Elif, an engineer, makes an offer. When both agree, both sign the contract.",stepThree:"The work is done, and the money goes straight from Nora to Elif. Then each of them rates the other.",name:"Those ratings are signed as well. Nobody can secretly change them, and no company can lock them away. Your good name hangs on your own key, and you take it along.",honest:"No company in the middle takes a cut. But nobody settles a quarrel for you either. So begin with a small job, and look at what others say about somebody first.",take:"A market that belongs to nobody. And your good name goes where you go.",next:"And if Nora still has to learn something for it? Who teaches her?",cues:{orSign:"a new shop sign",orSong:"a song",alone:"But she",cut:"take a cut",leave:"when you leave",stay:"stay behind",helps:"Somebody who",searches:"searches",finds:"finds it",answers:"answers",pulls:"A good idea",signed:"It is signed",everybody:"everybody can",agree:"When both",both:"both sign the",money:"the money",rates:"Then each",secretly:"Nobody can secretly",lock:"no company",hangs:"Your good name",along:"you take it",quarrel:"But nobody",small:"So begin",look:"look at what",goes:"your good name"},s1:"Say what you need",s2:"Both sign",s3:"Pay directly, rate each other",notes:{title:"FOOTBRIDGE",span:"MEASURED FOUR TIMES",wood:"LARCH",walk:"1 MINUTE INSTEAD OF 40"},nora:"Nora, a carpenter",elif:"Elif, an engineer",gorge:"the gorge",aSign:"a shop sign",aSong:"a song",nobody:"nobody to help her",site:{name:"A website for jobs",people:[["Tom\xE1s","baker"],["Elif","engineer"],["Amara","singer"]]},theCut:"the website\u2019s cut",stays:"Elif\u2019s good reviews stay here",herIdea:"Nora\u2019s idea",find:{name:"Search on Horizon",word:"bridge",title:"A footbridge over the gorge",by:"Nora\u2019s idea"},sayHelp:"I can work out what it carries.",guests:{sums:"an engineer",larch:"somebody with larch wood",climb:"somebody who can climb",rope:"a rope maker"},herJob:"Nora needs somebody to do the sums",signedNora:"signed by Nora",signedElif:"signed by Elif",sums:"the finished sums",money:["84,000 sats","less than a thousandth of a bitcoin"],noraRates:"Nora rates Elif",elifRates:"Elif rates Nora",about:"Nora about Elif",positive:"Positive",negative:"Negative",why:"She asked how heavy it is, and eleven years of drawing became a bridge.",unfit:"The signature no longer fits.",copies:"kept in many places",elifKey:"Elif\u2019s key",empty:"no company here",judge:"no judge here",sayNora:"That\u2019s not what we agreed on.",sayElif:"I think it is.",whole:"the whole bridge: later",small:"the small job first: only the sums",rated:["What others say about Elif","Positive"],carried:"Elif\u2019s good name",truth:["Horizon works in these steps: an idea, a job, an offer, a contract both sign, the payment, a rating. The pictures are cut out of the app and put together larger, the search is drawn after it, and the people are made up. The \u20BF84,000 in them are 84,000 satoshis, less than a thousandth of a bitcoin.","The signatures were calculated on your device as on Nostr, with keys made just for this film. When a word was changed, the check really failed. Nothing was sent and nobody was paid.","The arch of light over the hole is the disk behind it. Gravity bends its light over the top towards you, and every pixel was followed through that bent space while you watched. In nature, the side that turns towards you would be brighter still. That an idea pulls people in is only an image.","People trade when each wants what the other has more than what they give. Carl Menger wrote that down in 1871.","One honest limit: there is no judge in Horizon yet. A signed contract shows what was agreed. It does not force anybody to keep it, and a good past guarantees nothing."]},de:{title:"Gib ihr Gewicht",idea:"Nora hat seit elf Jahren eine Idee: einen Steg \xFCber die Schlucht. Es k\xF6nnte genauso gut ein neues Ladenschild sein oder ein Lied. Aber allein schafft sie es nicht.",sites:"Es gibt Webseiten, auf denen man Leute f\xFCr Auftr\xE4ge findet. Viele behalten von jedem Auftrag einen Teil ein. Und wenn du gehst, bleiben deine guten Bewertungen dort.",pull:"Auf Horizon ver\xF6ffentlichst du, was du vorhast. Jemand, der helfen kann, sucht danach, findet es und antwortet. Eine gute Idee zieht Leute an, wie die Schwerkraft.",stepOne:"Nora ver\xF6ffentlicht, was sie braucht. Sie unterschreibt es mit ihrem Schl\xFCssel, und jeder kann es finden.",stepTwo:"Elif ist Ingenieurin und macht ein Angebot. Sind sich beide einig, unterschreiben beide den Vertrag.",stepThree:"Die Arbeit ist fertig, und das Geld geht direkt von Nora an Elif. Danach bewerten sich die beiden gegenseitig.",name:"Auch diese Bewertungen sind unterschrieben. Niemand kann sie heimlich \xE4ndern, und keine Firma kann sie wegsperren. Dein guter Name h\xE4ngt an deinem eigenen Schl\xFCssel, und du nimmst ihn mit.",honest:"Dazwischen sitzt keine Firma, die etwas einbeh\xE4lt. Aber wenn ihr euch streitet, schlichtet auch niemand f\xFCr euch. Fang also mit einem kleinen Auftrag an, und schau vorher, was andere \xFCber jemanden sagen.",take:"Ein Markt, der niemandem geh\xF6rt. Und dein guter Name geht mit, wohin du gehst.",next:"Und wenn Nora daf\xFCr noch etwas lernen muss? Wer bringt es ihr bei?",cues:{orSign:"ein neues Ladenschild",orSong:"ein Lied",alone:"Aber allein",cut:"einen Teil",leave:"wenn du gehst",stay:"bleiben deine",helps:"Jemand, der",searches:"sucht danach",finds:"findet es",answers:"antwortet",pulls:"Eine gute Idee",signed:"Sie unterschreibt",everybody:"jeder kann",agree:"Sind sich",both:"unterschreiben beide",money:"das Geld",rates:"Danach",secretly:"Niemand kann",lock:"keine Firma",hangs:"Dein guter Name",along:"du nimmst",quarrel:"Aber wenn",small:"Fang also",look:"schau vorher",goes:"dein guter Name"},s1:"Sag, was du brauchst",s2:"Beide unterschreiben",s3:"Direkt zahlen, einander bewerten",notes:{title:"STEG",span:"VIERMAL GEMESSEN",wood:"L\xC4RCHE",walk:"1 MINUTE STATT 40"},nora:"Nora, Zimmerin",elif:"Elif, Ingenieurin",gorge:"die Schlucht",aSign:"ein Ladenschild",aSong:"ein Lied",nobody:"niemand, der ihr hilft",site:{name:"Eine Webseite f\xFCr Auftr\xE4ge",people:[["Tom\xE1s","B\xE4cker"],["Elif","Ingenieurin"],["Amara","S\xE4ngerin"]]},theCut:"der Teil f\xFCr die Webseite",stays:"Elifs gute Bewertungen bleiben hier",herIdea:"Noras Idee",find:{name:"Suche auf Horizon",word:"Steg",title:"Ein Steg \xFCber die Schlucht",by:"Noras Idee"},sayHelp:"Ich kann ausrechnen, was er tr\xE4gt.",guests:{sums:"eine Ingenieurin",larch:"jemand mit L\xE4rchenholz",climb:"jemand, der klettern kann",rope:"eine Seilmacherin"},herJob:"Nora braucht jemanden, der rechnet",signedNora:"unterschrieben von Nora",signedElif:"unterschrieben von Elif",sums:"die fertige Berechnung",money:["84.000 Sats","weniger als ein Tausendstel Bitcoin"],noraRates:"Nora bewertet Elif",elifRates:"Elif bewertet Nora",about:"Nora \xFCber Elif",positive:"Positiv",negative:"Negativ",why:"Sie hat gefragt, wie schwer er wird, und aus elf Jahren Zeichnen wurde ein Steg.",unfit:"Die Unterschrift passt nicht mehr.",copies:"an vielen Orten aufbewahrt",elifKey:"Elifs Schl\xFCssel",empty:"hier ist keine Firma",judge:"hier schlichtet niemand",sayNora:"So war das nicht ausgemacht.",sayElif:"Ich finde, doch.",whole:"der ganze Steg: sp\xE4ter",small:"zuerst der kleine Auftrag: nur rechnen",rated:["Was andere \xFCber Elif sagen","Positiv"],carried:"Elifs guter Name",truth:["Horizon geht in diesen Schritten: eine Idee, ein Auftrag, ein Angebot, ein Vertrag, den beide unterschreiben, die Bezahlung, eine Bewertung. Die Bilder sind Ausschnitte aus der App, gr\xF6\xDFer zusammengesetzt, die Suche ist ihr nachgezeichnet, und die Leute sind erfunden. Die \u20BF84,000 darauf sind 84.000 Satoshi, weniger als ein Tausendstel Bitcoin.","Die Unterschriften hat dein Ger\xE4t gerechnet wie bei Nostr, mit Schl\xFCsseln nur f\xFCr diesen Film. Als ein Wort ge\xE4ndert wurde, ist die Pr\xFCfung wirklich gescheitert. Verschickt wurde nichts, und bezahlt wurde niemand.","Der Lichtbogen \xFCber dem Loch ist die Scheibe dahinter. Die Schwerkraft biegt ihr Licht oben her\xFCber, bis zu dir, und jeder Bildpunkt wurde durch diesen gekr\xFCmmten Raum verfolgt, w\xE4hrend du zugesehen hast. In der Natur w\xE4re die Seite, die sich auf dich zudreht, noch heller. Dass eine Idee Leute anzieht, ist nur ein Bild.","Getauscht wird, wenn jeder das des anderen lieber hat als das, was er hergibt. Das hat Carl Menger 1871 aufgeschrieben.","Und ehrlich: Einen Schiedsrichter gibt es in Horizon noch nicht. Ein unterschriebener Vertrag zeigt, was ausgemacht war. Er zwingt niemanden, sich daran zu halten, und eine gute Vergangenheit garantiert nichts."]}};var Nt=(i=0,e=0,t=0)=>new G(i,e,t),hu=Nt(),au=matchMedia("(pointer: coarse)").matches,Qw=ox(au?3e3:5600);Df.add(fi,...cc,Qw,px);var Jn="idea",xc=0,Hi={heavy:0,slow:1,x:0,y:0},ou=new Map;function qe(i,e,t,n=li){let s={};for(let r of Object.keys(e))s[r]=i[r],ou.has(i)||ou.set(i,{}),ou.get(i)[r]=e;return j.during(t,r=>{for(let[o,a]of Object.entries(e))ou.get(i)?.[o]===e&&(i[o]=dt(s[o],a,n(r)))})}var fn={x:0,y:1.2,z:32,tx:0,ty:0,tz:0,fov:34},cs={fall:0,face:0,turn:0,scale:1},Fx=()=>Jn!=="bridge",j=Im({step(i,e){jt.time.value=Fn.time.value=on.time.value=e,Xg(i),Fx()?eS(i,e):(Qe.update(i),He.update(i),He.lantern.position(Ss.lampAt.value),Ss.lamp.value=He.lantern.light*.5,_S()),aS(),oS(),Mf(j)},draw(i){if(!j.isBlind){if(Fx()){mx(),xx(Dx);return}ng(j.time),Ch(),Es.draw()}},resize({W:i,H:e,ratio:t}){St.setPixelRatio(t),St.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Hm(n,s),vx(n,s,i/e),Nx(n,s,{W:i,H:e}),tg(n,s,i/e),Es.screen.value.set(n,s);let r=n*s;Tn.steps.value=r>26e5&&au?64:au?74:104,Tn.fine.value=au?.135:.1,ft.shot&&up(ft.shot)}});function eS(i,e){Ps.slow=Va(Ps.slow,Hi.slow,i,1.2),xc+=i*Math.sqrt(Ps.strength)*Ps.slow,Tn.spun.value=Is.spun.value=xc,lx(i,xc),ft.isStanding||(jt.heavy.value=Va(jt.heavy.value,Hi.heavy,i,2.2));for(let t of yc)t.move(xc);_n.x=Va(_n.x,Hi.x,i,1.4),_n.y=Va(_n.y,Hi.y-(j.isTall?.095:j.H<520?.05:.06),i,1.4),_n.round+=i*.006*(Vt?.3:1),Uf(e),nS(i,e),Kf(i,!0)}var nt=km(j,Ie,Ux,(i,e)=>{jg(e.notes),Hg(e.site),Vg(e.find)}),ls=Bm(j,Ie,nt,Qf),rp=["s1","s2","s3"];function Os(i,e){let t=j.time;return{done:ls.tell(i,e),at(s,r=0){let o=nt.of(i),a=o.indexOf(nt.of("cues")[s]);if(a<0)throw new Error(`${i} does not say ${s}`);let c=t+.1+a/o.length*Qf[nt.language][i]-r;return j.until(()=>j.time>=c)}}}var op=i=>i*(j.isTall?1.62:1),[lu,ep]=[new $t,new $t],tp=Nt();function Ox(i,{x:e,y:t,high:n,wide:s,turn:r=0},o){let a=Math.tan(wt.fov*Math.PI/360),c=Math.max(1/(2*a*n),1.414/(2*a*wt.aspect*s));return tp.set(e*a*c*wt.aspect,t*a*c,-c).applyMatrix4(wt.matrixWorld),lu.setFromEuler(new Nn(-.12+Math.sin(o*.5+e)*.05,-.16+Math.sin(o*.37+t)*.09+r,-.045+Math.sin(o*.43+e)*.02)).premultiply(wt.quaternion),i.position.copy(tp),i.quaternion.copy(lu),{t:a,far:c}}var tS={wide:[{x:.03,y:.3,high:.48,wide:.5},{x:.76,y:.62,high:.2,wide:.2,turn:-.12},{x:.76,y:.1,high:.2,wide:.2,turn:-.12}],tall:[{x:0,y:.5,high:.3,wide:.82},{x:-.1,y:.09,high:.12,wide:.34},{x:.62,y:.02,high:.12,wide:.34}]},np=()=>tS[j.isTall?"tall":"wide"];function nS(i,e){let{t,far:n}=Ox(fi,np()[0],e);on.lampAt.value.set(-.62*t*n*wt.aspect,-.05*t*n,-n*.72).applyMatrix4(wt.matrixWorld);let s=cs.fall;ep.setFromEuler(new Nn(-1.15+Math.sin(e*.3)*.2,cs.turn,.2+Math.sin(e*.24)*.2,"YXZ")),cs.turn+=i*.12,fi.position.lerp(hu,s),cs.face&&(lu.setFromEuler(new Nn(-.05+Math.sin(e*.5)*.05,Math.sin(e*.37)*.14,Math.sin(e*.43)*.03)).premultiply(wt.quaternion),ep.slerp(lu,cs.face)),fi.quaternion.slerp(ep,xn(s*1.15));let r=Math.sin(s*Math.PI);fi.position.addScaledVector(tp.set(Math.sin(s*9),0,Math.cos(s*7)),r*.9),fi.scale.setScalar(dt(1,j.isTall?3.9:4.4,s)*cs.scale),on.curl.value=1+r*2.2,cc.forEach((o,a)=>{o.visible=o.uniforms.shown.value>.004,o.visible&&Ox(o,np()[a+1],e)})}var ap=vf(),kx=vf(),iS=i=>()=>{let{x:e,y:t,metre:n}=mi(Nt(i.x,0,0));return{x:e,y:t+n*(j.isTall?.16:.12)}},cu=(i,e=.16)=>()=>mi(i.head(Nt()).add(Nt(0,e+.14,0))),ip={},Zr=i=>ip[i]??=qt(j,iS(bn[i]),()=>nt.of(i),{className:"name",grow:[-.5,0]}),$r=i=>(dn(ip[i]),delete ip[i]),Hx=(i,e)=>()=>({x:j.W*i,y:j.H*e});async function Vx(i=1.9){Object.assign(bn.elif,{off:j.isTall?1.9:2.4,turn:-Math.PI/2}),He.lantern.light=1,He.pose("walk"),await qe(bn.elif,{off:0},i,e=>1-(1-e)**1.6),He.pose("stand"),qe(bn.elif,{turn:-1.05},.7),He.lookAt(Qe)}var fr=i=>i.hand("right",Nt()).add(Nt(0,.12,.25)),sp=(i,e,t,n)=>i.clone().multiplyScalar((1-n)**2).addScaledVector(e,n*n).addScaledVector(Nt((i.x+e.x)/2,Math.max(i.y,e.y)+t,.3),2*n*(1-n));async function cp({high:i,seconds:e=1.5,beat:t=.13,cut:n=-1,keptAt:s}={}){await Promise.all(gc.map(async(r,o)=>{await j.wait(o*t);let[a,c]=[fr(Qe),o===n?s():fr(He)];r.visible=!0,r.scale.setScalar(1),Ie.note("glass",74+o%4*2,{loud:.06,pan:-.5}),await j.during(e,l=>{let h=xn(l);o===n?r.position.lerpVectors(a,c,h).add(Nt(0,Math.sin(h*Math.PI)*.2,0)):r.position.copy(sp(a,c,i,h)),r.scale.setScalar(Math.min(1,l*7)*(o===n?dt(1,1.5,xn(l*3-2)):Math.min(1,(1-l)*9)))}),o!==n&&(r.visible=!1),Ie.note(o===n?"wood":"glass",o===n?45:81+o%3*2,{loud:o===n?.3:.08,pan:o===n?0:.5})}))}var lp=["idea","job","offer","contract","rated"],yc=lp.map((i,e)=>Object.assign(yx({file:`shots/${i}${innerHeight>innerWidth?"-phone":""}.webp`,ring:6.5,phase:-e*1.047+.4,high:.7+e%2*.45}),{key:i})),sS=i=>yc[lp.indexOf(i)];for(let i of yc)i.image=Object.assign(new Image,{src:i.file}),i.isLoaded=i.image.decode().catch(e=>console.warn(`${i.file}: ${e.message}`));var ft={isStanding:!1,shot:void 0,come:0,from:()=>({x:0,y:0}),find:0,findFrom:()=>({x:0,y:0}),good:0,copies:0,key:0};function hp(i){let{W:e,H:t,isTall:n}=j,s=t<520,r=n?128:s?52:78,[o,a]=n?[e*.92,t*.315]:s?[e*.58,t*.5]:[e*.56,t*.525],c=i.shape??(n?1.35:1.84),l=Math.min(o,a*c);return{w:l,h:l/c,x:e/2,y:r+l/c/2,shape:c}}function up(i){let{w:e,h:t,x:n,y:s}=hp(i),r=ft.from(),o=ft.come;Object.assign(Oi.style,{width:`${e}px`,height:`${t}px`,opacity:un(o*3),transform:`translate(${dt(r.x,n,o)-e/2}px, ${dt(r.y,s,o)-t/2}px) scale(${dt(.08,1,o)})`});let a=i.key==="contract";Hr.classList.toggle("inside",a),Object.assign(Hr.style,{top:`${a?s-t*.08:s+t/2+(j.isTall||j.H<520?6:14)}px`})}async function vc(i,e,t=.9){let n=sS(i),s=e?mi(fr(e)):{x:j.W/2,y:j.H*.4};Object.assign(ft,{shot:n,come:0,from:()=>s}),await n.isLoaded,Gg(n.image,`Horizon: ${i}`),Ie.air({from:300,to:1400,seconds:.7,loud:.08,wet:.7}),Ie.note("organ",[62,64,66,69,74][lp.indexOf(i)],{loud:.14,long:1.4,wet:1}),await j.during(Vt?.4:t,r=>(ft.come=Vt?1:Nr(r,.5),up(n),Vt&&(Oi.style.opacity=r)))}async function dp(i=.45){Hr.replaceChildren(),ft.shot=void 0,await j.during(i,e=>Oi.style.opacity=1-e)}async function rS(i=1.7){let e=ft.shot,{w:t,h:n,x:s,y:r,shape:o}=hp(e);e.uniforms.shape.value=o,e.uniforms.crop.value=1,e.uniforms.box.value.set(s/j.W*2-1,1-r/j.H*2,t/j.W,n/j.H),Object.assign(e.uniforms.near,{value:1}),Object.assign(e.uniforms.shown,{value:1}),e.uniforms.lit.value=1;let[a,c]=[-1.62,-1.3];return j.during(6,l=>e.phase=-_n.round-dt(a,c,l)-xc/e.ring**1.5),Hr.replaceChildren(),ft.shot=void 0,Oi.style.opacity=0,Ie.air({from:1300,to:260,seconds:1.1,loud:.08,wet:.7}),await qe(e.uniforms.near,{value:0},Vt?.5:i),e}function oS(){let i=ft.find;if(ss.style.visibility=i>.004?"visible":"hidden",i<=.004)return;let[e,t]=[ss.offsetWidth,ss.offsetHeight],n=ft.findFrom(),s=j.H*(j.isTall?.12:j.H<520?.09:.13)+t/2;ss.style.opacity=un(i*2),ss.style.transform=`translate(${dt(n.x,j.W*(j.H<520?.43:.5),i)-e/2}px, ${dt(n.y,s,i)-t/2}px) scale(${dt(.08,1,i)})`}function aS(){if(Bi.style.visibility=ft.good>.004?"visible":"hidden",ft.good<=.004)return;let{x:i,y:e}=mi(He.head(Nt())),[t,n]=[Bi.offsetWidth,Bi.offsetHeight],s=j.isTall?un(i-t/2,10,j.W-t-10):i-t-j.H*.12,r=j.isTall?Math.max(54,e-n-34):Math.max(j.H<520?10:40,e-n*.52);Bi.style.opacity=ft.good,Bi.style.transform=`translate(${s}px, ${r+(1-ft.good)*14}px) rotate(${(Vt?0:Math.sin(j.time*1.3)*.7*ft.key).toFixed(3)}deg)`,Bi.style.setProperty("--copies",ft.copies.toFixed(3)),Bi.style.setProperty("--key",ft.key.toFixed(3))}async function cS(){Jn="idea",Object.assign(_n,{far:op(21),high:1.02,round:.6,roll:0}),on.lamp.value=j.isTall?.72:1,on.pale.value=.18,Tn.stars.value=.65,Tn.gas.value=0,Qe.lantern.light=1,He.lantern.light=0,ls.ready("idea","sites","pull"),await j.wait(.05),await Fm(j,{to:()=>({...mi(Qe.lantern.position(Nt())),size:34}),hold:.7,seconds:1.2}),Ie.mood("alone",{loud:.4,open:420}),Qe.lookAt(as(j.W*.5,j.H*.3,-1)),Zr("nora");let i=Os("idea",{rest:.4});await j.wait(.8);let e=qt(j,Hx(.5,j.isTall||j.H<520?.62:.7),()=>nt.of("gorge"),{className:"name",grow:[-.5,-.5]}),t=[];for(let[s,r]of[["orSign"],["orSong"]].entries()){await i.at(r[0],.35);let o=cc[s];qe(o.uniforms.shown,{value:1},.7),Ie.note("glass",74+s*4,{loud:.09,pan:.6,wet:.9}),t.push(qt(j,()=>{let a=np()[s+1],c=Math.min(j.H*a.high,j.W*a.wide/1.414);return{x:(a.x*.5+.5)*j.W,y:(.5-a.y*.5)*j.H+c*.55}},()=>nt.of(s?"aSong":"aSign"),{grow:[-.5,0]}))}await i.at("alone",.1),dn(...t,e);for(let s of cc)qe(s.uniforms.shown,{value:0},.8);qe(on.lamp,{value:.34},1.6),Ie.mood("alone",{loud:.3,open:300,seconds:1.4}),Qe.lookAt(as(j.W*.9,j.H*.55)),await j.wait(.4);let n=qt(j,()=>mi(Nt(-bn.nora.x,j.isTall?.5:.75,0)),()=>nt.of("nobody"),{className:"ghost"});await i.done,dn(n)}async function lS(){Jn="sites",qe(cs,{fall:1},2),qe(on.shown,{value:0},1.3),Ie.mood("open",{loud:.4,open:620,seconds:1.5});let i=Os("sites",{rest:.7});cr.classList.add("shown"),Qe.lookAt(null),await j.wait(.4),Vx(1.7),await j.wait(.7),Zr("elif"),await i.at("cut",1.1);let e=()=>{let{right:s,top:r}=cr.getBoundingClientRect();return as(s-46,r-(j.H<520?12:20),.2)};Qe.pose("reach"),cp({high:2.2,cut:2,keptAt:e,seconds:1.6}).then(()=>Qe.pose("stand")),await j.wait(1.9);let t=qt(j,()=>{let{x:s,y:r,metre:o}=mi(gc[2].position);return{x:s-o*.24,y:r}},()=>nt.of("theCut"),{className:"bad",grow:[-1,-.5]});await i.at("leave"),Qe.pose("stand"),He.pose("walk"),He.lookAt(null),qe(bn.elif,{turn:Math.PI/2},.6),$r("elif"),qe(bn.elif,{off:j.isTall?2:2.6},2.5,s=>s*s*(2-s)),await i.at("stay",.2),dn(t),gc[2].visible=!1,cr.classList.add("left"),Ie.note("wood",50,{loud:.25});let n=qt(j,()=>{let{left:s,right:r,bottom:o}=cr.querySelector(".hers").getBoundingClientRect();return{x:j.isTall?(s+r)/2:r-70,y:o+6}},()=>nt.of("stays"),{className:"bad",grow:[-.5,0]});await i.done,dn(n),cr.classList.remove("shown"),He.lantern.light=0,He.pose("stand")}var Bx=new Ca;function hS(i,e){Bx.setFromCamera(new Le(i*2-1,1-e*2),wt);let{origin:t,direction:n}=Bx.ray;return t.clone().addScaledVector(n,-t.y/n.y).setY(0).clampLength(4,11)}async function uS(){Jn="pull",Object.assign(cs,{fall:1,face:1,scale:.7}),on.lamp.value=0,on.pale.value=.5,on.round.value=.8,qe(Tn.stars,{value:1},3),Ie.mood("night",{loud:.45,open:560,seconds:2});let i=Os("pull",{rest:3});Qe.pose("lift",.6),Qe.lookAt(as(j.W*.5,j.H*.3)),await j.wait(.3),Vx(1.8).then(()=>Jn==="pull"&&He.pose("lift",.6)),j.wait(1.2).then(()=>Zr("elif")),await vc("idea",Qe),await i.at("helps",.35),Qe.pose("stand");let e=()=>({x:j.W/2,y:j.H*(j.isTall?.3:.36)});ft.from=e;let t=ft.shot;await j.during(.45,h=>(ft.come=1-li(h),up(t),Oi.style.opacity=1-xn(h*1.6-.6))),ft.shot=void 0,Ie.thump({note:33,loud:.4,seconds:.9}),ft.findFrom=()=>mi(fr(He)),await qe(ft,{find:1},.6,h=>Nr(h,.4)),await i.at("searches",.3);let n=ss.querySelector(".box span");for(let h of nt.of("find").word)n.textContent+=h,Ie.note("wood",74,{loud:.07,pan:.4}),await j.wait(.11);await i.at("finds",.25),ss.classList.add("found"),Ie.note("glass",81,{loud:.12,wet:.9}),await i.at("answers",.1);let s=qt(j,cu(He),()=>nt.of("sayHelp"),{className:"says"});Qe.lookAt(He),await i.at("pulls"),ft.findFrom=()=>Wr(hu),qe(on.shown,{value:1},.8),qe(ft,{find:0},.7);let r=qt(j,Gx,()=>nt.of("herIdea"),{className:"big",grow:[-.5,0]});He.pose("stand"),Ie.mood("lift",{loud:.55,open:900,seconds:3}),Zh("gather",{loud:.05,beat:.34});let o=5.9;qe(_n,{high:.62,far:op(19.5),roll:j.isTall?-.5:-.09},o),qe(Ps,{strength:62},o*.7),Hi.heavy=.42,qe(cs,{scale:j.isTall?.62:.55},o),qe(Tn.gas,{value:.75},o,h=>h**2.2),qe(An,{warm:.55},o,h=>h*h);let a=j.during(o,h=>{Is.come.value=Math.max(Is.come.value,.02+.98*h**1.5),wn.loud=dt(.05,.13,h),wn.beat=dt(.34,.2,h),di.low.set({loud:dt(.1,.55,h*h),frequency:dt(70,130,h)},.4),di.wind.set({loud:.1*h*h,frequency:dt(300,1500,h*h)},.4),_n.shake=Vt?0:h**4*.5}),c=[["sums",.72,.17],["larch",.3,.14],...j.isTall?[["rope",.16,.42]]:[["rope",.27,.5]]],l=[];for(let[h,[u,f,d]]of c.entries()){let g=hS(f,d),y=Pf({at:g,speed:Nt(-g.z,0,g.x).setLength(Math.sqrt(Ps.strength/g.length())*.72),ring:4+h*.7,size:1.35});y.onCatch=()=>wf(h+2),y.isKept=!0,Ie.note("glass",74+h*3,{loud:.08,wet:1}),l.push(qt(j,()=>{let p=Wr(y.p);return{x:p.x,y:p.y-16}},()=>nt.of("guests")[u])),await j.wait(.3)}dn(s),Qe.lookAt(as(j.W*.5,j.H*.38,-7)),He.lookAt(as(j.W*.5,j.H*.38,-7)),j.wait(1.7).then(()=>dn(...l)),await a,await i.done,dn(r)}var Gx=()=>{let{x:i,y:e,size:t}=Wr(hu);return{x:i,y:e+t*fi.scale.x*.54+4}};async function dS(){Jn="stand",ls.ready("stepOne","stepTwo","stepThree"),wn.figure=null,Ie.hush(.12);for(let n of[di.low,di.wind])n.set({loud:0},.12);_n.shake=0,ft.isStanding=!0,$r("nora"),$r("elif"),qe(Fn.exposure,{value:.22},.5),Hi.slow=.12;let i=Pf({at:Nt(4.6,0,0),state:"led",size:.5,light:1.8,trail:2});i.isKept=!0,await j.during(1.2,n=>{let s=_n.round*-1+2.4+xn(n)*7;i.p.set(Math.cos(s)*3.6,0,Math.sin(s)*3.6)}),Object.assign(i,{state:"gone",light:0}),Yg();let e=jt.heavy.value;Fn.exposure.value=2.1,qe(Fn.exposure,{value:1},1.6,n=>1-(1-n)**3),Tn.gas.value=1,Hi.slow=.42,An.warm=1,j.during(Vt?.8:2.2,n=>jt.heavy.value=dt(e,1,Vt?xn(n):Nr(n,1.1))),j.during(3.2,n=>{Is.wave.value.set(dt(.5,26,1-(1-n)**2),1-n),_n.shake=Vt?0:(1-n)**2*2.4}),qe(_n,{high:.105,far:op(15.6),roll:j.isTall?-.94:-.2},6),await j.wait(.8),Ie.mood("home",{loud:.8,open:1500,seconds:1.2}),di.low.set({loud:.35,frequency:90},2);let t=qt(j,Gx,()=>nt.of("herIdea"),{className:"big",grow:[-.5,0]});Ie.theme("organ",{beat:.8,loud:.42,answer:!1,wet:1}),Ie.theme("organ",{beat:.8,loud:.2,answer:!1,up:-12,wet:1}),await j.wait(3.4),dn(t),qe(An,{dim:.52},1),qe(on.shown,{value:.25},1)}async function fS(){Jn="one",Zr("nora"),Zr("elif"),Ie.mood("warm",{loud:.5,open:900,seconds:2}),di.low.set({loud:.16,frequency:90},2),ls.steps(rp,1);let i=Os("stepOne",{rest:1.1});Qe.lookAt(null),Qe.pose("lift",.6),await vc("job",Qe),Qe.pose("stand");let{w:e,h:t,x:n,y:s}=hp(ft.shot),r=qt(j,()=>({x:n+e*(j.isTall?.24:.23),y:s+t*.27}),()=>nt.of("money"),{className:"price",grow:[-.5,-.5]});await i.at("signed"),ac(nt.of("signedNora"),ap("Load calculation for the footbridge"),"hers"),Ie.air({from:2600,to:3600,seconds:.5,loud:.05,pan:-.3}),await i.at("everybody"),dn(r);let o=await rS(1.6),a=qt(j,()=>Wr(o.at),()=>nt.of("herJob"),{grow:[-.5,1]});j.during(2.2,c=>Is.wave.value.set(dt(5,24,1-(1-c)**2),(1-c)*.8)),wf(5),He.lookAt(as(j.W*.6,j.H*.3)),j.wait(.8).then(()=>He.pose("reach")),await i.done,dn(a),qe(o.uniforms.shown,{value:0},1)}async function pS(){Jn="two",ls.steps(rp,2);let i=Os("stepTwo",{rest:1.9});He.pose("lift",.6),await vc("offer",He,.75),He.pose("stand"),await i.at("agree",.15),await dp(.25),await vc("contract",void 0,.6),await i.at("both");let e="Load calculation for the footbridge, 84,000 sats, 21 days";for(let[t,n,s,r]of[["signedNora",ap,Qe,"hers"],["signedElif",kx,He,"theirs"]])s.pose("write"),ac(nt.of(t),n(e),r),Ie.air({from:2600,to:3600,seconds:.5,loud:.05,pan:r==="hers"?-.4:.4}),await j.wait(.6),s.pose("stand");Ie.thump({note:38,loud:.5});for(let[t,n]of[50,57,62,66,69,74].entries())Ie.note("organ",n,{loud:.12,long:2.6,wet:1,late:t*.03});await i.done}var Yr={nora:void 0,elif:void 0};async function mS(){Jn="three",ls.steps(rp,3),ls.ready("name","honest"),dp(.35),qe(on.shown,{value:0},.6);let i=Os("stepThree",{rest:2.4});He.pose("reach"),$n.visible=!0;let[e,t]=[fr(He),fr(Qe).add(Nt(.5,.05,.1))],n=qt(j,()=>mi(Nt(0,.52,0).add($n.position)),()=>nt.of("sums"));Ie.air({from:900,to:1700,seconds:1,loud:.07}),await j.during(1.35,o=>{let a=li(o);$n.position.copy(sp(e,t,j.isTall?1.4:j.H<520?1.2:1.9,a)),$n.rotation.set(.1,Math.sin(o*5)*.4+.2,Math.sin(o*6)*.12),$n.scale.setScalar(dt(.5,1,xn(o*3))*dt(1,.8,xn(o*3-2)))}),He.pose("stand"),dn(n),await i.at("money",.25),Qe.pose("reach");let s=j.isTall?1.5:j.H<520?1:2,r=qt(j,()=>{let{x:o,y:a}=mi(Nt(0,0,0).add(sp(fr(Qe),fr(He),s,.5)));return{x:o,y:a-(j.H<520?14:26)}},()=>nt.of("money"));await cp({high:s,seconds:1.3,beat:.1}),Qe.pose("stand"),Ie.thump({note:38,loud:.4}),await i.at("rates",.3),dn(r),Yr.nora=ap(`${nt.of("positive")}: ${nt.of("why")}`),Yr.elif=kx("Honest drawings and honest questions. I want to be there when the first person crosses."),j.during(.4,o=>$n.scale.setScalar(.8*(1-o))).then(()=>$n.visible=!1),await vc("rated",void 0,.8),ac(nt.of("noraRates"),Yr.nora,"hers"),await j.wait(.45),ac(nt.of("elifRates"),Yr.elif,"theirs"),Zh("whole",{loud:.05,beat:.28}),await i.done,wn.figure=null,ls.noSteps()}async function gS(){Jn="name",dp(.4),$r("nora"),$r("elif"),Wg(nt,Yr.nora),Qn(".plate").classList.remove("broken"),Ie.mood("open",{loud:.5,open:760,seconds:2}),qe(An,{close:1,dim:.6},1.5),qe(bn.elif,{turn:-.75},1.4),Hi.x=-.1;let i=Os("name",{rest:.9});await j.wait(.7),await qe(ft,{good:1},.7,Cm),Qn(".sig").classList.add("written"),He.lookAt(as(j.W*(j.isTall?.5:.35),j.H*.4,1)),await i.at("secretly",-.5);let e=Qn(".word");e.textContent=nt.of("negative");let t={...Yr.nora,content:`${nt.of("negative")}: ${nt.of("why")}`};j.isForgeryFound=!yf(t)&&yf(Yr.nora),await j.wait(.35),Qn(".plate").classList.toggle("broken",j.isForgeryFound),Ie.note("wood",45,{loud:.35}),Ie.mood("tense",{loud:.4,open:520,seconds:.5}),await i.at("lock",.15),e.textContent=nt.of("positive"),Qn(".plate").classList.remove("broken"),Ie.mood("open",{loud:.5,open:820,seconds:.6}),qe(ft,{copies:1},1,s=>Nr(s,.8)),[74,78,81].forEach((s,r)=>Ie.note("glass",s,{loud:.08,late:r*.14,wet:.9})),await i.at("hangs",.1),qe(ft,{copies:0},.7),qe(ft,{key:1},.9,s=>Nr(s,.7)),Ie.note("bowl",62,{loud:.3,wet:.9}),Ie.note("glass",86,{loud:.1,wet:1,late:.25}),await i.at("along",.25),He.lookAt(null),qe(bn.elif,{turn:Math.PI/2},.6),He.pose("walk"),Hi.x=-.26;let n=qe(bn.elif,{off:3.4},3.4,s=>s*(1-.25*s*s)/.75);await i.done,await n,He.pose("stand")}async function xS(){Jn="honest",ls.ready("take","next"),qe(ft,{good:0},.5),Ie.mood("night",{loud:.45,open:600,seconds:1.5}),Hi.x=0,qe(An,{close:0,dim:.66},1.5),qe(bn.elif,{off:0},1.5),qe(bn.elif,{turn:-1.05},.9),He.pose("stand");let i=Os("honest",{rest:.8});await j.wait(1.1),Zr("nora"),Zr("elif");let e=Hx(.5,j.isTall?.3:.36),t=qt(j,e,()=>nt.of("empty"),{className:"seat",grow:[-.5,-.5]});cp({high:j.isTall?.7:j.H<520?.4:.8,seconds:1.5,beat:.16}),await i.at("quarrel"),Qe.lookAt(He),He.lookAt(Qe),Ie.mood("tense",{loud:.45,open:560,seconds:.8});let n=[qt(j,cu(Qe),()=>nt.of("sayNora"),{className:"says"})];await j.wait(.7),n.push(qt(j,cu(He),()=>nt.of("sayElif"),{className:"says"})),await j.wait(.4),dn(t),t=qt(j,e,()=>nt.of("judge"),{className:"seat",grow:[-.5,-.5]}),await i.at("small",.1),dn(t,...n),Ie.mood("warm",{loud:.45,open:760,seconds:1}),qe(on.shown,{value:1},.8),qe(An,{dim:.45},.8);let s=qt(j,()=>{let{x:c,y:l,size:h}=Wr(hu);return{x:c,y:l-h*fi.scale.x*.54-6}},()=>nt.of("whole"));await j.wait(.5);let r=j.isTall?[.4,.5]:[.34,.6];$n.position.copy(as(j.W*r[0],j.H*r[1],.4)),$n.rotation.set(0,.12,-.06),$n.visible=!0,j.during(.5,c=>$n.scale.setScalar(Nr(c,.8)*(j.isTall?1.5:1.1)));let o=qt(j,()=>mi(Nt(0,j.isTall?.62:.46,0).add($n.position)),()=>nt.of("small"),{className:"gold"});Ie.note("glass",78,{loud:.1,wet:.9}),await i.at("look",.1),j.isTall&&dn(o),Qe.pose("reach"),Ie.note("glass",83,{loud:.1,wet:.9,pan:.4});let a=qt(j,cu(He),()=>nt.of("rated"),{className:"gold"});await i.done,dn(s,o,a),j.during(.4,c=>$n.scale.setScalar(1.1*(1-c))).then(()=>$n.visible=!1),Qe.pose("stand")}async function vS(){Jn="fall",$r("nora"),$r("elif");for(let i of yc)qe(i.uniforms.shown,{value:0},.4);Ie.mood("lift",{loud:.8,open:1800,seconds:1.4}),Zh("whole",{loud:.08,beat:.16}),di.wind.set({loud:.16,frequency:1800},1.8),qe(An,{shown:0,dim:0},.9),qe(on.shown,{value:1},.6),Hi.slow=1,j.wait(1.3).then(()=>qe(Is.glow,{value:0},1)),qe(cs,{scale:j.isTall?5.2:3.5},2.6,i=>i**2.4),qe(on.round,{value:1.5},2.4),await j.wait(1.8),wn.figure=null;for(let i of[di.low,di.wind])i.set({loud:0},.4);Fn.bloom.value=.3,Ie.note("glass",81,{loud:.06,wet:1}),await qe(Fn.white,{value:1},.8,i=>i**1.6)}function yS(){Jn="bridge",document.body.classList.add("morning","white"),Fn.bloom.value=.12,Fn.exposure.value=.74,Fn.split.value=7e-4,Fn.warm.value=.6;for(let e of[Qe,He])rr.add(e.group),e.lookAt(null),e.group.traverse(t=>t.isMesh&&(t.castShadow=t.receiveShadow=!0));if(Qe.lantern.visible=!1,Qe.group.position.set(0,At(0),.05),Qe.group.rotation.y=2.55,Qe.pose("stand"),He.group.position.set(8.2,At(8.2),0),He.group.rotation.y=-Math.PI/2,He.lantern.light=1,He.pose("walk"),j.isTall)return void Object.assign(fn,{x:0,y:5,z:47/(Math.tan(74*Math.PI/360)*vn.aspect),tx:0,ty:18,tz:0,fov:74});let i=Math.tan(34*Math.PI/360);Object.assign(fn,{x:0,y:.4,z:Math.max(60,50.5/(i*vn.aspect)),tx:0,ty:-3.4,tz:0,fov:34})}function _S(){vn.position.set(fn.x,fn.y,fn.z),vn.lookAt(fn.tx,fn.ty,fn.tz),vn.fov!==fn.fov&&(vn.fov=fn.fov,vn.updateProjectionMatrix()),vn.updateMatrixWorld()}function bS(i,e,t=li){let[n,s]=[Nt(fn.x,fn.y,fn.z),Nt(i.x,i.y,i.z)],[r,o]=[Nt(fn.tx,fn.ty,fn.tz),Nt(i.tx,i.ty,i.tz)],[a,c]=[n.clone().sub(r),s.clone().sub(o)],[l,h]=[a.length(),c.length()],[u,f,d]=[fn.fov,Nt(),Nt()];return j.during(e,g=>{let y=t(g),p=l*(h/l)**y,m=(l-p)/(l-h);f.lerpVectors(r,o,m),d.copy(a).normalize().lerp(c.clone().normalize(),y).setLength(p).add(f),Object.assign(fn,{x:d.x,y:d.y,z:d.z,tx:f.x,ty:f.y,tz:f.z,fov:dt(u,34,y)})})}var zx=i=>{let e=i.project(vn);return{x:(e.x*.5+.5)*j.W,y:(.5-e.y*.5)*j.H}};async function MS(){yS(),Fn.white.value=1,Zg(2.2),Es.strong.value=1,await j.during(Vt?1.2:2,a=>Es.reveal.value=a),Ie.mood("open",{loud:.35,open:700,seconds:3}),di.river.set({loud:.035},4),di.wind.set({loud:.02,frequency:520},4);for(let[a,c]of[1.2,3.6,6.9,11,16].entries())$g(c,a%3-1,a%2*3);qe(Fn.white,{value:0},3.4,xn),j.wait(1.1).then(()=>qe(Es.strong,{value:0},2.4)),j.wait(1.3).then(()=>document.body.classList.remove("white")),await j.wait(.9);let i=Os("take",{rest:1.2}),e=j.isTall?{x:-3.1,y:1.6,z:8.6,tx:.55,ty:.75,tz:0}:{x:-3.4,y:1.7,z:7.6,tx:1.05,ty:1.2,tz:0};bS(e,Vt?3:8.6);let t=9.6,n=j.during((t-1.42)/.98,(a,c)=>{let l=Math.max(1.42,t-c*.98);He.group.position.set(l,At(l),0)});Sf(.6);for(let a=0;a<9;a++)Sf(1.4+a*.66);await i.at("goes");let s=qt(j,()=>zx(He.head(Nt()).add(Nt(0,.42,0))),()=>nt.of("carried"),{className:"gold"});Qe.lookAt(He.group),j.during(2.2,a=>Qe.group.rotation.y=dt(2.55,1.5,li(a))),await i.done,await n,He.pose("stand"),He.lookAt(Qe.group),dn(s),zd.forEach((a,c)=>{Ie.note("organ",a,{loud:.2,long:c===3?4:1.1,late:c*.95,wet:1}),Ie.note("organ",a-12,{loud:.1,long:c===3?4:1.1,late:c*.95,wet:1})}),Ie.mood("home",{loud:.5,open:1e3,seconds:3}),He.pose("lift",.55),j.wait(1).then(()=>Qe.pose("reach",.7)),qe(fn,j.isTall?{x:-1.5,y:1.7,z:7.6,tx:.75,ty:.75}:{x:-1.7,y:1.8,z:6.4,tx:.95,ty:1.2},9,xn),await j.wait(.5),await ls.tell("next",{rest:.8});let{x:r,y:o}=zx(He.lantern.position(Nt()));document.body.classList.remove("morning"),di.river.set({loud:0},2),await nt.end({from:{x:r,y:o,size:60}}),Jn="over"}globalThis.film=Object.assign(j,{words:nt,view:_n,space:jt,look:Fn,guests:cx,pictures:yc,S:ft,places:bn,eye:An,onPage:Wr,onStand:mi,async to(i,e=240){j.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await j.run(.05,.05);return j.isBlind=!1,t}});Object.defineProperties(j,{act:{get:()=>Jn},line:{get:()=>document.getElementById("together-line").textContent}});bn.elif.off=8;Kf(0,!0);document.fonts?.load?.("400 24px Fraunces").catch(()=>{});j.start(St);Uf(0);await j.wait(.25);for(let i of[cS,lS,uS,dS,fS,pS,mS,gS,xS,vS,MS])await i();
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
