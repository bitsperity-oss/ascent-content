await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var l0=0,Ju=1,h0=2;var Cr=1,u0=2,Po=3,Ks=0,Gn=1,Pe=2,Ir=0,Do=1,_i=2,Ku=3,ju=4,Tl=5;var Lr=100,d0=101,f0=102,p0=103,m0=104,g0=200,Al=201,x0=202,v0=203,Qu=204,Ia=205,y0=206,_0=207,b0=208,M0=209,w0=210,S0=211,E0=212,T0=213,A0=214,tl=0,el=1,nl=2,go=3,il=4,sl=5,rl=6,ol=7,td=0,R0=1,C0=2,Ki=0,ed=1,nd=2,id=3,sd=4,rd=5,od=6,ad=7,ku="attached",I0="detached",cd=300,_s=301,js=302,La=303,Pa=304,xs=1e3,Xi=1001,al=1002,ke=1003,Rl=1004;var ld=1005;var cn=1006,L0=1007;var Pi=1008;var Kn=1009,hd=1010,ud=1011,No=1012,Cl=1013,oi=1014,bn=1015,jn=1016,Il=1017,Ll=1018,Pr=1020,dd=35902,fd=35899,pd=1021,md=1022,ai=1023,Zi=1026,ji=1027,Uo=1028,Pl=1029,Qs=1030,Dl=1031;var Nl=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,zl=36196,kl=37492,Hl=37496,Vl=37488,Gl=37489,Oa=37490,Wl=37491,ql=37808,Xl=37809,Yl=37810,Zl=37811,$l=37812,Jl=37813,Kl=37814,jl=37815,Ql=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,rh=36492,oh=36494,ah=36495,ch=36283,lh=36284,Ba=36285,hh=36286;var la=2300,cl=2301,Kc=2302,Hu=2303,Vu=2400,Gu=2401,Wu=2402;var P0=3200;var uh=0,D0=1,Wn="",Hn="srgb",Mr="srgb-linear",ha="linear",Se="srgb";var jc=7680;var N0=519,U0=512,F0=513,O0=514,gd=515,B0=516,z0=517,xd=518,vd=519,yd=35044,Fo=35048;var _d="300 es",xi=2e3,xo=2001;function $x(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jx.Float16Array=Float16Array);function Kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=vo("canvas");return i.style.display="block",i}var Sp={},yo=null;function ua(...i){let t="THREE."+i.shift();yo?yo("log",t,...i):console.log(t,...i)}function H0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=H0(i);let t="THREE."+i.shift();if(yo)yo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=H0(i);let t="THREE."+i.shift();if(yo)yo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yi(...i){let t=i.join(" ");t in Sp||(Sp[t]=!0,Wt(...i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var G0={[tl]:tl,[nl]:rl,[il]:il,[go]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:go},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fu=Math.PI/180,ll=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function jx(i,t){return(i%t+t)%t}function pu(i,t,e){return(1-e)*i+e*t}function dh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function q0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(u!==y||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*y;p<0&&(f=-f,d=-d,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let b=Math.acos(p),w=Math.sin(b);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+y*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+y*a;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new G,Ep=new Ke,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],b=s[1],w=s[4],M=s[7],T=s[2],E=s[5],v=s[8];return r[0]=o*y+a*b+c*T,r[3]=o*p+a*w+c*E,r[6]=o*m+a*M+c*v,r[1]=l*y+h*b+u*T,r[4]=l*p+h*w+u*E,r[7]=l*m+h*M+u*v,r[2]=f*y+d*b+g*T,r[5]=f*p+d*w+g*E,r[8]=f*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new $t,Tp=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=mo(s.r),s.g=mo(s.g),s.b=mo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var ue=Qx();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $r,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$r===void 0&&($r=vo("canvas")),$r.width=t.width,$r.height=t.height;let s=$r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t1=0,_o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var e1=0,vu=new G,Dn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=cn,o=Pi,a=ai,c=Kn,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=tr(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=cd;Dn.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,T=(m+1)/2,E=(h+f)/4,v=(u+y)/4,S=(g+p)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),r=1/Jr.setFromMatrixColumn(t,1).length(),o=1/Jr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n1,t,i1)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),zs.crossVectors(n,ei),zs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),zs.crossVectors(n,ei)),zs.normalize(),bc.crossVectors(ei,zs),s[0]=zs.x,s[4]=bc.x,s[8]=ei.x,s[1]=zs.y,s[5]=bc.y,s[9]=ei.y,s[2]=zs.z,s[6]=bc.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],b=n[3],w=n[7],M=n[11],T=n[15],E=s[0],v=s[4],S=s[8],I=s[12],D=s[1],O=s[5],z=s[9],C=s[13],N=s[2],B=s[6],$=s[10],W=s[14],k=s[3],V=s[7],J=s[11],ct=s[15];return r[0]=o*E+a*D+c*N+l*k,r[4]=o*v+a*O+c*B+l*V,r[8]=o*S+a*z+c*$+l*J,r[12]=o*I+a*C+c*W+l*ct,r[1]=h*E+u*D+f*N+d*k,r[5]=h*v+u*O+f*B+d*V,r[9]=h*S+u*z+f*$+d*J,r[13]=h*I+u*C+f*W+d*ct,r[2]=g*E+y*D+p*N+m*k,r[6]=g*v+y*O+p*B+m*V,r[10]=g*S+y*z+p*$+m*J,r[14]=g*I+y*C+p*W+m*ct,r[3]=b*E+w*D+M*N+T*k,r[7]=b*v+w*O+M*B+T*V,r[11]=b*S+w*z+M*$+T*J,r[15]=b*I+w*C+M*W+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],p=t[11],m=t[15],b=c*d-l*f,w=a*d-l*u,M=a*f-c*u,T=o*d-l*h,E=o*f-c*h,v=o*u-a*h;return e*(y*b-p*w+m*M)-n*(g*b-p*T+m*E)+s*(g*w-y*T+m*v)-r*(g*M-y*E+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],p=t[14],m=t[15],b=e*a-n*o,w=e*c-s*o,M=e*l-r*o,T=n*c-s*a,E=n*l-r*a,v=s*l-r*c,S=h*y-u*g,I=h*p-f*g,D=h*m-d*g,O=u*p-f*y,z=u*m-d*y,C=f*m-d*p,N=b*C-w*z+M*O+T*D-E*I+v*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(a*C-c*z+l*O)*B,t[1]=(s*z-n*C-r*O)*B,t[2]=(y*v-p*E+m*T)*B,t[3]=(f*E-u*v-d*T)*B,t[4]=(c*D-o*C-l*I)*B,t[5]=(e*C-s*D+r*I)*B,t[6]=(p*M-g*v-m*w)*B,t[7]=(h*v-f*M+d*w)*B,t[8]=(o*z-a*D+l*S)*B,t[9]=(n*D-e*z-r*S)*B,t[10]=(g*E-y*M+m*b)*B,t[11]=(u*M-h*E-d*b)*B,t[12]=(a*I-o*O-c*S)*B,t[13]=(e*O-n*I+s*S)*B,t[14]=(y*w-g*T-p*b)*B,t[15]=(h*T-u*w+f*b)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,p=o*u,m=a*u,b=c*l,w=c*h,M=c*u,T=n.x,E=n.y,v=n.z;return s[0]=(1-(y+m))*T,s[1]=(d+M)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+m))*E,s[6]=(p+b)*E,s[7]=0,s[8]=(g+w)*v,s[9]=(p-b)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Jr.set(s[0],s[1],s[2]).length(),a=Jr.set(s[4],s[5],s[6]).length(),c=Jr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let l=1/o,h=1/a,u=1/c;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===xo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===xi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===xo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Jr=new G,Si=new Kt,n1=new G(0,0,0),i1=new G(1,1,1),zs=new G,bc=new G,ei=new G,Rp=new Kt,Cp=new Ke,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s1=0,Ip=new G,Kr=new Ke,us=new Kt,Mc=new G,jo=new G,r1=new G,o1=new Ke,Lp=new G(1,0,0),Pp=new G(0,1,0),Dp=new G(0,0,1),Np={type:"added"},a1={type:"removed"},jr={type:"childadded",child:null},yu={type:"childremoved",child:null},_u=!0,bu=!0,Qe=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Nn,n=new Ke,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new $t}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=_u,this.matrixWorldAutoUpdate=bu,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(Lp,t)}rotateY(t){return this.rotateOnAxis(Pp,t)}rotateZ(t){return this.rotateOnAxis(Dp,t)}translateOnAxis(t,e){return Ip.copy(t).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lp,t)}translateY(t){return this.translateOnAxis(Pp,t)}translateZ(t){return this.translateOnAxis(Dp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mc.copy(t):Mc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(jo,Mc,this.up):us.lookAt(Mc,jo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(us),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Np),jr.child=t,this.dispatchEvent(jr),jr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a1),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Np),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,r1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,o1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_u=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu=t}};Qe.DEFAULT_UP=new G(0,1,0);var Je=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Mu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=jx(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mu(o,r,t+1/3),this.g=Mu(o,r,t),this.b=Mu(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=X0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return ue.workingToColorSpace(Pn.copy(this),t),Math.round(le(Pn.r*255,0,255))*65536+Math.round(le(Pn.g*255,0,255))*256+Math.round(le(Pn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Hn){ue.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(xr),Ei.s===0&&(Ei.h=xr.h),xr.s===0&&(xr.h=Ei.h);let n=pu(Ei.h,xr.h,e),s=pu(Ei.s,xr.s,e),r=pu(Ei.l,xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Vt;Vt.NAMES=X0;var Ci=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new G,ds=new G,wu=new G,fs=new G,Qr=new G,to=new G,Up=new G,Su=new G,Eu=new G,Tu=new G,Au=new ge,Ru=new ge,Cu=new ge,wo=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),ds.subVectors(n,e),wu.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(ds),c=Ti.dot(wu),l=ds.dot(ds),h=ds.dot(wu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,n),Cu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Au,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Cu,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),ds.subVectors(t,e),Ti.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ti.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),to.subVectors(r,n),Su.subVectors(t,n);let c=Qr.dot(Su),l=to.dot(Su);if(c<=0&&l<=0)return e.copy(n);Eu.subVectors(t,s);let h=Qr.dot(Eu),u=to.dot(Eu);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Qr,o);Tu.subVectors(t,r);let d=Qr.dot(Tu),g=to.dot(Tu);if(g>=0&&d<=g)return e.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(to,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Up.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Up,a);let m=1/(p+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(Qr,o).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qo),Sc.subVectors(this.max,Qo),eo.subVectors(t.a,Qo),no.subVectors(t.b,Qo),io.subVectors(t.c,Qo),!Iu(l1,eo,no,io,Sc)))return!1;ks.subVectors(no,eo),Hs.subVectors(io,no),vr.subVectors(eo,io);let e=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-vr.z,vr.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,vr.z,0,-vr.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-vr.y,vr.x,0];return Iu(e,eo,no,io,Sc)?(Ec.crossVectors(ks,Hs),e=[Ec.x,Ec.y,Ec.z],Iu(e,eo,no,io,Sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ps=[new G,new G,new G,new G,new G,new G,new G,new G],Ai=new G,wc=new Ii,eo=new G,no=new G,io=new G,ks=new G,Hs=new G,vr=new G,Qo=new G,Sc=new G,Ec=new G,yr=new G,l1=[1,0,0,0,1,0,0,0,1];function Iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yr.fromArray(i,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),c=t.dot(yr),l=e.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nn=new G,Tc=new Ct,h1=0,mn=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tc.fromBufferAttribute(this,e),Tc.applyMatrix3(t),this.setXY(e,Tc.x,Tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):W0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):q0(t,this.array)}};var pa=class extends mn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ma=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ga=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},u1=new Ii,ta=new G,Lu=new G,Ji=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(Lu)),this.expandByPoint(ta.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d1=0,gi=new Kt,Pu=new Qe,so=new G,ni=new Ii,ea=new Ii,Wi=new G,Ac=new G,Rc=new G,Fe=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($x(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Pu.lookAt(t),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,ni.min),Rc.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Ac.addVectors(ni.min,ea.min),Rc.addVectors(ni.max,ea.max),ni.expandByPoint(Ac),ni.expandByPoint(Rc)):(ni.expandByPoint(ea.min),ni.expandByPoint(ea.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wi.fromBufferAttribute(a,l),c&&(so.fromBufferAttribute(t,l),Wi.add(so)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new G,c[I]=new G;let h=new G,u=new G,f=new G,d=new Ct,g=new Ct,y=new Ct,p=new G,m=new G;function b(I,D,O){l[I]=l[D]=l[O]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),y.fromBufferAttribute(r,O),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let z=1/(g.x*y.y-y.x*g.y);isFinite(z)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(z),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(z),a[I].add(p),a[D].add(p),a[O].add(p),c[I].add(m),c[D].add(m),c[O].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,D=w.length;I<D;++I){let O=w[I],z=O.start,C=O.count;for(let N=z,B=Math.min(t.count,z+C);N<B;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new G,T=new G,E=new G,v=new G;function S(I){E.fromBufferAttribute(s,I),v.copy(E);let D=a[I];M.copy(D),M.sub(E.multiplyScalar(E.dot(D))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,D);let z=T.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,D=n.count;I<D;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new mn(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yd,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=tr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new G,xa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):W0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):q0(t,this.data.array)}},Du=new G,f1=new G,p1=new $t,Ri=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Du.subVectors(n,e).cross(f1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p1.getNormalMatrix(t),s=this.coplanarPoint(Du).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m1=0,vs=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Do,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=Ia,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wr=class extends vs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ro,na=new G,oo=new G,ao=new G,co=new Ct,ia=new Ct,Y0=new Kt,Cc=new G,sa=new G,Ic=new G,Op=new Ct,Nu=new Ct,Bp=new Ct,So=class extends Qe{constructor(t=new wr){if(super(),this.isSprite=!0,this.type="Sprite",ro===void 0){ro=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dl(e,5);ro.setIndex([0,1,2,0,2,3]),ro.setAttribute("position",new xa(n,3,0,!1)),ro.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=ro,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),Y0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ao.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Lc(Cc.set(-.5,-.5,0),ao,o,oo,s,r),Lc(sa.set(.5,-.5,0),ao,o,oo,s,r),Lc(Ic.set(.5,.5,0),ao,o,oo,s,r),Op.set(0,0),Nu.set(1,0),Bp.set(1,1);let a=t.ray.intersectTriangle(Cc,sa,Ic,!1,na);if(a===null&&(Lc(sa.set(-.5,.5,0),ao,o,oo,s,r),Nu.set(0,1),a=t.ray.intersectTriangle(Cc,Ic,sa,!1,na),a===null))return;let c=t.ray.origin.distanceTo(na);c<t.near||c>t.far||e.push({distance:c,point:na.clone(),uv:wo.getInterpolation(na,Cc,sa,Ic,Op,Nu,Bp,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Lc(i,t,e,n,s,r){co.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*co.x-s*co.y,ia.y=s*co.x+r*co.y):ia.copy(co),i.copy(t),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(Y0)}var ms=new G,Uu=new G,Pc=new G,Dc=new G,Eo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uu.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),Dc.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pc),a=Dc.dot(this.direction),c=-Dc.dot(Pc),l=Dc.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uu).addScaledVector(Pc,f),d}intersectSphere(t,e){if(t.radius<0)return null;ms.subVectors(t.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,y=e.y-o.y,p=e.z-o.z,m=n.x-o.x,b=n.y-o.y,w=n.z-o.z,M=Math.abs(c),T=Math.abs(l),E=Math.abs(h),v,S,I,D,O,z,C,N,B,$,W,k;if(M>=T&&M>=E?(I=c,z=u,B=g,k=m,c>=0?(v=l,S=h,D=f,O=d,C=y,N=p,$=b,W=w):(v=h,S=l,D=d,O=f,C=p,N=y,$=w,W=b)):T>=E?(I=l,z=f,B=y,k=b,l>=0?(v=h,S=c,D=d,O=u,C=p,N=g,$=w,W=m):(v=c,S=h,D=u,O=d,C=g,N=p,$=m,W=w)):(I=h,z=d,B=p,k=w,h>=0?(v=c,S=l,D=u,O=f,C=g,N=y,$=m,W=b):(v=l,S=c,D=f,O=u,C=y,N=g,$=b,W=m)),I===0)return null;let V=v/I,J=S/I,ct=1/I,dt=D-V*z,Dt=O-J*z,et=C-V*B,ht=N-J*B,vt=$-V*k,At=W-J*k,_t=vt*ht-At*et,It=dt*At-Dt*vt,ve=et*Dt-ht*dt;if(s){if(_t<0||It<0||ve<0)return null}else if((_t<0||It<0||ve<0)&&(_t>0||It>0||ve>0))return null;let zt=_t+It+ve;if(zt===0)return null;let ae=ct*(_t*z+It*B+ve*k);return(zt>0?ae<0:ae>0)?null:this.at(ae/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zp=new Kt,_r=new Eo,Nc=new Ji,kp=new G,Uc=new G,Fc=new G,Oc=new G,Hp=new G,Vp=new G,Gp=new G,Bc=new Ct,zc=new Ct,kc=new Ct,Fu=new ge,Hc=new ge,Wp=new G,Vc=new G,jt=class extends Qe{constructor(t=new Fe,e=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Hc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Fu.fromBufferAttribute(o[l],e),a?Hc.addScaledVector(Fu,u):Hc.addScaledVector(Fu.sub(n),u))}n.add(Hc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(Nc.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Nc,kp)===null||_r.origin.distanceToSquared(kp)>(t.far-t.near)**2))&&(zp.copy(r).invert(),_r.copy(t.ray).applyMatrix4(zp),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=b,T=w;M<T;M+=3){let E=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);s=Gc(this,m,t,n,l,h,u,E,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let b=a.getX(p),w=a.getX(p+1),M=a.getX(p+2);s=Gc(this,o,t,n,l,h,u,b,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=b,T=w;M<T;M+=3){let E=M,v=M+1,S=M+2;s=Gc(this,m,t,n,l,h,u,E,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let b=p,w=p+1,M=p+2;s=Gc(this,o,t,n,l,h,u,b,w,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function g1(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ks,a),c===null)return null;Vc.copy(a),Vc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vc);return l<e.near||l>e.far?null:{distance:l,point:Vc.clone(),object:i}}function Gc(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Uc),i.getVertexAttribute("position",c,Fc),i.getVertexAttribute("position",l,Oc);let h=g1(i,t,e,n,Uc,Fc,Oc,Wp);if(h){let u=new G;wo.getBarycoord(Wp,Uc,Fc,Oc,u),s&&(i.getVertexAttribute("uv",a,Bc),i.getVertexAttribute("uv",c,zc),i.getVertexAttribute("uv",l,kc),h.uv=new Ct().addScaledVector(Bc,u.x).addScaledVector(zc,u.y).addScaledVector(kc,u.z)),r&&(i.getVertexAttribute("uv1",a,Bc),i.getVertexAttribute("uv1",c,zc),i.getVertexAttribute("uv1",l,kc),h.uv1=new Ct().addScaledVector(Bc,u.x).addScaledVector(zc,u.y).addScaledVector(kc,u.z)),o&&(i.getVertexAttribute("normal",a,Hp),i.getVertexAttribute("normal",c,Vp),i.getVertexAttribute("normal",l,Gp),h.normal=new G().addScaledVector(Hp,u.x).addScaledVector(Vp,u.y).addScaledVector(Gp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};wo.getNormal(Uc,Fc,Oc,f.normal),h.face=f,h.barycoord=u}return h}var ra=new ge,qp=new ge,Xp=new ge,Yp=new ge,oa=new ge,Wc=new G,Ou=new Ji,Zp=new Kt,Bu=new Eo,va=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wc),this.boundingBox.expandByPoint(Wc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wc),this.boundingSphere.expandByPoint(Wc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(s),t.ray.intersectsSphere(Ou)!==!1&&(Zp.copy(s).invert(),Bu.copy(t.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===I0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;qp.fromBufferAttribute(s.attributes.skinIndex,t),Xp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ra.copy(e),e.set(0,0,0,0)):(ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xp.getComponent(r);if(o!==0){let a=qp.getComponent(r);Yp.copy(ra).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Yp,o)}}return e.isVector4&&(e.w=ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Ao=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ke,h=ke,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=new Kt,x1=new Kt,ya=class i{constructor(t=[],e=[]){this.uuid=tr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:x1;$p.multiplyMatrices(a,e[r]),$p.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vi(e,t,t,ai,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Wt("Skeleton: No bone found with UUID:",r),o=new Ao),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},yi=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lo=new Kt,Jp=new Kt,qc=[],Kp=new Ii,v1=new Kt,aa=new jt,ca=new Ji,Gs=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),Kp.copy(t.boundingBox).applyMatrix4(lo),this.boundingBox.union(Kp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),ca.copy(t.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),Jp.multiplyMatrices(n,lo),aa.matrixWorld=Jp,aa.raycast(t,qc);for(let o=0,a=qc.length;o<a;o++){let c=qc[o];c.instanceId=r,c.object=this,e.push(c)}qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Uo,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new Ji,y1=new Ct(.5,.5),Xc=new G,Ws=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],b=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,m-g,T-b).normalize(),s[1].setComponents(l+o,d+h,m+g,T+b).normalize(),s[2].setComponents(l+a,d+u,m+y,T+w).normalize(),s[3].setComponents(l-a,d-u,m-y,T-w).normalize(),n)s[4].setComponents(c,f,p,M).normalize(),s[5].setComponents(l-c,d-f,m-p,T-M).normalize();else if(s[4].setComponents(l-c,d-f,m-p,T-M).normalize(),e===xi)s[5].setComponents(l+c,d+f,m+p,T+M).normalize();else if(e===xo)s[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=y1.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xc.x=s.normal.x>0?t.max.x:t.min.x,Xc.y=s.normal.y>0?t.max.y:t.min.y,Xc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new Kt,fl=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _a=class extends Dn{constructor(t=[],e=_s,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends Dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Dn{constructor(t,e,n=oi,s,r,o,a=ke,c=ke,l,h=Zi,u=1){if(h!==Zi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends Li{constructor(t,e=oi,n=_s,s,r,o=ke,a=ke,c,l=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(y,p,m,b,w,M,T,E,v,S,I){let D=M/v,O=T/S,z=M/2,C=T/2,N=E/2,B=v+1,$=S+1,W=0,k=0,V=new G;for(let J=0;J<$;J++){let ct=J*O-C;for(let dt=0;dt<B;dt++){let Dt=dt*D-z;V[y]=Dt*b,V[p]=ct*w,V[m]=N,l.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[m]=E>0?1:-1,h.push(V.x,V.y,V.z),u.push(dt/v),u.push(1-J/S),W+=1}}for(let J=0;J<S;J++)for(let ct=0;ct<v;ct++){let dt=f+ct+B*J,Dt=f+ct+B*(J+1),et=f+(ct+1)+B*(J+1),ht=f+(ct+1)+B*J;c.push(dt,Dt,ht),c.push(Dt,et,ht),k+=6}a.addGroup(d,k,I),d+=k,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],p=n/2,m=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function b(){let M=new G,T=new G,E=0,v=(e-t)/n;for(let S=0;S<=r;S++){let I=[],D=S/r,O=D*(e-t)+t;for(let z=0;z<=s;z++){let C=z/s,N=C*c+a,B=Math.sin(N),$=Math.cos(N);T.x=O*B,T.y=-D*n+p,T.z=O*$,u.push(T.x,T.y,T.z),M.set(B,v,$).normalize(),f.push(M.x,M.y,M.z),d.push(C,1-D),I.push(g++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let D=y[I][S],O=y[I+1][S],z=y[I+1][S+1],C=y[I][S+1];(t>0||I!==0)&&(h.push(D,O,C),E+=3),(e>0||I!==r-1)&&(h.push(O,z,C),E+=3)}l.addGroup(m,E,0),m+=E}function w(M){let T=g,E=new Ct,v=new G,S=0,I=M===!0?t:e,D=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*D,0),f.push(0,D,0),d.push(.5,.5),g++;let O=g;for(let z=0;z<=s;z++){let N=z/s*c+a,B=Math.cos(N),$=Math.sin(N);v.x=I*$,v.y=p*D,v.z=I*B,u.push(v.x,v.y,v.z),f.push(0,D,0),E.x=B*.5+.5,E.y=$*.5*D+.5,d.push(E.x,E.y),g++}for(let z=0;z<s;z++){let C=T+z,N=O+z;M===!0?h.push(N,N+1,C):h.push(N+1,N,C),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wa=class i extends Fe{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new G,f=new Ct,d=new G,g=new G,y=new G,p=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:p=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let b=0;b<=e;b++){let w=n+b*h*s,M=Math.sin(w),T=Math.cos(w);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),f.x=b/e,f.y=E/(t.length-1),a.push(f.x,f.y);let v=c[3*E+0]*M,S=c[3*E+1],I=c[3*E+0]*T;l.push(v,S,I)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let M=w+b*t.length,T=M,E=M+t.length,v=M+t.length+1,S=M+1;r.push(T,E,S),r.push(v,S,E)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ii=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let b=m*f-o;for(let w=0;w<l;w++){let M=w*u-r;g.push(M,-b,0),y.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let w=b+l*m,M=b+l*(m+1),T=b+1+l*(m+1),E=b+1+l*m;d.push(w,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Er=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new G,d=new G,g=new G;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let m=0;m<=s;m++){let b=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(b),d.y=(t+e*Math.cos(p))*Math.sin(b),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,b=(s+1)*(y-1)+p-1,w=(s+1)*(y-1)+p,M=(s+1)*y+p;c.push(m,b,M),c.push(b,w,M)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qp(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=Dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Z0={clone:Dr,merge:Un},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=_1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=t,a=2*e-n;break;case Wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=t,c=2*n-e;break;case Wu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,b=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*y+.5*g,M=d*p-d*y;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+b*o[l+T]+w*o[c+T]+M*o[u+T];return r}},gl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},xl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*y+o[c+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let y=o[l+g],p=o[c+g],m=d*f+g*2,b=u[m],w=u[m+1],M=t*f+g*2,T=h[M],E=h[M+1],v=S1(n,e,b,T,s);r[g]=$0(v,y,w,E,p)}return r}};function $0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function w1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function S1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=w1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yc(t.settings)&&(n.settings={inTangents:ho(t.settings.inTangents,Array),outTangents:ho(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break;case Hu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return Hu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yc(this.settings)&&(t0(this.settings.inTangents,t),t0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yc(this.settings)&&(e0(this.settings.inTangents,t),e0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Kx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function e0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=cl;var Ys=class extends ri{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=la;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var _l=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var bl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ta=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends ri{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=la;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Qc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(n0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!n0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function n0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},J0=new wl,Ro=class{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=new WeakMap,Sl=class extends Ro{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=uo.get(o);u===void 0&&(u=[],uo.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=vo("img");function c(){h(),e&&e(this);let u=uo.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}uo.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Qc.remove(`image:${t}`);let f=uo.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}uo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qc.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Tr=class extends Ro{constructor(t){super(t)}load(t,e,n,s){let r=new Dn,o=new Sl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Co=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ar=class extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zu=new Kt,i0=new G,s0=new G,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;i0.setFromMatrixPosition(t.matrixWorld),e.position.copy(i0),s0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(s0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===xo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zc=new G,$c=new Ke,qi=new G,Ra=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zc,$c,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,$c,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zc,$c,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,$c,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new G,r0=new Ct,o0=new Ct,sn=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,r0,o0),e.subVectors(o0,r0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qu=class extends Aa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Io=class extends Co{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Rr=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xu=class extends Aa{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fo=-90,po=1,Lo=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(fo,po,t,e);s.layers=this.layers,this.add(s);let r=new sn(fo,po,t,e);r.layers=this.layers,this.add(r);let o=new sn(fo,po,t,e);o.layers=this.layers,this.add(o);let a=new sn(fo,po,t,e);a.layers=this.layers,this.add(a);let c=new sn(fo,po,t,e);c.layers=this.layers,this.add(c);let l=new sn(fo,po,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},El=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",E1=new RegExp("["+Md+"]","g"),wd="[^"+Md+"]",T1="[^"+Md.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",wd),R1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),L1=new RegExp("^"+A1+R1+C1+I1+"$"),P1=["material","materials","bones","map"],Jc=["__proto__","constructor","prototype"],Yu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=L1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jc.includes(n)||Jc.includes(e.objectIndex)||Jc.includes(s)||Jc.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Yu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bS=new Float32Array(1);var a0=new Kt,Ca=class{constructor(t,e,n=0,s=1/0){this.ray=new Eo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return a0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a0),this}intersectObject(t,e=!0,n=[]){return Zu(t,this,n,e),n.sort(c0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zu(t[s],this,n,e);return n.sort(c0),n}};function c0(i,t){return i.distance-t.distance}function Zu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zu(r[o],t,e,!0)}}var $u=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sd(i,t,e,n){let s=D1(n);switch(e){case pd:return i*t;case Uo:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case md:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case zl:case kl:case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Oa:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(i){switch(i){case Kn:case hd:return{byteLength:1,components:1};case No:case ud:case jn:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case oi:case Cl:case bn:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O1(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let y=f[d],p=f[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,y=f.length;g<y;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var B1=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,Qt={alphahash_fragment:B1,alphahash_pars_fragment:z1,alphamap_fragment:k1,alphamap_pars_fragment:H1,alphatest_fragment:V1,alphatest_pars_fragment:G1,aomap_fragment:W1,aomap_pars_fragment:q1,batching_pars_vertex:X1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:$1,bsdfs:J1,iridescence_fragment:K1,bumpmap_pars_fragment:j1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:ev,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Cv,envmap_vertex:yv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:wv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:qv,map_particle_fragment:Xv,map_particle_pars_fragment:Yv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Jv,morphcolor_vertex:Kv,morphnormal_vertex:jv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ty,normal_fragment_begin:ey,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:ly,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:dy,premultiplied_alpha_fragment:fy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:by,shadowmask_pars_fragment:My,skinbase_vertex:wy,skinning_pars_vertex:Sy,skinning_vertex:Ey,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Iy,transmission_fragment:Ly,transmission_pars_fragment:Py,uv_pars_fragment:Dy,uv_pars_vertex:Ny,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:Oy,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:ky,cube_vert:Hy,cube_frag:Vy,depth_vert:Gy,depth_frag:Wy,distance_vert:qy,distance_frag:Xy,equirect_vert:Yy,equirect_frag:Zy,linedashed_vert:$y,linedashed_frag:Jy,meshbasic_vert:Ky,meshbasic_frag:jy,meshlambert_vert:Qy,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:c_,meshtoon_vert:l_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Ha=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Ir});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=cn),new Lo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},gh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lo(1,10,null),this._boxMesh=new jt(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_s||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xh(i,t,e){return new Ha(i,{minFilter:Pi,generateMipmaps:t,type:jn,colorSpace:Mr,depthBuffer:e})}function Bo(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Gn,blending:Ir,depthTest:!1,depthWrite:!1})}function K0(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x_=256,Q0=256,v_=512,Ad=class{constructor(t){this._cubeMapGenerator=new gh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dh(6/r),16),x_),a=Math.min(2*o,Q0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xh(o,!1,!1),n.texture.minFilter=cn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_s||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dh(s),Q0),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y_(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ts={basic:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Un([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Un([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Un([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Un([Et.points,Et.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Un([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Un([Et.common,Et.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Un([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Un([Et.sprite,Et.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Un([Et.common,Et.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Un([Et.lights,Et.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ts.physical={uniforms:Un([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ph={r:0,b:0,g:0},__=new Kt,ym=new $t;ym.set(-1,0,0,0,1,0,0,0,1);function b_(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,g=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let v=E.mapping;(v===_s||v===js||v===La||v===Pa)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=t.get(E)}return E}function p(T){let E=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==S){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Ad(i)),v.renderTarget=g.fromTexture(E,S,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let E=!1,v=y(T);v===null?w(o,a):v&&v.isColor&&(w(v,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,E){let v=y(E);v&&v.isCubeTexture?(l===void 0&&(l=new jt(new qs(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Dr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ym),l.material.toneMapped=ue.getTransfer(v.colorSpace)!==Se,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new ii(2,2),new Oe({name:"BackgroundMaterial",uniforms:Dr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ue.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,E){T.getRGB(ph,bd(i)),e.buffers.color.setClear(ph.r,ph.g,ph.b,E,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),a=E,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:m,addToRenderList:b,dispose:M}}function M_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,z,C,N,B){let $=!1,W=u(O,N,C,z);r!==W&&(r=W,l(r.object)),$=d(O,N,C,B),$&&g(O,N,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(O,z,C,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,z,C,N){let B=N.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let W=O.isInstancedMesh===!0?O.id:0,k=$[W];k===void 0&&(k={},$[W]=k);let V=k[C.id];V===void 0&&(V={},k[C.id]=V);let J=V[B];return J===void 0&&(J=f(c()),V[B]=J),J}function f(O){let z=[],C=[],N=[];for(let B=0;B<e;B++)z[B]=0,C[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:N,object:O,attributes:{},index:null}}function d(O,z,C,N){let B=r.attributes,$=z.attributes,W=0,k=C.getAttributes();for(let V in k)if(k[V].location>=0){let ct=B[V],dt=$[V];if(dt===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(dt=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(dt=O.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function g(O,z,C,N){let B={},$=z.attributes,W=0,k=C.getAttributes();for(let V in k)if(k[V].location>=0){let ct=$[V];ct===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor));let dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),B[V]=dt,W++}r.attributes=B,r.attributesNum=W,r.index=N}function y(){let O=r.newAttributes;for(let z=0,C=O.length;z<C;z++)O[z]=0}function p(O){m(O,0)}function m(O,z){let C=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;C[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),B[O]!==z&&(i.vertexAttribDivisor(O,z),B[O]=z)}function b(){let O=r.newAttributes,z=r.enabledAttributes;for(let C=0,N=z.length;C<N;C++)z[C]!==O[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function w(O,z,C,N,B,$,W){W===!0?i.vertexAttribIPointer(O,z,C,B,$):i.vertexAttribPointer(O,z,C,N,B,$)}function M(O,z,C,N){y();let B=N.attributes,$=C.getAttributes(),W=z.defaultAttributeValues;for(let k in $){let V=$[k];if(V.location>=0){let J=B[k];if(J===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){let ct=J.normalized,dt=J.itemSize,Dt=t.get(J);if(Dt===void 0)continue;let et=Dt.buffer,ht=Dt.type,vt=Dt.bytesPerElement,At=ht===i.INT||ht===i.UNSIGNED_INT||J.gpuType===Cl;if(J.isInterleavedBufferAttribute){let _t=J.data,It=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ve=J.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let zt=0;zt<V.locationSize;zt++)m(V.location+zt,_t.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<V.locationSize;zt++)p(V.location+zt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let zt=0;zt<V.locationSize;zt++)w(V.location+zt,dt/V.locationSize,ht,ct,It*vt,(ve+dt/V.locationSize*zt)*vt,At)}else{if(J.isInstancedBufferAttribute){for(let _t=0;_t<V.locationSize;_t++)m(V.location+_t,J.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<V.locationSize;_t++)p(V.location+_t);i.bindBuffer(i.ARRAY_BUFFER,et);for(let _t=0;_t<V.locationSize;_t++)w(V.location+_t,dt/V.locationSize,ht,ct,dt*vt,dt/V.locationSize*_t*vt,At)}}else if(W!==void 0){let ct=W[k];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(V.location,ct);break;case 3:i.vertexAttrib3fv(V.location,ct);break;case 4:i.vertexAttrib4fv(V.location,ct);break;default:i.vertexAttrib1fv(V.location,ct)}}}}b()}function T(){I();for(let O in n){let z=n[O];for(let C in z){let N=z[C];for(let B in N){let $=N[B];for(let W in $)h($[W].object),delete $[W];delete N[B]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let z=n[O.id];for(let C in z){let N=z[C];for(let B in N){let $=N[B];for(let W in $)h($[W].object),delete $[W];delete N[B]}}delete n[O.id]}function v(O){for(let z in n){let C=n[z];for(let N in C){let B=C[N];if(B[O.id]===void 0)continue;let $=B[O.id];for(let W in $)h($[W].object),delete $[W];delete B[O.id]}}}function S(O){for(let z in n){let C=n[z],N=O.isInstancedMesh===!0?O.id:0,B=C[N];if(B!==void 0){for(let $ in B){let W=B[$];for(let k in W)h(W[k].object),delete W[k];delete B[$]}delete C[N],Object.keys(C).length===0&&delete n[z]}}}function I(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function w_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function S_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ai&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Kn&&v!==bn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:E}}function E_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ri,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,w=b*4,M=m.clippingState||null;c.value=M,M=h(g,f,w,d);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=d;w!==y;++w,M+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var tm=256,T_=3,A_=20,_m=256,bm=16,R_=3,C_=new G,I_=new Vt,vh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=C_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(I_));let p=new Lo(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,dh(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===js?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xh(t,!1,!1),n=Math.log2(t)-T_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=P_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-R_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function L_(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function P_(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function D_(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function N_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Pa)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Ha(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===La||d===Pa,y=d===_s||d===js;if(g||y){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new vh(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new vh(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===La?f.mapping=_s:d===Pa&&(f.mapping=js),f}function c(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function U_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,w=p.count>=65535?ga:ma,M=new w(Math.ceil(b/3)*6,1),T=M.array;if(y!==null){let v=y.array;m=y.version;for(let S=0,I=0;S<b;S+=3){let D=v[S+0],O=v[S+1],z=v[S+2];T[I++]=D,T[I++]=O,T[I++]=O,T[I++]=z,T[I++]=z,T[I++]=D}}else{m=p.version;for(let v=0,S=0;v<b;v+=3){let I=v+0,D=v+1,O=v+2;T[S++]=I,T[S++]=D,T[S++]=D,T[S++]=O,T[S++]=O,T[S++]=I}}M.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,M)}function f(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function O_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function B_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*u),v=new da(E,M,T,u);v.type=bn,v.needsUpdate=!0;let S=w*4;for(let D=0;D<u;D++){let O=p[D],z=m[D],C=b[D],N=M*T*4*D;for(let B=0;B<O.count;B++){let $=B*S;d===!0&&(s.fromBufferAttribute(O,B),E[N+$+0]=s.x,E[N+$+1]=s.y,E[N+$+2]=s.z,E[N+$+3]=0),g===!0&&(s.fromBufferAttribute(z,B),E[N+$+4]=s.x,E[N+$+5]=s.y,E[N+$+6]=s.z,E[N+$+7]=0),y===!0&&(s.fromBufferAttribute(C,B),E[N+$+8]=s.x,E[N+$+9]=s.y,E[N+$+10]=s.z,E[N+$+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ct(M,T)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var H_={[ed]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[sd]:"ACES_FILMIC_TONE_MAPPING",[od]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};function V_(i,t,e,n,s,r){let o=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Fe;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new Rr(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,b=null,w=[],M=!1,T=performance.now();this.setSize=function(E,v){o.setSize(E,v),a!==null&&a.setSize(E,v),c!==null&&c.setSize(E,v);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(E,v)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;let v=o.width,S=o.height;w.length>0&&a===null&&(a=new Vn(v,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(v,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(D=>D.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&l===null&&(l=new Li(v,S),r===!0&&(l.format=ji,l.type=Pr)),o.dispose(),o.depthTexture=I?l:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let D=0;D<w.length;D++){let O=w[D];O.setSize&&O.setSize(v,S),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(E,v){if(p||E.toneMapping===Ki&&w.length===0)return!1;if(b=v,v!==null){let S=v.width,I=v.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return M===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ki,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,p=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let I=o,D=a;for(let O=0;O<w.length;O++){let z=w[O];z.enabled!==!1&&(z.render(E,D,I,S),z.needsSwap!==!1&&(I=D,D=D===a?c:a))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,u.defines={},ue.getTransfer(g)===Se&&(u.defines.SRGB_TRANSFER="");let O=H_[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(b),E.render(f,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Mm=new Dn,wm=new Li(1,1),Sm=new ba(1),Em=new da,Tm=new fa,Am=new _a,em=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function zo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _h(i,t){let e=nm[t];e===void 0&&(e=new Int32Array(t),nm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;rm.set(n),i.uniformMatrix2fv(this.addr,!1,rm),hn(e,n)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;sm.set(n),i.uniformMatrix3fv(this.addr,!1,sm),hn(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),hn(e,n)}}function J_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function tb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function bh(i){return i.version===0&&(i.compareFunction=vd,i.needsUpdate=!0),i}function sb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bh(wm):r=Mm,e.setTexture2D(t||r,s)}function rb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tm,s)}function ob(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bh(Sm):r=Am,e.setTextureCube(t||r,s)}function ab(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Em,s)}function cb(i){switch(i){case 5126:return G_;case 35664:return W_;case 35665:return q_;case 35666:return X_;case 35674:return Y_;case 35675:return Z_;case 35676:return $_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return j_;case 35669:case 35673:return Q_;case 5125:return tb;case 36294:return eb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(i,t){i.uniform1fv(this.addr,t)}function hb(i,t){let e=zo(t,this.size,2);i.uniform2fv(this.addr,e)}function ub(i,t){let e=zo(t,this.size,3);i.uniform3fv(this.addr,e)}function db(i,t){let e=zo(t,this.size,4);i.uniform4fv(this.addr,e)}function fb(i,t){let e=zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pb(i,t){let e=zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mb(i,t){let e=zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gb(i,t){i.uniform1iv(this.addr,t)}function xb(i,t){i.uniform2iv(this.addr,t)}function vb(i,t){i.uniform3iv(this.addr,t)}function yb(i,t){i.uniform4iv(this.addr,t)}function _b(i,t){i.uniform1uiv(this.addr,t)}function bb(i,t){i.uniform2uiv(this.addr,t)}function Mb(i,t){i.uniform3uiv(this.addr,t)}function wb(i,t){i.uniform4uiv(this.addr,t)}function Sb(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bh(wm):o=Mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Eb(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tm,r[o])}function Tb(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bh(Sm):o=Am;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ab(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Em,r[o])}function Rb(i){switch(i){case 5126:return lb;case 35664:return hb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return xb;case 35668:case 35672:return vb;case 35669:case 35673:return yb;case 5125:return _b;case 36294:return bb;case 36295:return Mb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cb(e.type)}},Cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rb(e.type)}},Id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function om(i,t){i.seq.push(t),i.map[t.id]=t}function Cb(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){om(e,l===void 0?new Rd(a,i,t):new Cd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Id(a),om(e,u)),e=u}}}var Oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Cb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function am(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ib=37297,Lb=0;function Pb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cm=new $t;function Db(i){ue._getMatrix(cm,ue.workingColorSpace,i);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Pb(i.getShaderSource(t),a)}else return r}function Nb(i,t){let e=Db(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ub={[ed]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[sd]:"ACESFilmic",[od]:"AgX",[ad]:"Neutral",[rd]:"Custom"};function Fb(i,t){let e=Ub[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mh=new G;function Ob(){ue.getLuminanceCoefficients(mh);let i=mh.x.toFixed(4),t=mh.y.toFixed(4),e=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function zb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ka(i){return i!==""}function hm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function um(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(Hb,Vb)}function Vb(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ld(e)}var Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(i){return i.replace(Gb,Wb)}function Wb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qb={[Cr]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function Xb(i){return qb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yb={[js]:"ENVMAP_MODE_REFRACTION"};function Zb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $b={[td]:"ENVMAP_BLENDING_MULTIPLY",[R0]:"ENVMAP_BLENDING_MIX",[C0]:"ENVMAP_BLENDING_ADD"};function Jb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$b[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Xb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zb(e),u=Jb(e),f=Bb(e),d=zb(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(y=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?Fb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Nb("linearToOutputTexel",e.outputColorSpace),Ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=Ld(o),o=hm(o,e),o=um(o,e),a=Ld(a),a=hm(a,e),a=um(a,e),o=dm(o),a=dm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+y+o,w=m+p+a,M=am(s,s.VERTEX_SHADER,b),T=am(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",N=O.trim(),B=z.trim(),$=C.trim(),W=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let V=lm(s,M,"vertex"),J=lm(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+V+`
`+J)}else N!==""?Wt("WebGLProgram: Program Info Log:",N):(B===""||$==="")&&(k=!1);k&&(D.diagnostics={runnable:W,programLog:N,vertexShader:{log:B,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new Oo(s,g),S=kb(s,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ib)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var jb=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dd(t),e.set(t,n)),n}},Dd=class{constructor(t){this.id=jb++,this.code=t,this.usedTimes=0}};function Qb(i){return i===Qs||i===Oa||i===Ba}function tM(i,t,e,n,s,r){let o=new bo,a=new Pd,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,D,O,z){let C=D.fog,N=O.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||B,$),k=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=J!==void 0?J.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let Dt,et,ht,vt;if(k){let St=ts[k];Dt=St.vertexShader,et=St.fragmentShader}else{Dt=v.vertexShader,et=v.fragmentShader;let St=a.getVertexShaderStage(v),ie=a.getFragmentShaderStage(v);a.update(v,St,ie),ht=St.id,vt=ie.id}let At=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,zt=!!v.map,ae=!!v.matcap,we=!!W,re=we&&W.isPMREMTexture===!0,Ve=!!v.aoMap,Ae=!!v.lightMap,Xt=!!v.bumpMap&&v.wireframe===!1,me=!!v.normalMap,ye=!!v.displacementMap,ne=!!v.emissiveMap,An=!!v.metalnessMap,Jn=!!v.roughnessMap,Ze=v.anisotropy>0,Y=v.clearcoat>0,Rn=v.diffuseRoughness>0,be=v.dispersion>0,Ie=v.retroreflectivity>0,bt=v.iridescence>0,qe=v.sheen>0,Ot=v.transmission>0,F=Ze&&!!v.anisotropyMap,_=Y&&!!v.clearcoatMap,x=Y&&!!v.clearcoatNormalMap,R=Y&&!!v.clearcoatRoughnessMap,P=Rn&&!!v.diffuseRoughnessMap,U=bt&&!!v.iridescenceMap,H=bt&&!!v.iridescenceThicknessMap,j=qe&&!!v.sheenColorMap,q=qe&&!!v.sheenRoughnessMap,K=!!v.specularMap,rt=!!v.specularColorMap,lt=!!v.specularIntensityMap,L=Ot&&!!v.transmissionMap,Z=Ot&&!!v.thicknessMap,ot=!!v.gradientMap,pt=!!v.alphaMap,mt=v.alphaTest>0,gt=!!v.alphaHash,Bt=!!v.extensions,ut=Ki;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Jt=re?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ft={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:et,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:ae,envMap:we,envMapMode:we&&W.mapping,envMapPMREM:re,envMapMaxLod:re?Jt.length-1:null,envMapSize:re?Jt[0].width:null,aoMap:Ve,lightMap:Ae,bumpMap:Xt,normalMap:me,displacementMap:ye,emissiveMap:ne,normalMapObjectSpace:me&&v.normalMapType===D0,normalMapTangentSpace:me&&v.normalMapType===uh,packedNormalMap:me&&v.normalMapType===uh&&Qb(v.normalMap.format),metalnessMap:An,roughnessMap:Jn,anisotropy:Ze,anisotropyMap:F,clearcoat:Y,clearcoatMap:_,clearcoatNormalMap:x,clearcoatRoughnessMap:R,diffuseRoughness:Rn,diffuseRoughnessMap:P,dispersion:be,retroreflection:Ie,iridescence:bt,iridescenceMap:U,iridescenceThicknessMap:H,sheen:qe,sheenColorMap:j,sheenRoughnessMap:q,specularMap:K,specularColorMap:rt,specularIntensityMap:lt,transmission:Ot,transmissionMap:L,thicknessMap:Z,gradientMap:ot,opaque:v.transparent===!1&&v.blending===Do&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:gt,combine:v.combine,mapUv:zt&&d(v.map.channel),aoMapUv:Ve&&d(v.aoMap.channel),lightMapUv:Ae&&d(v.lightMap.channel),bumpMapUv:Xt&&d(v.bumpMap.channel),normalMapUv:me&&d(v.normalMap.channel),displacementMapUv:ye&&d(v.displacementMap.channel),emissiveMapUv:ne&&d(v.emissiveMap.channel),metalnessMapUv:An&&d(v.metalnessMap.channel),roughnessMapUv:Jn&&d(v.roughnessMap.channel),anisotropyMapUv:F&&d(v.anisotropyMap.channel),clearcoatMapUv:_&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:U&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:H&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:rt&&d(v.specularColorMap.channel),specularIntensityMapUv:lt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:Z&&d(v.thicknessMap.channel),alphaMapUv:pt&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(me||Ze),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(zt||pt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===Gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let S=f[v.type],I;if(S){let D=ts[S];I=Z0.clone(D.uniforms)}else I=v.uniforms;return I}function w(v,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Kb(i,S,v,s),l.push(I),h.set(S,I)),I}function M(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:E}}function eM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,y,p,m){let b=i[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=g,b.materialVariant=o(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=p,b.group=m),t++,b}function c(f,d,g,y,p,m,b){b.reversedDepth===!0&&(p=-p);let w=a(f,d,g,y,p,m);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(f,d,g,y,p,m){let b=a(f,d,g,y,p,m);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||nM),n.length>1&&n.sort(d||pm),s.length>1&&s.sort(d||pm)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function iM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mm,i.set(n,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function rM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var oM=0;function aM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cM(i){let t=new sM,e=rM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Kt,o=new Kt;function a(l){let h=0,u=0,f=0,d=0,g=0,y=0,p=0,m=0,b=0,w=0,M=0,T=0,E=0,v=0,S=0,I=0;l.sort(aM);for(let O=0,z=l.length;O<z;O++){let C=l[O],N=C.color,B=C.intensity,$=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qs?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=W;let ct=V.getViewportCount();for(let dt=0;dt<ct;dt++)n.sunShadowMatrix[y+dt]=V.getMatrix(dt),n.sunShadowCascade[y+dt]=V._cascadeData[dt];y+=ct,g++}n.sun[d]=k,d++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(N).multiplyScalar(B),k.distance=$,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[b]=k;let V=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,V.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[b]=V.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=W,v++}b++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(N).multiplyScalar(B),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=k,w++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(B),k.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[M]=k,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==w||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=b,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=b,D.rectAreaLength=w,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=S,n.version=oM++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let b=0,w=l.length;b<w;b++){let M=l[b];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function gm(i){let t=new cM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gm(i),t.set(s,[a])):r>=o.length?(a=new gm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hM=`void main() {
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
}`,dM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],fM=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],xm=new Kt,za=new G,Td=new G;function pM(i,t,e){let n=new Ws,s=new Ct,r=new Ct,o=new ge,a=new Sa,c=new Ea,l={},h=e.maxTextureSize,u={[Ks]:Gn,[Gn]:Ks,[Pe]:Pe},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(E,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===u0&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let I=i.getRenderTarget(),D=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ir),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=E.length;N<B;N++){let $=E[N],W=$.shadow;if(W===void 0){Wt("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||C===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Po){if($.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Vn(s.x,s.y,{format:Qs,type:jn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Li(s.x,s.y,bn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Zi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke}else $.isPointLight?(W.map=new Ha(s.x),W.map.depthTexture=new ba(s.x,oi)):(W.map=new Vn(s.x,s.y),W.map.depthTexture=new Li(s.x,s.y,oi)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Zi,this.type===Cr?(W.map.depthTexture.compareFunction=V?xd:gd,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,S);let ct=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let dt=0;dt<J;dt++){let Dt=W.getCamera(dt);if($.isPointLight){let et=W.camera,ht=W.matrix,vt=$.distance||et.far;vt!==et.far&&(et.far=vt,et.updateProjectionMatrix()),za.setFromMatrixPosition($.matrixWorld),et.position.copy(za),Td.copy(et.position),Td.add(dM[dt]),et.up.copy(fM[dt]),et.lookAt(Td),et.updateMatrixWorld(),ht.makeTranslation(-za.x,-za.y,-za.z),xm.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W._frustum.setFromProjectionMatrix(xm,et.coordinateSystem,et.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(W.map),i.clear());let et=W.getViewport(dt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),z.viewport(o)}n=W.getFrustum(dt),M(v,S,Dt,$,ct,this.type)}W.isPointLightShadow!==!0&&this.type===Po&&b(W,S),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,D,O)};function b(E,v){let S=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vn(s.x,s.y,{format:Qs,type:jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,S,d,y,null)}function w(E,v,S,I){let D=null,O=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)D=O;else if(D=S.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=D.uuid,C=v.uuid,N=l[z];N===void 0&&(N={},l[z]=N);let B=N[C];B===void 0&&(B=D.clone(),N[C]=B,v.addEventListener("dispose",T)),D=B}if(D.visible=v.visible,D.wireframe=v.wireframe,I===Po?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:u[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let z=i.properties.get(D);z.light=S}return D}function M(E,v,S,I,D,O){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Po)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let N=t.update(E),B=E.material;if(Array.isArray(B)){let $=N.groups;for(let W=0,k=$.length;W<k;W++){let V=$[W],J=B[V.materialIndex];if(J&&J.visible){let ct=w(E,J,I,O);E.onBeforeShadow(i,E,v,S,N,ct,V),i.renderBufferDirect(S,null,N,ct,E,V),E.onAfterShadow(i,E,v,S,N,ct,V)}}}else if(B.visible){let $=w(E,B,I,O);E.onBeforeShadow(i,E,v,S,N,$,null),i.renderBufferDirect(S,null,N,$,E,null),E.onAfterShadow(i,E,v,S,N,$,null)}}let C=E.children;for(let N=0,B=C.length;N<B;N++)M(C[N],v,S,I,D,O)}function T(E){E.target.removeEventListener("dispose",T);for(let S in l){let I=l[S],D=E.target.uuid;D in I&&(I[D].dispose(),delete I[D])}}}function mM(i,t){function e(){let L=!1,Z=new ge,ot=null,pt=new ge(0,0,0,0);return{setMask:function(mt){ot!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),ot=mt)},setLocked:function(mt){L=mt},setClear:function(mt,gt,Bt,ut,Jt){Jt===!0&&(mt*=ut,gt*=ut,Bt*=ut),Z.set(mt,gt,Bt,ut),pt.equals(Z)===!1&&(i.clearColor(mt,gt,Bt,ut),pt.copy(Z))},reset:function(){L=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,ot=null,pt=null,mt=null;return{setReversed:function(gt){if(Z!==gt){let Bt=t.get("EXT_clip_control");gt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Z=gt;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return Z},setTest:function(gt){gt?_t(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(gt){ot!==gt&&!L&&(i.depthMask(gt),ot=gt)},setFunc:function(gt){if(Z&&(gt=G0[gt]),pt!==gt){switch(gt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){mt!==gt&&(mt=gt,Z&&(gt=1-gt),i.clearDepth(gt))},reset:function(){L=!1,ot=null,pt=null,mt=null,Z=!1}}}function s(){let L=!1,Z=null,ot=null,pt=null,mt=null,gt=null,Bt=null,ut=null,Jt=null;return{setTest:function(Ft){L||(Ft?_t(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!L&&(i.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,St,ie){(ot!==Ft||pt!==St||mt!==ie)&&(i.stencilFunc(Ft,St,ie),ot=Ft,pt=St,mt=ie)},setOp:function(Ft,St,ie){(gt!==Ft||Bt!==St||ut!==ie)&&(i.stencilOp(Ft,St,ie),gt=Ft,Bt=St,ut=ie)},setLocked:function(Ft){L=Ft},setClear:function(Ft){Jt!==Ft&&(i.clearStencil(Ft),Jt=Ft)},reset:function(){L=!1,Z=null,ot=null,pt=null,mt=null,gt=null,Bt=null,ut=null,Jt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,p=!1,m=null,b=null,w=null,M=null,T=null,E=null,v=null,S=new Vt(0,0,0),I=0,D=!1,O=null,z=null,C=null,N=null,B=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=k>=1):V.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=k>=2);let J=null,ct={},dt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),et=new ge().fromArray(dt),ht=new ge().fromArray(Dt);function vt(L,Z,ot,pt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(L,gt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<ot;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Z+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(go),me(!1),ye(Ju),_t(i.CULL_FACE),Ae(Ir);function _t(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function It(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ve(L,Z){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[L]===Z?!1:(i.bindFramebuffer(L,Z),f[L]=Z,!0)}function zt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function ae(L,Z){let ot=g,pt=!1;if(L){ot=d.get(Z),ot===void 0&&(ot=[],d.set(Z,ot));let mt=L.textures;if(ot.length!==mt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Bt=mt.length;gt<Bt;gt++)ot[gt]=i.COLOR_ATTACHMENT0+gt;ot.length=mt.length,pt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ot)}function we(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let re={[Lr]:i.FUNC_ADD,[d0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};re[p0]=i.MIN,re[m0]=i.MAX;let Ve={[g0]:i.ZERO,[Al]:i.ONE,[x0]:i.SRC_COLOR,[Qu]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[b0]:i.DST_COLOR,[y0]:i.DST_ALPHA,[v0]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[M0]:i.ONE_MINUS_DST_COLOR,[_0]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[E0]:i.ONE_MINUS_CONSTANT_COLOR,[T0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(L,Z,ot,pt,mt,gt,Bt,ut,Jt,Ft){if(L===Ir){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),L!==Tl){if(L!==m||Ft!==D){if((b!==Lr||T!==Lr)&&(i.blendEquation(i.FUNC_ADD),b=Lr,T=Lr),Ft)switch(L){case Do:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}w=null,M=null,E=null,v=null,S.set(0,0,0),I=0,m=L,D=Ft}return}mt=mt||Z,gt=gt||ot,Bt=Bt||pt,(Z!==b||mt!==T)&&(i.blendEquationSeparate(re[Z],re[mt]),b=Z,T=mt),(ot!==w||pt!==M||gt!==E||Bt!==v)&&(i.blendFuncSeparate(Ve[ot],Ve[pt],Ve[gt],Ve[Bt]),w=ot,M=pt,E=gt,v=Bt),(ut.equals(S)===!1||Jt!==I)&&(i.blendColor(ut.r,ut.g,ut.b,Jt),S.copy(ut),I=Jt),m=L,D=!1}function Xt(L,Z){L.side===Pe?It(i.CULL_FACE):_t(i.CULL_FACE);let ot=L.side===Gn;Z&&(ot=!ot),me(ot),L.blending===Do&&L.transparent===!1?Ae(Ir):Ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),An(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){O!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),O=L)}function ye(L){L!==l0?(_t(i.CULL_FACE),L!==z&&(L===Ju?i.cullFace(i.BACK):L===h0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),z=L}function ne(L){L!==C&&(W&&i.lineWidth(L),C=L)}function An(L,Z,ot){L?(_t(i.POLYGON_OFFSET_FILL),(N!==Z||B!==ot)&&(N=Z,B=ot,o.getReversed()&&(Z=-Z,ot=-ot),i.polygonOffset(Z,ot))):It(i.POLYGON_OFFSET_FILL)}function Jn(L){L?_t(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function Ze(L){L===void 0&&(L=i.TEXTURE0+$-1),J!==L&&(i.activeTexture(L),J=L)}function Y(L,Z,ot){ot===void 0&&(J===null?ot=i.TEXTURE0+$-1:ot=J);let pt=ct[ot];pt===void 0&&(pt={type:void 0,texture:void 0},ct[ot]=pt),(pt.type!==L||pt.texture!==Z)&&(J!==ot&&(i.activeTexture(ot),J=ot),i.bindTexture(L,Z||At[L]),pt.type=L,pt.texture=Z)}function Rn(){let L=ct[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function bt(){try{i.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function qe(){try{i.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function F(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function _(){try{i.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function R(){try{i.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function P(){try{i.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function U(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function H(L,Z){u[L]!==Z&&(i.pixelStorei(L,Z),u[L]=Z)}function j(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function q(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function K(L,Z){let ot=l.get(Z);ot===void 0&&(ot=new WeakMap,l.set(Z,ot));let pt=ot.get(L);pt===void 0&&(pt=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,pt,pt),ot.set(L,pt))}function rt(L,Z,ot){let mt=l.get(Z).get(L);c[mt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,ot),c[mt]=ot)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ct={},f={},c={},d=new WeakMap,g=[],y=null,p=!1,m=null,b=null,w=null,M=null,T=null,E=null,v=null,S=new Vt(0,0,0),I=0,D=!1,O=null,z=null,C=null,N=null,B=null,et.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:It,bindFramebuffer:ve,getBoundFramebuffer:zt,drawBuffers:ae,useProgram:we,setBlending:Ae,setMaterial:Xt,setFlipSided:me,setCullFace:ye,setLineWidth:ne,setPolygonOffset:An,setScissorTest:Jn,activeTexture:Ze,bindTexture:Y,unbindTexture:Rn,compressedTexImage2D:be,compressedTexImage3D:Ie,texImage2D:R,texImage3D:P,pixelStorei:H,getParameter:U,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:_,texStorage3D:x,texSubImage2D:bt,texSubImage3D:qe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:F,scissor:j,viewport:q,reset:lt}}function gM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(_=>g.delete(_)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(_,x){return p?new OffscreenCanvas(_,x):vo("canvas")}function b(_,x,R){let P=1,U=F(_);if((U.width>R||U.height>R)&&(P=R/Math.max(U.width,U.height)),P<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let H=Math.floor(P*U.width),j=Math.floor(P*U.height);f===void 0&&(f=m(H,j));let q=x?m(H,j):f;return q.width=H,q.height=j,q.getContext("2d").drawImage(_,0,0,H,j),Wt("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+H+"x"+j+")."),q}else return"data"in _&&Wt("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),_;return _}function w(_){return _.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function M(_){i.generateMipmap(_)}function T(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(_,x,R,P,U,H=!1){if(_!==null){if(i[_]!==void 0)return i[_];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let j;P&&(j=t.get("EXT_texture_norm16"),j||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(R===i.FLOAT&&(q=i.R32F),R===i.HALF_FLOAT&&(q=i.R16F),R===i.UNSIGNED_BYTE&&(q=i.R8),R===i.UNSIGNED_SHORT&&j&&(q=j.R16_EXT),R===i.SHORT&&j&&(q=j.R16_SNORM_EXT)),x===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.R8UI),R===i.UNSIGNED_SHORT&&(q=i.R16UI),R===i.UNSIGNED_INT&&(q=i.R32UI),R===i.BYTE&&(q=i.R8I),R===i.SHORT&&(q=i.R16I),R===i.INT&&(q=i.R32I)),x===i.RG&&(R===i.FLOAT&&(q=i.RG32F),R===i.HALF_FLOAT&&(q=i.RG16F),R===i.UNSIGNED_BYTE&&(q=i.RG8),R===i.UNSIGNED_SHORT&&j&&(q=j.RG16_EXT),R===i.SHORT&&j&&(q=j.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RG8UI),R===i.UNSIGNED_SHORT&&(q=i.RG16UI),R===i.UNSIGNED_INT&&(q=i.RG32UI),R===i.BYTE&&(q=i.RG8I),R===i.SHORT&&(q=i.RG16I),R===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGB8UI),R===i.UNSIGNED_SHORT&&(q=i.RGB16UI),R===i.UNSIGNED_INT&&(q=i.RGB32UI),R===i.BYTE&&(q=i.RGB8I),R===i.SHORT&&(q=i.RGB16I),R===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),R===i.UNSIGNED_INT&&(q=i.RGBA32UI),R===i.BYTE&&(q=i.RGBA8I),R===i.SHORT&&(q=i.RGBA16I),R===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(R===i.UNSIGNED_SHORT&&j&&(q=j.RGB16_EXT),R===i.SHORT&&j&&(q=j.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let K=H?ha:ue.getTransfer(U);R===i.FLOAT&&(q=i.RGBA32F),R===i.HALF_FLOAT&&(q=i.RGBA16F),R===i.UNSIGNED_BYTE&&(q=K===Se?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&j&&(q=j.RGBA16_EXT),R===i.SHORT&&j&&(q=j.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(_,x){let R;return _?x===null||x===oi||x===Pr?R=i.DEPTH24_STENCIL8:x===bn?R=i.DEPTH32F_STENCIL8:x===No&&(R=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===Pr?R=i.DEPTH_COMPONENT24:x===bn?R=i.DEPTH_COMPONENT32F:x===No&&(R=i.DEPTH_COMPONENT16),R}function S(_,x){return w(_)===!0||_.isFramebufferTexture&&_.minFilter!==ke&&_.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function I(_){let x=new WeakRef(_);n.get(_).__ref=x,g.add(x),y.register(_,x,x)}function D(_){let x=n.get(_).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function O(_){C(_.target)}function z(_){N(_.target)}function C(_){_.removeEventListener("dispose",O),D(_),$(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function N(_){_.removeEventListener("dispose",z),D(_),k(_)}function B(){for(let _ of g){let x=_.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):C(x))}g.clear(),u.clear()}function $(_){let x=n.get(_);if(x.__webglInit===void 0)return;let R=_.source,P=d.get(R);if(P){let U=P[x.__cacheKey];U.usedTimes--,U.usedTimes===0&&W(_),Object.keys(P).length===0&&d.delete(R)}n.remove(_)}function W(_){let x=n.get(_);i.deleteTexture(x.__webglTexture);let R=_.source,P=d.get(R);delete P[x.__cacheKey],o.memory.textures--}function k(_){let x=n.get(_);x.__depthDisposeCallback&&x.__depthDisposeCallback();let R=_.depthTexture;if(R&&R.renderTarget===_&&C(R),_.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(x.__webglFramebuffer[U]))for(let H=0;H<x.__webglFramebuffer[U].length;H++)i.deleteFramebuffer(x.__webglFramebuffer[U][H]);else i.deleteFramebuffer(x.__webglFramebuffer[U]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[U])}else{if(Array.isArray(x.__webglFramebuffer))for(let U=0;U<x.__webglFramebuffer.length;U++)i.deleteFramebuffer(x.__webglFramebuffer[U]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let U=0;U<x.__webglColorRenderbuffer.length;U++)x.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[U]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=_.textures;for(let U=0,H=P.length;U<H;U++){let j=n.get(P[U]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(P[U])}n.remove(_)}let V=0;function J(){V=0}function ct(){return V}function dt(_){V=_}function Dt(){let _=V;return _>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,_}function et(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.mipmapsAutoUpdate),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function ht(_,x){let R=n.get(_);if(_.isVideoTexture&&qe(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&R.__version!==_.version){let P=_.image;if(P===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(R,_,x);return}}else _.isExternalTexture&&(R.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+x)}function vt(_,x){let R=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){Ae(R,_,x);return}else _.isExternalTexture&&(R.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+x)}function At(_,x){let R=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&R.__version!==_.version){Ae(R,_,x);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+x)}function _t(_,x){let R=n.get(_);if(_.version>0&&R.__version!==_.version){Xt(R,_,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+x)}let It={[xs]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},ve={[ke]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[ld]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[L0]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},zt={[U0]:i.NEVER,[vd]:i.ALWAYS,[F0]:i.LESS,[gd]:i.LEQUAL,[O0]:i.EQUAL,[xd]:i.GEQUAL,[B0]:i.GREATER,[z0]:i.NOTEQUAL};function ae(_,x){let R=x.magFilter,P=x.minFilter;if(x.type===bn&&x.format!==Zi&&x.format!==ji&&t.has("OES_texture_float_linear")===!1&&((R!==ke||P!==ke&&P!==Rl)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=ke,P=P!==ke&&P!==cn&&x.mipmaps.length>0?Rl:ke),i.texParameteri(_,i.TEXTURE_WRAP_S,It[x.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,It[x.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,It[x.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ve[R]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ve[P]),x.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,zt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==ld&&x.minFilter!==Pi||x.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function we(_,x){let R=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",O),I(x));let P=x.source,U=d.get(P);U===void 0&&(U={},d.set(P,U));let H=et(x);if(H!==_.__cacheKey){U[H]===void 0&&(U[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),U[H].usedTimes++;let j=U[_.__cacheKey];j!==void 0&&(U[_.__cacheKey].usedTimes--,j.usedTimes===0&&W(x)),_.__cacheKey=H,_.__webglTexture=U[H].texture}return R}function re(_,x,R){return Math.floor(Math.floor(_/R)/x)}function Ve(_,x,R,P){let H=_.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,R,P,x.data);else{H.sort((lt,L)=>lt.start-L.start);let j=0;for(let lt=1;lt<H.length;lt++){let L=H[j],Z=H[lt],ot=L.start+L.count,pt=re(Z.start,x.width,4),mt=re(L.start,x.width,4);Z.start<=ot+1&&pt===mt&&re(Z.start+Z.count-1,x.width,4)===pt?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++j,H[j]=Z)}H.length=j+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let lt=0,L=H.length;lt<L;lt++){let Z=H[lt],ot=Math.floor(Z.start/4),pt=Math.ceil(Z.count/4),mt=ot%x.width,gt=Math.floor(ot/x.width),Bt=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,mt,gt,Bt,ut,R,P,x.data)}_.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Ae(_,x,R){let P=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(P=i.TEXTURE_3D);let U=we(_,x),H=x.source;e.bindTexture(P,_.__webglTexture,i.TEXTURE0+R);let j=n.get(H);if(H.version!==j.__version||U===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ut=ue.getPrimaries(ue.workingColorSpace),Jt=x.colorSpace===Wn?null:ue.getPrimaries(x.colorSpace),Ft=x.colorSpace===Wn||ut===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=b(x.image,!1,s.maxTextureSize);K=Ot(x,K);let rt=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),L=E(x.internalFormat,rt,lt,x.normalized,x.colorSpace,x.isVideoTexture);ae(P,x);let Z,ot=x.mipmaps,pt=x.isVideoTexture!==!0,mt=j.__version===void 0||U===!0,gt=H.dataReady,Bt=S(x,K);if(x.isDepthTexture)L=v(x.format===ji,x.type),mt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,rt,lt,null));else if(x.isDataTexture)if(ot.length>0){pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,ot[0].width,ot[0].height);for(let ut=0,Jt=ot.length;ut<Jt;ut++)Z=ot[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,rt,lt,Z.data):e.texImage2D(i.TEXTURE_2D,ut,L,Z.width,Z.height,0,rt,lt,Z.data);x.generateMipmaps=!1}else pt?(mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,K.width,K.height),gt&&Ve(x,K,rt,lt)):e.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,rt,lt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){pt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,ot[0].width,ot[0].height,K.depth);for(let ut=0,Jt=ot.length;ut<Jt;ut++)if(Z=ot[ut],x.format!==ai)if(rt!==null)if(pt){if(gt)if(x.layerUpdates.size>0){let Ft=Sd(Z.width,Z.height,x.format,x.type);for(let St of x.layerUpdates){let ie=Z.data.subarray(St*Ft/Z.data.BYTES_PER_ELEMENT,(St+1)*Ft/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,St,Z.width,Z.height,1,rt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,K.depth,rt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,L,Z.width,Z.height,K.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,K.depth,rt,lt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,L,Z.width,Z.height,K.depth,0,rt,lt,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{pt&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,L,ot[0].width,ot[0].height);for(let ut=0,Jt=ot.length;ut<Jt;ut++)Z=ot[ut],x.format!==ai?rt!==null?pt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,rt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,L,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,rt,lt,Z.data):e.texImage2D(i.TEXTURE_2D,ut,L,Z.width,Z.height,0,rt,lt,Z.data)}else if(x.isDataArrayTexture)if(pt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,K.width,K.height,K.depth),gt)if(x.layerUpdates.size>0){let ut=Sd(K.width,K.height,x.format,x.type);for(let Jt of x.layerUpdates){let Ft=K.data.subarray(Jt*ut/K.data.BYTES_PER_ELEMENT,(Jt+1)*ut/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,K.width,K.height,1,rt,lt,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,lt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,rt,lt,K.data);else if(x.isData3DTexture)pt?(mt&&e.texStorage3D(i.TEXTURE_3D,Bt,L,K.width,K.height,K.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,lt,K.data)):e.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,rt,lt,K.data);else if(x.isFramebufferTexture){if(mt)if(pt)e.texStorage2D(i.TEXTURE_2D,Bt,L,K.width,K.height);else{let ut=K.width,Jt=K.height;for(let Ft=0;Ft<Bt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,ut,Jt,0,rt,lt,null),ut>>=1,Jt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ut){ut.appendChild(K),u.add(x),ut.onpaint=ie=>{let en=ie.changedElements;for(let Mi of u)en.includes(Mi.image)&&(Mi.needsUpdate=!0)},ut.requestPaint();return}let Jt;try{Jt=ut.getElementImageDefaultSize(K)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ut.requestPaint();return}let Ft=Math.ceil(Jt.width),St=Math.ceil(Jt.height);if(Ft===0||St===0)return;(mt||_.__width!==Ft||_.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,St,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Ft,_.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ft,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(pt&&mt){let ut=F(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,ut.width,ut.height)}for(let ut=0,Jt=ot.length;ut<Jt;ut++)Z=ot[ut],pt?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,rt,lt,Z):e.texImage2D(i.TEXTURE_2D,ut,L,rt,lt,Z);x.generateMipmaps=!1}else if(pt){if(mt){let ut=F(K);e.texStorage2D(i.TEXTURE_2D,Bt,L,ut.width,ut.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,lt,K)}else e.texImage2D(i.TEXTURE_2D,0,L,rt,lt,K);w(x)&&x.mipmapsAutoUpdate===!0&&M(P),j.__version=H.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function Xt(_,x,R){if(x.image.length!==6)return;let P=we(_,x),U=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+R);let H=n.get(U);if(U.version!==H.__version||P===!0){e.activeTexture(i.TEXTURE0+R);let j=ue.getPrimaries(ue.workingColorSpace),q=x.colorSpace===Wn?null:ue.getPrimaries(x.colorSpace),K=x.colorSpace===Wn||j===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,L=[];for(let St=0;St<6;St++)!rt&&!lt?L[St]=b(x.image[St],!0,s.maxCubemapSize):L[St]=lt?x.image[St].image:x.image[St],L[St]=Ot(x,L[St]);let Z=L[0],ot=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),mt=E(x.internalFormat,ot,pt,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,Bt=H.__version===void 0||P===!0,ut=U.dataReady,Jt=S(x,Z);ae(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(mt=v(x.format===ji,x.type),Bt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,Z.width,Z.height,0,ot,pt,null)}else if(rt){gt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,mt,Z.width,Z.height);for(let St=0;St<6;St++){Ft=L[St].mipmaps;for(let ie=0;ie<Ft.length;ie++){let en=Ft[ie];x.format!==ai?ot!==null?gt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,en.width,en.height,ot,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,mt,en.width,en.height,0,en.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,en.width,en.height,ot,pt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,mt,en.width,en.height,0,ot,pt,en.data)}}}else{if(Ft=x.mipmaps,gt&&Bt){Ft.length>0&&Jt++;let St=F(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,mt,St.width,St.height)}for(let St=0;St<6;St++)if(lt){gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,ot,pt,L[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,L[St].width,L[St].height,0,ot,pt,L[St].data);for(let ie=0;ie<Ft.length;ie++){let Mi=Ft[ie].image[St].image;gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,Mi.width,Mi.height,ot,pt,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,mt,Mi.width,Mi.height,0,ot,pt,Mi.data)}}else{gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ot,pt,L[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,ot,pt,L[St]);for(let ie=0;ie<Ft.length;ie++){let en=Ft[ie];gt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,ot,pt,en.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,mt,ot,pt,en.image[St])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),H.__version=U.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function me(_,x,R,P,U,H){let j=r.convert(R.format,R.colorSpace),q=r.convert(R.type),K=E(R.internalFormat,j,q,R.normalized,R.colorSpace),rt=n.get(x),lt=n.get(R);if(lt.__renderTarget=x,!rt.__hasExternalTextures){let L=Math.max(1,x.width>>H),Z=Math.max(1,x.height>>H);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?e.texImage3D(U,H,K,L,Z,x.depth,0,j,q,null):e.texImage2D(U,H,K,L,Z,0,j,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,U,lt.__webglTexture,0,Ie(x)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,U,lt.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(_,x,R){if(i.bindRenderbuffer(i.RENDERBUFFER,_),x.depthBuffer){let P=x.depthTexture,U=P&&P.isDepthTexture?P.type:null,H=v(x.stencilBuffer,U),j=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(x),H,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(x),H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,_)}else{let P=x.textures;for(let U=0;U<P.length;U++){let H=P[U],j=r.convert(H.format,H.colorSpace),q=r.convert(H.type),K=E(H.internalFormat,j,q,H.normalized,H.colorSpace);bt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(x),K,x.width,x.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(_,x,R){let P=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=n.get(x.depthTexture);U.__renderTarget=x;let H=P?x.depthTexture.image[0]:x.depthTexture.image;(!U.__webglTexture||H.width!==x.width||H.height!==x.height)&&(H.width=x.width,H.height=x.height,x.depthTexture.needsUpdate=!0),P?_t(x.depthTexture,0):ht(x.depthTexture,0);let j=U.__webglTexture,q=Ie(x),K=P?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,rt=x.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Zi)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,j,0);else if(x.depthTexture.format===ji)bt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(_){let x=n.get(_),R=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let P=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),P){let U=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,P.removeEventListener("dispose",U)};P.addEventListener("dispose",U),x.__depthDisposeCallback=U}x.__boundDepthTexture=P}if(_.depthTexture&&!x.__autoAllocateDepthBuffer)if(R)for(let P=0;P<6;P++)ne(x.__webglFramebuffer[P],_,P);else _.texture.mipmaps.length>0?ne(x.__webglFramebuffer[0],_,0):ne(x.__webglFramebuffer,_,0);else if(R){x.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[P]),x.__webglDepthbuffer[P]===void 0)x.__webglDepthbuffer[P]=i.createRenderbuffer(),ye(x.__webglDepthbuffer[P],_,!1);else{let U=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,H)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ye(x.__webglDepthbuffer,_,!1);else{let U=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,H)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(_,x,R){let P=n.get(_);x!==void 0&&me(P.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&An(_)}function Ze(_){let x=_.texture,R=n.get(_),P=n.get(x);_.addEventListener("dispose",z),I(_);let U=_.textures,H=_.isWebGLCubeRenderTarget===!0,j=U.length>1;if(j||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=x.version,o.memory.textures++),H){R.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){R.__webglFramebuffer[q]=[];for(let K=0;K<x.mipmaps.length;K++)R.__webglFramebuffer[q][K]=i.createFramebuffer()}else R.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){R.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)R.__webglFramebuffer[q]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(j)for(let q=0,K=U.length;q<K;q++){let rt=n.get(U[q]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&bt(_)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let q=0;q<U.length;q++){let K=U[q];R.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[q]);let rt=r.convert(K.format,K.colorSpace),lt=r.convert(K.type),L=E(K.internalFormat,rt,lt,K.normalized,K.colorSpace,_.isXRRenderTarget===!0),Z=Ie(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,L,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,R.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(R.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),ae(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)me(R.__webglFramebuffer[q][K],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else me(R.__webglFramebuffer[q],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(j){for(let q=0,K=U.length;q<K;q++){let rt=U[q],lt=n.get(rt),L=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(L=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,lt.__webglTexture),ae(L,rt),me(R.__webglFramebuffer,_,rt,i.COLOR_ATTACHMENT0+q,L,0),w(rt)&&M(L)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(q=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,P.__webglTexture),ae(q,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)me(R.__webglFramebuffer[K],_,x,i.COLOR_ATTACHMENT0,q,K);else me(R.__webglFramebuffer,_,x,i.COLOR_ATTACHMENT0,q,0);w(x)?M(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&An(_)}function Y(_){let x=_.textures;for(let R=0,P=x.length;R<P;R++){let U=x[R];if(w(U)&&U.mipmapsAutoUpdate===!0){let H=T(_),j=n.get(U).__webglTexture;e.bindTexture(H,j),M(H),e.unbindTexture()}}}let Rn=[];function be(_){if(_.samples>0){if(bt(_)===!1){let x=_.textures,R=_.width,P=_.height,U=i.COLOR_BUFFER_BIT,H=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(_),q=x.length>1;if(q)for(let rt=0;rt<x.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let lt=n.get(x[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,R,P,0,0,R,P,U,i.NEAREST),c===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+rt),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Rn.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let rt=0;rt<x.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let lt=n.get(x[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&c){let x=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ie(_){return Math.min(s.maxSamples,_.samples)}function bt(_){let x=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function qe(_){let x=o.render.frame;h.get(_)!==x&&(h.set(_,x),_.update())}function Ot(_,x){let R=_.colorSpace,P=_.format,U=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||R!==Mr&&R!==Wn&&(ue.getTransfer(R)===Se?(P!==ai||U!==Kn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",R)),x}function F(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=J,this.getTextureUnits=ct,this.setTextureUnits=dt,this.setTexture2D=ht,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=_t,this.rebindTextures=Jn,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=me,this.useMultisampledRTT=bt,this.dispose=B}function xM(i,t){function e(n,s=Wn){let r,o=ue.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===ud)return i.SHORT;if(n===No)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===pd)return i.ALPHA;if(n===md)return i.RGB;if(n===ai)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Oa||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===kl)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===lh||n===Ba||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vM=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:vM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new Nd,m={},b=e.getContextAttributes(),w=null,M=null,T=[],E=[],v=new Ct,S=null,I=null,D=new sn;D.viewport=new ge;let O=new sn;O.viewport=new ge;let z=[D,O],C=new El,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=T[et];return ht===void 0&&(ht=new Mo,T[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=T[et];return ht===void 0&&(ht=new Mo,T[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=T[et];return ht===void 0&&(ht=new Mo,T[et]=ht),ht.getHandSpace()};function $(et){let ht=E.indexOf(et.inputSource);if(ht===-1)return;let vt=T[ht];vt!==void 0&&(vt.update(et.inputSource,et.frame,l||o),vt.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let et=0;et<T.length;et++){let ht=E[et];ht!==null&&(E[et]=null,T[et].disconnect(ht))}N=null,B=null,p.reset();for(let et in m)delete m[et];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?ji:Zi,At=b.stencil?Pr:oi);let It={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Vn(f.textureWidth,f.textureHeight,{format:ai,type:Kn,depthTexture:new Li(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Vn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(et){for(let ht=0;ht<et.removed.length;ht++){let vt=et.removed[ht],At=E.indexOf(vt);At>=0&&(E[At]=null,T[At].disconnect(vt))}for(let ht=0;ht<et.added.length;ht++){let vt=et.added[ht],At=E.indexOf(vt);if(At===-1){for(let It=0;It<T.length;It++)if(It>=E.length){E.push(vt),At=It;break}else if(E[It]===null){E[It]=vt,At=It;break}if(At===-1)break}let _t=T[At];_t&&_t.connect(vt)}}function V(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ht=et.near,vt=et.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),C.near=O.near=D.near=ht,C.far=O.far=D.far=vt,(N!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,B=C.far),C.layers.mask=et.layers.mask|6,D.layers.mask=C.layers.mask&-5,O.layers.mask=C.layers.mask&-3;let At=et.parent,_t=C.cameras;V(C,At);for(let It=0;It<_t.length;It++)V(_t[It],At);C.projectionMatrix.copy(D.projectionMatrix),C.projectionMatrixInverse.copy(D.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),J(et,C,At)};function J(et,ht,vt){vt===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(vt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ll*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(et){c=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(et){return m[et]};let ct=null;function dt(et,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,At=!0);for(let zt=0;zt<vt.length;zt++){let ae=vt[zt],we=null;if(d!==null)we=d.getViewport(ae);else{let Ve=u.getViewSubImage(f,ae);we=Ve.viewport,zt===0&&(t.setRenderTargetTextures(M,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(M))}let re=z[zt];re===void 0&&(re=new sn,re.layers.enable(zt),re.viewport=new ge,z[zt]=re),re.matrix.fromArray(ae.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ae.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(we.x,we.y,we.width,we.height),zt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),At===!0&&C.cameras.push(re)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let zt=u.getDepthInformation(vt[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<vt.length;zt++){let ae=vt[zt].camera;if(ae){let we=m[ae];we||(we=new Ma,m[ae]=we);let re=u.getCameraImage(ae);we.sourceTexture=re}}}}for(let vt=0;vt<T.length;vt++){let At=E[vt],_t=T[vt];At!==null&&_t!==void 0&&_t.update(At,ht,l||o)}ct&&ct(et,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Dt=new vm;Dt.setAnimationLoop(dt),this.setAnimationLoop=function(et){ct=et},this.dispose=function(){}}},_M=new Kt,Rm=new $t;Rm.set(-1,0,0,0,1,0,0,0,1);function bM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,b,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,M=b.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,b,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,t,e,n){let s={},r={};function o(b,w){let M=w.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,w){let M=s[b.id];M===void 0&&(g(b),M=c(b),s[b.id]=M,b.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(b,T);let E=t.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let w=i.createBuffer(),M=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(b){let w=s[b.id],M=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,v=M.length;E<v;E++){let S=M[E];if(Array.isArray(S))for(let I=0,D=S.length;I<D;I++)h(S[I],E,I,T);else h(S,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,M,T){if(f(b,w,M,T)===!0){let E=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let D=v[I],O=y(D,!0);u(D,b.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function u(b,w,M){typeof b=="number"||typeof b=="boolean"?w[M]=b:b.isMatrix3?(w[M]=b.elements[0],w[M+1]=b.elements[1],w[M+2]=b.elements[2],w[M+3]=0,w[M+4]=b.elements[3],w[M+5]=b.elements[4],w[M+6]=b.elements[5],w[M+7]=0,w[M+8]=b.elements[6],w[M+9]=b.elements[7],w[M+10]=b.elements[8],w[M+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-M),M):b.toArray(w,M)}function f(b,w,M,T){let E=b.value,v=w+"_"+M;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let S=T[v],I=!1;for(let D=0;D<E.length;D++)d(E[D],S,D)===!0&&(I=!0);return I}return d(E,T,v)}function d(b,w,M){if(w[M]===void 0)return typeof b=="number"||typeof b=="boolean"?w[M]=b:ArrayBuffer.isView(b)?w[M]=b.slice():w[M]=b.clone(),!0;{let T=w[M];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return w[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function g(b){let w=b.uniforms,M=0,T=16;for(let v=0,S=w.length;v<S;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let D=0,O=I.length;D<O;D++){let z=I[D],C=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(w[v])||Array.isArray(z.value),B=M;for(let W=0,k=C.length;W<k;W++){let V=C[W],J=y(V,N),ct=M%T,dt=ct%J.boundary,Dt=ct+dt;M+=dt,Dt!==0&&T-Dt<J.storage&&(M+=T-Dt),W===0&&(B=M),M+=J.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((M-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}let E=M%T;return E>0&&(M+=T-E),b.__size=M,b.__cache={},this}function y(b,w){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(b){let w=b.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:m}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function SM(){return Qi===null&&(Qi=new vi(wM,16,16,Qs,jn),Qi.name="DFG_LUT",Qi.minFilter=cn,Qi.magFilter=cn,Qi.wrapS=Xi,Qi.wrapT=Xi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var yh=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=d,p=new Set([Nl,Dl,Pl]),m=new Set([Kn,oi,No,Pr,Il,Ll]),b=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,z=null,C=null,N=null,B=null;this._outputColorSpace=Hn;let $=0,W=0,k=null,V=-1,J=null,ct=new ge,dt=new ge,Dt=null,et=new Vt(0),ht=0,vt=e.width,At=e.height,_t=1,It=null,ve=null,zt=new ge(0,0,vt,At),ae=new ge(0,0,vt,At),we=!1,re=new Ws,Ve=new fl,Ae=!1,Xt=!1,me=new Kt,ye=new G,ne=new ge,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Ze(){return k===null?_t:1}let Y=n;function Rn(A,X){return e.getContext(A,X)}let be,Ie,bt,qe,Ot,F,_,x,R,P,U,H,j,q,K,rt,lt,L,Z,ot,pt,mt,gt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),Y===null){let X="webgl2";if(Y=Rn(X,A),Y===null)throw Rn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(A){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+A.message),A}function Bt(){be=new U_(Y),be.init(),pt=new xM(Y,be),Ie=new S_(Y,be,t,pt),bt=new mM(Y,be),Ie.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),N=Y.createFramebuffer(),B=Y.createFramebuffer(),qe=new B_(Y),Ot=new eM,F=new gM(Y,be,bt,Ot,Ie,pt,qe),_=new N_(D),x=new O1(Y),mt=new M_(Y,x),R=new F_(Y,x,qe,mt),P=new k_(Y,R,x,mt,qe),L=new z_(Y,Ie,F),K=new E_(Ot),U=new tM(D,_,be,Ie,mt,K),H=new bM(D,Ot),j=new iM,q=new lM(be),lt=new b_(D,_,bt,P,g,c),rt=new pM(D,P,Ie),gt=new MM(Y,qe,Ie,bt),Z=new w_(Y,be,qe),ot=new O_(Y,be,qe),qe.programs=U.programs,D.capabilities=Ie,D.extensions=be,D.properties=Ot,D.renderLists=j,D.shadowMap=rt,D.state=bt,D.info=qe}y!==Kn&&(I=new V_(y,e.width,e.height,a,s,r));let ut=new Ud(D,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A===void 0||A===_t||(_t=A,this.setSize(vt,At,!1))},this.getSize=function(A){return A.set(vt,At)},this.setSize=function(A,X,st=!0){if(ut.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=A,At=X,e.width=Math.floor(A*_t),e.height=Math.floor(X*_t),st===!0&&(e.style.width=A+"px",e.style.height=X+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(vt*_t,At*_t).floor()},this.setDrawingBufferSize=function(A,X,st){vt=A,At=X,_t=st,e.width=Math.floor(A*st),e.height=Math.floor(X*st),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(y===Kn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ct)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,X,st,nt){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,X,st,nt),bt.viewport(ct.copy(zt).multiplyScalar(Ze()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,X,st,nt){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,X,st,nt),bt.scissor(dt.copy(ae).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){bt.setScissorTest(we=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,st=!0){let nt=0;if(A){let it=!1;if(k!==null){let Mt=k.texture.format;it=p.has(Mt)}if(it){let Mt=k.texture.type,Lt=m.has(Mt),wt=lt.getClearColor(),Tt=lt.getClearAlpha(),kt=wt.r,Yt=wt.g,he=wt.b;Lt?(b[0]=kt,b[1]=Yt,b[2]=he,b[3]=Tt,Y.clearBufferuiv(Y.COLOR,0,b)):(w[0]=kt,w[1]=Yt,w[2]=he,w[3]=Tt,Y.clearBufferiv(Y.COLOR,0,w))}else nt|=Y.COLOR_BUFFER_BIT}X&&(nt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(nt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&Y.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),lt.dispose(),j.dispose(),q.dispose(),F.dispose(),Ot.dispose(),_.dispose(),P.dispose(),R.dispose(),mt.dispose(),gt.dispose(),U.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",pp),ut.removeEventListener("sessionend",mp),pr.stop()};function Jt(A){A.preventDefault(),ua("WebGLRenderer: Context Lost."),O=!0}function Ft(){ua("WebGLRenderer: Context Restored."),O=!1;let A=qe.autoReset,X=rt.enabled,st=rt.autoUpdate,nt=rt.needsUpdate,it=rt.type;Bt(),qe.autoReset=A,rt.enabled=X,rt.autoUpdate=st,rt.needsUpdate=nt,rt.type=it}function St(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let X=A.target;X.removeEventListener("dispose",ie),en(X)}function en(A){Mi(A),Ot.remove(A)}function Mi(A){let X=Ot.get(A).programs;X!==void 0&&(X.forEach(function(st){U.releaseProgram(st)}),(A.isShaderMaterial||A.isNodeMaterial)&&U.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,st,nt,it,Mt){X===null&&(X=An);let Lt=it.isMesh&&it.matrixWorld.determinantAffine()<0,wt=Xx(A,X,st,nt,it);bt.setMaterial(nt,Lt);let Tt=st.index,kt=1;if(nt.wireframe===!0){if(Tt=R.getWireframeAttribute(st),Tt===void 0)return;kt=2}let Yt=st.drawRange,he=st.attributes.position,Ut=Yt.start*kt,ce=(Yt.start+Yt.count)*kt;Mt!==null&&(Ut=Math.max(Ut,Mt.start*kt),ce=Math.min(ce,(Mt.start+Mt.count)*kt)),Tt!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,Tt.count)):he!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,he.count));let $e=ce-Ut;if($e<0||$e===1/0)return;mt.setup(it,nt,wt,st,Tt);let Ue,Le=Z;if(Tt!==null&&(Ue=x.get(Tt),Le=ot,Le.setIndex(Ue)),it.isMesh)nt.wireframe===!0?(bt.setLineWidth(nt.wireframeLinewidth*Ze()),Le.setMode(Y.LINES)):Le.setMode(Y.TRIANGLES);else if(it.isLine){let Cn=nt.linewidth;Cn===void 0&&(Cn=1),bt.setLineWidth(Cn*Ze()),it.isLineSegments?Le.setMode(Y.LINES):it.isLineLoop?Le.setMode(Y.LINE_LOOP):Le.setMode(Y.LINE_STRIP)}else it.isPoints?Le.setMode(Y.POINTS):it.isSprite&&Le.setMode(Y.TRIANGLES);if(it.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Le.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Cn=it._multiDrawStarts,Pt=it._multiDrawCounts,zn=it._multiDrawCount,Me=Tt?x.get(Tt).bytesPerElement:1,mr=Ot.get(nt).currentProgram.getUniforms();for(let In=0;In<zn;In++)mr.setValue(Y,"_gl_DrawID",In),Le.render(Cn[In]/Me,Pt[In])}else if(it.isInstancedMesh)Le.renderInstances(Ut,$e,it.count);else if(st.isInstancedBufferGeometry){let Cn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Pt=Math.min(st.instanceCount,Cn);Le.renderInstances(Ut,$e,Pt)}else Le.render(Ut,$e)};function fp(A,X,st,nt){z!==null&&A.isNodeMaterial&&z.setObject(nt,A),Ae===!0&&K.setState(A,st,!1),A.transparent===!0&&A.side===Pe&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,Ko(A,X,nt),A.side=Ks,A.needsUpdate=!0,Ko(A,X,nt),A.side=Pe):Ko(A,X,nt)}this.compile=function(A,X,st=null){st===null&&(st=A),z!==null&&z.renderStart(A,X,st),E=q.get(st),E.init(X),S.push(E),st.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(E.pushLight(it),it.castShadow&&E.pushShadow(it))}),A!==st&&A.traverseVisible(function(it){it.isLight&&it.layers.test(X.layers)&&(E.pushLight(it),it.castShadow&&E.pushShadow(it))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),Xt=this.localClippingEnabled,Ae=K.init(this.clippingPlanes,Xt),Ae===!0&&K.setGlobalState(this.clippingPlanes,X),z!==null&&rt.render(E.state.shadowsArray,st,X);let nt=new Set;return A.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Mt=it.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){let wt=Mt[Lt];fp(wt,st,X,it),nt.add(wt)}else fp(Mt,st,X,it),nt.add(Mt)}),E=S.pop(),z!==null&&z.renderEnd(),nt},this.compileAsync=function(A,X,st=null){let nt=this.compile(A,X,st);return new Promise(it=>{function Mt(){if(nt.forEach(function(Lt){let Tt=Ot.get(Lt).currentProgram;(Tt===void 0||Tt.isReady())&&nt.delete(Lt)}),nt.size===0){it(A);return}setTimeout(Mt,10)}be.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let uu=null;function Wx(A){uu&&uu(A)}function pp(){pr.stop()}function mp(){pr.start()}let pr=new vm;pr.setAnimationLoop(Wx),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(A){uu=A,ut.setAnimationLoop(A),A===null?pr.stop():pr.start()},ut.addEventListener("sessionstart",pp),ut.addEventListener("sessionend",mp),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(A,X);let st=ut.enabled===!0&&ut.isPresenting===!0,nt=I!==null&&(k===null||st)&&I.begin(D,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,X,k),E=q.get(A,S.length),E.init(X),E.state.textureUnits=F.getTextureUnits(),S.push(E),me.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ve.setFromArrayCamera(X):re.setFromProjectionMatrix(me,xi,X.reversedDepth),Xt=this.localClippingEnabled,Ae=K.init(this.clippingPlanes,Xt),T=j.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Lt=D.xr.getDepthSensingMesh();Lt!==null&&du(Lt,X,-1/0,D.sortObjects)}du(A,X,0,D.sortObjects),T.finish(),z!==null&&z.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(It,ve),Jn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Jn&&lt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&K.beginShadows();let it=E.state.shadowsArray;if(rt.render(it,A,X),Ae===!0&&K.endShadows(),(nt&&I.hasRenderPass())===!1){let Lt=T.opaque,wt=T.transmissive;if(E.setupLights(),X.isArrayCamera){let Tt=X.cameras;if(wt.length>0)for(let kt=0,Yt=Tt.length;kt<Yt;kt++){let he=Tt[kt];xp(Lt,wt,A,he)}Jn&&lt.render(A);for(let kt=0,Yt=Tt.length;kt<Yt;kt++){let he=Tt[kt];gp(T,A,he,he.viewport)}}else wt.length>0&&xp(Lt,wt,A,X),Jn&&lt.render(A),gp(T,A,X)}k!==null&&W===0&&(F.updateMultisampleRenderTarget(k),F.updateRenderTargetMipmap(k)),nt&&I.end(D),A.isScene===!0&&A.onAfterRender(D,A,X),mt.resetDefaultState(),V=-1,J=null,S.pop(),S.length>0?(E=S[S.length-1],F.setTextureUnits(E.state.textureUnits),Ae===!0&&K.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,z!==null&&z.renderEnd()};function du(A,X,st,nt){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Lt=X.isArrayCamera?Ve:re;if(!A.frustumCulled||A.intersectsFrustum(Lt)){nt&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let wt=P.update(A),Tt=A.material;Tt.visible&&T.push(A,wt,Tt,st,ne.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=X.isArrayCamera?Ve:re;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let wt=P.update(A),Tt=A.material;if(nt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Tt)){let kt=wt.groups;for(let Yt=0,he=kt.length;Yt<he;Yt++){let Ut=kt[Yt],ce=Tt[Ut.materialIndex];ce&&ce.visible&&T.push(A,wt,ce,st,ne.z,Ut,X)}}else Tt.visible&&T.push(A,wt,Tt,st,ne.z,null,X)}}}let Mt=A.children;for(let Lt=0,wt=Mt.length;Lt<wt;Lt++)du(Mt[Lt],X,st,nt)}function gp(A,X,st,nt){let{opaque:it,transmissive:Mt,transparent:Lt}=A;E.setupLightsView(st),Ae===!0&&K.setGlobalState(D.clippingPlanes,st),nt&&bt.viewport(ct.copy(nt)),it.length>0&&yc(it,X,st),Mt.length>0&&yc(Mt,X,st),Lt.length>0&&yc(Lt,X,st),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function xp(A,X,st,nt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[nt.id]===void 0){let Ut=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[nt.id]=new Vn(1,1,{generateMipmaps:!0,type:Ut?jn:Kn,minFilter:Pi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[nt.id],Lt=nt.viewport||ct;Mt.setSize(Lt.z*D.transmissionResolutionScale,Lt.w*D.transmissionResolutionScale);let wt=D.getRenderTarget(),Tt=D.getActiveCubeFace(),kt=D.getActiveMipmapLevel();D.setRenderTarget(Mt),D.getClearColor(et),ht=D.getClearAlpha(),ht<1&&D.setClearColor(16777215,.5),D.clear(),Jn&&lt.render(st);let Yt=D.toneMapping;D.toneMapping=Ki;let he=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),E.setupLightsView(nt),Ae===!0&&K.setGlobalState(D.clippingPlanes,nt),yc(A,st,nt),F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,$e=X.length;ce<$e;ce++){let Ue=X[ce],{object:Le,geometry:Cn,material:Pt,group:zn}=Ue;if(Pt.side===Pe&&Le.layers.test(nt.layers)){let Me=Pt.side;Pt.side=Gn,Pt.needsUpdate=!0,vp(Le,st,nt,Cn,Pt,zn),Pt.side=Me,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt))}D.setRenderTarget(wt,Tt,kt),D.setClearColor(et,ht),he!==void 0&&(nt.viewport=he),D.toneMapping=Yt}function yc(A,X,st){let nt=X.isScene===!0?X.overrideMaterial:null;for(let it=0,Mt=A.length;it<Mt;it++){let Lt=A[it],{object:wt,geometry:Tt,group:kt}=Lt,Yt=Lt.material;Yt.allowOverride===!0&&nt!==null&&(Yt=nt),wt.layers.test(st.layers)&&vp(wt,X,st,Tt,Yt,kt)}}function vp(A,X,st,nt,it,Mt){z!==null&&it.isNodeMaterial&&z.setObject(A,it),A.onBeforeRender(D,X,st,nt,it,Mt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(D,X,st,nt,A,Mt),it.transparent===!0&&it.side===Pe&&it.forceSinglePass===!1?(it.side=Gn,it.needsUpdate=!0,D.renderBufferDirect(st,X,nt,it,A,Mt),it.side=Ks,it.needsUpdate=!0,D.renderBufferDirect(st,X,nt,it,A,Mt),it.side=Pe):D.renderBufferDirect(st,X,nt,it,A,Mt),A.onAfterRender(D,X,st,nt,it,Mt)}function yp(A){let X=0;for(let st of A)st.texture!==null&&X++;return X}function Ko(A,X,st){X.isScene!==!0&&(X=An);let nt=Ot.get(A),it=E.state.lights,Mt=E.state.shadowsArray,Lt=it.state.version,wt=U.getParameters(A,it.state,Mt,X,st,E.state.lightProbeGridArray),Tt=U.getProgramCacheKey(wt),kt=nt.programs;nt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,nt.fog=X.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;nt.envMap=_.get(A.envMap||nt.environment,Yt),nt.envMapRotation=nt.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",ie),kt=new Map,nt.programs=kt,nt.programVariants=new Map);let he=kt.get(Tt);if(he!==void 0){if(nt.currentProgram===he&&nt.lightsStateVersion===Lt)return bp(A,wt),he}else wt.uniforms=U.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,st,wt),A.onBeforeCompile(wt,D),he=U.acquireProgram(wt,Tt),kt.set(Tt,he),nt.uniforms=wt.uniforms;let Ut=nt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=K.uniform),bp(A,wt),nt.needsLights=Zx(A),nt.lightsStateVersion=Lt,nt.needsLights&&(Ut.ambientLightColor.value=it.state.ambient,Ut.sunLights.value=it.state.sun,Ut.sunLightShadows.value=it.state.sunShadow,Ut.directionalLights.value=it.state.directional,Ut.directionalLightShadows.value=it.state.directionalShadow,Ut.spotLights.value=it.state.spot,Ut.spotLightShadows.value=it.state.spotShadow,Ut.rectAreaLights.value=it.state.rectArea,Ut.ltc_1.value=it.state.rectAreaLTC1,Ut.ltc_2.value=it.state.rectAreaLTC2,Ut.pointLights.value=it.state.point,Ut.pointLightShadows.value=it.state.pointShadow,Ut.hemisphereLights.value=it.state.hemi,Ut.sunShadowMatrix.value=it.state.sunShadowMatrix,Ut.sunShadowCascade.value=it.state.sunShadowCascade,Ut.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ut.spotLightMatrix.value=it.state.spotLightMatrix,Ut.spotLightMap.value=it.state.spotLightMap,Ut.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=yp(E.state.lightProbeGridArray),nt.currentProgram=he,nt.uniformsList=null,he}function qx(A,X,st,nt,it){let Mt=Ot.get(A),Lt=Mt.currentProgram.id+","+nt+","+it,wt=Mt.programVariants.get(Lt);return wt===void 0?(wt=Ko(A,X,st),Mt.programVariants.set(Lt,wt)):(Mt.currentProgram=wt,Mt.uniformsList=null,Mt.outputColorSpace=nt,Mt.toneMapping=it),wt}function _p(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Oo.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function bp(A,X){let st=Ot.get(A);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Xx(A,X,st,nt,it){X.isScene!==!0&&(X=An),F.resetTextureUnits();let Mt=X.fog,Lt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?X.environment:null,wt=k===null?D.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ue.workingColorSpace,Tt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,kt=_.get(nt.envMap||Lt,Tt),Yt=nt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,he=!!st.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ut=!!st.morphAttributes.position,ce=!!st.morphAttributes.normal,$e=!!st.morphAttributes.color,Ue=Ki;nt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ue=D.toneMapping);let Le=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Cn=Le!==void 0?Le.length:0,Pt=Ot.get(nt),zn=E.state.lights;if(Ae===!0&&(Xt===!0||A!==J)){let Be=A===J&&nt.id===V;K.setState(nt,A,Be)}let Me=!1,mr=!1;nt.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==zn.state.version||it.isBatchedMesh&&Pt.batching===!1||!it.isBatchedMesh&&Pt.batching===!0||it.isBatchedMesh&&Pt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Pt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Pt.instancing===!1||!it.isInstancedMesh&&Pt.instancing===!0||it.isSkinnedMesh&&Pt.skinning===!1||!it.isSkinnedMesh&&Pt.skinning===!0||it.isInstancedMesh&&Pt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Pt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Pt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Pt.instancingMorph===!1&&it.morphTexture!==null||Pt.envMap!==kt||nt.fog===!0&&Pt.fog!==Mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==he||Pt.morphTargets!==Ut||Pt.morphNormals!==ce||Pt.morphColors!==$e||Pt.morphTargetsCount!==Cn||Pt.numLightProbeGrids!==yp(E.state.lightProbeGridArray)?Me=!0:(Pt.outputColorSpace!==wt||Pt.toneMapping!==Ue)&&(mr=!0):(Me=!0,Pt.__version=nt.version);let In=Pt.currentProgram;(Me===!0||mr===!0)&&(In=mr===!0?qx(nt,X,it,wt,Ue):Ko(nt,X,it),z&&nt.isNodeMaterial&&z.onUpdateProgram(nt,In,Pt));let _c=!1,Bs=!1,gr=!1,_e=In.getUniforms(),pn=Pt.uniforms;if(bt.useProgram(In.program)&&(_c=!0,Bs=!0,gr=!0),nt.id!==V&&(V=nt.id,Bs=!0),_c||J!==A){bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(Y,"projectionMatrix",A.projectionMatrix),_e.setValue(Y,"viewMatrix",A.matrixWorldInverse);let an=_e.map.cameraPosition;an!==void 0&&an.setValue(Y,ye.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&_e.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&_e.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Bs=!0,gr=!0)}if(Pt.needsLights&&(zn.state.sunShadowMap.length>0&&_e.setValue(Y,"sunShadowMap",zn.state.sunShadowMap,F),zn.state.directionalShadowMap.length>0&&_e.setValue(Y,"directionalShadowMap",zn.state.directionalShadowMap,F),zn.state.spotShadowMap.length>0&&_e.setValue(Y,"spotShadowMap",zn.state.spotShadowMap,F),zn.state.pointShadowMap.length>0&&_e.setValue(Y,"pointShadowMap",zn.state.pointShadowMap,F)),it.isSkinnedMesh){_e.setOptional(Y,it,"bindMatrix"),_e.setOptional(Y,it,"bindMatrixInverse");let Be=it.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),_e.setValue(Y,"boneTexture",Be.boneTexture,F))}it.isBatchedMesh&&(_e.setOptional(Y,it,"batchingTexture"),_e.setValue(Y,"batchingTexture",it._matricesTexture,F),_e.setOptional(Y,it,"batchingIdTexture"),_e.setValue(Y,"batchingIdTexture",it._indirectTexture,F),_e.setOptional(Y,it,"batchingColorTexture"),it._colorsTexture!==null&&_e.setValue(Y,"batchingColorTexture",it._colorsTexture,F));let wi=st.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&L.update(it,st,In),(Bs||Pt.receiveShadow!==it.receiveShadow)&&(Pt.receiveShadow=it.receiveShadow,_e.setValue(Y,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=SM()),Bs){if(_e.setValue(Y,"toneMappingExposure",D.toneMappingExposure),Pt.needsLights&&Yx(pn,gr),Mt&&nt.fog===!0&&H.refreshFogUniforms(pn,Mt),H.refreshMaterialUniforms(pn,nt,_t,At,E.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Be=M,an=0;for(let Gi of E.state.lightProbeGridArray)Gi.texture!==null&&(Be.textures[an]=Gi.texture,Be.min[an]=Gi.boundingBox.min,Be.max[an]=Gi.boundingBox.max,Be.resolution[an]=Gi.resolution,Be.intensity[an]=Gi.intensity,an++);for(let Gi in Be)Be[Gi].length=an;pn.probesSH.value=Be.textures,pn.probesMin.value=Be.min,pn.probesMax.value=Be.max,pn.probesResolution.value=Be.resolution,pn.probesIntensity.value=Be.intensity}Oo.upload(Y,_p(Pt),pn,F)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Oo.upload(Y,_p(Pt),pn,F),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&_e.setValue(Y,"center",it.center),_e.setValue(Y,"modelViewMatrix",it.modelViewMatrix),_e.setValue(Y,"normalMatrix",it.normalMatrix),_e.setValue(Y,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Be=nt.uniformsGroups;for(let an=0,Gi=Be.length;an<Gi;an++){let wp=Be[an];gt.update(wp,In),gt.bind(wp,In)}}return In}function Yx(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Zx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,X,st){let nt=Ot.get(A);nt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Ot.get(A.texture).__webglTexture=X,Ot.get(A.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:st,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let st=Ot.get(A);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,st=0){k=A,$=X,W=st;let nt=null,it=!1,Mt=!1;if(A){let wt=Ot.get(A);if(wt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(Y.FRAMEBUFFER,wt.__webglFramebuffer),ct.copy(A.viewport),dt.copy(A.scissor),Dt=A.scissorTest,bt.viewport(ct),bt.scissor(dt),bt.setScissorTest(Dt),V=-1;return}else if(wt.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(wt.__hasExternalTextures)F.rebindTextures(A,Ot.get(A.texture).__webglTexture,Ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(wt.__boundDepthTexture!==Yt){if(Yt!==null&&Ot.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Mt=!0);let kt=Ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[X])?nt=kt[X][st]:nt=kt[X],it=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?nt=Ot.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?nt=kt[st]:nt=kt,ct.copy(A.viewport),dt.copy(A.scissor),Dt=A.scissorTest}else ct.copy(zt).multiplyScalar(_t).round(),dt.copy(ae).multiplyScalar(_t).round(),Dt=we;if(st!==0&&(nt=C),bt.bindFramebuffer(Y.FRAMEBUFFER,nt)&&bt.drawBuffers(A,nt),bt.viewport(ct),bt.scissor(dt),bt.setScissorTest(Dt),it){let wt=Ot.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,st)}else if(Mt){let wt=X;for(let Tt=0;Tt<A.textures.length;Tt++){let kt=Ot.get(A.textures[Tt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Tt,kt.__webglTexture,st,wt)}}else if(A!==null&&st!==0){let wt=Ot.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,wt.__webglTexture,st)}V=-1};function Mp(A){let X=Ot.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Ie.textureFormatReadable(A.format),X.__typeReadable=Ie.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,st,nt,it,Mt,Lt,wt=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let kt=bt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,Tt);try{let Yt=A.textures[wt],he=Yt.format,Ut=Yt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);let ce=Mp(Yt);if(ce.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-nt&&st>=0&&st<=A.height-it&&Y.readPixels(X,st,nt,it,pt.convert(he),pt.convert(Ut),Mt)}finally{bt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,X,st,nt,it,Mt,Lt,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(X>=0&&X<=A.width-nt&&st>=0&&st<=A.height-it){let kt=bt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,Tt);let Yt=A.textures[wt],he=Yt.format,Ut=Yt.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);let ce=Mp(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.bufferData(Y.PIXEL_PACK_BUFFER,Mt.byteLength,Y.STREAM_READ),Y.readPixels(X,st,nt,it,pt.convert(he),pt.convert(Ut),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt);let Ue=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await V0(Y,Ue,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Mt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer($e),Y.deleteSync(Ue),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,st=0){let nt=Math.pow(2,-st),it=Math.floor(A.image.width*nt),Mt=Math.floor(A.image.height*nt),Lt=X!==null?X.x:0,wt=X!==null?X.y:0;F.setTexture2D(A,0),bt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,Lt,wt,it,Mt),bt.unbindTexture()},this.copyTextureToTexture=function(A,X,st=null,nt=null,it=0,Mt=0){let Lt,wt,Tt,kt,Yt,he,Ut,ce,$e,Ue=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(st!==null)Lt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Tt=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,Yt=st.min.y,he=st.isBox3?st.min.z:0;else{let _e=Math.pow(2,-it);Lt=Math.floor(A.width*_e),wt=Math.floor(A.height*_e),A.isDataArrayTexture?Tt=Ue.depth:A.isData3DTexture?Tt=Math.floor(Ue.depth*_e):Tt=1,kt=0,Yt=0,he=0}nt!==null?(Ut=nt.x,ce=nt.y,$e=nt.z):(Ut=0,ce=0,$e=0);let Le=pt.convert(X.format),Cn=pt.convert(X.type),Pt;X.isData3DTexture?(F.setTexture3D(X,0),Pt=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(F.setTexture2DArray(X,0),Pt=Y.TEXTURE_2D_ARRAY):(F.setTexture2D(X,0),Pt=Y.TEXTURE_2D),bt.activeTexture(Y.TEXTURE0),bt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),bt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),bt.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let zn=bt.getParameter(Y.UNPACK_ROW_LENGTH),Me=bt.getParameter(Y.UNPACK_IMAGE_HEIGHT),mr=bt.getParameter(Y.UNPACK_SKIP_PIXELS),In=bt.getParameter(Y.UNPACK_SKIP_ROWS),_c=bt.getParameter(Y.UNPACK_SKIP_IMAGES);bt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ue.width),bt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ue.height),bt.pixelStorei(Y.UNPACK_SKIP_PIXELS,kt),bt.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),bt.pixelStorei(Y.UNPACK_SKIP_IMAGES,he);let Bs=A.isDataArrayTexture||A.isData3DTexture,gr=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let _e=Ot.get(A),pn=Ot.get(X),wi=Ot.get(_e.__renderTarget),Be=Ot.get(pn.__renderTarget);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,wi.__webglFramebuffer),bt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let an=0;an<Tt;an++)Bs&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get(A).__webglTexture,it,he+an),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.get(X).__webglTexture,Mt,$e+an)),Y.blitFramebuffer(kt,Yt,kt+Lt,Yt+wt,Ut,ce,Ut+Lt,ce+wt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),bt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(it!==0||A.isRenderTargetTexture||Ot.has(A)){let _e=Ot.get(A),pn=Ot.get(X);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,N),bt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let wi=0;wi<Tt;wi++)Bs?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,_e.__webglTexture,it,he+wi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_e.__webglTexture,it),gr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pn.__webglTexture,Mt,$e+wi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pn.__webglTexture,Mt),it!==0?Y.blitFramebuffer(kt,Yt,kt+Lt,Yt+wt,Ut,ce,Ut+Lt,ce+wt,Y.COLOR_BUFFER_BIT,Y.NEAREST):gr?Y.copyTexSubImage3D(Pt,Mt,Ut,ce,$e+wi,kt,Yt,Lt,wt):Y.copyTexSubImage2D(Pt,Mt,Ut,ce,kt,Yt,Lt,wt);bt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),bt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else gr?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Pt,Mt,Ut,ce,$e,Lt,wt,Tt,Le,Cn,Ue.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Pt,Mt,Ut,ce,$e,Ue.width,Ue.height,Tt,Le,Ue.data):Y.texSubImage3D(Pt,Mt,Ut,ce,$e,Lt,wt,Tt,Le,Cn,Ue):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Mt,Ut,ce,Lt,wt,Le,Cn,Ue.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Mt,Ut,ce,Ue.width,Ue.height,Le,Ue.data):Y.texSubImage2D(Y.TEXTURE_2D,Mt,Ut,ce,Lt,wt,Le,Cn,Ue);bt.pixelStorei(Y.UNPACK_ROW_LENGTH,zn),bt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Me),bt.pixelStorei(Y.UNPACK_SKIP_PIXELS,mr),bt.pixelStorei(Y.UNPACK_SKIP_ROWS,In),bt.pixelStorei(Y.UNPACK_SKIP_IMAGES,_c),Mt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Pt),bt.unbindTexture()},this.initRenderTarget=function(A){Ot.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){$=0,W=0,k=null,bt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var He=matchMedia("(prefers-reduced-motion: reduce)").matches,un=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),fe=(i,t,e)=>i+(t-i)*e,gn=i=>(i=un(i))*i*(3-2*i),li=i=>(i=un(i))*i*i*(i*(i*6-15)+10),Cm=i=>1-(1-un(i))**3,Nr=(i,t=1.5)=>1+(t+1)*(un(i)-1)**3+t*(un(i)-1)**2,Va=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Fd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function EM(){Fd>=3||(location.replace(`#gently-${Fd+1}`),location.reload())}function Im({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Fd),o=[],a=!1,c,l=[],h=0,u,f={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){f.idle=0},during(b,w=()=>{}){return new Promise(M=>o.push({t:0,seconds:b,fn:w,done:M}))},wait:b=>f.during(b),until(b,w=1/0){return new Promise(M=>o.push({t:0,seconds:w,test:b,done:M}))},async run(b,w=1/30){for(let M=0;M<b;M+=w){y(w);for(let T=0;T<4;T++)await null}t(w)},sharpen(b=2){a=!0,r=b,d()},async start(b){d(),addEventListener("resize",d),addEventListener("webglcontextlost",EM,{capture:!0});for(let w of["pointerdown","pointermove","keydown","wheel"])addEventListener(w,M=>(w!=="pointermove"||M.buttons||M.pointerType==="mouse")&&f.touched(),{capture:!0,passive:!0});b&&await g(b),requestAnimationFrame(m)}};function d(){f.W=innerWidth,f.H=innerHeight,f.isTall=innerWidth<innerHeight*.95,f.ratio=r,e({W:f.W,H:f.H,ratio:r})}async function g(b){let{render:w,debug:M}=b;M.checkShaderErrors=!1,b.render=(E,v)=>b.compile(E,v);try{t(0)}finally{b.render=w,b.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!b.info.programs.every(E=>E.isReady());)await new Promise(E=>setTimeout(E,30))}function y(b){f.time+=b,f.idle+=b;let w=o;o=[];for(let M of w){if(M.t+=b,M.test){let T=!!M.test();T||M.t>=M.seconds?M.done(T):o.push(M);continue}M.fn(M.seconds>0?un(M.t/M.seconds):1,M.t),M.t>=M.seconds?M.done():o.push(M)}i(b,f.time)}function p(b){if(a||b>.4||(h+=b,l.push(b)<30&&(l.length<9||h<.8)))return;let w=l.sort((M,T)=>M-T)[l.length>>1];l=[],h=0,u&&w>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),d()):w>.026&&r>s?(u={ratio:r,usual:w},r=Math.max(s,r*un(Math.sqrt(.018/w),.5,.85)),d()):u=void 0}function m(b){let w=c===void 0?0:(b-c)/1e3;c=b,w>0&&p(w);let M=Math.ceil(Math.min(.4,w)/.05)||1;for(let T=0;T<M;T++)y(Math.min(.4,w)/M);t(Math.min(.05,w)),requestAnimationFrame(m)}return f}var Lm=[62,69,71,66],zd=[67,69,64,62];var TM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},bs=i=>440*2**((i-69)/12),Dm=1.8,Bd=.55,Nt,Sh,Mh,qa,Xa,ko,Wa=!1,Nm=[],Di={chord:"alone",loud:0,open:500},Od=new Map,Ge=(i,t)=>{let e=new GainNode(Nt,{gain:i});return t&&e.connect(t),e};function AM(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),e=new WaveShaperNode(Nt,{curve:t});return e.connect(i),Ge(.5,e)}function RM(){Nt=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Nt,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(AM(Nt.destination)),Sh=Ge(Wa?0:Dm,i),Mh=Ge(Bd,Sh),qa=Ge(1,Mh);let t=Math.floor(Nt.sampleRate*4.6),e=Nt.createBuffer(2,t,Nt.sampleRate);ko=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let n=ko.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=e.getChannelData(r),a=0;for(let c=0;c<t;c++){let l=c/Nt.sampleRate;l<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-l*1.5)),o[c]=a*Math.exp(-l*1.35)*(1-c/t))}}let s=new ConvolverNode(Nt,{buffer:e});Xa=Ge(1,s),s.connect(Ge(.9,Mh));for(let r=0;r<7;r++){let o=Ge(0,qa);o.connect(Ge(.6,Xa));let a=new BiquadFilterNode(Nt,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let c=[-6,5].map((l,h)=>{let u=new OscillatorNode(Nt,{type:h?"triangle":"sawtooth",frequency:110,detune:l});return u.connect(Ge(h?.9:.42,a)),u.start(),u});Nm.push({loud:o,filter:a,tones:c})}wh(.05)}function wh(i){if(!Nt)return;let t=Array.isArray(Di.chord)?Di.chord:TM[Di.chord];Nm.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:Di.loud*.055/(1+n*.28),Nt.currentTime,i),e.filter.frequency.setTargetAtTime(Di.open,Nt.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(bs(s),Nt.currentTime,.35)})}function CM(i,t){let e=`${i}:${t}`;if(Od.has(e))return Od.get(e);let n=Nt.sampleRate,s=Math.round(n/bs(i)),r=Nt.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let c=0;c<s;c++)o[c]=a+=(Math.random()*2-1-a)*(1-t);for(let c=s;c<o.length;c++)o[c]=(o[c-s]*.5+o[c-s+1>=0?c-s+1:0]*.5)*.9965;return Od.set(e,r),r}var Pm={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},IM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},LM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Ga(i,t,e,n){let s=Ge(t),r=new StereoPannerNode(Nt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(qa),r.connect(Ge(n,Xa)),s}var Rt={wake(){Nt||RM(),Nt.state!=="running"&&!document.hidden&&Nt.resume()},get isAwake(){return!!Nt&&Nt.state==="running"},get inside(){return Nt?{audio:Nt,out:Sh,dry:qa,hall:Xa,noise:ko,gain:Ge}:void 0},toggle(){return Wa=!Wa,Sh?.gain.setTargetAtTime(Wa?0:Dm,Nt.currentTime,.08),!Wa},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){Di={chord:i,loud:t,open:e},wh(n)},duck(i){Mh?.gain.setTargetAtTime(i?Bd*.35:Bd,Nt.currentTime,i?.12:.6)},hush(i=.25){Di={...Di,loud:0},wh(i)},rest(){Di={...Di,loud:Di.loud*.35},wh(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Nt||Nt.state!=="running")return;let c=Nt.currentTime+s;if(i in Pm){let{partials:l,attack:h}=Pm[i],u=Ga(c,e,n,o);for(let[f,d,g]of l){let y=bs(t)*f;if(y>15e3)continue;let p=new OscillatorNode(Nt,{frequency:y}),m=Ge(0,u),b=g*Math.min(1.4,(440/bs(t))**.35);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(d,c+h),m.gain.exponentialRampToValueAtTime(1e-4,c+h+b),p.connect(m),p.start(c),p.stop(c+h+b+.05)}}else if(i==="pluck"||i==="paper"){let l=Ga(c,e*1.5,n,o),h=new AudioBufferSourceNode(Nt,{buffer:CM(t,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:f,shake:d,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:IM[i],y=Ga(c,e*(l?1.4:1),n,o),p=Ge(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+f),p.gain.setValueAtTime(1,c+Math.max(f,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(f,r-.1),.18);let m=new BiquadFilterNode(Nt,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[w,M,T]of LM[a])m.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:w,Q:T})).connect(Ge(M,p));else m.connect(p);p.connect(y);let b=c+r+1.4;for(let[w,M,T]of h){let E=new OscillatorNode(Nt,{type:w,frequency:bs(t)*M});if(E.connect(Ge(T,m)),d){let v=new OscillatorNode(Nt,{frequency:d}),S=Ge(0,E.detune);S.gain.setValueAtTime(0,c),S.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),v.connect(S),v.start(c),v.stop(b)}E.start(c),E.stop(b)}if(g){let w=new AudioBufferSourceNode(Nt,{buffer:ko,loop:!0});w.connect(new BiquadFilterNode(Nt,{type:"bandpass",frequency:bs(t)*2,Q:4})).connect(Ge(g,p)),w.start(c),w.stop(b)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let c=n?[...Lm,...zd]:Lm,l=c.map((h,u)=>u*t+(u>=4?t*.5:0));return c.forEach((h,u)=>Rt.note(i,h+s,{loud:e,pan:o,wet:a,late:r+l[u],long:u%4===3?t*2.2:t*1.05})),r+l.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:c="bandpass",wet:l=.35}={}){if(!Nt||Nt.state!=="running")return;let h=Nt.currentTime+r,u=Ge(0,Ga(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+e);let f=new BiquadFilterNode(Nt,{type:c,frequency:i,Q:o});f.frequency.setValueAtTime(i,h),f.frequency.exponentialRampToValueAtTime(t,h+a+e);let d=new AudioBufferSourceNode(Nt,{buffer:ko,loop:!0});d.connect(f).connect(u),d.start(h,Math.random()*2),d.stop(h+a+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!Nt||Nt.state!=="running")return;let s=Nt.currentTime+n,r=Ge(0,Ga(s,He?t*.5:t,0,.3)),o=new OscillatorNode(Nt,{frequency:bs(i)*2.4});o.frequency.setValueAtTime(bs(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(bs(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:t,pan:o},c,l=()=>{if(c||!Nt)return;let h=new StereoPannerNode(Nt,{pan:o});h.connect(qa),h.connect(Ge(r,Xa));let u=Ge(0,h),f=new BiquadFilterNode(Nt,{type:n,frequency:i,Q:e}),d=new AudioBufferSourceNode(Nt,{buffer:ko,loop:!0});if(d.connect(f).connect(u),d.start(0,Math.random()*2),s){let g=new OscillatorNode(Nt,{frequency:s}),y=Ge(1,h);u.disconnect(),u.connect(y),g.connect(Ge(.45,y.gain)),g.start()}c={level:u,filter:f,side:h}};return{set(h,u=.15){a={...a,...h},l(),c&&(c.level.gain.setTargetAtTime(a.loud,Nt.currentTime,u),c.filter.frequency.setTargetAtTime(a.frequency,Nt.currentTime,u),c.side.pan.setTargetAtTime(a.pan,Nt.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Rt.wake(),{capture:!0});Rt.wake();document.addEventListener("visibilitychange",()=>Nt&&void(document.hidden?Nt.suspend():Nt.resume()));var Ya=Object.assign(document.createElement("div"),{id:"together-night"}),Eh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Ya,Eh);var es=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),kd=document.querySelector("#together-wait");function PM(){let i=kd;kd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Ms={...es(),light:0,turn:0};function er(i){Ms={...Ms,...i},Eh.style.transform=`translate(${Ms.x}px, ${Ms.y}px) rotate(${Ms.turn}rad) scale(${Math.max(1e-4,Ms.size/86)})`,Eh.style.opacity=Ms.light,Eh.style.visibility=Ms.light>.003?"visible":"hidden",kd&&Ms.light>.97&&PM()}er({});var Um=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:fe(i.x,t.x,e)+s*(t.y-i.y)*.35,y:fe(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function Fm(i,{to:t=es,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await i.during(.5,a=>er({...es(),light:a,turn:0,size:es().size*fe(.86,1,li(a))})),await i.during(e,a=>er({...es(),light:1,size:es().size*(1+Math.sin(a*Math.PI)*(He?0:.05))})),await i.during(He?.9:n,a=>{let c=li(a);er({...Um(es(),o(),He?a<.5?0:1:c,s),light:He?Math.abs(a*2-1):1,turn:He?0:c*Math.PI*.5}),Ya.style.opacity=1-li(un((a-.25)/.75))}),Ya.style.opacity=0,r||await i.during(.5,a=>er({...o(),light:1-a}))}async function Om(i,{from:t=es,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>er({...s,light:li(r),turn:0})),await i.during(He?1:e,r=>{let o=li(r);er({...Um(s,es(),He?r<.5?0:1:o,n),light:He?Math.abs(r*2-1):1,turn:He?0:o*Math.PI*.5}),Ya.style.opacity=li(un(r/.8))}),er({...es(),light:1,turn:0}),Ya.style.opacity=1}function Bm(i,t,e,n){let s=new Map,r,o=0,a=(u,f)=>{let d=`voice/${u}/${f}.mp3`;return s.has(d)||s.set(d,(async()=>{let g=await fetch(d);if(!g.ok)throw new Error(`${d} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await g.arrayBuffer())})().catch(g=>console.warn(g.message))),s.get(d)},c=()=>{r?.stop(),r=void 0};async function l(u){let f=++o;c();let d=await a(e.language,u);if(f!==o||!d||!t.isAwake)return;let{audio:g,out:y,gain:p}=t.inside;r=new AudioBufferSourceNode(g,{buffer:d}),r.connect(p(.55,y)),r.start(),t.duck(!0),r.onended=()=>f===o&&t.duck(!1)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(f=>{a(e.language,f)}),async tell(u,{at:f,rest:d=.25,fill:g,isShown:y=!0}={}){let p=n[e.language]?.[u];if(!p)throw new Error(`Nobody has spoken the line ${u}`);l(u),await(y?e.say(u,{seconds:p+d,at:f,fill:g}):i.wait(p+d))},steps(u,f){h.hidden=!1,h.replaceChildren(...u.map((d,g)=>{let y=Object.assign(document.createElement("li"),{textContent:e.of(d)});return g+1===f?y.setAttribute("aria-current","step"):g+1<f&&(y.className="done"),y})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,c(),t.duck(!1)}}}var zm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Ur=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function km(i,t,e,n=()=>{}){let s=Ur("p","together-line");s.setAttribute("aria-live","polite");let r=Ur("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...zm.en,...e.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},f=setInterval(()=>{!t.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,t.isAwake&&clearInterval(f)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),h=t.toggle(),u()};function d(y){let[p]=y.map(m=>m.slice(0,2).toLowerCase()).filter(m=>e[m]);o=p??"en",a={...zm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",c&&(s.textContent=typeof a[c]=="function"?a[c](g.fill):a[c]),u(),n(o,a)}let g={fill:{},get language(){return o},of:y=>a[y],async say(y,{seconds:p,at:m="low",fill:b={}}={}){let w=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),w!==l))return;if(!(y in a))throw new Error(`No line is called ${y}`);c=y,g.fill=b;let M=typeof a[y]=="function"?a[y](b):a[y];s.dataset.at=m,s.textContent=M,s.classList.add("shown");let T=p??Math.max(3.2,1.6+M.length*.062);T!==1/0&&(await i.wait(T),w===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:y,again:p=()=>location.reload()}={}){g.hush(),t.rest?.(),await Om(i,{from:y});let m=Ur("div","together-end"),b=Ur("button","together-ask",{type:"button",textContent:a.truth}),w=Ur("button","together-again",{type:"button",textContent:a.again,hidden:!0}),M=Ur("dialog","together-truth"),T=Ur("button","together-back",{type:"button",textContent:a.back}),E=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});M.append(E,...a.truth_.map(S=>Object.assign(document.createElement("p"),{textContent:S})),T),M.setAttribute("aria-label",a.truth),m.append(b,w),document.body.append(m,M),requestAnimationFrame(()=>m.classList.add("shown"));let v=!0;b.onclick=()=>{v=!1,M.showModal(),E.focus({preventScroll:!0}),M.scrollTop=0},T.onclick=()=>M.close(),M.oncancel=S=>S.stopPropagation(),M.addEventListener("keydown",S=>S.key==="Escape"&&(S.preventDefault(),M.close())),M.onclose=()=>v=!0,w.onclick=p,await i.wait(6.5),await i.until(()=>v),g.isOver=!0,globalThis.ascent?.finished().catch(S=>console.warn(S.message)),w.hidden=!1}};for(let y of Object.values(e))y.truth_??=y.truth,delete y.truth;return globalThis.ascent?ascent.onLanguages(d):d(navigator.languages),g}var DM=document.querySelector("#stage"),Te=new yh({canvas:DM,powerPreference:"high-performance",antialias:!1});Te.outputColorSpace=Mr;Te.setClearColor(0,1);Te.autoClear=!1;var Hd=new jt(new ii(2,2));Hd.frustumCulled=!1;var NM=new Rr(-1,1,1,-1,0,1),UM="varying vec2 at; void main(){ at = uv; gl_Position = vec4(position.xy, 0., 1.); }",is=(i,t,e={})=>new Oe({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:UM,fragmentShader:`varying vec2 at;
${i}`,...e});function ns(i,t){Hd.material=i,Te.setRenderTarget(t),Te.render(Hd,NM)}var nr=i=>new Vn(4,4,{type:jn,depthBuffer:!1,...i}),Fr=(()=>{let t=new Uint8Array(262144),e=11,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let o=new Float32Array(65536);for(let l=8,h=1;l<=128;l*=2,h*=.55){let u=Float32Array.from({length:l*l},n),f=Float32Array.from({length:256},(d,g)=>(y=>y*y*(3-2*y))(g/256*l%1));for(let d=0;d<256;d++){let g=Math.floor(d/256*l),[y,p]=[g*l,(g+1)%l*l];for(let m=0;m<256;m++){let b=Math.floor(m/256*l),w=(b+1)%l,[M,T]=[f[m],f[d]];o[d*256+m]+=h*((u[y+b]*(1-M)+u[y+w]*M)*(1-T)+(u[p+b]*(1-M)+u[p+w]*M)*T)}}}let[a,c]=[9,-9];for(let l of o)[a,c]=[Math.min(a,l),Math.max(c,l)];for(let l=0;l<o.length;l++)t[l*4+r]=255*(o[l]-a)/(c-a)}let s=new vi(t,256,256);return s.wrapS=s.wrapT=xs,s.magFilter=cn,s.minFilter=Pi,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),ws=nr(),Vd=6,Za=Array.from({length:Vd},()=>nr()),Rh=Array.from({length:Vd-1},()=>nr()),Th=is(`uniform sampler2D from; uniform vec2 one; uniform float first;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
vec3 tame(vec3 c){ return c / (1. + max(c.r, max(c.g, c.b)) * .22 * first); }
void main(){
  vec3 c = (tame(t(-1.,-1.)) + tame(t(1.,-1.)) + tame(t(-1.,1.)) + tame(t(1.,1.))) * .125;
  c += tame(t(0.,0.)) * .125;
  c += (t(-2.,-2.) + t(2.,-2.) + t(-2.,2.) + t(2.,2.)) * .03125 / (1. + first * .8);
  c += (t(0.,-2.) + t(0.,2.) + t(-2.,0.) + t(2.,0.)) * .0625 / (1. + first * .8);
  gl_FragColor = vec4(min(c, vec3(40.)), 1.);
}`,{from:{value:null},one:{value:new Ct},first:{value:0}}),Ah=is(`uniform sampler2D from, own; uniform vec2 one; uniform float wide;
vec3 t(float x, float y){ return texture2D(from, at + vec2(x, y) * one).rgb; }
void main(){
  vec3 c = t(0.,0.) * 4. + (t(1.,0.) + t(-1.,0.) + t(0.,1.) + t(0.,-1.)) * 2. + t(1.,1.) + t(-1.,1.) + t(1.,-1.) + t(-1.,-1.);
  gl_FragColor = vec4(mix(texture2D(own, at).rgb, c / 16., wide), 1.);
}`,{from:{value:null},own:{value:null},one:{value:new Ct},wide:{value:.62}}),Fn={picture:{value:ws.texture},glow:{value:Rh[0].texture},time:{value:0},shape:{value:1.6},bloom:{value:.16},exposure:{value:1},white:{value:0},whiteIs:{value:new Vt(.93,.9,.84)},split:{value:.0016},dim:{value:0},warm:{value:0}},FM=is(`uniform sampler2D picture, glow; uniform float time, shape, bloom, exposure, white, split, dim, warm; uniform vec3 whiteIs;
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
}`,Fn);function Hm(i,t){ws.setSize(i,t),Fn.shape.value=i/t;for(let[e,n]of Za.entries())n.setSize(Math.max(2,i>>e+1),Math.max(2,t>>e+1));for(let[e,n]of Rh.entries())n.setSize(Za[e].width,Za[e].height)}function Ch(){let i=ws;for(let[t,e]of Za.entries())Th.uniforms.from.value=i.texture,Th.uniforms.one.value.set(1/i.width,1/i.height),Th.uniforms.first.value=t===0?1:0,ns(Th,e),i=e;for(let t=Vd-2;t>=0;t--)Ah.uniforms.from.value=i.texture,Ah.uniforms.own.value=Za[t].texture,Ah.uniforms.one.value.set(1/i.width,1/i.height),ns(Ah,Rh[t]),i=Rh[t];ns(FM,null)}var Re=i=>.74-2.2*(i/46)**2,Ho=i=>-.12-13*(i/46)**2,Vm=[],Ni=(i,t,e,n,s)=>Vm.push({kind:i,a:t,b:e,wide:n,high:s}),ir=Array.from({length:63},(i,t)=>(t-31)*1.48);for(let i of[-1,1]){let t=i*.8,e=t*.86;for(let n=-8;n<8;n++){let[s,r]=[n*5.85,(n+1)*5.85];Ni("beam",[s,Re(s)-.19,e],[r,Re(r)-.19,e],.16,.28)}for(let n=-22;n<22;n++){let[s,r]=[n*46/22,(n+1)*46/22];Ni("arch",[s,Ho(s),e],[r,Ho(r),e],.3,.66)}for(let n of ir)Ni("post",[n,Re(n)-.36,t+i*.07],[n,Re(n)+1.06,t+i*.07],.095,.095);for(let n=0;n+1<ir.length;n++){let[s,r]=[ir[n],ir[n+1]];Ni("rail",[s-.02,Re(s)+1.09,t+i*.07],[r+.02,Re(r)+1.09,t+i*.07],.15,.065),Ni("lath",[s,Re(s)+.16,t+i*.02],[r,Re(r)+.16,t+i*.02],.045,.09);let o=n<31?[Re(s)+.2,Re(r)+1.02]:[Re(s)+1.02,Re(r)+.2];Ni("lath",[s+.05,o[0],t+i*.02],[r-.05,o[1],t+i*.02],.045,.075)}}var Gm=ir.filter((i,t)=>(t-31)%3===0&&Math.abs(i)>9);for(let i of Gm)for(let t of[-1,1])Ni("strut",[i,Ho(i)+.25,t*.8*.86],[i,Re(i)-.3,t*.8*.86],.2,.2);for(let i of Gm)if(Math.abs(i)>18){let[t,e]=[Ho(i)+.5,Re(i)-.45];for(let n of[-1,1])Ni("cross",[i,t,-n*.8*.8],[i,e,n*.8*.8],.09,.12)}for(let i=1;i<ir.length;i+=2){let[t,e]=[ir[i-1],ir[i]];Ni("cross",[t,Re(t)-.36,-.8*.8],[e,Re(e)-.36,.8*.8],.09,.07),Ni("cross",[t,Re(t)-.43,.8*.8],[e,Re(e)-.43,-.8*.8],.09,.07)}for(let i=-10;i<=10;i++)Ni("cross",[i*4.18,Ho(i*4.18),-.8*.95],[i*4.18,Ho(i*4.18),.8*.95],.2,.24);var Vo=Vm,Wm=Array.from({length:451},(i,t)=>(t-225)*.205);var Xm=77,$a=()=>(Xm=Xm*16807%2147483647)/2147483647,Gd=i=>(t,{vertex:e="",move:n="",pars:s="",paint:r="",through:o=""})=>{let a=new si({roughness:.9,metalness:0,...t});return a.onBeforeCompile=c=>{Object.assign(c.uniforms,i),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform float time;
${e}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n||"at_ = position;"}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; uniform sampler2D noise; uniform float time;
${s}
vec4 three(vec3 p, vec3 n){ n = pow(abs(n), vec3(4.)); n /= n.x + n.y + n.z; return texture2D(noise, p.yz) * n.x + texture2D(noise, p.xz) * n.y + texture2D(noise, p.xy) * n.z; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ ${r} }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${o}`)},a.customProgramCacheKey=()=>r+o+n,a};function OM(){let[i,t,e,n,s]=[[],[],[],[],[]],r=(a,c,l,h,u=[0,1,0],f=$a())=>{let[d,g]=[new G(...a),new G(...c)],y=d.distanceTo(g),p=g.clone().sub(d).normalize(),m=new G().crossVectors(p,new G(...Math.abs(p.y)>.99?[1,0,0]:u)).normalize(),b=new G().crossVectors(m,p),w=Math.min(l,h)*.09,[M,T]=[l/2,h/2],E=[[M,T-w],[M-w,T],[-M+w,T],[-M,T-w],[-M,-T+w],[-M+w,-T],[M-w,-T],[M,-T+w]],v=(S,I,D,O,z)=>{let C=d.clone().addScaledVector(p,S).addScaledVector(m,I).addScaledVector(b,D);return i.push(C.x,C.y,C.z),t.push(O.x,O.y,O.z),e.push(S,I,D),n.push(f,z),i.length/3-1};for(let S=0;S<8;S++){let[I,D]=[E[S],E[(S+1)%8]],O=new G().addScaledVector(m,D[1]-I[1]).addScaledVector(b,I[0]-D[0]).normalize(),z=[v(0,...I,O,0),v(y,...I,O,0),v(y,...D,O,0),v(0,...D,O,0)];s.push(z[0],z[2],z[1],z[0],z[3],z[2])}for(let[S,I]of[[0,-1],[y,1]]){let D=p.clone().multiplyScalar(I),O=E.map(([z,C])=>v(S,z,C,D,1));for(let z=1;z<7;z++)s.push(...I>0?[O[0],O[z],O[z+1]]:[O[0],O[z+1],O[z]])}};for(let{a,b:c,wide:l,high:h}of Vo)r(a,c,l,h);for(let a of Wm){let c=Re(a)-.022+($a()-.5)*.008,l=-4.4*a/46**2;r([a,c,-.8-.02-$a()*.03],[a+($a()-.5)*.008,c,.8+.02+$a()*.03],.196,.045,[-l,1,0])}let o=new Fe;return o.setAttribute("position",new Zt(i,3)),o.setAttribute("normal",new Zt(t,3)),o.setAttribute("grain",new Zt(e,3)),o.setAttribute("piece",new Zt(n,2)),o.setIndex(s),o}function Ym(i){let t=Gd(i)({roughness:.6,side:Pe},{vertex:"attribute vec3 grain; attribute vec2 piece; varying vec3 grain_; varying vec2 piece_;",move:"at_ = position; grain_ = grain; piece_ = piece;",pars:"varying vec3 grain_; varying vec2 piece_;",paint:`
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
  roughnessFactor = mix(.34, .72, hair) + rings * .1;`}),e=new jt(OM(),t);return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e}var Zm=9,We=()=>(Zm=Zm*16807%2147483647)/2147483647,Ss=(i,t,e)=>i+(t-i)*e,Km=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),sr=(i,t,e)=>(e=Km((e-i)/(t-i)),e*e*(3-2*e)),$m=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function Or(i,t,e){let[n,s,r]=[Math.floor(i),Math.floor(t),Math.floor(e)],[o,a,c]=[i-n,t-s,e-r].map(h=>h*h*(3-2*h)),l=(h,u)=>Ss($m(n,s+h,r+u),$m(n+1,s+h,r+u),o);return Ss(Ss(l(0,0),l(1,0),a),Ss(l(0,1),l(1,1),a),c)-.5}var Ih=(i,t,e)=>Or(i,t,e)+Or(i*2.1,t*2.1,e*2.1)*.5+Or(i*4.3,t*4.3,e*4.3)*.25,jm=new G(.36,.17,-1).normalize(),rr=new Ci,xn=new sn(34,1,.3,900),bi=new $s(new Vt(1,.6,.34),5.6);bi.position.copy(jm).multiplyScalar(80);bi.target.position.set(0,0,0);bi.castShadow=!0;bi.shadow.mapSize.set(...matchMedia("(pointer: coarse)").matches?[2048,768]:[4096,1536]);Object.assign(bi.shadow.camera,{left:-48,right:48,top:17,bottom:-19,near:1,far:160});bi.shadow.bias=-6e-4;bi.shadow.normalBias=.03;bi.shadow.radius=2;var BM=new Ar(new Vt(.5,.56,.78),new Vt(.24,.17,.15),.85);rr.add(bi,bi.target,BM);var Qa={time:{value:0},noise:{value:Fr}},qd=Gd(Qa),Ja=i=>i>0?0:.0042*i*i*sr(0,40,-i)*(1/(1+-i/110)),Xd=i=>46-sr(9,80,-i)*21+sr(90,260,-i)*26+sr(8,60,i)*6,zM=Re(46)-.02,Lh=[[90,30],[52,15],[30,7],[19,3],[13,.7],[10.6,.12],[9.3,.02],[9,-.35],[8.95,-2],[8.8,-4.6],[8.3,-9],[7.4,-16],[5.8,-26],[3.6,-34],[0,-36]];function Dh(i,t,e){let n=t*(Lh.length-1),s=Math.min(Lh.length-2,Math.floor(n)),[r,o]=[Lh[s],Lh[s+1]],[a,c]=[Ss(r[0],o[0],n-s),Ss(r[1],o[1],n-s)],l=sr(.2,-1.2,c),h=1-Math.exp(-((e/5)**2))*.92,u=Xd(e);a=a>3.6?u+(a-9)*(a>9?1:2.2):a/3.6*(u-11.9);let f=c*.55+Ih(e*.05,c*.05,i)*3,d=sr(0,.35,f-Math.floor(f))-.5,g=Ih(e*.075+i*9,c*.06,i*3)*(4.2*h+.7),y=Ih(e*.42,c*.3,i*5)*1.1+Or(e*1.3,c*1.5,i)*.35;return a+=l*(g+y*(.4+.6*h)+d*.55),c+=(1-l)*(Ih(e*.09,a*.09,i*7)*3.2*sr(12,24,a-u+9)+Or(e*.7,a*.7,i)*.22*sr(1.2,3,Math.abs(e))),[Ja(e)+i*a,c+zM,e]}function kM(i){let t=Array.from({length:190},(o,a)=>34-300*(.3*(a/189)+.7*(a/189)**2.6)*1.15),e=150,n=[];for(let o of t)for(let a=0;a<=e;a++){let c=a/e;n.push(...Dh(i,Km(.5+(c-.5)*(.72+1.12*(c-.5)**2)),o))}let s=[];for(let o=0;o+1<t.length;o++)for(let a=0;a<e;a++){let c=o*(e+1)+a,l=c+e+1;s.push(...i>0?[c,l,c+1,c+1,l,l+1]:[c,c+1,l,c+1,l+1,l])}let r=new Fe;return r.setAttribute("position",new Zt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var Yd=qd({roughness:.95},{paint:`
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
  roughnessFactor = mix(.62 + b.r * .4, .95, grass);`});for(let i of[-1,1]){let t=new jt(kM(i),Yd);t.receiveShadow=!0,t.frustumCulled=!1,rr.add(t)}var Ka=matchMedia("(pointer: coarse)").matches,Wd=new Map,Qm=(i,t)=>{let[e,n]=[i*3,t*3],[s,r]=[Math.floor(e),Math.floor(n)],o=(a,c)=>{let l=a*100003+c;return Wd.has(l)||Wd.set(l,HM(a/3,c/3)),Wd.get(l)};return Ss(Ss(o(s,r),o(s+1,r),e-s),Ss(o(s,r+1),o(s+1,r+1),e-s),n-r)},HM=(i,t)=>{let e=Math.sign(i-Ja(t))||1,[n,s]=[0,.42],r=Math.abs(i-Ja(t));for(let o=0;o<16;o++){let a=(n+s)/2;Math.abs(Dh(e,a,t)[0]-Ja(t))>r?n=a:s=a}return Dh(e,n,t)[1]},VM=Ym(Qa);rr.add(VM);function Ph(i,t,e=.2){let[n,s,r,o]=[[],[],[],[]];for(let l=0;l<i;l++){let h=l/i,u=.09+h*.89,f=(1-h)**.8*.2*(.84+We()*.32)+.008,d=Math.max(5,Math.round(t*(1-h*.55))),g=We()*6.28;for(let y=0;y<d;y++){let p=g+(y+We()*.6)/d*Math.PI*2,m=f*(.6+We()*.55),b=m*(.26+(1-h)*.3)+We()*.01,w=m*e*(.85+We()*.3)+.003,[M,T]=[Math.cos(p),Math.sin(p)],E=n.length/3;for(let v=0;v<=3;v++){let S=v/3,I=.022*(1-h)*(1-S)-b*(S*.55+S*S*.45)+(S>.9?m*.05:0);for(let D of[-1,0,1])n.push(M*m*S-T*D*w,u+I-Math.abs(D)*w*.42,T*m*S+M*D*w),s.push(M*.55-T*D*.5,.75-S*.25,T*.55+M*D*.5),r.push(S,D,We())}for(let v=0;v<3;v++)for(let S of[0,1]){let I=E+v*3+S;o.push(I,I+1,I+3,I+1,I+4,I+3)}}}let a=n.length/3;for(let l=0;l<6;l++)for(let h of[-.06,.96]){let u=l/6*6.283;n.push(Math.cos(u)*.011*(1.05-h),h,Math.sin(u)*.011*(1.05-h)),s.push(Math.cos(u),0,Math.sin(u)),r.push(0,0,2)}for(let l=0;l<6;l++){let[h,u]=[a+l*2,a+(l+1)%6*2];o.push(h,h+1,u,u,h+1,u+1)}let c=new Fe;return c.setAttribute("position",new Zt(n,3)),c.setAttribute("normal",new Zt(s,3)),c.setAttribute("twig",new Zt(r,3)),c.setIndex(o),c}var GM=qd({side:Pe,roughness:1},{vertex:"attribute vec3 twig; varying vec3 twig_;",move:"at_ = position; twig_ = twig; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); float sway = sin(time * .7 + w.x * .3) * .006 + sin(time * 1.7 + w.z) * .003; transformed.x += sway * position.y * position.y; }",pars:"varying vec3 twig_;",paint:`
  bool isTrunk = twig_.z > 1.5;
  if (!isTrunk) {
    // Needles: a comb that runs out towards the tip
    float v = abs(twig_.y), u = twig_.x, px = fwidth(u * 26.);
    float comb = mix(abs(fract((u + v * .13) * 26. + twig_.z) - .5) * 2., .5, clamp(px * 3.2 - .5, 0., 1.));
    float side = (1. - u * u * .86) * mix(.55 + .45 * fract(twig_.z * 7. + floor(u * 5.) * .37), .8, clamp(px * 2., 0., 1.));
    if (v > .10 && (v > side || comb < .28 + v * .42)) discard;
  }
  diffuseColor.rgb = isTrunk ? vec3(.075, .05, .038) : mix(vec3(.013, .024, .018), vec3(.036, .056, .030), twig_.x) * (.6 + .8 * texture2D(noise, at_.xz * 6. + at_.y).r);`,through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 6.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.15, .10, .03) * t * twig_.x * .4; }"});function Jm(i,t){let e=new Gs(i,GM,t.length),n=new Qe;for(let[s,[r,o,a]]of t.entries())n.position.set(r,Qm(r,o)-.25,o),n.rotation.set((We()-.5)*.06,We()*6.28,(We()-.5)*.06),n.scale.set(a*(.85+We()*.35),a,a*(.85+We()*.35)),n.updateMatrix(),e.setMatrixAt(s,n.matrix);e.frustumCulled=!1,e.castShadow=t.length<40,rr.add(e)}{let i=[];for(let t=0;t<(Ka?330:520);t++){let e=4-250*We()**1.5,n=We()<.5?-1:1,s=Ja(e)+n*(Xd(e)+1.6+We()**1.5*46);Math.abs(e)<5&&Math.abs(s)<60||i.push([s,e,7+We()*12])}Jm(Ka?Ph(26,9,.17):Ph(38,12,.14),i),Jm(Ka?Ph(60,20,.14):Ph(96,27,.115),[[-15.2,-6.2,13],[-19,-3.4,16],[-13.4,-11,11],[19.5,-4.4,17],[15.2,-11.5,8.5],[22,3.5,15],[-23,2.5,17],[21,-17,13],[-18.5,-15,16],[-12.8,-5,3.2],[13.2,-4.6,2.4],[25,-9,16]].map(([t,e,n])=>[t+Math.sign(t)*37,e,n]))}{let i=Ka?7e3:15e3,t=new Fe;t.setAttribute("position",new Zt([-.5,0,0,.5,0,0,-.42,.45,0,.42,.45,0,-.22,.8,0,.22,.8,0,0,1,0],3)),t.setAttribute("normal",new Zt(Array.from({length:7},()=>[0,.9,.4]).flat(),3)),t.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]);let e=qd({side:Pe,roughness:.7},{vertex:"varying float tone;",move:`at_ = position; { vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); tone = fract(sin(dot(w.xz, vec2(12.98, 78.2))) * 4375.5);
      transformed.z += position.y * position.y * (.38 + tone * .5 + .10 * sin(time * 1.3 + w.x * .8 + w.z * .5) + .05 * sin(time * 3.1 + w.x * 4.)); transformed.y -= position.y * position.y * .16; }`,pars:"varying float tone;",paint:"diffuseColor.rgb = mix(vec3(.030, .050, .014), mix(vec3(.13, .15, .035), vec3(.26, .19, .07), step(.72, tone)), at_.y) * (.7 + tone * .6);",through:"{ float t = pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.), 3.); reflectedLight.directDiffuse += directionalLights[0].color * vec3(.30, .26, .06) * at_.y * (t * .5 + .06); }"}),n=new Gs(t,e,i),s=new Qe,r=0;for(let o=0;r<i&&o<i*4;o++){let a=9-24*We()**1.2,l=(We()<.62?-1:1)*(Xd(a)+.1+We()**2*9);if(Math.abs(a)<1.15+Or(l,a,3)*.6||Or(l*.7,a*.7,5)+We()*.5<.05)continue;s.position.set(l,Qm(l,a)-.03,a),s.rotation.set(0,We()*6.28,0);let h=.16+We()**2*.42;s.scale.set(.014+We()*.012,h,h),s.updateMatrix(),n.setMatrixAt(r++,s.matrix)}n.count=r,n.frustumCulled=!1,n.receiveShadow=!0,rr.add(n)}var Nh=nr({depthBuffer:!0,samples:4,depthTexture:new Li(4,4,oi)}),Es={picture:{value:Nh.texture},depth:{value:Nh.depthTexture},noise:{value:Fr},back:{value:new Kt},eye:{value:new G},toSun:{value:jm},shade:{value:null},shadeAt:{value:null},time:Qa.time,thick:{value:1},steps:{value:Ka?15:22},lampAt:{value:new G(0,-99,0)},lamp:{value:0}},ja=nr(),WM=`vec3 skyAt(vec3 d){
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
`,qM=is(`uniform sampler2D picture, depth, noise; uniform highp sampler2DShadow shade; uniform mat4 back, shadeAt; uniform vec3 eye, toSun, lampAt; uniform float time, thick, steps, lamp;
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
}`,Es),tg=is(`uniform sampler2D picture, depth, noise, mist; uniform mat4 back; uniform vec3 eye, toSun; uniform float time; uniform vec2 cell;
${WM}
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
}`,{...Es,mist:{value:ja.texture},cell:{value:new Ct}});function eg(i,t,e){Nh.setSize(i,t);let n=Math.min(.5,720/Math.max(i,t));ja.setSize(Math.round(i*n),Math.round(t*n)),tg.uniforms.cell.value.set(1/ja.width,1/ja.height),xn.aspect=e,xn.updateProjectionMatrix()}Te.shadowMap.enabled=!0;Te.shadowMap.type=Cr;function ng(i){Qa.time.value=i,xn.updateMatrixWorld(),Te.setRenderTarget(Nh),Te.clear(),Te.render(rr,xn),Es.shade.value=bi.shadow.map.depthTexture,Es.shadeAt.value=bi.shadow.matrix,Es.eye.value.copy(xn.position),Es.back.value.multiplyMatrices(xn.matrixWorld,xn.projectionMatrixInverse),ns(qM,ja),ns(tg,ws)}var Ts={reveal:{value:0},strong:{value:0},screen:{value:new Ct(1,1)},time:Qa.time};{let[i,t,e,n]=[[],[],[],[]],s=(l,h,u)=>{for(let f=0;f<(u<.65?1:2);f++){let d=We(),g=i.length/3,y=6;for(let p=0;p<=y;p++)for(let m of[-1,1])i.push(...l),t.push(...h),e.push(p/y,m,d,u*(f?.55:1));for(let p=0;p<y;p++)n.push(...[0,1,2,2,1,3].map(m=>g+p*2+m))}},r={lath:.4,cross:.4,post:.6,strut:.7,arch:1.15};for(let{a:l,b:h,high:u,wide:f,kind:d}of Vo){let g=Math.hypot(h[0]-l[0],h[1]-l[1]);if(g<.01)continue;let[y,p]=[-(h[1]-l[1])/g*u*.5,(h[0]-l[0])/g*u*.5];for(let m of[-1,1])s([l[0]+y*m,l[1]+p*m,l[2]+f/2],[h[0]+y*m,h[1]+p*m,h[2]+f/2],r[d]??.8)}for(let l of[-1,1]){let h;for(let u=0;u<60;u++){let f=Dh(l,.3+u/59*.42,.9);h&&s(h,f,1.3),h=f}}let o=new Fe;o.setAttribute("position",new Zt(i,3)),o.setAttribute("other",new Zt(t,3)),o.setAttribute("how",new Zt(e,4)),o.setIndex(n);let a=new jt(o,new Oe({uniforms:Ts,transparent:!0,side:Pe,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec3 other; attribute vec4 how; uniform vec2 screen; uniform float reveal; varying vec3 v;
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
}`,fragmentShader:"uniform float strong; varying vec3 v; void main(){ float g = fract(sin(floor(v.x * .5) * 12.9 + v.y * 78.) * 4375.5); gl_FragColor = vec4(.19, .175, .18, (.42 + .4 * g) * strong * v.z); }"}));a.frustumCulled=!1;let c=new Ci;c.add(a),Ts.draw=()=>{Ts.strong.value<.004||(Te.setRenderTarget(null),Te.render(c,xn))}}function Zd(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Go(i,t=""){if(!Number.isSafeInteger(i)||i<0){let e=t&&`"${t}" `;throw new Error(`${e}expected integer >= 0, got ${i}`)}}function rn(i,t,e=""){let n=Zd(i),s=i?.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function $d(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function sg(i,t){rn(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function tc(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function Uh(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Ui(i,t){return i<<32-t|i>>>t}var rg=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",YM=Array.from({length:256},(i,t)=>t.toString(16).padStart(2,"0"));function ss(i){if(rn(i),rg)return i.toHex();let t="";for(let e=0;e<i.length;e++)t+=YM[i[e]];return t}var As={_0:48,_9:57,A:65,F:70,a:97,f:102};function ig(i){if(i>=As._0&&i<=As._9)return i-As._0;if(i>=As.A&&i<=As.F)return i-(As.A-10);if(i>=As.a&&i<=As.f)return i-(As.a-10)}function Rs(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(rg)return Uint8Array.fromHex(i);let t=i.length,e=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(e);for(let s=0,r=0;s<e;s++,r+=2){let o=ig(i.charCodeAt(r)),a=ig(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function og(i){if(typeof i!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(i))}function or(...i){let t=0;for(let n=0;n<i.length;n++){let s=i[n];rn(s),t+=s.length}let e=new Uint8Array(t);for(let n=0,s=0;n<i.length;n++){let r=i[n];e.set(r,s),s+=r.length}return e}function ag(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}function ec(i=32){let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return t.getRandomValues(new Uint8Array(i))}var cg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function lg(i,t,e){return i&t^~i&e}function hg(i,t,e){return i&t^i&e^t&e}var Fh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,n,s){this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Uh(this.buffer)}update(t){$d(this),rn(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=Uh(t);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){$d(this),sg(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,tc(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)e[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=Uh(t),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},Cs=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var ZM=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),ar=new Uint32Array(64),Jd=class extends Fh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[t,e,n,s,r,o,a,c]}set(t,e,n,s,r,o,a,c){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(t,e){for(let u=0;u<16;u++,e+=4)ar[u]=t.getUint32(e,!1);for(let u=16;u<64;u++){let f=ar[u-15],d=ar[u-2],g=Ui(f,7)^Ui(f,18)^f>>>3,y=Ui(d,17)^Ui(d,19)^d>>>10;ar[u]=y+ar[u-7]+g+ar[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=Ui(a,6)^Ui(a,11)^Ui(a,25),d=h+f+lg(a,c,l)+ZM[u]+ar[u]|0,y=(Ui(n,2)^Ui(n,13)^Ui(n,22))+hg(n,s,r)|0;h=l,l=c,c=a,a=o+d|0,o=r,r=s,s=n,n=d+y|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){tc(ar)}destroy(){this.set(0,0,0,0,0,0,0,0),tc(this.buffer)}},Kd=class extends Jd{A=Cs[0]|0;B=Cs[1]|0;C=Cs[2]|0;D=Cs[3]|0;E=Cs[4]|0;F=Cs[5]|0;G=Cs[6]|0;H=Cs[7]|0;constructor(){super(32)}};var nc=ag(()=>new Kd,cg(1));var Qd=BigInt(0),jd=BigInt(1);function tf(i,t=""){if(typeof i!="boolean"){let e=t&&`"${t}" `;throw new Error(e+"expected boolean, got type="+typeof i)}return i}function $M(i){if(typeof i=="bigint"){if(!KM(i))throw new Error("positive bigint expected, got "+i)}else Go(i);return i}function ug(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?Qd:BigInt("0x"+i)}function Wo(i){return ug(ss(i))}function ef(i){return ug(ss(JM(rn(i)).reverse()))}function Oh(i,t){Go(t),i=$M(i);let e=Rs(i.toString(16).padStart(t*2,"0"));if(e.length!==t)throw new Error("number too large");return e}function nf(i,t){return Oh(i,t).reverse()}function JM(i){return Uint8Array.from(i)}function dg(i){return Uint8Array.from(i,(t,e)=>{let n=t.charCodeAt(0);if(t.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[e]}" with code ${n} at position ${e}`);return n})}var KM=i=>typeof i=="bigint"&&Qd<=i;function sf(i){let t;for(t=0;i>Qd;i>>=jd,t+=1);return t}var Bh=i=>(jd<<BigInt(i))-jd;function zh(i,t={},e={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(t,!1),s(e,!0)}function rf(i){let t=new WeakMap;return(e,...n)=>{let s=t.get(e);if(s!==void 0)return s;let r=i(e,...n);return t.set(e,r),r}}var qn=BigInt(0),On=BigInt(1),Br=BigInt(2),mg=BigInt(3),gg=BigInt(4),xg=BigInt(5),jM=BigInt(7),vg=BigInt(8),QM=BigInt(9),yg=BigInt(16);function Fi(i,t){let e=i%t;return e>=qn?e:t+e}function ui(i,t,e){let n=i;for(;t-- >qn;)n*=n,n%=e;return n}function fg(i,t){if(i===qn)throw new Error("invert: expected non-zero number");if(t<=qn)throw new Error("invert: expected positive modulus, got "+t);let e=Fi(i,t),n=t,s=qn,r=On,o=On,a=qn;for(;e!==qn;){let l=n/e,h=n%e,u=s-o*l,f=r-a*l;n=e,e=h,s=o,r=a,o=u,a=f}if(n!==On)throw new Error("invert: does not exist");return Fi(s,t)}function af(i,t,e){if(!i.eql(i.sqr(t),e))throw new Error("Cannot find square root")}function _g(i,t){let e=(i.ORDER+On)/gg,n=i.pow(t,e);return af(i,n,t),n}function tw(i,t){let e=(i.ORDER-xg)/vg,n=i.mul(t,Br),s=i.pow(n,e),r=i.mul(t,s),o=i.mul(i.mul(r,Br),s),a=i.mul(r,i.sub(o,i.ONE));return af(i,a,t),a}function ew(i){let t=qo(i),e=bg(i),n=e(t,t.neg(t.ONE)),s=e(t,n),r=e(t,t.neg(n)),o=(i+jM)/yg;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),f=a.mul(l,r),d=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,d),h=a.cmov(f,u,g);let y=a.eql(a.sqr(h),c),p=a.cmov(l,h,y);return af(a,p,c),p}}function bg(i){if(i<mg)throw new Error("sqrt is not defined for small field");let t=i-On,e=0;for(;t%Br===qn;)t/=Br,e++;let n=Br,s=qo(i);for(;pg(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(e===1)return _g;let r=s.pow(n,t),o=(t+On)/Br;return function(c,l){if(c.is0(l))return l;if(pg(c,l)!==1)throw new Error("Cannot find square root");let h=e,u=c.mul(c.ONE,r),f=c.pow(l,t),d=c.pow(l,o);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let g=1,y=c.sqr(f);for(;!c.eql(y,c.ONE);)if(g++,y=c.sqr(y),g===h)throw new Error("Cannot find square root");let p=On<<BigInt(h-g-1),m=c.pow(u,p);h=g,u=c.sqr(m),f=c.mul(f,u),d=c.mul(d,m)}return d}}function nw(i){return i%gg===mg?_g:i%vg===xg?tw:i%yg===QM?ew(i):bg(i)}var iw=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function Mg(i){let t={ORDER:"bigint",BYTES:"number",BITS:"number"},e=iw.reduce((n,s)=>(n[s]="function",n),t);return zh(i,e),i}function sw(i,t,e){if(e<qn)throw new Error("invalid exponent, negatives unsupported");if(e===qn)return i.ONE;if(e===On)return t;let n=i.ONE,s=t;for(;e>qn;)e&On&&(n=i.mul(n,s)),s=i.sqr(s),e>>=On;return n}function cf(i,t,e=!1){let n=new Array(t.length).fill(e?i.ZERO:void 0),s=t.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return t.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function pg(i,t){let e=(i.ORDER-On)/Br,n=i.pow(t,e),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function rw(i,t){t!==void 0&&Go(t);let e=t!==void 0?t:i.toString(2).length,n=Math.ceil(e/8);return{nBitLength:e,nByteLength:n}}var of=class{ORDER;BITS;BYTES;isLE;ZERO=qn;ONE=On;_lengths;_sqrt;_mod;constructor(t,e={}){if(t<=qn)throw new Error("invalid field: expected ORDER > 0, got "+t);let n;this.isLE=!1,e!=null&&typeof e=="object"&&(typeof e.BITS=="number"&&(n=e.BITS),typeof e.sqrt=="function"&&(this.sqrt=e.sqrt),typeof e.isLE=="boolean"&&(this.isLE=e.isLE),e.allowedLengths&&(this._lengths=e.allowedLengths?.slice()),typeof e.modFromBytes=="boolean"&&(this._mod=e.modFromBytes));let{nBitLength:s,nByteLength:r}=rw(t,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(t){return Fi(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof t);return qn<=t&&t<this.ORDER}is0(t){return t===qn}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&On)===On}neg(t){return Fi(-t,this.ORDER)}eql(t,e){return t===e}sqr(t){return Fi(t*t,this.ORDER)}add(t,e){return Fi(t+e,this.ORDER)}sub(t,e){return Fi(t-e,this.ORDER)}mul(t,e){return Fi(t*e,this.ORDER)}pow(t,e){return sw(this,t,e)}div(t,e){return Fi(t*fg(e,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,e){return t+e}subN(t,e){return t-e}mulN(t,e){return t*e}inv(t){return fg(t,this.ORDER)}sqrt(t){return this._sqrt||(this._sqrt=nw(this.ORDER)),this._sqrt(this,t)}toBytes(t){return this.isLE?nf(t,this.BYTES):Oh(t,this.BYTES)}fromBytes(t,e=!1){rn(t);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(t.length)||t.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let l=new Uint8Array(s);l.set(t,r?0:l.length-t.length),t=l}if(t.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+t.length);let c=r?ef(t):Wo(t);if(a&&(c=Fi(c,o)),!e&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(t){return cf(this,t)}cmov(t,e,n){return n?e:t}};function qo(i,t={}){return new of(i,t)}function wg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let t=i.toString(2).length;return Math.ceil(t/8)}function ow(i){let t=wg(i);return t+Math.ceil(t/2)}function Sg(i,t,e=!1){rn(i);let n=i.length,s=wg(t),r=ow(t);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=e?ef(i):Wo(i),a=Fi(o,t-On)+On;return e?nf(a,s):Oh(a,s)}var Xo=BigInt(0),zr=BigInt(1);function ic(i,t){let e=t.negate();return i?e:t}function df(i,t){let e=cf(i.Fp,t.map(n=>n.Z));return t.map((n,s)=>i.fromAffine(n.toAffine(e[s])))}function Rg(i,t){if(!Number.isSafeInteger(i)||i<=0||i>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+i)}function lf(i,t){Rg(i,t);let e=Math.ceil(t/i)+1,n=2**(i-1),s=2**i,r=Bh(i),o=BigInt(i);return{windows:e,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Eg(i,t,e){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=e,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=zr);let l=t*n,h=l+Math.abs(a)-1,u=a===0,f=a<0,d=t%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:d,offsetF:l}}var hf=new WeakMap,Cg=new WeakMap;function uf(i){return Cg.get(i)||1}function Tg(i){if(i!==Xo)throw new Error("invalid wNAF")}var kh=class{BASE;ZERO;Fn;bits;constructor(t,e){this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=e}_unsafeLadder(t,e,n=this.ZERO){let s=t;for(;e>Xo;)e&zr&&(n=n.add(s)),s=s.double(),e>>=zr;return n}precomputeWindow(t,e){let{windows:n,windowSize:s}=lf(e,this.bits),r=[],o=t,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(t,e,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=lf(t,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:d}=Eg(n,a,o);n=c,h?r=r.add(ic(f,e[d])):s=s.add(ic(u,e[l]))}return Tg(n),{p:s,f:r}}wNAFUnsafe(t,e,n,s=this.ZERO){let r=lf(t,this.bits);for(let o=0;o<r.windows&&n!==Xo;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Eg(n,o,r);if(n=a,!l){let u=e[c];s=s.add(h?u.negate():u)}}return Tg(n),s}getPrecomputes(t,e,n){let s=hf.get(e);return s||(s=this.precomputeWindow(e,t),t!==1&&(typeof n=="function"&&(s=n(s)),hf.set(e,s))),s}cached(t,e,n){let s=uf(t);return this.wNAF(s,this.getPrecomputes(s,t,n),e)}unsafe(t,e,n,s){let r=uf(t);return r===1?this._unsafeLadder(t,e,s):this.wNAFUnsafe(r,this.getPrecomputes(r,t,n),e,s)}createCache(t,e){Rg(e,this.bits),Cg.set(t,e),hf.delete(t)}hasCache(t){return uf(t)!==1}};function Ig(i,t,e,n){let s=t,r=i.ZERO,o=i.ZERO;for(;e>Xo||n>Xo;)e&zr&&(r=r.add(s)),n&zr&&(o=o.add(s)),s=s.double(),e>>=zr,n>>=zr;return{p1:r,p2:o}}function Ag(i,t,e){if(t){if(t.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return Mg(t),t}else return qo(i,{isLE:e})}function Lg(i,t,e={},n){if(n===void 0&&(n=i==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=t[c];if(!(typeof l=="bigint"&&l>Xo))throw new Error(`CURVE.${c} must be positive bigint`)}let s=Ag(t.p,e.Fp,n),r=Ag(t.n,e.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(t[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:s,Fn:r}}function ff(i,t){return function(n){let s=i(n);return{secretKey:s,publicKey:t(s)}}}var Pg=(i,t)=>(i+(i>=0?t:-t)/cw)/t;function aw(i,t,e){let[[n,s],[r,o]]=t,a=Pg(o*i,e),c=Pg(-s*i,e),l=i-a*n-c*r,h=-a*s-c*o,u=l<sc,f=h<sc;u&&(l=-l),f&&(h=-h);let d=Bh(Math.ceil(sf(e)/2))+Vh;if(l<sc||l>=d||h<sc||h>=d)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:f,k2:h}}var sc=BigInt(0),Vh=BigInt(1),cw=BigInt(2),Hh=BigInt(3),lw=BigInt(4);function Dg(i,t={}){let e=Lg("weierstrass",i,t),{Fp:n,Fn:s}=e,r=e.CURVE,{h:o,n:a}=r;zh(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=t;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=uw(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(z,C,N){let{x:B,y:$}=C.toAffine(),W=n.toBytes(B);if(tf(N,"isCompressed"),N){h();let k=!n.isOdd($);return or(hw(k),W)}else return or(Uint8Array.of(4),W,n.toBytes($))}function f(z){rn(z,void 0,"Point");let{publicKey:C,publicKeyUncompressed:N}=l,B=z.length,$=z[0],W=z.subarray(1);if(B===C&&($===2||$===3)){let k=n.fromBytes(W);if(!n.isValid(k))throw new Error("bad point: is not on curve, wrong x");let V=y(k),J;try{J=n.sqrt(V)}catch(Dt){let et=Dt instanceof Error?": "+Dt.message:"";throw new Error("bad point: is not on curve, sqrt error"+et)}h();let ct=n.isOdd(J);return($&1)===1!==ct&&(J=n.neg(J)),{x:k,y:J}}else if(B===N&&$===4){let k=n.BYTES,V=n.fromBytes(W.subarray(0,k)),J=n.fromBytes(W.subarray(k,k*2));if(!p(V,J))throw new Error("bad point: is not on curve");return{x:V,y:J}}else throw new Error(`bad point: got length ${B}, expected compressed=${C} or uncompressed=${N}`)}let d=t.toBytes||u,g=t.fromBytes||f;function y(z){let C=n.sqr(z),N=n.mul(C,z);return n.add(n.add(N,n.mul(z,r.a)),r.b)}function p(z,C){let N=n.sqr(C),B=y(z);return n.eql(N,B)}if(!p(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let m=n.mul(n.pow(r.a,Hh),lw),b=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(m,b)))throw new Error("bad curve params: a or b");function w(z,C,N=!1){if(!n.isValid(C)||N&&n.is0(C))throw new Error(`bad point coordinate ${z}`);return C}function M(z){if(!(z instanceof I))throw new Error("Weierstrass Point expected")}function T(z){if(!c||!c.basises)throw new Error("no endo");return aw(z,c.basises,s.ORDER)}let E=rf((z,C)=>{let{X:N,Y:B,Z:$}=z;if(n.eql($,n.ONE))return{x:N,y:B};let W=z.is0();C==null&&(C=W?n.ONE:n.inv($));let k=n.mul(N,C),V=n.mul(B,C),J=n.mul($,C);if(W)return{x:n.ZERO,y:n.ZERO};if(!n.eql(J,n.ONE))throw new Error("invZ was invalid");return{x:k,y:V}}),v=rf(z=>{if(z.is0()){if(t.allowInfinityPoint&&!n.is0(z.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:N}=z.toAffine();if(!n.isValid(C)||!n.isValid(N))throw new Error("bad point: x or y not field elements");if(!p(C,N))throw new Error("bad point: equation left != right");if(!z.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function S(z,C,N,B,$){return N=new I(n.mul(N.X,z),N.Y,N.Z),C=ic(B,C),N=ic($,N),C.add(N)}class I{static BASE=new I(r.Gx,r.Gy,n.ONE);static ZERO=new I(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,N,B){this.X=w("x",C),this.Y=w("y",N,!0),this.Z=w("z",B),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:N,y:B}=C||{};if(!C||!n.isValid(N)||!n.isValid(B))throw new Error("invalid affine point");if(C instanceof I)throw new Error("projective point not allowed");return n.is0(N)&&n.is0(B)?I.ZERO:new I(N,B,n.ONE)}static fromBytes(C){let N=I.fromAffine(g(rn(C,void 0,"point")));return N.assertValidity(),N}static fromHex(C){return I.fromBytes(Rs(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,N=!0){return O.createCache(this,C),N||this.multiply(Hh),this}assertValidity(){v(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){M(C);let{X:N,Y:B,Z:$}=this,{X:W,Y:k,Z:V}=C,J=n.eql(n.mul(N,V),n.mul(W,$)),ct=n.eql(n.mul(B,V),n.mul(k,$));return J&&ct}negate(){return new I(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:N}=r,B=n.mul(N,Hh),{X:$,Y:W,Z:k}=this,V=n.ZERO,J=n.ZERO,ct=n.ZERO,dt=n.mul($,$),Dt=n.mul(W,W),et=n.mul(k,k),ht=n.mul($,W);return ht=n.add(ht,ht),ct=n.mul($,k),ct=n.add(ct,ct),V=n.mul(C,ct),J=n.mul(B,et),J=n.add(V,J),V=n.sub(Dt,J),J=n.add(Dt,J),J=n.mul(V,J),V=n.mul(ht,V),ct=n.mul(B,ct),et=n.mul(C,et),ht=n.sub(dt,et),ht=n.mul(C,ht),ht=n.add(ht,ct),ct=n.add(dt,dt),dt=n.add(ct,dt),dt=n.add(dt,et),dt=n.mul(dt,ht),J=n.add(J,dt),et=n.mul(W,k),et=n.add(et,et),dt=n.mul(et,ht),V=n.sub(V,dt),ct=n.mul(et,Dt),ct=n.add(ct,ct),ct=n.add(ct,ct),new I(V,J,ct)}add(C){M(C);let{X:N,Y:B,Z:$}=this,{X:W,Y:k,Z:V}=C,J=n.ZERO,ct=n.ZERO,dt=n.ZERO,Dt=r.a,et=n.mul(r.b,Hh),ht=n.mul(N,W),vt=n.mul(B,k),At=n.mul($,V),_t=n.add(N,B),It=n.add(W,k);_t=n.mul(_t,It),It=n.add(ht,vt),_t=n.sub(_t,It),It=n.add(N,$);let ve=n.add(W,V);return It=n.mul(It,ve),ve=n.add(ht,At),It=n.sub(It,ve),ve=n.add(B,$),J=n.add(k,V),ve=n.mul(ve,J),J=n.add(vt,At),ve=n.sub(ve,J),dt=n.mul(Dt,It),J=n.mul(et,At),dt=n.add(J,dt),J=n.sub(vt,dt),dt=n.add(vt,dt),ct=n.mul(J,dt),vt=n.add(ht,ht),vt=n.add(vt,ht),At=n.mul(Dt,At),It=n.mul(et,It),vt=n.add(vt,At),At=n.sub(ht,At),At=n.mul(Dt,At),It=n.add(It,At),ht=n.mul(vt,It),ct=n.add(ct,ht),ht=n.mul(ve,It),J=n.mul(_t,J),J=n.sub(J,ht),ht=n.mul(_t,vt),dt=n.mul(ve,dt),dt=n.add(dt,ht),new I(J,ct,dt)}subtract(C){return this.add(C.negate())}is0(){return this.equals(I.ZERO)}multiply(C){let{endo:N}=t;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let B,$,W=k=>O.cached(this,k,V=>df(I,V));if(N){let{k1neg:k,k1:V,k2neg:J,k2:ct}=T(C),{p:dt,f:Dt}=W(V),{p:et,f:ht}=W(ct);$=Dt.add(ht),B=S(N.beta,dt,et,k,J)}else{let{p:k,f:V}=W(C);B=k,$=V}return df(I,[B,$])[0]}multiplyUnsafe(C){let{endo:N}=t,B=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===sc||B.is0())return I.ZERO;if(C===Vh)return B;if(O.hasCache(this))return this.multiply(C);if(N){let{k1neg:$,k1:W,k2neg:k,k2:V}=T(C),{p1:J,p2:ct}=Ig(I,B,W,V);return S(N.beta,J,ct,$,k)}else return O.unsafe(B,C)}toAffine(C){return E(this,C)}isTorsionFree(){let{isTorsionFree:C}=t;return o===Vh?!0:C?C(I,this):O.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=t;return o===Vh?this:C?C(I,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return tf(C,"isCompressed"),this.assertValidity(),d(I,this,C)}toHex(C=!0){return ss(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let D=s.BITS,O=new kh(I,t.endo?Math.ceil(D/2):D);return I.BASE.precompute(8),I}function hw(i){return Uint8Array.of(i?2:3)}function uw(i,t){return{secretKey:t.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}var qh={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},dw={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},fw=BigInt(0),pf=BigInt(2);function pw(i){let t=qh.p,e=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%t,h=l*l*i%t,u=ui(h,e,t)*h%t,f=ui(u,e,t)*h%t,d=ui(f,pf,t)*l%t,g=ui(d,s,t)*d%t,y=ui(g,r,t)*g%t,p=ui(y,a,t)*y%t,m=ui(p,c,t)*p%t,b=ui(m,a,t)*y%t,w=ui(b,e,t)*h%t,M=ui(w,o,t)*g%t,T=ui(M,n,t)*l%t,E=ui(T,pf,t);if(!Gh.eql(Gh.sqr(E),i))throw new Error("Cannot find square root");return E}var Gh=qo(qh.p,{sqrt:pw}),Yo=Dg(qh,{Fp:Gh,endo:dw});var Ng={};function Wh(i,...t){let e=Ng[i];if(e===void 0){let n=nc(dg(i));e=or(n,n),Ng[i]=e}return nc(or(e,...t))}var gf=i=>i.toBytes(!0).slice(1),xf=i=>i%pf===fw;function mf(i){let{Fn:t,BASE:e}=Yo,n=t.fromBytes(i),s=e.multiply(n);return{scalar:xf(s.y)?n:t.neg(n),bytes:gf(s)}}function Fg(i){let t=Gh;if(!t.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let e=t.create(i*i),n=t.create(e*i+BigInt(7)),s=t.sqrt(n);xf(s)||(s=t.neg(s));let r=Yo.fromAffine({x:i,y:s});return r.assertValidity(),r}var rc=Wo;function Og(...i){return Yo.Fn.create(rc(Wh("BIP0340/challenge",...i)))}function Ug(i){return mf(i).bytes}function mw(i,t,e=ec(32)){let{Fn:n}=Yo,s=rn(i,void 0,"message"),{bytes:r,scalar:o}=mf(t),a=rn(e,32,"auxRand"),c=n.toBytes(o^rc(Wh("BIP0340/aux",a))),l=Wh("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=mf(l),f=Og(h,r,s),d=new Uint8Array(64);if(d.set(h,0),d.set(n.toBytes(n.create(u+f*o)),32),!Bg(d,s,r))throw new Error("sign: Invalid signature produced");return d}function Bg(i,t,e){let{Fp:n,Fn:s,BASE:r}=Yo,o=rn(i,64,"signature"),a=rn(t,void 0,"message"),c=rn(e,32,"publicKey");try{let l=Fg(rc(c)),h=rc(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=rc(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let f=Og(s.toBytes(h),gf(l),a),d=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(f))),{x:g,y}=d.toAffine();return!(d.is0()||!xf(y)||g!==h)}catch{return!1}}var Xh=(()=>{let e=(n=ec(48))=>Sg(n,qh.n);return{keygen:ff(e,Ug),getPublicKey:Ug,sign:mw,verify:Bg,Point:Yo,utils:{randomSecretKey:e,taggedHash:Wh,lift_x:Fg,pointToBytes:gf},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var zg=({pubkey:i,created_at:t,kind:e,tags:n,content:s})=>nc(og(JSON.stringify([0,i,t,e,n,s])));function vf(){let{secretKey:i,publicKey:t}=Xh.keygen(),e=ss(t);return n=>{let s={pubkey:e,created_at:Math.floor(Date.now()/1e3),kind:1,tags:[],content:n},r=zg(s);return{...s,id:ss(r),sig:ss(Xh.sign(r,i))}}}var yf=i=>Xh.verify(Rs(i.sig),zg(i),Rs(i.pubkey));function kg({sig:i}){let t=Rs(i),e=[];for(let s=0;s<11;s++){let[r,o]=[t[s*2]/255,t[s*2+1]/255],a=s%2===0;e.push([5+s*10.6+(r-.5)*9,a?4+o*11*(s?1:.2):21+o*10])}let n=`M${e[0].map(s=>s.toFixed(1)).join(" ")}`;for(let s=1;s<e.length;s++){let[r,o]=[e[s-1],e[s]],a=5+t[24+s]/255*13;n+=` C${(r[0]+a).toFixed(1)} ${r[1].toFixed(1)} ${(o[0]+(s%2?a*.5:-a*.7)).toFixed(1)} ${o[1].toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)}`}return n}var De=(i,t="",e="")=>Object.assign(document.createElement(i),{className:t,textContent:e}),_f=(i,t="")=>`<svg class="pen ${t}" viewBox="0 0 122 34" aria-hidden="true"><path pathLength="1" d="${kg(i)}"/></svg>`,bf=new Set;function Xe(i,t,e,{className:n="",grow:s=[-.5,-1],event:r}={}){let o=De("p",`tag ${n}`);[e()].flat().forEach((c,l)=>o.append(De(l?"small":"b","",c))),r&&o.insertAdjacentHTML("beforeend",_f(r)),document.body.append(o);let a={box:o,put:t,lines:e,grow:s,isGone:!1};return bf.add(a),Mf(i),requestAnimationFrame(()=>requestAnimationFrame(()=>a.isGone||o.classList.add("shown"))),a}function dn(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),bf.delete(t)),600))}function Mf({W:i,H:t}){for(let{box:e,put:n,grow:s}of bf){let{x:r,y:o}=n(),[a,c]=[e.offsetWidth,e.offsetHeight];e.style.transform=`translate(${un(r+a*s[0],10,Math.max(10,i-a-10)).toFixed(1)}px, ${un(o+c*s[1],8,t-c-8).toFixed(1)}px)`}}var gw=["#8a4b2c","#17605a","#b0741a"],cr=Object.assign(De("div"),{id:"site"});document.body.append(cr);function Hg({name:i,people:t}){let e=De("p","bar");e.append(De("i"),De("i"),De("i"),De("b","",i)),cr.replaceChildren(e,...t.map(([n,s],r)=>{let o=De("div",`row${r===1?" hers":""}`),a=De("span","face",n[0]);a.style.background=gw[r];let c=De("p");return c.append(De("b","",n),De("small","",s)),o.append(a,c,De("span","stars","\u2605\u2605\u2605\u2605\u2605")),o}))}var rs=Object.assign(De("div"),{id:"find"});document.body.append(rs);function Vg({name:i,title:t,by:e}){let n=De("div","hit"),s=De("p");s.append(De("b","",t),De("small","",e)),n.append(Object.assign(De("img"),{src:"shots/bridge.webp",alt:""}),s);let r=De("p","box");r.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><span></span><i></i>',rs.replaceChildren(De("p","bar",i),r,n)}var Oi=Object.assign(De("canvas"),{id:"shot"});Oi.setAttribute("role","img");function Gg(i,t){Object.assign(Oi,{width:i.naturalWidth,height:i.naturalHeight}),Oi.getContext("2d").drawImage(i,0,0),Oi.setAttribute("aria-label",t)}var kr=Object.assign(De("div"),{id:"marks"});document.body.append(Oi,kr);function oc(i,t,e){let n=De("p",`mark ${e}`);return n.innerHTML=_f(t),n.append(De("small","",i)),kr.append(n),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("written"))),n}var Bi=Object.assign(De("div"),{id:"good"});Bi.innerHTML=`<div class="key"><svg viewBox="0 0 200 76" aria-hidden="true"><defs><linearGradient id="gold" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#ffeab8"/><stop offset=".45" stop-color="#f2b044"/><stop offset="1" stop-color="#9a5410"/></linearGradient></defs>
<path fill="url(#gold)" fill-rule="evenodd" d="M38 4c19 0 34 12 37 28h106l11 7-11 7h-7v15h-9V50h-8v9h-9v-9H75C71 65 57 74 38 74 17 74 3 59 3 39S17 4 38 4Zm-8 23a12 12 0 1 0 0 24 12 12 0 0 0 0-24Z"/></svg><b></b></div><span class="thread"></span><div class="copies"><p></p><p></p><p></p></div><div class="plate"><small class="about"></small><b class="word"></b><q></q><span class="sig"></span><em></em></div><small class="many"></small>`;document.body.append(Bi);var Qn=i=>Bi.querySelector(i);function Wg(i,t){let e=i.of;Qn(".key b").textContent=e("elifKey"),Qn(".about").textContent=e("about"),Qn(".word").textContent=e("positive"),Qn("q").textContent=e("why"),Qn(".sig").innerHTML=_f(t)+"<small></small>",Qn(".sig small").textContent=e("signedNora"),Qn("em").textContent=e("unfit"),Qn(".many").textContent=e("copies")}var xw={gather:[[50,57,62,64],[47,57,62,66],[43,55,62,66],[45,57,61,64]],whole:[[50,62,66,69],[47,62,66,71],[43,59,62,67],[45,61,64,69]],broken:[[47,54,62,64],[47,54,61,64]]},vw=[0,2,1,3,2,1,3,2],Mn={figure:null,loud:0,beat:.31,up:0},Yh=0,Hr=0,yw=Rt.bed({frequency:70,q:1.1,wet:.1}),_w=Rt.bed({frequency:700,type:"bandpass",q:.6,breath:.09,wet:.5}),bw=Rt.bed({frequency:900,q:.4,breath:.13,wet:.35}),di={low:yw,wind:_w,river:bw};function Zh(i,{loud:t=.12,beat:e=.31,up:n=0}={}){i!==Mn.figure&&(Yh=Hr=0),Object.assign(Mn,{figure:i,loud:t,beat:e,up:n})}function Xg(i){if(!(!Mn.figure||Mn.loud<.004))for(Yh-=i;Yh<=0;){Yh+=Mn.beat;let t=xw[Mn.figure],e=t[Math.floor(Hr/16)%t.length],n=Hr%8,s=e[vw[n]]+12+(Hr%16>7&&n>4?12:0)+Mn.up;Rt.note("organ",s,{loud:Mn.loud*(n%4===0?1:.62),long:Mn.beat*1.5,pan:Math.sin(Hr*.39)*.6,wet:.9}),Hr%16===0&&Rt.note("organ",e[0]-12,{loud:Mn.loud*1.5,long:Mn.beat*15.5,wet:.5}),Hr++}}var qg=[62,66,69,71,74,78,81,83,86,88,90];function wf(i){let t=qg[Math.min(i,qg.length-1)];Rt.note("organ",t,{loud:.17,long:.7,wet:1}),Rt.note("glass",t+12,{loud:.09,wet:.9}),Rt.thump({note:33,loud:.26+Math.min(.3,i*.03),seconds:.7})}function Yg(){Rt.thump({note:21,loud:1,seconds:4.2}),Rt.thump({note:33,loud:.8,seconds:2.2,late:.02}),Rt.air({from:2400,to:60,seconds:3.4,loud:.34,wet:.9}),Rt.note("gong",38,{loud:.4,wet:1});for(let[i,t]of[26,38,45,50,57,62].entries())Rt.note("organ",t,{loud:.2-i*.018,long:6.5,wet:.9})}function Zg(i){for(let t=0;t<i;t+=.07+Math.random()*.13)Rt.air({from:2600+Math.random()*2600,to:3400+Math.random()*2e3,seconds:.05+Math.random()*.14,loud:.022+Math.random()*.02,late:t,pan:-.5+t/i,q:1.4,wet:.12})}function $g(i,t,e=0){let n=88+e;for(let[s,r]of[0,5,3,7,3].entries())Rt.note("whistle",n+r-12,{loud:.016,late:i+s*.13,long:.07,pan:t,wet:1})}var Sf=(i=0)=>Rt.note("wood",45+Math.random()*5,{loud:.09,late:i,wet:.3});var Sn=2048,zi=1448,Ef=3,Ce=()=>(Ef=Ef*16807%2147483647)/2147483647,wn=i=>(Ce()-.5)*i,Mw={A:"0,6 2,0 4,6|0.8,4 3.2,4",B:"0,6 0,0 2.6,0.2 3,1.6 2.2,2.8 0,3|2.2,2.8 3.6,4 3,5.8 0,6",C:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.9,5",D:"0,0 0,6 2.4,5.7 3.8,3 2.4,0.3 0,0",E:"3.6,0 0,0 0,6 3.7,6|0,3 2.8,2.9",F:"3.6,0 0,0 0,6|0,3 2.8,2.9",G:"3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.8,5 3.8,3.3 2.3,3.3",H:"0,0 0,6|3.6,0 3.6,6|0,3 3.6,2.9",I:"1.2,0 1.2,6",J:"3,0 3,4.8 2,6 0.6,5.4",K:"0,0 0,6|3.6,0 0,3.4 3.8,6",L:"0,0 0,6 3.4,6",M:"0,6 0.4,0 2.2,3.8 4,0 4.4,6",N:"0,6 0,0 3.6,6 3.6,0",O:"2,0 0.5,1 0,3 0.6,5.2 2,6 3.5,5 4,3 3.4,0.9 2,0",P:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3.1 0,3.3",R:"0,6 0,0 2.6,0.1 3.5,1.6 2.6,3 0,3.2|1.8,3.1 3.7,6",S:"3.6,0.8 2.2,0 0.6,0.6 0.5,2.1 3.2,3.6 3.4,5.2 2,6 0.2,5.2",T:"0,0 4,0|2,0 2,6",U:"0,0 0,4.6 1.6,6 3.2,5 3.6,0",V:"0,0 2,6 4,0",W:"0,0 1.2,6 2.5,1.6 3.8,6 5,0",X:"0,0 3.8,6|3.8,0 0,6",Y:"0,0 2,3 4,0|2,3 2,6",Z:"0,0 3.8,0 0,6 3.9,6",0:"1.8,0 0.4,1.2 0,3 0.6,5.2 1.8,6 3.2,5 3.6,3 3.1,0.9 1.8,0",1:"0.4,1.4 1.8,0 1.8,6",2:"0.2,1.4 1.4,0 3,0.4 3.2,1.9 0,6 3.7,6",3:"0.2,0.6 2,0 3.2,1.2 1.6,2.8 3.4,4 2.6,5.8 0.2,5.5",4:"2.8,6 2.8,0 0,4 3.9,4",5:"3.4,0 0.6,0 0.3,2.6 2.4,2.4 3.5,4 2.4,5.9 0.1,5.6",6:"3,0 0.8,2.2 0.2,4.4 1.4,6 3,5.4 3.3,3.9 1.8,3.1 0.4,4",7:"0,0 3.8,0 1.4,6",8:"1.8,0 0.5,1.2 1.4,2.7 3.2,4.2 2.7,5.8 1.2,5.9 0.3,4.6 2.9,1.8 1.8,0",9:"3.2,1.8 1.8,3.1 0.4,2 0.9,0.4 2.4,0 3.3,1.4 2.4,6",".":"0.4,5.8 0.6,6",",":"0.6,5.6 0.2,6.8","-":"0.4,3.2 2.6,3.1","?":"0.2,1 1.6,0 3,1 1.7,2.9 1.6,4.2|1.6,5.8 1.7,6","/":"0,6.4 2.6,-0.4",\u00C4:"0,6 2,0 4,6|0.8,4 3.2,4|1.1,-1.3 1.2,-1.5|2.8,-1.3 2.9,-1.5",\u00DC:"0,0 0,4.6 1.6,6 3.2,5 3.6,0|1.1,-1.3 1.2,-1.5|2.6,-1.3 2.7,-1.5"};function Jg(i,t){Ef=3,Object.assign(i,{width:Sn,height:zi});let e=i.getContext("2d");e.lineCap=e.lineJoin="round";let n=e.createLinearGradient(0,0,Sn,zi);n.addColorStop(0,"#efe5cd"),n.addColorStop(.55,"#e9dcbf"),n.addColorStop(1,"#dfcda9"),e.fillStyle=n,e.fillRect(0,0,Sn,zi);for(let d=0;d<9e3;d++){e.strokeStyle=Ce()<.5?`rgba(120,92,52,${Ce()*.07})`:`rgba(255,250,235,${Ce()*.12})`,e.lineWidth=.6+Ce();let[g,y,p,m]=[Ce()*Sn,Ce()*zi,Ce()*6.28,6+Ce()*26];e.beginPath(),e.moveTo(g,y),e.quadraticCurveTo(g+Math.cos(p)*m*.5+wn(8),y+Math.sin(p)*m*.5+wn(8),g+Math.cos(p)*m,y+Math.sin(p)*m),e.stroke()}let s=(d,g,y,p,m)=>{let b=e.createRadialGradient(d,g,0,d,g,y);b.addColorStop(0,`rgba(${p},${m})`),b.addColorStop(1,`rgba(${p},0)`),e.fillStyle=b,e.fillRect(d-y,g-y,2*y,2*y)};for(let d=0;d<34;d++)s(Ce()*Sn,Ce()*zi,60+Ce()*260,"118,82,38",.03+Ce()*.05);for(let[d,g]of[[0,0],[Sn,0],[0,zi],[Sn,zi]])s(d,g,420,"104,66,26",.28);for(let d=0;d<26;d++)s(140+Ce()*(Sn-280),700+wn(700),20+Ce()*40,"70,60,50",.05);for(let[d,g,y,p]of[[1690,1120,118,.26],[1722,1098,117,.13]])for(let m=0;m<260;m++){let b=m/260*6.28,w=.35+.65*Math.abs(Math.sin(b*.5+y))**2;e.strokeStyle=`rgba(112,66,22,${p*w*(.7+Ce()*.5)})`,e.lineWidth=3+w*6,e.beginPath(),e.arc(d,g,y+wn(2.4),b,b+.03),e.stroke()}let r=16.6,o=(d,g)=>[Sn/2+d*r,560-g*r],a=(d,g,y,p,{strong:m=.75,wide:b=2.3,over:w=5,twice:M=.6}={})=>{let T=Math.hypot(y-d,p-g)||1,[E,v]=[(y-d)/T,(p-g)/T];for(let S=0;S<(Ce()<M?2:1);S++){let[I,D]=[d-E*Ce()*w+wn(1.5),g-v*Ce()*w+wn(1.5)],[O,z]=[y+E*Ce()*w+wn(1.5),p+v*Ce()*w+wn(1.5)],C=Math.max(2,Math.ceil(T/14)),N=wn(Math.min(3.4,T*.01));for(let B=0;B<C;B++){let[$,W]=[B/C,(B+1)/C],k=V=>[I+(O-I)*V-v*Math.sin(V*3.14)*N,D+(z-D)*V+E*Math.sin(V*3.14)*N];e.strokeStyle=`rgba(48,44,46,${m*(.62+Ce()*.38)*(S?.5:1)})`,e.lineWidth=b*(.75+Ce()*.4),e.beginPath(),e.moveTo(...k($)),e.lineTo(...k(W)),e.stroke()}}},c=(d,g,y,p,{strong:m=.8,wide:b=p*.1,slant:w=-.12}={})=>{let M=p/6;for(let T of d.toUpperCase()){if(T===" "){g+=M*3.6;continue}let E=0,v=wn(p*.05);for(let S of Mw[T].split("|")){let I=S.split(" ").map(D=>D.split(",").map(Number));E=Math.max(E,...I.map(([D])=>D)),e.strokeStyle=`rgba(48,44,46,${m*(.8+Ce()*.2)})`,e.lineWidth=b*(.85+Ce()*.3),e.beginPath();for(let[D,O]of I)e.lineTo(g+D*M+(O-6)*M*w+wn(M*.24),y+O*M+v+wn(M*.24));e.stroke()}g+=(E+1.7)*M}return g};for(let d of[-46,-46/2,0,46/2,46])a(...o(d,15),...o(d,-29),{strong:.17,wide:1.5,over:30,twice:0});for(let d of[1.83,.74,-13.1])a(...o(-55,d),...o(55,d),{strong:.15,wide:1.5,over:30,twice:0});for(let d=0;d<40;d++){let[g,y]=[-46+d*92/40,-46+(d+1)*92/40],p=m=>-.6-21*(m/46)**2;a(...o(g,p(g)),...o(y,p(y)),{strong:.12,wide:3,over:0,twice:0})}s(...o(5,-12),380,"243,235,214",.35);for(let d of[-1,1]){let[g,y]=[d*57.5,-.6];for(let[p,m]of[[52,-1.3],[47,-1.4],[46.1,-2.6],[46.9,-5.5],[45.2,-9],[46,-13.4],[44,-18],[44.8,-22],[42,-26],[41,-31]]){let[b,w]=[d*p+wn(.4),m+wn(.4)];a(...o(g,y),...o(b,w),{wide:3.4,over:2,strong:.85}),[g,y]=[b,w]}for(let p=0;p<84;p++){let m=-2.6-Ce()*26,b=d*(47.5+Ce()**1.6*10);a(...o(b,m),...o(b+d*1.9,m-1.9),{strong:.13+Ce()*.26,wide:1.8,over:8,twice:0})}for(let[p,m]of[[49.6,6],[53,9.4],[55.4,7]]){a(...o(d*p,-1.2),...o(d*p,-1.2+m),{strong:.4,wide:1.6,twice:0});for(let b=1;b<9;b++){let[w,M]=[-1.2+m*(.12+b*.1),(1-b/9.6)*m*.2];a(...o(d*p-M,w-.45),...o(d*p+M,w-.45+wn(.3)),{strong:.34,wide:1.5,over:3,twice:0})}}}for(let{a:d,b:g,high:y,kind:p}of Vo){if(d[2]<0||d[2]!==g[2])continue;let m=Math.hypot(g[0]-d[0],g[1]-d[1]),[b,w]=[-(g[1]-d[1])/m*y*.5,(g[0]-d[0])/m*y*.5];if(p!=="arch"){a(...o(d[0],d[1]),...o(g[0],g[1]),p==="lath"?{wide:1.3,strong:.42,over:1,twice:0}:{wide:2.4,strong:.85,over:3,twice:.4});continue}a(...o(d[0]+b,d[1]+w),...o(g[0]+b,g[1]+w),{wide:3.4,strong:.9,over:6}),a(...o(d[0]-b,d[1]-w),...o(g[0]-b,g[1]-w),{wide:3.4,strong:.9,over:6});for(let T=1;T<m*1.6;T++){let E=T/(m*1.6),[v,S]=[d[0]+(g[0]-d[0])*E,d[1]+(g[1]-d[1])*E];a(...o(v-b*.8,S-w*.8),...o(v+b*.8+.06,S+w*.8),{strong:.22,wide:1.4,over:1,twice:0})}}{let[d,g]=o(.35,Re(0)),y=1.72*r;e.strokeStyle=e.fillStyle="rgba(48,44,46,.95)",e.lineWidth=2.6,e.beginPath(),e.arc(d,g-y*.9,3.4,0,6.4),e.fill(),e.beginPath(),e.moveTo(d,g-y*.8),e.lineTo(d+.6,g-y*.45),e.lineTo(d-3.6,g),e.moveTo(d+.6,g-y*.45),e.lineTo(d+4.2,g),e.moveTo(d,g-y*.74),e.lineTo(d+7,g-y*.6),e.stroke()}let l=1206,[h]=o(-46,0),[u]=o(46,0);a(h,l,u,l,{strong:.6,wide:1.8});for(let d of[h,u])a(d-12,l+14,d+12,l-14,{wide:2.6});c("92 M",Sn/2-190,l-62,50,{wide:5}),c(t.span,Sn/2-2,l-46,28,{strong:.5}),c(t.title,96,92,74,{wide:7}),c("N. LIND",100,200,38,{strong:.65}),c(t.wood,1310,262,32,{strong:.6}),a(1300,290,...o(9,2.2),{strong:.4,wide:1.6}),c(t.walk,Sn/2-t.walk.length*10,1010,32,{strong:.55});let f=1270;for(let[d,g]of["2015","2016","2018","2021","2024"].entries()){let y=f;f=c(g,f,96,36,{strong:.5+d*.06})+18,a(y-8,118+wn(8),f-24,110+wn(8),{strong:.7,wide:3})}return c("2026",1270,164,46,{wide:5.4,strong:.9}),i}var Kg=document.createElement("canvas"),$h=new ys(Kg);$h.colorSpace=Wn;$h.anisotropy=8;var on={drawing:{value:$h},noise:{value:Fr},lampAt:{value:new G(3,3,2)},lamp:{value:1},round:{value:0},pale:{value:0},curl:{value:1},time:{value:0},glow:{value:0},shown:{value:1}};function jg(i){Jg(Kg,i),$h.needsUpdate=!0}var ww=`uniform float curl, time;
vec3 shape(vec2 p){
  float z = 0.;
  z += curl * (.055 * sin(p.x * 2.3 + p.y * 1.1 + time * .55) + .035 * sin(p.y * 3.7 - time * .8 + p.x));
  z += curl * .10 * pow(max(0., p.x * .8 + p.y * 1.1 - .55), 2.) * 1.6 + curl * .07 * pow(max(0., -p.x * .9 - p.y * 1.2 - .58), 2.) * 2.;
  // The folds never went out again.
  z += .0062 * (abs(fract((p.x / ${(Sn/zi).toFixed(4)} + .5) * 2.) - .5) - .25) * 2. - .0050 * (abs(fract((p.y + .5) * 2. + .5) - .5) - .25) * 2.;
  return vec3(p, z);
}`,fi=new jt(new ii(Sn/zi,1,72,52),new Oe({uniforms:on,side:Pe,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 at; varying vec3 where, face;
${ww}
void main(){
  vec2 p = position.xy; vec3 a = shape(p), b = shape(p + vec2(.01, 0.)), c = shape(p + vec2(0., .01));
  at = uv; face = normalize(mat3(modelMatrix) * cross(b - a, c - a)); vec4 w = modelMatrix * vec4(a, 1.); where = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec2 at; varying vec3 where, face; uniform sampler2D drawing, noise; uniform vec3 lampAt; uniform float lamp, round, glow, shown, pale;
void main(){
  // Worn edges
  vec2 e = min(at, 1. - at) * vec2(${(Sn/zi).toFixed(3)}, 1.); float worn = (texture2D(noise, at * 3.).b - .4) * .010 + (texture2D(noise, at * 11.).g - .5) * .004;
  float edge = min(e.x, e.y) - max(worn, 0.); float a = smoothstep(0., .0016 + fwidth(edge), edge); if (a < .01) discard;
  vec3 c = texture2D(drawing, at).rgb;
  // Seen small, a pencil line would fade into the paper: it is drawn harder then.
  vec3 bare = vec3(.93, .87, .74); float small = fwidth(at.x) * ${Sn.toFixed(1)};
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
}`}));fi.frustumCulled=!1;var[Tf,Af]=[724,512];function Sw(i){let t=Object.assign(document.createElement("canvas"),{width:Tf,height:Af}),e=t.getContext("2d"),n=i.length*97,s=()=>(n=n*16807%2147483647)/2147483647,r=h=>(s()-.5)*h;e.fillStyle="#ecdfc3",e.fillRect(0,0,Tf,Af);for(let h=0;h<1600;h++)e.fillStyle=s()<.5?`rgba(120,92,52,${s()*.08})`:`rgba(255,250,235,${s()*.14})`,e.fillRect(s()*Tf,s()*Af,2+s()*16,1+s()*2);e.lineCap=e.lineJoin="round";let o=(h,u=6)=>{for(let f of[1,.55]){e.strokeStyle=`rgba(48,44,46,${.85*f})`,e.lineWidth=u*(f===1?1:.7),e.beginPath();let[d,g]=[r(5),r(5)];for(let[y,p]of h)e.lineTo(y+d+r(1.6),p+g+r(1.6));e.stroke()}},a=(h,u,f,d,g=0,y=6.4,p=40)=>Array.from({length:p+1},(m,b)=>[h+Math.cos(g+(y-g)*b/p)*f,u+Math.sin(g+(y-g)*b/p)*d]),c=(h,u)=>{e.fillStyle=u,e.beginPath();for(let[f,d]of h)e.lineTo(f,d);e.fill()};if(i==="sign"){o([[110,40],[110,470]],9),o([[110,90],[600,90]],10),o(a(110,200,150,110,-1.57,0,16),6);for(let f of[270,520])o([[f,92],[f,148]],5);let h=[[205,150],[585,150],[605,280],[585,420],[205,420],[185,280],[205,150]];c(h,"rgba(150,96,40,.22)"),o(h,8);let u=[...a(395,300,132,78,3.14,6.28,24),...a(395,300,132,40,0,3.14,24)];c(u,"rgba(178,104,36,.5)"),o(u,7);for(let f of[325,390,455])o(a(f,292,22,52,3.6,5.2,10),6)}else{for(let u of[96,300])for(let f=0;f<5;f++)o([[50,u+f*24],[674,u+f*24]],2.4);for(let u of[96,300])o([[96,u+122],[84,u+104],[100,u+96],[106,u+118],[96,u-14],[112,u-30],[118,u-4],[82,u+56],[92,u+84],[118,u+76],[110,u+48],[94,u+58]],5);let h=[[0,62],[1,69],[2,71],[3,66],[4,67],[5,69],[6,64],[7,62]];for(let[u,f]of h){let[d,g]=[190+u%4*128,(u<4?96:300)+96-(f-62)*8];e.save(),e.translate(d,g),e.rotate(-.35),c(a(0,0,18,12.5),"rgba(40,36,38,.92)"),e.restore(),o([[d+16,g-4],[d+16,g-72]],5),u%4===1&&o([[d+16,g-72],[d+144,g-84]],11)}}let l=new ys(t);return l.anisotropy=8,l.colorSpace=Wn,l}var ac=["sign","song"].map(i=>{let t={...on,drawing:{value:Sw(i)},shown:{value:0},lamp:{value:1},curl:{value:1.1}},{vertexShader:e,fragmentShader:n}=fi.material,s=new jt(fi.geometry,new Oe({uniforms:t,vertexShader:e,fragmentShader:n,side:Pe,transparent:!0,depthWrite:!1,depthTest:!1}));return s.frustumCulled=!1,s.visible=!1,Object.assign(s,{uniforms:t})});var vn=128,Is=64,lr=.8,Rf=60,Kh=34,ix=130,jh=Kh+ix,Qg=3,Qh=new Float32Array(vn*Is),tu=new vi(Qh,vn,Is,Uo,bn);tu.minFilter=tu.magFilter=ke;var Jh=new Float32Array(jh*vn),tx=new Float32Array(jh),Ew=Float32Array.from({length:Is},(i,t)=>lr*(Rf/lr)**(t/(Is-1))),[ex,nx]=[0,-1];function sx(i,t){let e=Math.max(t,.001);if(Math.abs(i-ex)<.001&&Math.abs(e-nx)<1e-4)return;[ex,nx]=[i,e];let n=Math.sqrt(1-e/i),s=Math.asin(Math.min(1,2.598*e*n/i)),r=2*Math.PI/(vn-1)/Qg;for(let o=0;o<jh;o++){let a=o<Kh?s*(.002+.9985*o/Kh):s+2e-5*((Math.PI-s-.01)/2e-5)**((o-Kh)/(ix-1));tx[o]=a;let c=1/i,l=c*n/Math.tan(a),h=i;for(let u=0;u<vn;u++)if(Jh[o*vn+u]=h,!(h===0||h===1/0))for(let f=0;f<Qg;f++){let d=r,g=v=>-v+1.5*e*v*v,[y,p]=[l,g(c)],[m,b]=[l+d/2*p,g(c+d/2*y)],[w,M]=[l+d/2*b,g(c+d/2*m)],[T,E]=[l+d*M,g(c+d*w)];if(c+=d/6*(y+2*m+2*w+T),l+=d/6*(p+2*b+2*M+E),c<=5e-4){h=1/0;break}if(c*e>1||c>40){h=0;break}h=1/c}}for(let o=0;o<vn;o++){let a=o/(vn-1)*2*Math.PI,c=a<=Math.PI,l=(u,f)=>tx[u]-(c?f===1/0?Math.PI-a:Math.atan2(f*Math.sin(a),i-f*Math.cos(a)):0),h=0;for(let u=0;u<Is;u++){if(o===0){Qh[u*vn]=0;continue}let f=Ew[u];for(;h<jh-2&&Jh[(h+1)*vn+o]<f;)h++;let[d,g]=[Jh[h*vn+o],Jh[(h+1)*vn+o]],y=g===1/0?d>0?1-d/f:1:g>d?(f-d)/(g-d):0;Qh[u*vn+o]=d===0&&c?l(h+1,g):l(h,d)+(l(h+1,g)-l(h,d))*Math.min(1,Math.max(0,y))}}tu.needsUpdate=!0}var tn={time:{value:0},heavy:{value:0},eye:{value:new G(0,10,16)},table:{value:tu},screen:{value:new Ct(1280,800)}},Vr=`
uniform sampler2D table; uniform vec3 eye; uniform float heavy;
float look(float phi, float r){
  float x = clamp(phi / 6.2831853, 0., 1.) * ${vn-1}., y = clamp(log(r / ${lr}) / ${Math.log(Rf/lr).toFixed(6)}, 0., 1.) * ${Is-1}.;
  ivec2 i = ivec2(min(floor(x), ${vn-2}.), min(floor(y), ${Is-2}.)); vec2 f = vec2(x, y) - vec2(i);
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
}`,[Tw,Aw]=[new G,new G];function rx(i,t=tn.eye.value){let e=t.length(),n=Math.max(lr,i.length()),s=Tw.copy(t).divideScalar(e),r=Math.min(.99999,Math.max(-.99999,i.dot(s)/Math.max(1e-4,i.length()))),o=Math.acos(r),a=Math.min(vn-1.001,o/2/Math.PI*(vn-1)),c=Math.min(Is-1.001,Math.max(0,Math.log(n/lr)/Math.log(Rf/lr)*(Is-1))),[l,h]=[Math.floor(a),Math.floor(c)],[u,f]=[a-l,c-h],d=(p,m)=>Qh[(h+m)*vn+l+p],g=(d(0,0)*(1-u)+d(1,0)*u)*(1-f)+(d(0,1)*(1-u)+d(1,1)*u)*f+Math.atan2(n*Math.sin(o),e-n*Math.cos(o)),y=Aw.copy(i).divideScalar(Math.max(1e-4,i.length())).addScaledVector(s,-r).normalize();return new G().addScaledVector(s,-Math.cos(g)).addScaledVector(y,Math.sin(g))}var Ls={...tn,spun:{value:0},come:{value:0},fall:{value:0},inner:{value:3},shake:{value:0},glow:{value:1},wave:{value:new Ct(0,0)}},Cf=`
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
}`;function ox(i){let t=new Float32Array(i*4),e=new Float32Array(i*4),n=5,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<i;a++){let c;do c=3.12+9.4*s()**1.35;while(s()>.45+.55*Math.sin(c*4.1+Math.sin(c*1.7)*2)**2);t.set([c,s()*Math.PI*2,a/i,s()],a*4),e.set([(s()+s()+s()-1.5)*.03*c,.62+s()**3*.85,s(),s()],a*4)}let r=new Js;r.setAttribute("position",new Zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("seed",new yi(t,4)),r.setAttribute("more",new yi(e,4)),r.instanceCount=i;let o=new Je;for(let a of[0,1]){let c=new jt(r,new Oe({uniforms:{...Ls,second:{value:a}},transparent:!0,depthWrite:!1,depthTest:!1,blending:_i,vertexShader:`
attribute vec4 seed, more; uniform float spun, come, fall, inner, second, time, shake, glow; uniform vec2 screen, wave;
varying vec2 at; varying vec3 tint; varying float wide, soft;
${Vr}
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
}`}));c.frustumCulled=!1,o.add(c)}return o.setCount=a=>r.instanceCount=a,o}var hr=56,ki=44,Ds={strength:14,slow:1},Ps=[],cx=Ps,cc=0;function Pf({at:i,speed:t=new G,state:e="free",tint:n=[1,.62,.24],size:s=1,light:r=1,ring:o=3.4+Math.random()*4.2,trail:a=1,onCatch:c}={}){Ps.length>=hr&&Ps.splice(Ps.findIndex(h=>h.state==="orbit"&&!h.isKept)||0,1);let l={p:i.clone(),v:t.clone(),state:e,tint:n,size:s,light:r,ring:o,trail:a,onCatch:c,shown:0,path:[],last:0,born:cc,isCaught:!1,closest:1e9,spin:1};return Ps.push(l),l}var[ax,If]=[new G,new G];function lx(i,t){cc+=i;let e=Ds.strength;for(let n=Ps.length-1;n>=0;n--){let s=Ps[n];if(s.shown+=((s.state==="gone"?0:1)-s.shown)*(1-Math.exp(-i*(s.state==="gone"?1.6:5))),s.state==="gone"&&s.shown<.01){Ps.splice(n,1);continue}if(s.state==="free"||s.state==="gone"){let o=i*Ds.slow/4;for(let c=0;c<4;c++){let l=s.p.length();if(ax.copy(s.p).multiplyScalar(-e/(l*l+.5)**1.5),s.v.addScaledVector(ax,o),s.state==="free"){let h=s.isCaught?.9:l<9?.16:0;h&&(If.set(-s.p.z,0,s.p.x).multiplyScalar(Math.sqrt(e/l)/l),If.addScaledVector(s.p,(s.ring-l)/l*(s.isCaught?.55:0)),s.v.lerp(If,1-Math.exp(-o*h)),s.v.y-=s.p.y*o*1.5)}s.p.addScaledVector(s.v,o)}let a=s.p.length();s.state==="free"&&(!s.isCaught&&(a>s.closest+.05||a<2.4)&&s.closest<11&&cc-s.born>.3&&(s.isCaught=!0,s.onCatch?.(s)),s.closest=Math.min(s.closest,a),s.isCaught&&Math.abs(a-s.ring)<.12&&Math.abs(s.v.dot(s.p))/a<.16&&(s.state="orbit",s.r=a,s.phase=Math.atan2(s.p.z,s.p.x)-t/a**1.5),a>30&&(s.state="gone"))}else if(s.state==="orbit"){s.r+=(s.ring-s.r)*(1-Math.exp(-i*.6))*0;let r=s.phase+t/s.r**1.5;s.p.set(Math.cos(r)*s.r,s.p.y*Math.exp(-i),Math.sin(r)*s.r)}cc-s.last>.022&&(s.last=cc,s.path.unshift(s.p.clone()),s.path.length>ki&&s.path.pop())}}var lc={at:new Float32Array(hr*4),tint:new Float32Array(hr*4)},Zo=new Js;Zo.setAttribute("position",new Zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));Zo.setIndex([0,1,2,0,2,3]);Zo.setAttribute("place",new yi(lc.at,4).setUsage(Fo));Zo.setAttribute("tone",new yi(lc.tint,4).setUsage(Fo));var hx=new jt(Zo,new Oe({uniforms:tn,transparent:!0,depthTest:!1,depthWrite:!1,blending:_i,vertexShader:`attribute vec4 place, tone; uniform vec2 screen; uniform float time; varying vec2 at; varying vec3 tint; varying float wide;
${Vr}
void main(){
  float angle, phi; vec3 axis; vec3 d = see(place.xyz, 0., angle, axis, phi); float away = max(length(place.xyz - eye), .4);
  vec4 c = projectionMatrix * viewMatrix * vec4(eye + d * away, 1.);
  wide = max(.36 * place.w * projectionMatrix[1][1] * screen.y * .5 / away, 9. * place.w * screen.y / 800.);
  tint = tone.rgb * tone.a * (.93 + .07 * sin(time * 5. + place.w * 40.)); at = position.xy;
  c.xy += position.xy * wide * 3.4 / screen * c.w; gl_Position = tone.a < .004 ? vec4(2., 2., 2., 1.) : c;
}`,fragmentShader:`varying vec2 at; varying vec3 tint; varying float wide;
${Cf}
void main(){ float r = length(at); gl_FragColor = vec4(lantern(at * 1.8, wide * 1.9, tint, 0.) + tint * (exp(-r * 6.) - .0025) * .10 * step(r, 1.), 1.); }`}));hx.frustumCulled=!1;var ux=new Float32Array(hr*ki*2*3),dx=new Float32Array(hr*ki*2*3),Lf=new Float32Array(hr*ki*2*4),eu=new Fe;for(let[i,t,e]of[["position",ux,3],["next",dx,3],["how",Lf,4]])eu.setAttribute(i,new mn(t,e).setUsage(Fo));{let i=[];for(let t=0;t<hr;t++)for(let e=0;e+1<ki;e++)i.push(...[0,1,2,2,1,3].map(n=>(t*ki+e)*2+n));eu.setIndex(i)}var fx=new jt(eu,new Oe({uniforms:tn,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:_i,vertexShader:`attribute vec3 next; attribute vec4 how; uniform vec2 screen; varying vec4 v;
${Vr}
vec4 put(vec3 p){ float angle, phi; vec3 axis; vec3 d = see(p, 0., angle, axis, phi); return projectionMatrix * viewMatrix * vec4(eye + d * max(length(p - eye), .4), 1.); }
void main(){
  vec4 a = put(position), b = put(next); vec2 d = (b.xy / b.w - a.xy / a.w) * screen; d = length(d) > 1e-3 ? normalize(d) : vec2(1., 0.);
  float w = (1. - how.y) * 3.4 * how.w * screen.y / 800. + .6;
  a.xy += vec2(-d.y, d.x) * how.x * w / screen * 2. * a.w;
  v = vec4(how.x, how.y, how.z, 1.); gl_Position = a;
}`,fragmentShader:"varying vec4 v; void main(){ float fade = pow(1. - v.y, 1.8) * v.z; gl_FragColor = vec4(mix(vec3(1., .30, .05), vec3(1., .72, .36), pow(1. - v.y, 3.)) * fade * (1. - v.x * v.x) * 1.5, 1.); }"}));fx.frustumCulled=!1;var px=new Je().add(fx,hx);function mx(){for(let i=0;i<hr;i++){let t=Ps[i];if(!t){lc.tint[i*4+3]=0,Lf.fill(0,i*ki*8,(i+1)*ki*8);continue}lc.at.set([t.p.x,t.p.y,t.p.z,t.size],i*4),lc.tint.set([...t.tint,t.light*t.shown*1.5],i*4);let e=t.p;for(let n=0;n<ki;n++){let s=n===0?t.p:t.path[n-1]??e,r=t.path[n]??s;for(let o of[0,1]){let a=(i*ki+n)*2+o;ux.set([s.x,s.y,s.z],a*3),dx.set([r.x,r.y,r.z],a*3),Lf.set([o*2-1,n/(ki-1),t.light*t.shown*t.trail,t.size],a*4)}e=s}}for(let i of["place","tone"])Zo.attributes[i].needsUpdate=!0;for(let i of["position","next","how"])eu.attributes[i].needsUpdate=!0}var En={...tn,noise:{value:Fr},milky:{value:null},turn:{value:null},open:{value:null},steps:{value:90},fine:{value:.1},spun:{value:0},gas:{value:1},inner:{value:3},outer:{value:11.5},stars:{value:1},ring:{value:0},pixel:{value:.001}},gx=is(`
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
}`,En);var Df=new Ci,Nf=new Ci,Ee=new sn(40,1,.05,400),yn={far:21,high:1.02,round:.6,roll:0,x:0,y:0,shake:0};En.turn.value=new $t;En.open.value=new Ct;new Tr().load("milkyway.webp",i=>{i.wrapS=xs,En.milky.value=i});function Uf(i){let{far:t,high:e,round:n,roll:s,shake:r}=yn;Ee.position.set(Math.cos(e)*Math.sin(n),Math.sin(e),Math.cos(e)*Math.cos(n)).multiplyScalar(t),Ee.up.set(0,1,0),Ee.lookAt(0,0,0),Ee.rotateZ(s+r*.012*Math.sin(i*31)),Ee.rotateX(yn.y+r*.01*Math.sin(i*47)),Ee.rotateY(yn.x+r*.01*Math.sin(i*39+1)),Ee.updateMatrixWorld(),tn.eye.value.copy(Ee.position),sx(t,tn.heavy.value)}function xx(i=()=>{}){let t=Ee.matrixWorld.elements;En.turn.value.set(t[0],t[4],-t[8],t[1],t[5],-t[9],t[2],t[6],-t[10]);let e=Math.tan(Ee.fov*Math.PI/360);En.open.value.set(e*Ee.aspect,e),ns(gx,ws),Te.render(Df,Ee),i(),Ch(),Te.setRenderTarget(null),Te.render(Nf,Ee)}function vx(i,t,e){tn.screen.value.set(i,t),En.pixel.value=2*Math.tan(Ee.fov*Math.PI/360)/t,Ee.aspect=e,Ee.updateProjectionMatrix()}var nu=new G;function Gr(i){let t=i.distanceTo(Ee.position);return nu.copy(rx(i)).multiplyScalar(t).add(Ee.position).project(Ee),{x:(nu.x*.5+.5)*innerWidth,y:(.5-nu.y*.5)*innerHeight,size:Ee.projectionMatrix.elements[5]*innerHeight/2/t,isAhead:nu.z<1}}var Rw=new Tr;function yx({file:i,ring:t,phase:e,high:n=.55,size:s=1}){let r={...tn,picture:{value:null},shape:{value:1.6},ring:{value:new G(9,0,0)},near:{value:0},box:{value:new ge(0,0,1,1)},shown:{value:0},lit:{value:0},wide:{value:s},crop:{value:1}},o=new jt(new ii(2,2,36,26),new Oe({uniforms:r,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,vertexShader:`uniform vec3 ring; uniform vec4 box; uniform float shape, near, wide; varying vec2 at; varying float front;
${Vr}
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
}`}));o.frustumCulled=!1,Nf.add(o);let a={mesh:o,uniforms:r,ring:t,phase:e,high:n,near:0,isSeen:!1,file:i,at:new G};return a.load=c=>Rw.load(c,l=>{l.colorSpace=Wn,l.generateMipmaps=!0,l.minFilter=Pi,l.anisotropy=8,r.picture.value=l,Te.initTexture(l),a.shape=l.image.width/l.image.height}),a.load(i),a.move=c=>{let l=a.phase+c/t**1.5;a.at.set(Math.cos(l)*t,a.high,Math.sin(l)*t),r.ring.value.copy(a.at)},a.fit=(c,l,h)=>{let[u,f]=h?[c*.9,l*.53]:[c*.62,l*(l<520?.53:.62)],d=Math.max(a.shape??1.6,h?.72:.62),g=Math.min(u,f*d);r.shape.value=d,r.crop.value=Math.min(1,(a.shape??1.6)/d),r.box.value.set(0,h?.14:l<520?.24:.12,g/c,g/d/l)},a}var de=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),xt=(i,t,e)=>i+(t-i)*e,dr=i=>(i=de(i))*i*(3-2*i),yt=(i,t,e)=>dr((e-i)/(t-i)),ee=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Ye=Math.PI*2;function dc(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Q=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),lA=Object.keys(Q).length,Ex=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ft=Object.fromEntries(Ex.map((i,t)=>[i,t])),Cw={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},Iw={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},Lw={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},Pw=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Ff=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],Dw=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],Nw=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],os=(i,t)=>i[Math.floor(t*i.length)%i.length];function Uw(i,t){let e=dc(i+11),n=os(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=os(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,o={skin:os(Pw,e()),coat:os(Ff,e()),legs:os(Dw,e()),accent:os(Ff,e()),hair:r?"#e9e2d6":os(Nw,e()),trim:os(Ff,e()),shoe:os(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:xt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":os(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function Fw({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:o=!0}){let a=i?Lw[i]:Uw(t,e);if(!a)throw new Error(`Nobody here is called ${i}`);let c={...Cw,...a,...s,child:e};return n&&(c.height=n),o||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...Iw,...a.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=t+(i?i.length*13+i.charCodeAt(0):0),c}function Ow(i){let t=i.height,e=i.child?de((1.5-t)/.5):0,n=xt(.136,.121,e),s=t-n*2,r=s*xt(.606,.575,e),o=s*xt(.958,.945,e),a=t/1.68,c=xt(.158,.142,e)*i.wide*xt(1,a,.8),l=(o-r)*xt(.55,.6,e),h=l*.86,u=1+i.belly*.1,f=[c+l*.16*u,o-.03-l*.985,-.02],d=[f[0]+h*.03,f[1]-h*.985,f[2]+h*.15],g=([w,M,T])=>[-w,M,T],y=.078*xt(1,a,.7)*(1+i.belly*.2),p=.07*xt(1,a,.6),m=xt(p,r,.515),b=[];b[Q.pelvis]=[0,r+.03*a,0],b[Q.spine]=[0,xt(r,o,.3),-.01],b[Q.chest]=[0,xt(r,o,.62),-.015],b[Q.neck]=[0,o+.01,-.012],b[Q.head]=[0,s+.03*a,0],b[Q.armL]=[c,o-.03,-.012],b[Q.foreL]=f,b[Q.handL]=d,b[Q.armR]=g(b[Q.armL]),b[Q.foreR]=g(f),b[Q.handR]=g(d),b[Q.legL]=[y,r,0],b[Q.shinL]=[y,m,.012],b[Q.footL]=[y,p,-.01],b[Q.legR]=g(b[Q.legL]),b[Q.shinR]=g(b[Q.shinL]),b[Q.footR]=g(b[Q.footL]);for(let w of["skirtF","skirtB","skirtL","skirtR"])b[Q[w]]=[0,r+.03*a,0];return b[Q.skirtF2]=[0,m,.09],b[Q.skirtB2]=[0,m,-.09],b[Q.tail]=[.05*a,o+.02,.1*a],b[Q.tail2]=[.06*a,o-.17*a,.13*a],b[Q.lamp]=[0,0,0],b[Q.tool]=[0,0,0],{at:b,h:t,k:a,c:e,skull:n,top:s,hip:r,shoulder:o,sw:c,arm:l,fore:h,hx:y,ankle:p,knee:m,thigh:r-m,shin:m-p,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var kf=class{constructor(t,e){this.detail=t,this.random=dc(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:o=!1,open:a=!1,rough:c=.0016,from:l=0,to:h=Ye}){let u=Array.isArray(e)?e:Array.from({length:e+1},(w,M)=>M/e),f=a?t+1:t,d=this.points.length/3,g=[];for(let w of u)for(let M=0;M<f;M++)g.push(n(l+(h-l)*M/t,w,M,t));let y=[];for(let w=0;w+1<u.length;w++)for(let M=0;M<t;M++){let T=w*f+M,E=w*f+(M+1)%f,v=T+f,S=E+f,I=(M+w)%2?[T,E,v,E,S,v]:[T,E,S,T,S,v];y.push(...o?I.reverse():I)}let p=()=>{let w=g.map(()=>[0,0,0]);for(let M=0;M<y.length;M+=3){let[T,E,v]=[g[y[M]],g[y[M+1]],g[y[M+2]]],[S,I,D,O,z,C]=[E[0]-T[0],E[1]-T[1],E[2]-T[2],v[0]-T[0],v[1]-T[1],v[2]-T[2]],N=[I*C-D*z,D*O-S*C,S*z-I*O];for(let B=0;B<3;B++)for(let $=0;$<3;$++)w[y[M+B]][$]+=N[$]}for(let M of w){let T=Math.hypot(...M)||1;for(let E=0;E<3;E++)M[E]/=T}return w},m=p();c>0&&(g.forEach((w,M)=>{let T=g[M+(M%f===f-1?-1:1)],E=(this.random()-.5)*2*c*de(Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2])/.009);for(let v=0;v<3;v++)w[v]+=m[M][v]*E}),m=p());let b=0;for(let w of u)for(let M=0;M<f;M++,b++){let T=l+(h-l)*M/t,[E,v=1,S=0]=s(T,w,g[b]);this.points.push(...g[b]),this.normals.push(...m[b]),this.slots.push(E),this.shades.push(v),this.warms.push(S);let I=r(g[b],T,w).filter(([,O])=>O>.004).sort((O,z)=>z[1]-O[1]).slice(0,4),D=I.reduce((O,[,z])=>O+z,0)||1;for(let O=0;O<4;O++)this.bones.push(I[O]?.[0]??0),this.weights.push((I[O]?.[1]??0)/D)}for(let w of y)this.index.push(d+w)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:o,turn:a,rough:c}){let l=a?new Ke().setFromEuler(new Nn(...a)):void 0,h=new G;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:o,rough:c,at:(u,f)=>{let d=.02+f*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(d)*e[0],-Math.cos(d)*e[1],Math.cos(u)*Math.sin(d)*e[2]),l&&h.applyQuaternion(l),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:o=1,rough:a,shape:c,inside:l=!1}){let h=Hi(t.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[u,f,d,g,y]=[new G,new G,new G,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!l,at:(p,m)=>{h(m,g),h(Math.min(1,m+.01),y);let b=h(Math.max(0,m-.01),[]);u.set(y[0]-b[0],y[1]-b[1],y[2]-b[2]).normalize(),f.set(1,0,0),Math.abs(u.x)>.9&&f.set(0,1,0),f.addScaledVector(u,-f.dot(u)).normalize(),d.crossVectors(u,f);let w=g[3],M=c?c(p,m):1,[T,E]=[Math.sin(p)*w*M,Math.cos(p)*w*g[4]*o*M];return[g[0]+f.x*T+d.x*E,g[1]+f.y*T+d.y*E,g[2]+f.z*T+d.z*E]}})}patch(t,[e,n],[s,r],{lift:o=.006,cols:a=6,rows:c=6,paint:l,bind:h,round:u=0}){let[f,d]=[this.count(a,2)+2,this.count(c,2)+2],g=.01,y=(m,b)=>de((m-1)/(b-2)),p=(m,b,w)=>{let M=xt(e,n,m),T=xt(s,r,b);u&&(M=xt(M,(e+n)/2,u*(1-b)**4));let E=t(M,T),[v,S]=[t(M+g,T),t(M,T+g)],[I,D,O,z,C,N]=[v[0]-E[0],v[1]-E[1],v[2]-E[2],S[0]-E[0],S[1]-E[1],S[2]-E[2]],B=[D*N-O*C,O*z-I*N,I*C-D*z],$=Math.hypot(...B)||1;return E.map((W,k)=>W+B[k]/$*w)};this.net({cols:f,rows:d,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(m,b)=>{let[w,M]=[Math.round(m*f),Math.round(b*d)],T=w===0||M===0||w===f||M===d;return p(y(w,f),y(M,d),T?-.004:o)}})}};function Hi(i){let t=i.length-1;return(e,n=[])=>{let s=de(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o*o*o);return n}}function Bw(i,t){let e=new kf(t,i.seed),n=Ow(i),{at:s,k:r,hip:o,shoulder:a,knee:c,ankle:l,top:h,skull:u,sw:f,arm:d,fore:g}=n,y=t>.6,p=dc(i.seed+3),m=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",b=xt(1,r,.75)*xt(1,i.wide,.7),w=(F,_=1,x=0)=>()=>[F,_,x],M=(...F)=>()=>F.map(_=>[_,1/F.length]),T=Math.max(.03,i.hem*o),E=xt(o,a,.7),v=xt(o,a,.36),S=i.belly,I=i.hunch,D=i.garment==="dress"?.93:1,O=i.flare*(m?1.6:1),z=[o+.02,.158+S*.035+O*.35,.122+S*.07+O*.25,.128+S*.02+O*.3,.2],C=[...m?[[T,.165+O,.15+O*.8,.155+O,1],[xt(T,o,.45),.162+O*.75+S*.02,.14+O*.6+S*.035,.148+O*.7,.75]]:[[T,.163+O+S*.03,.128+O+S*.06,.132+O+S*.02,.35]],z,[v,(.138+S*.066)*D,.108+S*.105,.098+S*.01+I*.02,.05],[E,.158+S*.022,.118+S*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+S*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([F,_,x,R,P])=>[F,_*b*(F>E-.01?f/(.158*b):1),x*b,R*b,P]),N=Hi(C),B=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],$=F=>.55*Math.sin(B[0]*F+B[2])+.45*Math.sin(B[1]*F+B[3]+Math.sin(F)*1.3),W=[],k=(F,_,x=1)=>{N(_,W);let[R,P,U,H,j]=W,[q,K]=[Math.sin(F),Math.cos(F)],rt=.86,lt=x*(1+j*(i.garment==="dress"?.1:m?.07:.05)*$(F));return[Math.sign(q)*Math.abs(q)**rt*P*lt,R+(m?j*.012*$(F+.4):0),Math.sign(K)*Math.abs(K)**rt*(K>0?U:H)*lt-.006-I*.012*yt(v,E,R)]},V=F=>{let[_,x]=[0,1];for(let R=0;R<18;R++)N((_+x)/2,W)[0]<F?_=(_+x)/2:x=(_+x)/2;return _},J=(F,_)=>{let x=F[1],R=yt(xt(o,a,.42),xt(o,a,.75),x),P=yt(o+.02,xt(o,a,.36),x)-R,U=yt(a-.005,a+.05,x)*.7,H=yt(o+.07*r,o-.1*r,x)*(m?1:.8),j=yt(c+.1*r,c-.07*r,x),[q,K]=[Math.sin(_)**2,Math.cos(_)],rt=K>0?K*K:0,lt=K<0?K*K:0;return[[Q.neck,U],[Q.chest,R-U],[Q.spine,P],[Q.pelvis,Math.max(0,1-R-P)*(1-H)],[Q.skirtF,H*rt*(1-j)],[Q.skirtB,H*lt*(1-j)],[ct(_)?Q.skirtL:Q.skirtR,H*q*(1-j*.88)],[Q.skirtF2,H*j*(rt+(K>0?q*.88:0))],[Q.skirtB2,H*j*(lt+(K>0?0:q*.88))]]},ct=F=>Math.sin(F)>=0,dt=(F,_)=>1-.2*Math.abs(Math.sin(F))**3*yt(o-.1,o+.1,_)*yt(a,E,_),Dt=C.length,et=ft.coat,ht=i.belt?[V(v-.022*r),V(v+.022*r)]:[2,2],vt=F=>{if(!i.bands)return!1;let _=(F-T)/r;return _>.045&&_<.075||_>.095&&_<.16||_>.18&&_<.195},At=[];if(i.bands)for(let F of[.045,.075,.095,.16,.18,.195])At.push(V(T+F*r)-.002,V(T+F*r)+.002);if(i.piping)for(let F of[.018,.038])At.push(V(T+F*r)-.002,V(T+F*r)+.002);let _t=Array.from({length:e.count(m?26:20,8)+1},(F,_,x)=>_/e.count(m?26:20,8)),It=[...new Set([..._t,...y?At:[]])].filter(F=>F>=0&&F<=1).sort((F,_)=>F-_);e.net({cols:e.count(44,9),rows:It,at:(F,_)=>k(F,_),bind:J,rough:.0022*r,paint:(F,_,x)=>{let R=x[1],P=dt(F,R)*(.8+.2*yt(T,T+.45*r,R))*(1-.3*ve($(F))*yt(o+.05,T,R));if(vt(R-(m?.012*$(F+.4):0)))return[ft.trim,P];let U=R-T-.012*$(F+.4)*(m?1:0);return i.piping&&U>.018*r&&U<.038*r?[ft.trim,P]:[et,P]}});function ve(F){return de(-F)}t>.15&&e.net({cols:e.count(28,8),rows:y?2:1,flip:!0,rough:0,at:(F,_)=>{let x=k(F,_*.16,.965);return _===0?k(F,0,1):x},bind:J,paint:(F,_)=>[ft.lining,.9-_*.5]});let zt=(F,_,x,R,P)=>e.patch(k,[x,R],[V(F),V(_)],{bind:J,...P});if((y||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:J,at:(F,_)=>k(F,xt(ht[0],ht[1],_),_===0||_===1?.99:y?1.085:1.12),paint:w(i.garment==="dress"?ft.accent:ft.trim,.95)}),y){if(i.garment==="coat"||i.garment==="jacket"){zt(T+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:w(ft.coat,1.06)});for(let F=0;F<(i.buttons?5:4);F++){let _=k(.085,V(xt(o-.02,a-.07*r,F/(i.buttons?4:3))));e.ball([_[0],_[1],_[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>J(_,.05),paint:w(i.buttons?ft.metal:ft.trim,1.1)})}if(i.buttons)for(let F=0;F<5;F++){let _=k(-.42,V(xt(o-.02,a-.07*r,F/4)));e.ball([_[0],_[1],_[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>J(_,-.4),paint:w(ft.metal,1.1)})}}if(i.pockets){for(let F of[1,-1]){let _=m?o-.1*r:o-.075*r;zt(_-.02*r,_+.095*r,F*.42,F*1,{lift:.009,paint:(x,R)=>[ft.coat,R>.8?.8:1.05],round:.12}),zt(_+.075*r,_+.1*r,F*.4,F*1.02,{lift:.013,rows:2,paint:w(ft.trim,1)})}m||zt(E-.06*r,E+.03*r,.45,.86,{lift:.008,paint:w(ft.coat,1.06)})}}if(i.apron){let F=m?Math.max(T+.1,o*.35):o*.56,_=m?k:(U,H)=>{let j=xt(F,a-.08*r,H),q=k(U,V(Math.max(j,T))),K=de((o+.06-j)/(o*.5));return[q[0]*(1+K*.06),j,q[2]+.012+K*.012*(1+Math.sin(U*7))-K*K*.03]},x=(U,H)=>xt(.52,1.18,yt(.78,.66,H))*(U*2-1),R=e.count(16,4)+2,P=e.count(20,5)+2;if(e.net({cols:R,rows:P,open:!0,from:0,to:1,rough:.001,bind:(U,H,j)=>J(U,x(H,j)),at:(U,H)=>{let[j,q]=[de((U*R-1)/(R-2)),de((H*P-1)/(P-2))],K=U===0||U===1||H===0||H===1,rt=_(x(j,q),m?xt(V(F),V(E+.02),q):q),lt=Math.hypot(rt[0],rt[2])||1,L=K?-.004:.012;return[rt[0]+rt[0]/lt*L,rt[1],rt[2]+rt[2]/lt*L]},paint:(U,H)=>[ft.apron,(.9+.12*H)*(Math.abs(U-.5)>.47?.92:1)]}),y){m||e.net({cols:30,rows:[0,.3,.7,1],bind:J,at:(U,H)=>{let j=k(U,V(v+(H-.5)*.028*r+.005),H===0||H===1?1:1.075);return[j[0],j[1],j[2]+.004]},paint:w(ft.apron,.82)});for(let U of[1,-1])e.tube([0,.35,.7,1].map(H=>{let j=xt(a-.09*r,a+.03*r,H),q=k(U*xt(.5,1.7,H),V(j));return[q[0]*1.03,q[1]+.006,q[2]+.012*(1-H),.0085,.6]}),{cols:6,bind:ae(Q.chest),paint:w(ft.apron,.85)})}}function ae(F){return()=>[[F,1]]}let we=.062*b*(1+S*.25),re=i.garment==="dress";for(let F of[1,-1]){let[_,x,R]=F>0?[Q.legL,Q.shinL,Q.footL]:[Q.legR,Q.shinR,Q.footR],P=n.hx*F,U=rt=>{let lt=yt(c+.05*r,c-.05*r,rt[1]);return[[_,1-lt],[x,lt]]},H=re?.7:1;e.tube([[P,o-.01,0,we*1.12],[P,xt(o,c,.5),.004,we*1.02*H],[P,c,.012,we*.9*H],[P,xt(c,l,.5),-.004,we*.86*H],[P,l+.01,-.012,we*(re?.6:.88)]],{cols:13,rows:e.count(12,5),bind:U,paint:(rt,lt)=>[ft.legs,.72+.28*lt-(lt>.97?.3:0)],rough:.002});let j=.95*xt(1,r,.85),q=Hi([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),K=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[R,1]],rough:.001,flip:!0,at:(rt,lt)=>{q(lt,K);let[L,Z]=[Math.sin(rt),Math.cos(rt)],ot=lt>.4?.008*yt(.4,1,lt):0;return[P+L*K[1]*j*(Z<0?1.04:.95)+F*.012*yt(.3,1,lt),(Z>0?K[2]*Z**.8*j+.02:.02+Z*.02)+ot,(K[0]+.004)*j]},paint:(rt,lt,L)=>[ft.shoe,L[1]<.016?.55:.95+.12*ee(lt,.85,.12)]}),e.tube([[P,l+.045*r,-.012,.045*j],[P,l+.01,-.01,.043*j],[P,.03,-.004,.036*j]],{cols:11,rows:y?3:[0,1],bind:()=>[[R,1]],paint:w(ft.shoe,.9)})}let Ve=i.sleeves==="rolled",Ae=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let F of[1,-1]){let[_,x,R]=F>0?[Q.armL,Q.foreL,Q.handL]:[Q.armR,Q.foreR,Q.handR],[P,U,H]=[s[_],s[x],s[R]],j=.05*b*(1+S*.12)*(i.shawl||i.garment==="cloak"?.86:1),q=(mt,gt,Bt)=>mt.map((ut,Jt)=>xt(ut,gt[Jt],Bt)),K=mt=>{let gt=yt(U[1]+.045*r,U[1]-.045*r,mt[1]);return[[_,1-gt],[x,gt]]},lt=[[...[P[0]-F*.05*r,P[1]+.014*r,P[2]],.004],[P[0]-F*.026*r,P[1]-.004*r,P[2],j*.86,1.2],[...q(P,U,.13),j*1.12,1.16],[...q(P,U,.55),j*1.04,1.08],[...U,j*.96],...Ve?[[...q(U,H,.1),j*1.08]]:[[...q(U,H,.5),j*xt(.92,1.1,Ae),xt(1,1.25,Ae)],[...q(U,H,.93),j*xt(.84,1.25,Ae),xt(1,1.6,Ae)]]];e.tube(lt,{cols:13,rows:e.count(18,6),bind:K,rough:.002,paint:(mt,gt)=>[ft.coat,(.86+.16*yt(0,.4,gt))*(Math.sin(mt)*F<-.3?.82:1)*(Ve&&gt>.93?1.12:1)]});let L=lt[lt.length-1];if(y){let mt=Ve?q(U,H,.02):q(U,H,.78),gt=i.cuffs||i.piping||i.bands?ft.trim:ft.coat;(!Ae||i.bands)&&e.tube([[...mt,L[3]*.985],[...q(mt,L.slice(0,3),.1),L[3]*1.1],[...q(mt,L.slice(0,3),.95),L[3]*1.1],[...q(mt,L.slice(0,3),1.04),L[3]*.9]].map(Bt=>[...Bt,L[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:K,paint:w(Ve?ft.coat:gt,1.05),rough:8e-4}),e.tube([[...L.slice(0,3),L[3]*.98,L[4]??1],[...q(L.slice(0,3),U,.06),L[3]*.8,L[4]??1],[...q(L.slice(0,3),U,.2),.002]],{cols:13,rows:3,bind:K,paint:w(ft.lining,.8),rough:0,inside:!0})}e.tube([[...q(U,H,Ve?.02:.6),.034*b*(Ve?1.05:1)],[...q(U,H,.6),.032*b],[...H,.0235*b],[H[0],H[1]-.014,H[2]+.002,.024*b]],{cols:10,rows:y?4:[0,1],bind:ae(x),paint:w(ft.skin,.96)});let Z=1*xt(1,r,.75),ot=-F,pt=[[H[0],H[1]+.012,H[2],.021*Z,1.05],[H[0],H[1]-.024*Z,H[2]+.004,.0205*Z,1.75],[H[0]+ot*.002,H[1]-.06*Z,H[2]+.008,.019*Z,2.05],[H[0]+ot*.012*Z,H[1]-.094*Z,H[2]+.012,.0165*Z,2],[H[0]+ot*.028*Z,H[1]-.122*Z,H[2]+.012,.0125*Z,1.95],[H[0]+ot*.036*Z,H[1]-.132*Z,H[2]+.012,.003,1.6]];e.tube(pt,{cols:14,rows:e.count(12,4),bind:ae(R),rough:8e-4,paint:(mt,gt)=>[ft.skin,1-.1*yt(.5,1,gt)*(.5+.5*Math.cos(Math.cos(mt)*9)),.25*yt(.6,1,gt)]}),y&&e.tube([[H[0]+ot*.004,H[1]-.018*Z,H[2]+.02*Z,.012*Z],[H[0]+ot*.012*Z,H[1]-.045*Z,H[2]+.041*Z,.0125*Z],[H[0]+ot*.022*Z,H[1]-.072*Z,H[2]+.047*Z,.01*Z],[H[0]+ot*.026*Z,H[1]-.082*Z,H[2]+.046*Z,.002]],{cols:8,rows:7,bind:ae(R),paint:w(ft.skin,.98),rough:5e-4})}let Xt=[0,h+u*.98,.012*r],me=u*.76,ye=u*.86,ne=ae(Q.head),An=i.child,Jn=["scarf","hood","wrap"].includes(i.head),Ze=(F,_,x=0,R=1)=>{let P=Math.sqrt(Math.max(0,1-Math.abs(_)**2.25)),U=Math.cos(F),H=Math.sin(F),j=Math.atan2(H,U),q=xt(An?.86:.74,1,yt(-1,.05,_)),K=H*me*P*q,rt=U*ye*P*(U>0?xt(.93,1,yt(-1,-.2,_)):xt(.72,1.06,yt(-.9,.2,_)));if(R&&U>0){let L=ee(j,0,.17)*(_<-.16?yt(-.27,-.16,_):yt(.3,-.16,_))*u*(An?.13:.235),Z=(ee(j,.4,.2)+ee(j,-.4,.2))*ee(_,.02,.12)*u*.014,ot=ee(j,0,.75)*ee(_,.27,.09)*u*.045,pt=ee(j,0,.3)*(ee(_,-.43,.05)-.8*ee(_,-.5,.03)+ee(_,-.56,.05))*u*.028,mt=ee(j,0,.4)*ee(_,-.8,.16)*u*.07,gt=(ee(j,.72,.3)+ee(j,-.72,.3))*ee(_,-.2,.2)*u*.03;rt+=L+ot+mt+pt-Z+gt*.6,K+=Math.sign(H)*gt}let lt=Math.hypot(K/me,rt/ye,_)||1;return[Xt[0]+K+K/me/lt*x,Xt[1]+_*u+_/lt*x,Xt[2]+rt+rt/ye/lt*x]},Y=F=>F-.6*Math.sin(F),Rn=(F,_=1)=>Array.from({length:F+1},(x,R)=>-Math.cos((.02+R/F*(1-.03))*Math.PI)*_);if(e.net({cols:e.count(48,9),rows:Rn(y?e.count(44,8):e.count(18,6)),rough:3e-4,bind:ne,at:(F,_)=>Ze(Y(F),_),paint:(F,_)=>{let x=Y(F),R=Math.atan2(Math.sin(x),Math.cos(x)),P=(ee(R,.4,.17)+ee(R,-.4,.17))*ee(_,.075,.075),U=y?ee(R,0,.19)*ee(_,-.5,.03):0,H=(ee(R,.62,.28)+ee(R,-.62,.28))*ee(_,-.2,.17);return[ft.skin,1-P*.2-U*.4-.22*yt(-.6,-1,_),H*.62+P*.3+.1+ee(R,0,.16)*ee(_,-.14,.1)*.5+U*.7]}}),y)for(let F of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,R,P])=>[...Ze(F*x,R,3e-4),.0021*P*u/.13]),{cols:6,rows:10,bind:ne,paint:w(ft.skin,.2),rough:0});let _=i.moustache||i.beard?1.7:1;(!i.glasses||_>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,R,P])=>[...Ze(F*x,R,5e-4),.0031*_*P*u/.13,1.2]),{cols:6,rows:9,bind:ne,paint:w(Jn?ft.lining:ft.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*b],[0,a+.02,-.01,.05*b],[0,a-.03,-.012,.062*b]],{cols:14,rows:y?4:[0,1],bind:F=>[[Q.neck,.6],[F[1]>a+.05?Q.head:Q.chest,.4]],paint:(F,_)=>[ft.skin,.72+.1*_]}),y&&!["scarf","hood"].includes(i.head)&&!["bob","long"].includes(i.hair))for(let F of[1,-1]){let _=Ze(F*1.62,0,.004);e.ball(_,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,F*-.35,F*.12],bind:ne,paint:(x,R)=>[ft.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([_[0]+F*.006,_[1]-u*.33,_[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:ne,paint:w(ft.trim,1.15),rough:0})}let be=(F,_,x,{rows:R=36,cols:P=56,paint:U,bind:H=ne,low:j=-1,move:q,rough:K=.0018}={})=>{let rt=e.count(R,8),lt=L=>y?L-.42*Math.sin(L):L;e.net({cols:e.count(P,9),rows:Rn(rt).map(L=>Math.max(j,L)),rough:K*(y?1:.5),bind:H,at:(L,Z)=>{L=lt(L);let ot=Math.atan2(Math.sin(L),Math.cos(L)),pt=F(ot,Z),mt=Ze(L,Z,xt(-.018,typeof _=="function"?_(ot,Z):_,pt),0);return q?q(mt,ot,Z):mt},paint:U?(L,Z)=>(L=lt(L),U(Math.atan2(Math.sin(L),Math.cos(L)),Z)):(L,Z)=>[x,.86+.16*yt(-.2,.9,Z)+.06*Math.sin(L*13)]})},Ie=(F,_)=>{let x=Math.sin(F)*Math.sqrt(Math.max(0,1-_*_));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+_*2)},bt=(F,_=11)=>.0026*Math.sin(F*_+1.3*Math.sin(F*3))*(y?1:0);if(i.hair!=="none"||i.head==="none"){let F=i.hair==="none"?"short":i.hair,_=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(F==="short"&&be((x,R)=>{let P=Math.abs(x),U=P<.95?.44+.1*Math.sin(x*1.5+.6):P<1.42?xt(.42,-.16,yt(.95,1.3,P)):P<1.85?.2:xt(0,-.62,yt(1.85,2.3,P));return yt(U-.05,U+.09,R)},(x,R)=>u*_*(.11+.12*yt(.2,.8,R)+.1*ee(x,.45,.9)*ee(R,.66,.26))+(y?.0042*Math.sin(x*7+R*6)*yt(.98,.7,R)*yt(.1,.5,R+Math.abs(x)*.3):0),ft.hair,{rows:42,move:(x,R,P)=>[x[0]+.01*yt(.3,1,P),x[1],x[2]],paint:(x,R)=>[ft.hair,.88+.1*yt(0,.9,R)+.12*Math.sin(x*7+R*6)*yt(.98,.7,R)]}),F==="bob"||F==="long"){let x=F==="bob"?-.72:-1;be((R,P)=>{let U=Math.abs(R),H=U<.78?.36:xt(.36,-1.2,yt(.78,.98,U));return yt(H-.03,H+.07,P)},(R,P)=>u*(_*.12+.1*yt(.5,-.5,P)+.05)+bt(R,14),ft.hair,{rows:40,low:x,move:(R,P,U)=>{let H=yt(.55,.95,Math.abs(P)),j=yt(0,-1,U)*H,q=F==="bob"?.02:.85,K=Math.sqrt(Math.max(.02,1-Math.min(0,U)**2)),rt=xt(1,de(.95/K,1,F==="bob"?2.4:2.1),j);return[R[0]*rt,R[1]-j*u*q,(R[2]-Xt[2])*rt+Xt[2]-j*(F==="bob"?0:.012)]},paint:(R,P)=>[ft.hair,.9+.3*ee(P,.42,.13)+.08*Math.sin(R*14)-(P<-.93?.4:0)]})}F==="bun"&&(be((x,R)=>{let P=Math.abs(x),U=P<1.25?xt(.5,.2,yt(0,1.2,P)):xt(.1,-.5,yt(1.25,2.2,P));return yt(U-.05,U+.1,R)},(x,R)=>u*(.1+.05*ee(R,.55,.3))*_+(y?.003*Ie(x,R):0),ft.hair,{rows:44,rough:8e-4,paint:(x,R)=>[ft.hair,.9+.09*Ie(x,R)]}),e.ball([0,Xt[1]+u*.62,Xt[2]-ye*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:ne,paint:(x,R)=>[ft.hair,.9+.12*Math.sin(x*3+R*9)]}),y&&e.tube([[-.05*r,Xt[1]+u*.8,Xt[2]-ye*1.2,.002],[-.045*r,Xt[1]+u*.78,Xt[2]-ye*1.2,.004],[.06*r,Xt[1]+u*.45,Xt[2]-ye*1.12,.0035],[.066*r,Xt[1]+u*.43,Xt[2]-ye*1.12,.002]],{cols:6,rows:5,bind:ne,paint:w(ft.trim,1),rough:0})),F==="curls"&&be((x,R)=>{let P=Math.abs(x),U=P<.9?.42:xt(.42,-.55,yt(.9,1.3,P));return yt(U-.06,U+.12,R)},(x,R)=>u*(_<1?.03+.3*yt(.3,.05,R):1)*(.42+.05*Math.sin(x*7+R*5)+.05*Math.sin(R*13-x*4)),ft.hair,{rough:.006})}if(i.beard){let F=i.beard;be((_,x)=>{let R=Math.abs(_),P=R<.36?-.4+.1*yt(0,.36,R):xt(-.3,.18,yt(.36,1.3,R)),U=ee(_,0,.17)*ee(x,-.5,.045);return yt(P+.06,P-.08,x)*yt(1.62,1.42,R)*(1-U*.9)},(_,x)=>u*(.1+.3*F*ee(x,-.75,.4))+bt(_,17),ft.hair,{rows:40,move:(_,x,R)=>{let P=yt(-.4,-1,R)*yt(1.4,.5,Math.abs(x));return[_[0]*(1+.1*P),_[1]-P*u*.5*F,_[2]+P*u*.1]},paint:(_,x)=>[ft.hair,.94+.09*Math.sin(_*17+x*4)]})}if(i.moustache||i.beard)for(let F of[1,-1]){let _=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*_,-.42+(i.moustache?.03:-.05),.04,.012]].map(([x,R,P,U])=>[...Ze(x*F,R,P*u),U*u*_]),{cols:8,rows:e.count(8,3),bind:ne,paint:w(ft.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&y){let[F,_]=[Ze(1.45,.2,.008),Ze(2,.24,.02)].map(([P,U,H])=>[-P,U,H]),[x,R]=[F.map((P,U)=>P+(F[U]-_[U])*.62),F.map((P,U)=>P+(F[U]-_[U])*.84)];e.tube([[..._,.0045],[...F,.0045],[...x,.0045]],{cols:6,rows:3,bind:ne,paint:w(ft.trim,2.1),rough:0}),e.tube([[...x,.0045],[...R,8e-4]],{cols:6,rows:2,bind:ne,paint:(P,U)=>[U>.9?ft.lining:ft.paper,1],rough:0})}if(i.glasses)for(let F of[1,-1]){if(!y)break;let _=Ze(F*.42,.06,.018),[x,R]=[u*.235,F*.24];e.tube(Array.from({length:13},(U,H)=>{let j=H/12*Ye,q=Math.cos(j)*x;return[_[0]+q*Math.cos(R),_[1]+Math.sin(j)*x*.96,_[2]-q*Math.sin(R)+.004,.0034]}),{cols:6,rows:26,bind:ne,paint:w(ft.metal),rough:0});let P=[_[0]+F*x*Math.cos(R),_[1]+.008,_[2]-x*Math.abs(Math.sin(R))];e.tube([[...P,.003],[F*(me+.008),Xt[1]+.012,Xt[2]+.02,.003],[F*(me+.004),Xt[1]+.005,Xt[2]-.03,.002]],{cols:5,rows:4,bind:ne,paint:w(ft.metal),rough:0}),F>0&&e.tube([[-.016,_[1]+.006,_[2]+.004,.003],[0,_[1]+.012,_[2]+.01,.003],[.016,_[1]+.006,_[2]+.004,.003]],{cols:5,rows:4,bind:ne,paint:w(ft.metal),rough:0})}let qe=(F,_,x)=>{let[R,P]=[F[1]-Xt[1],F[2]-Xt[2]];return[F[0]+x*R,F[1]-_*P-x*F[0],F[2]+_*R]},Ot=(F,{cols:_=30,slot:x,bind:R=ne,turn:P=[0,0],squash:U=[1,1],paint:H,wave:j=()=>0,rows:q})=>{let K=Hi(F.map(([lt,L,Z=0])=>[lt,L,Z])),rt=[];e.net({cols:e.count(_,7),rows:q??e.count(F.length*3.2,F.length),bind:R,rough:.0014,at:(lt,L)=>{K(L,rt);let Z=1+j(lt,L);return qe([Math.sin(lt)*rt[1]*u*U[0]*Z,Xt[1]+rt[0]*u,Xt[2]+Math.cos(lt)*rt[1]*u*U[1]*Z+rt[2]*u],...P)},paint:H??((lt,L)=>[x,.86+.2*L])})};if(i.head==="flat"){Ot([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ft.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(_,x)=>[ft.accent,.78+.26*x+.05*Math.sin(_*8)]});let F=e.count(14,5);for(let _ of[0,1])e.net({cols:F,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!_,rough:6e-4,bind:ne,at:(x,R)=>[Math.sin(x)*u*.95,Xt[1]+u*(.52-R*.16-_*.05),Xt[2]+Math.cos(x)*u*(1+R*.4*Math.cos(x))],paint:w(ft.accent,_?.45:.9)})}if(i.head==="cap"){Ot([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ft.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(_,x)=>[ft.trim,.95]}),Ot([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ft.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(_,x)=>[ft.accent,.72+.4*x]});let F=e.count(16,6);for(let _ of t>.15?[0,1]:[0])e.net({cols:F,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!_,rough:6e-4,bind:ne,at:(x,R)=>{let P=.92+R*.52*Math.cos(x*.9)**.7;return qe([Math.sin(x)*u*.95*(.92+R*.1),Xt[1]+u*(.42-R*.17-(1-Math.cos(x))*.05-_*.035),Xt[2]+Math.cos(x)*u*P*1.1],-.12,0)},paint:w(ft.lining,_?.6:1.5)});y&&e.ball(qe([0,Xt[1]+u*.86,Xt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:ne,paint:w(ft.metal,1.1),rough:0})}if(i.head==="toque"&&(Ot([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ft.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(F,_)=>[ft.accent,.92]}),Ot([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ft.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(F,_)=>.05*Math.sin(F*9)*ee(_,.35,.35),paint:(F,_)=>[ft.accent,.78+.26*_+.07*Math.sin(F*9)]})),i.head==="beanie"&&(Ot([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:F=>.012*Math.sin(F*24),paint:F=>[ft.accent,.85+.1*Math.sin(F*24)]}),Ot([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ft.accent,squash:[.92,1.06],turn:[-.1,0],wave:F=>.012*Math.sin(F*16)}),e.ball([0,Xt[1]+u*1.36,Xt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:ne,paint:w(ft.trim),rough:.004})),i.head==="hat"){let F=(_,x)=>x<.4?.03*Math.sin(_*2+1):0;Ot([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ft.accent,squash:[.95,1.08],turn:[-.14,.05],wave:F,paint:(_,x)=>x>.5&&x<.66?[ft.trim,.9]:[ft.accent,x<.2?.55:.95]})}if(i.head==="scarf"||i.head==="hood"){let F=i.head==="hood",_=F?ft.coat:ft.accent,x=u*(F?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(y?1:.4),bind:ne,at:(U,H)=>{let j=Math.cos(U),q=(j>0?xt(.86,F?.8:.62,j*j):xt(.86,1.2,j*j))+.02*Math.sin(U*2+1),K=de((H-.12)/.88),rt=q+(Math.PI-.02-q)*K**1.15-.07*Math.sin(de(H/.12)*Math.PI)*(H<.12?1:0),lt=xt(-.012,x,Math.sin(de(H/.12)*Math.PI*.5))+u*.035*ee(H,.13,.05)+(F?0:u*.13*ee(K,.75,.3)*Math.max(0,j+.3))+(y?.003*Math.sin(K*17+Math.sin(U*2+.6)*2.2)*yt(.02,.2,K)*yt(1,.7,K):0),[L,Z,ot]=[Math.sin(U)*Math.sin(rt),j*Math.sin(rt),Math.cos(rt)],pt=xt(.84,1,yt(-1,.1,Z)),mt=[L*me*pt,Z*u,ot*ye*(ot<0?1.04:1)].map((Bt,ut)=>Xt[ut]+Bt+[L,Z,ot][ut]*lt);if(!F)return mt;let gt=yt(.45,1,Z);return[mt[0]*(1-.22*gt),mt[1]+u*.2*gt,mt[2]-u*.3*gt-.008]},paint:(U,H)=>{let j=de((H-.12)/.88);return[_,H<.07?.55:.98-.14*ee(H,.22,.05)+.07*Math.sin(j*17+Math.sin(U*2+.6)*2.2)*yt(.02,.2,j)]}});let R=Hi([[h+u*.62,me*1.02,ye*.72,ye*1],[h+u*.2,me*.98,ye*.82,ye*.98],[a+.045*r,me*1.06,ye*.98,ye*1.02],[a-0*r,f*.95,ye*1.16,ye*1.18],[a-.075*r,f*1.12,ye*(1.34+S*.2),ye*1.32],[a-.09*r,f*1.08,ye*(1.26+S*.2),ye*1.24]]),P=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(U,H)=>{R(H,P);let[j,q]=[Math.sin(U),Math.cos(U)],K=yt(.25,.8,H),rt=1+K*.045*Math.sin(U*6+1+H*3)+(F?0:.03*Math.sin(H*24+U*1.5)*ee(H,.4,.25)),lt=K*(.07*r*Math.max(0,q)**3+.03*r*Math.max(0,-q)**3)*(F?.3:1);return[j*P[1]*rt,P[0]-lt,q*(q>0?P[2]:P[3])*rt-.004+0]},bind:U=>{let H=yt(a+0*r,h+u*.45,U[1]);return[[Q.head,H],[Q.neck,(1-H)*.35],[Q.chest,(1-H)*.65]]},paint:(U,H)=>[_,.78+.22*yt(.1,.6,H)+.07*Math.sin(U*6+1+H*3)]})}if(i.head==="wrap"){be((R,P)=>{let U=Math.abs(R),H=U<1.3?xt(.42,.24,yt(0,1.3,U)):xt(.24,-.42,yt(1.3,2.3,U));return yt(H-.03,H+.06,P)},u*.13,ft.accent);let F=Hi([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),_=(R,P)=>R*2+P*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:ne,at:(R,P)=>{F(P,x);let H=(_(R,P)/Ye%1+1)%1,j=1+yt(0,.12,P)*yt(1,.88,P)*(.12*H**1.6*yt(1,.9,H)-.03+.012*Math.sin(R*9+P*20));return[Math.sin(R)*x[1]*j*u*.94,Xt[1]+u*(x[0]+.13*Math.max(0,Math.cos(R))*yt(.4,0,P)-.12*Math.max(0,-Math.cos(R))*yt(.4,0,P)),Xt[2]+u*(x[2]+Math.cos(R)*x[1]*j*1.03)]},paint:(R,P)=>{let U=(_(R,P)/Ye%1+1)%1;return y&&(U>.62&&U<.7||U>.76&&U<.8)?[ft.coat,.95]:[ft.accent,.72+.34*yt(0,.5,U)]}}),y)for(let R of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([P,U,H,j])=>[P*R*u,Xt[1]+U*u,Xt[2]+H*u*.92,j*u,.7]),{cols:9,rows:9,bind:ne,paint:w(ft.trim,1.02)})}if(i.collar&&y&&i.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:Ye-.3,rough:8e-4,bind:F=>[[Q.chest,.7],[Q.neck,.3]],at:(F,_)=>{let x=Math.min(F,Ye-F),R=ee(x,.42,.28),P=Math.sin(_*Math.PI*.5),U=Math.sin(_*Math.PI)*.034*r;return[Math.sin(F)*(.06+P*.044)*b*1.02,a+.026*r+U-_*_*(.032+.045*R)*r,Math.cos(F)*(.056+P*(.032+.036*R))*b+.004]},paint:(F,_)=>[i.piping?ft.trim:ft.coat,.85+.22*_]}),i.scarf){let F=e.count(12,5),_=(j,q,K,rt,lt)=>e.net({cols:e.count(36,8),rows:F,rough:.0025,bind:L=>[[Q.neck,.45],[Q.chest,.4],[Q.head,.15]],at:(L,Z)=>{let ot=Z*Ye,pt=rt*(1+.1*Math.sin(L*5+lt)+.08*Math.sin(ot*3+L*4));return[Math.sin(L)*(q+Math.cos(ot)*pt)*1.05,K+Math.sin(ot)*pt*1.15+.012*r*Math.sin(L*2+lt)-.012*r*Math.cos(L),Math.cos(L)*(q+Math.cos(ot)*pt)*1.02-.004]},paint:(L,Z)=>[ft.accent,.84+.14*Math.cos(Z*Ye)+.08*Math.sin(L*5+lt+Z*12)]});_(0,.084*r,a+.02*r,.04*r,0),_(1,.074*r,a+.07*r,.034*r,2.2);let[x,R,P]=s[Q.tail],U=.4*r,H=.42;e.tube([[x-.01,R+.02,P-.02,.012*r,H],[x,R-.01,P+.004,.036*r,.62],[x+.006,R-U*.4,P+.03*r,.046*r,H],[x+.01,R-U*.8,P+.028*r,.05*r,H*.8],[x+.01,R-U*.99,P+.026*r,.05*r,H*.7],[x+.01,R-U,P+.026*r,.004*r,H]],{cols:12,rows:e.count(16,6),bind:j=>{let q=yt(R-.12*r,R-.24*r,j[1]);return[[Q.tail,1-q],[Q.tail2,q]]},shape:(j,q)=>1+.07*Math.sin(j*4+q*3),paint:(j,q)=>y&&(q>.74&&q<.79||q>.84&&q<.89)?[ft.paper,.98]:[ft.accent,.86+.14*q]})}if(i.shawl){let F=[],_=Hi([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[xt(a,o,.4),.262,.162,.185],[xt(a,o,.64),.272,.172,.19],[xt(a,o,.655),.262,.165,.18]].map(([x,...R])=>[x,...R.map(P=>P*b)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,R)=>{_(R,F);let[P,U]=[Math.sin(x),Math.cos(x)],H=yt(.3,1,R),j=H*(.24*r*Math.max(0,-U)**5+.13*r*ee(Math.atan2(P,U),.16,.34)-.05*r*Math.abs(P)),q=1+H*.04*Math.sin(x*8+R*2)+.03*ee(Math.atan2(P,U)+R*.3,.2,.2);return[P*F[1]*q,F[0]-j,U*(U>0?F[2]:F[3])*q-.012-I*.02*(1-H*.6)]},bind:(x,R)=>{let P=yt(xt(o,a,.3),xt(o,a,.66),x[1]),U=yt(.35,.8,Math.abs(Math.sin(R)))*yt(a+.03,a-.07,x[1])*.9;return[[Q.chest,P*(1-U)],[Q.spine,(1-P)*(1-U)],[ct(R)?Q.armL:Q.armR,U]]},paint:(x,R)=>{let P=y&&(R>.72&&R<.77||R>.81&&R<.9),U=Math.sin(x*24)>0;return P&&(R<.8||U)?[ft.trim,.97]:[ft.accent,.8+.2*yt(0,.5,R)+.05*Math.sin(x*8+R*2)]}}),y)for(let x=0;x<44;x++){let R=x/44*Ye,P=Math.cos(R);_(.97,F);let U=.24*r*Math.max(0,-P)**5+.13*r*ee(Math.atan2(Math.sin(R),P),.16,.34)-.05*r*Math.abs(Math.sin(R)),H=[Math.sin(R)*F[1]*.985,F[0]-U,P*(P>0?F[2]:F[3])*.985-.014],j=yt(.35,.8,Math.abs(Math.sin(R)))*.9;e.tube([[...H,.0055],[H[0]*1.01,H[1]-.022*r,H[2]*1.01,.005],[H[0]*1.015,H[1]-.045*r,H[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[Q.spine,1-j],[ct(R)?Q.armL:Q.armR,j]],paint:w(ft.accent,.75)})}}if(i.garment==="cloak"){let F=[],_=Hi([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[v,.255,.165,.19],[xt(o,v,.1),.275,.185,.215],[xt(o,v,.07),.262,.175,.2]].map(([x,...R])=>[x,...R.map(P=>P*b)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,R)=>{_(R,F);let P=1+.05*yt(.3,1,R)*Math.sin(x*7+1);return[Math.sin(x)*F[1]*P,F[0],Math.cos(x)*(Math.cos(x)>0?F[2]:F[3])*P-.008]},bind:(x,R)=>{let P=yt(xt(o,a,.3),xt(o,a,.7),x[1]),U=Math.sin(R)**2*yt(a,a-.12,x[1])*.45;return[[Q.chest,P*(1-U)],[Q.spine,(1-P)*(1-U)],[ct(R)?Q.armL:Q.armR,U]]},paint:(x,R)=>[ft.coat,1.06-.12*R+.05*Math.sin(x*7+1)]})}if(i.satchel){let F=(.19+i.flare*.5)*b,_=o-.03*r,x=P=>[[Q.pelvis,.75],[Q.skirtL,.25]],R=(P,U,H,j,q,K,rt,lt,L=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:(Z,ot)=>{let pt=ot*Math.PI,[mt,gt]=[Math.sin(Z),Math.cos(Z)],Bt=Math.sin(pt)**L,ut=Jt=>Math.sign(Jt)*Math.abs(Jt)**.4;return[P+ut(mt)*j*Bt,U-ut(Math.cos(pt))*q,H+ut(gt)*K*Bt]},paint:w(rt,lt)});R(F+.02*r,_-.03*r,.01,.036*r,.09*r,.12*r,ft.wood,.88),R(F+.032*r,_+.012*r,.01,.034*r,.052*r,.127*r,ft.wood,1.08),y&&e.ball([F+.068*r,_-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:w(ft.trim,2.2),rough:0});for(let[P,U,H]of[[1.25,-.75,1],[1.9,3.85,-1]]){let j=Array.from({length:9},(q,K)=>{let rt=K/8,lt=xt(_+.05*r,a+.012*r,rt),L=k(xt(P,U,rt),V(lt),1.05);return[L[0]+(rt<.15?.012:0),L[1]+.008*rt,L[2]+H*.004,.0125*r,.35]});e.tube(j,{cols:6,rows:e.count(20,8),rough:0,bind:q=>J(q,0).filter(([K])=>![Q.neck,Q.skirtF,Q.skirtF2].includes(K)).concat([[Q.chest,.01]]),paint:w(ft.wood,.8)})}}if(i.roll){let F=f+.022*r,_=a-.155*r,x=P=>[F+.02*P,_+P*.1,P-.02],R=()=>[[Q.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:R,rough:8e-4,paint:(P,U)=>[ft.paper,.92+.08*Math.cos(P*1+1)]});for(let[P,U]of[[.34,-.05],[-.27,.05]])e.tube([[...x(P),.031*r],[...x(P+U*.1),.022*r],[...x(P+U),.012*r],[...x(P+U*1.1),.001]],{cols:14,rows:4,bind:R,rough:0,paint:(H,j)=>[j>.5?ft.lining:ft.paper,j>.3?.55:.8]});if(y)for(let P of[-.12,.2])e.tube([[...x(P),.034*r],[...x(P+.004),.037*r],[...x(P+.012),.037*r],[...x(P+.016),.034*r]],{cols:16,rows:3,bind:R,rough:0,paint:w(ft.trim,1.1)})}if(i.cup){let F=ae(Q.tool),_=Hi([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:F,rough:4e-4,at:(R,P)=>(_(P,x),[Math.sin(R)*x[1],x[0],Math.cos(R)*x[1]]),paint:(R,P)=>P>.86?[ft.wood,.7]:P>.45&&P<.72?[ft.accent,.95]:[ft.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:F,paint:w(ft.paper),rough:0})}if(i.stick){let F=o*.93,_=ae(Q.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-F*.5,-.01,.0115],[0,-F+.02,0,.01],[0,-F,0,.007]],{cols:8,rows:e.count(24,8),bind:_,paint:(x,R)=>[R>.96?ft.lining:ft.wood,1-.1*Math.sin(R*40)],rough:.0014})}{let F=i.child?.8:1,_=ae(Q.lamp),x=e.points.length/3,R=(P,U,H=16)=>{let j=Hi(P),q=[];e.net({cols:e.count(H,6),rows:e.count(P.length*2.4,P.length-1),bind:_,rough:4e-4,at:(K,rt)=>(j(rt,q),[Math.sin(K)*q[1]*F,q[0]*F,Math.cos(K)*q[1]*F]),paint:U})};if(y&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(P=>P.map(U=>U*F)),{cols:6,rows:18,bind:_,paint:w(ft.metal,.9),rough:0}),R([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(P,U)=>[ft.metal,.75+.5*U]),R([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ft.glass,1]),R([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(P,U)=>[ft.metal,.6+.4*U]),y)for(let P=0;P<4;P++){let U=P/4*Ye+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([H,j])=>[Math.sin(U)*j*F,H*F,Math.cos(U)*j*F,.0032*F]),{cols:5,rows:4,bind:_,paint:w(ft.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:n,stick:o*.93}}var Jo=new Vt("#ffb45c"),zw=`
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
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function Tx(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let c={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Vt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Jo.clone()},uLampAt:{value:new G},...a?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=a?a.isRough?"rough":"crowd":o?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${zw}`).replace("#include <lights_physical_pars_fragment>",_x(Qt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",_x(Qt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var Wr;function Ax(){if(Wr)return Wr;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=de(1-n);t.set([255,255,255,255*de(s**3.2*.75+s**14)],e*4)}return Wr=new vi(t,i,i),Wr.magFilter=Wr.minFilter=cn,Wr.needsUpdate=!0,Wr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),$o=Object.keys(at).length,kw=Array.from({length:$o},(i,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),oe=(i,t=1,e=0)=>Math.sin(i*t+e),as=(i,t)=>(oe(i,.61,t)+oe(i,.37,t*2.3)+oe(i,.173,t*1.7))/2.2,Yn=(i,t,e,n,s,r=0,o=0,a=0)=>{let c=t>0?at.Lx:at.Rx;i[c]=e,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=o,i[c+5]=a},ur=(i,t,e,n,s,r=0,o=0)=>{let a=t>0?at.fLx:at.fRx;i[a]=e,i[a+1]=n,i[a+2]=s,i[a+3]=r,i[a+4]=o},Of=(i,t,e,...n)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)i[s+o]=xt(i[s+o],n[o]??0,r)};function bx(i,t,e){let{one:n}=t;n.roll&&Yn(i,1,.2,-.62,.34,.5,.1,0),n.cup&&Yn(i,-1,-.12,-.42+.012*oe(e,.9),.55,-.15,.35,-.15),n.stick&&Yn(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?at.Rx:at.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)i[r+a]=xt(i[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?at.Lx:at.Rx,c=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[a+l]=xt(i[a+l],c[l],o)}}var Hf={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=de(as(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);i[at.hx]=.03*o,i[at.hy]=-.012-.006*Math.abs(o),i[at.pr]=.045*o,i[at.py]=-.05*o,i[at.sr]=-.06*o+.008*as(e,s+4),i[at.sy]=.05*o+.03*as(e*.7,s+2),i[at.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[at.pp]=n.hunch*.1;let a=as(e*.8,s+9);i[at.ny]=.42*Math.sign(a)*dr(Math.abs(a)*1.9-.25),i[at.np]=.05+.05*as(e*.6,s+7)+n.hunch*.12,i[at.nr]=.05*as(e*.5,s+5)-.02*o,i[at.breath]=Math.sin(e*1.45+s);for(let c of[1,-1]){let l=de(-o*c);Yn(i,c,.13+n.belly*.06+.012*oe(e,.9,c+s),-.965,.07+.02*oe(e,.7,c*2+s)+n.hunch*.12,0,.12,.05),ur(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}bx(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,o=n.gait;i.fill(0);let a=Math.max(.05,t.pace),c=de(a/1.2,.35,1.6),l=t.stride/s.hip,h=.61,u=Math.cos(Ye*(r-.03)),f=Math.sin(Ye*(r-.06));i[at.hx]=.026*o.sway*f,i[at.hy]=-.004-.009*o.bounce*c*Math.cos(Ye*2*(r-.045)),i[at.hz]=.008*Math.sin(Ye*2*r),i[at.py]=-.13*l*.8*u,i[at.pr]=.045*o.sway*f,i[at.pp]=.03+n.hunch*.1,i[at.sp]=.055*c+o.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(Ye*2*r),i[at.sy]=.24*l*.8*Math.cos(Ye*(r-.06)),i[at.sr]=-.05*o.sway*f,i[at.np]=.06+n.hunch*.1-.02*Math.cos(Ye*2*r-.6),i[at.ny]=.1*as(e*.7,t.luck),i[at.nr]=.02*o.sway*f,i[at.breath]=Math.sin(e*2.2);for(let d of[1,-1]){let g=((d>0?r:r+.5)%1+1)%1,[y,p,m]=[0,0,0];if(g<h)y=l*(h/2-g),m=-.42*(1-yt(0,.09,g))+.8*yt(.36,h+.03,g)**1.3;else{let M=(g-h)/(1-h),T=-l*(1-h)*.8,[E,v]=[-l*h/2,l*h/2];y=(2*M**3-3*M*M+1)*E+(M**3-2*M*M+M)*T+(-2*M**3+3*M*M)*v+(M**3-M*M)*T,p=.055*o.bounce**.5*Math.sin(Math.PI*M)**1.2*(.6+.4*c),m=xt(.8,-.42,yt(0,.85,M))}ur(i,d,-.018+.02*(o.sway-1),p,y+.015,m,.1);let b=-.52*o.swing*c**.6*Math.cos(Ye*((d>0?r:r+.5)-.045))+.06,w=.965-.12*de(b+.1)*c;Yn(i,d,.12+n.belly*.07-.1*de(b),-Math.cos(b)*w,Math.sin(b)*w+n.hunch*.1,0,.15,-.05-.2*b)}if(bx(i,t,e),n.stick){let d=Math.cos(Ye*(r-.05));Yn(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(Ye*(r-.05))),.48+.16*d,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(Ye*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,o=n.shin/n.hip;i[at.hx]*=.2,i[at.hy]=r+.09-1+.03,i[at.pr]*=.2,i[at.pp]=-.06,i[at.sp]=.1+s.hunch*.4+.02*as(e*.6,t.luck),i[at.py]=0;let a=de(o+.085-r-.03,0,.6),c=Math.max(0,r-o-.1);for(let l of[1,-1])ur(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*l,c?.25+.12*oe(e,1.6,l):0,.12);for(let l of[1,-1])Of(i,t,l,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Yn(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[at.hz]+=.04,i[at.sp]+=.13-t.one.hunch*.26,i[at.sy]+=-n*.24,i[at.np]=.08,i[at.ny]=n*.05,ur(i,n,.02,0,.12,0,.1),ur(i,-n,.02,0,-.13,.12,.3),Yn(i,n,-.12,-.2+.012*oe(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[at.sp]-=.06,i[at.sr]+=n*.05,i[at.np]=-.24,i[at.ny]=n*.22,i[at.hy]+=.006,Yn(i,n,.48+.02*oe(e,.8),.42+.02*oe(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[at.sp]-=.07,i[at.np]=-.42+.03*as(e,t.luck),i[at.ny]=.22*as(e*.5,t.luck+1),i[at.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=yt(0,.16,n)*(1-yt(.62,.98,n));i[at.sp]=t.one.hunch*.3-.02-.08*s,i[at.hx]=.03*oe(e,.785),i[at.pr]=.04*oe(e,.785),i[at.sr]=-.07*oe(e,.785,-.3),i[at.np]=.02-.3*s,i[at.ny]=.16*oe(e,.39),i[at.nr]=.07*oe(e,.785,.6),i[at.breath]=2.2*s-.6;for(let r of[1,-1])Of(i,t,r,xt(0,.52,s),xt(-.55,-.26,s),xt(.42,.62,s)+.04*oe(e,1.1,r),.35,xt(.6,1.4,s),-.2)},write(i,t,e){i[at.sp]+=.12,i[at.np]=.42,i[at.ny]=-.08,Yn(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=yt(.86,1,n);Yn(i,-1,xt(-.12,-.42,de(n/.86)*(1-s))+.012*oe(e,17),-.4+.012*oe(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[at.sp]-=.05;for(let n of[1,-1])Yn(i,n,-.1,-.5+.008*oe(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=oe(e,7.2);i[at.sr]+=n*.07,i[at.np]=-.08,i[at.nr]=-n*.09,Yn(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[at.pp]=.42,i[at.sp]=.62,i[at.np]=.75,i[at.ny]=0,i[at.sy]=0,i[at.hz]=-.1,i[at.hy]-=.015,i[at.hx]=0,i[at.pr]=0;for(let e of[1,-1])ur(i,e,0,0,0,0,.12),Of(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[at.tip]=1,i[at.sp]=.3+.012*n,i[at.np]=.38,i[at.nr]=-.2,i[at.breath]=n*1.8,ur(i,1,.02,0,.12,.5,0),ur(i,-1,.02,0,0,.5,0),Yn(i,1,-.12,.1,.86,.1,.9,0),Yn(i,-1,-.3,-.36,.5,.2,.5,0)}},Rx=i=>Array.from({length:i},()=>new G),[je,xe,Bn,qr,hc,Bf,Mx]=Rx(7),[Us,ti,uc]=[new Ke,new Ke,new Ke],Hw=new Kt,Vw=new Nn,Xn=(i,t,e,n,s="YXZ")=>i.setFromEuler(Vw.set(t,e,n,s));function Ns(i,t,e){return hc.copy(t).negate().normalize(),Bf.copy(e).addScaledVector(hc,-e.dot(hc)).normalize(),Mx.crossVectors(hc,Bf),i.setFromRotationMatrix(Hw.makeBasis(Mx,hc,Bf))}var Vf=class{constructor(t,e){this.one=t,this.J=e,this.luck=dc(t.seed+77)()*40,this.group=new Je,this.bones=e.at.map((s,r)=>{let o=new Ao;return o.name=Object.keys(Q)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new G(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[Q.armL,Q.foreL,Q.handL,1],[Q.armR,Q.foreR,Q.handR,-1],[Q.legL,Q.shinL,Q.footL,1],[Q.legR,Q.shinR,Q.footR,-1]].map(([s,r,o,a],c)=>{let[l,h]=[n(s,r),n(r,o)],u=new G(0,0,1);return{a:s,b:r,c:o,side:a,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:Ns(new Ke,l,u).invert(),lq:Ns(new Ke,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array($o),this.one1=new Float32Array($o),this.still=new Float32Array($o),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?dr(this.lampK):0,dr(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*de(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Hf.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=de(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let c=dr(a.w)*a.k;if(c<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let h=0;h<$o;h++)e[h]=xt(e[h],s[h],dr(a.w));continue}let l=o===this.above;n.set(l?e:s),Hf[a.name](n,this,r);for(let h=0;h<$o;h++)e[h]=xt(e[h],n[h],c*(l?kw[h]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(c=>c.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:o}=this,a=e.hip,c=(p,m,b)=>{n[p].position.copy(m),n[p].quaternion.copy(b)},l=(p,m)=>je.copy(r[p]).sub(r[m]).applyQuaternion(n[m].quaternion).add(n[m].position),h=s[at.tip],u=this.tipQ??=new Ke;if(Xn(u,0,0,h*-Math.PI*.5),Xn(Us,s[at.pp],s[at.py],s[at.pr]).premultiply(u),xe.set(s[at.hx]*a,r[Q.pelvis].y+s[at.hy]*a,s[at.hz]*a),h<.01){let p=1/0;for(let m of[this.limbs[2],this.limbs[3]]){this.ankle(m,Bn);let[b,w]=[Bn.x-(xe.x+r[m.a].x),Bn.z-xe.z],M=Bn.y+Math.sqrt(Math.max(.01,((m.u+m.l)*.994)**2-b*b-w*w));p=p===1/0?M:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-M/.008))}xe.y=Math.min(xe.y,p+r[Q.pelvis].y-r[Q.legL].y)}xe.y=xt(xe.y,.15*e.k*o.wide+.02,h),xe.x-=h*.3*e.k,c(Q.pelvis,xe,Us);let f=s[at.breath];Xn(ti,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),n[Q.spine].quaternion.copy(Us).multiply(ti),n[Q.spine].position.copy(l(Q.spine,Q.pelvis)),Xn(ti,s[at.sp]*.55-f*.011,s[at.sy]*.6,s[at.sr]*.5),n[Q.chest].quaternion.copy(n[Q.spine].quaternion).multiply(ti),n[Q.chest].position.copy(l(Q.chest,Q.spine)),n[Q.chest].scale.set(1+f*.006,1,1+f*.012);let d=s[at.py]+s[at.sy],[g,y]=[s[at.np],s[at.ny]];this.eye.w>.001&&(y=xt(y,de(this.eye.yaw-d,-1.25,1.25),this.eye.w),g=xt(g,de(this.eye.pitch,-.85,.8),this.eye.w)),Xn(ti,g,d+y,s[at.nr]+s[at.sr]*.3).premultiply(u),uc.copy(n[Q.chest].quaternion).slerp(ti,.5),c(Q.neck,l(Q.neck,Q.chest),uc),c(Q.head,l(Q.head,Q.neck),ti),Xn(this.yawQ??=new Ke,0,d,0).premultiply(u);for(let p of this.limbs){let{side:m}=p;if(p.isArm){let b=m>0?at.Lx:at.Rx;xe.set(s[b]*m,s[b+1],s[b+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let w=yt(-.4,.8,s[b+1]);l(p.a,Q.chest),je.y+=w*.035*e.k+f*.0022,je.addScaledVector(Bn.set(m,0,0).applyQuaternion(n[Q.chest].quaternion),-w*.022*e.k);let M=m>0?this.goalL:this.goalR;M&&M.w>.001&&xe.lerp(Bn.copy(M.at).sub(je),M.w),Bn.set(-m*.42-m*s[b+3],.3+1.4*de(s[b+1]),.9).applyQuaternion(this.yawQ),this.bend(p,je,xe,Bn),ti.copy(n[p.b].quaternion),n[p.c].quaternion.copy(ti).multiply(Xn(uc,-s[b+5],-m*s[b+4],0))}else{let b=m>0?at.fLx:at.fRx;this.ankle(p,xe),Xn(ti,s[b+3],s[b+4]*m,0),l(p.a,Q.pelvis),h>0&&(qr.set(r[p.c].x+.01*m,-a*(m<0?.56:.66),a*(.14+s[b+2])).applyQuaternion(u).add(je),m<0&&(qr.y=Math.max(qr.y,.05)),xe.lerp(qr,h),ti.slerp(Xn(uc,.5,0,0).premultiply(u),h)),xe.sub(je),Bn.set(m*(.12+s[b+4]*.6),.25,1).applyQuaternion(Xn(uc,0,s[at.py]*.5,0)).normalize(),h>0&&Bn.lerp(qr.set(0,.3,1).applyQuaternion(u),h),this.bend(p,je,xe,Bn),n[p.c].quaternion.copy(ti)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:o}=this,a=t>0?at.fLx:at.fRx,c=s[a+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:f}=o[e],[d,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[a]*r.hip*t,s[a+1]*r.hip+u*g+l*d,s[a+2]*r.hip+f+l-l*g+u*d)}bend(t,e,n,s){let{bones:r}=this,{u:o,l:a}=t,c=de(n.length(),Math.abs(o-a)+.02,(o+a)*.9985),l=qr.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(o*o-a*a+c*c)/(2*c),f=Math.sqrt(Math.max(0,o*o-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let d=r[t.b].position.copy(e).addScaledVector(l,u).addScaledVector(h,f),g=r[t.c].position.copy(e).addScaledVector(l,c),y=new G().subVectors(d,e),p=new G().subVectors(g,d);Ns(r[t.a].quaternion,y,h).multiply(t.uq),Ns(r[t.b].quaternion,p,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:o}=this,a=(I,D)=>(je.copy(e[D].position).sub(e[I].position).applyQuaternion(Us.copy(this.tipQ).invert()),Math.atan2(je.z,-je.y)),[c,l,h,u]=[a(Q.legL,Q.shinL),a(Q.legR,Q.shinR),a(Q.shinL,Q.footL),a(Q.shinR,Q.footR)],f=(I,D,O=130,z=15)=>{let C=`v${I}`;if(!(t>0)||t>.2){n[I]=D,n[C]=0;return}let N=Math.ceil(t/.012);for(let B=0;B<N;B++)n[C]+=((D-n[I])*O-n[C]*z)*(t/N),n[I]+=n[C]*(t/N)},d=Math.max(c,l),g=yt(.8,1.3,d);f("f",Math.max(0,d)*xt(.9,.98,g)),f("f2",xt(de(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let y=Math.min(c,l);f("b",xt(Math.min(0,y)*.85,.2,g)),f("b2",xt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let p=.012*oe(this.time,1.7,this.luck),m=(I,D,O,z=0)=>{let C=I===Q.skirtF2||I===Q.skirtB2?je.copy(s[I]).sub(s[D]).applyQuaternion(e[D].quaternion).add(e[D].position):je.copy(s[I]).sub(s[Q.pelvis]).applyQuaternion(e[Q.pelvis].quaternion).add(e[Q.pelvis].position);e[I].position.copy(C),Xn(e[I].quaternion,-O,this.now[at.py]*.7,z).premultiply(this.tipQ)};m(Q.skirtF,Q.pelvis,n.f+p),m(Q.skirtB,Q.pelvis,n.b-p);let b=(c+l)/2;m(Q.skirtL,Q.pelvis,xt(c*.42+b*.1,d*.9,g),this.now[at.pr]*.5+g*.05),m(Q.skirtR,Q.pelvis,xt(l*.42+b*.1,d*.9,g),this.now[at.pr]*.5-g*.05),m(Q.skirtF2,Q.skirtF,n.f2+p*2),m(Q.skirtB2,Q.skirtB,n.b2-p*2);let w=this.group.matrixWorld,M=Gw.copy(w).invert(),T=(I,D,O,z,C)=>{let N=xe.copy(D).applyMatrix4(w),B=this.swing[I];(!B||!(t>0)||t>.2||B.at.distanceTo(N)>O*4+.5)&&(B=this.swing[I]={at:N.clone().setY(N.y-O),v:new G});let $=Math.max(1,Math.ceil(t/.01)),W=t/$;for(let k=0;k<$&&W>0;k++)B.v.y-=9.8*W,B.v.x+=C*oe(this.time,1.3,this.luck)*W,B.v.z+=C*oe(this.time,.9,this.luck+1)*W,B.v.multiplyScalar(Math.exp(-z*W)),Bn.copy(B.at).addScaledVector(B.v,W).sub(N).setLength(O).add(N),B.v.subVectors(Bn,B.at).divideScalar(W),B.at.copy(Bn);return qr.copy(B.at).applyMatrix4(M).sub(D)},E=(I,D)=>{let O=I>0?Q.handL:Q.handR;return D.set(-I*.014,-.075*r.k,.018).applyQuaternion(e[O].quaternion).add(e[O].position)};this.palm=E;let v=E(-o.lampHand,e[Q.lamp].position),S=T("lamp",v,.34,3.4,.1);if(Xn(Us,0,this.now[at.py]+this.now[at.sy],0),Bn.set(0,0,1).applyQuaternion(Us),Ns(e[Q.lamp].quaternion,S,Bn),o.scarf){let I=e[Q.tail];I.position.copy(je.copy(s[Q.tail]).sub(s[Q.chest]).applyQuaternion(e[Q.chest].quaternion).add(e[Q.chest].position));let D=new G(0,0,1).applyQuaternion(e[Q.chest].quaternion),O=(W,k)=>{let V=W.dot(D);return V<k&&W.addScaledVector(D,k-V),W},z=s[Q.tail].distanceTo(s[Q.tail2]),C=O(T("tail",I.position,z,3,.7).clone(),.03*r.k+o.belly*.03),N=s[Q.tail2].clone().sub(s[Q.tail]);Ns(I.quaternion,C,D).multiply(Ns(ti,N,wx).invert());let B=e[Q.tail2];B.position.copy(je.copy(N).applyQuaternion(I.quaternion).add(I.position));let $=O(T("tail2",B.position,z,3,1.2).clone(),-.01);Ns(B.quaternion,$,D).multiply(Ns(ti,N.setX(0).setZ(0),wx).invert())}if(o.cup||o.stick){let I=e[Q.tool];E(-1,I.position);let D=[...this.layers,...this.above].reduce((O,z)=>["write","carry","sleep"].includes(z.name)?Math.max(O,dr(z.w)*z.k):O,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-yt(.2,.6,D))),o.cup)I.position.add(je.set(.03,.03,.02).applyQuaternion(this.yawQ)),Xn(I.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let O=r.hip*.93,z=this.layers.find(B=>B.name==="walk")?.w??0,C=Math.sin(Ye*(this.phase-.1))*.17*dr(z)+.05;Xn(I.quaternion,C,this.now[at.py]*.5,.05);let N=I.position.y-Math.cos(C)*O;(N<0||z<.5)&&(I.position.y-=N)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},Gw=new Kt,wx=new G(0,0,1);function Gf(i={}){if(i.who==="plumb")return Ww(i);let{detail:t=1,pointLight:e=!1}=i,n=Fw(i),{clay:s,J:r}=Bw(n,t),o=new Vf(n,r),{group:a,bones:c}=o;a.name=i.who??"somebody";let l=s.slots.length,h=new Fe,u=new Float32Array(l*3),f=new Float32Array(l*2),d=Ex.map(k=>new Vt(n.colors[k]));for(let k=0;k<l;k++){let V=d[s.slots[k]],J=s.shades[k];u.set([V.r*J,V.g*J,V.b*J],k*3),f.set([s.slots[k]===ft.glass?1:0,s.warms[k]],k*2)}h.setAttribute("position",new Zt(s.points,3)),h.setAttribute("normal",new Zt(s.normals,3)),h.setAttribute("color",new mn(u,3)),h.setAttribute("wear",new mn(f,2)),h.setAttribute("skinIndex",new pa(s.bones,4)),h.setAttribute("skinWeight",new Zt(s.weights,4));let g=s.index.findIndex(k=>k>=s.lampFrom);h.setIndex(s.index);let y=i.material??Tx(new si({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new va(h,y);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let m=c.map(k=>new Kt().makeTranslation(k.position.clone().negate()));m[Q.lamp].identity(),m[Q.tool].identity(),a.add(p),p.bind(new ya(c,m),new Kt);let b=new So(new wr({map:Ax(),color:Jo,blending:_i,depthWrite:!1,transparent:!0,opacity:0}));b.scale.setScalar(.62),b.visible=!1,c[Q.lamp].add(b),b.position.y=-.17;let w=e?new Io(Jo,0,9,1.7):void 0;w&&(y.userData.dress&&(y.userData.dress.lampSelf.value=.3),c[Q.lamp].add(w),w.position.y=-.17);let M={left:new Je,right:new Je,both:new Je};a.add(M.left,M.right,M.both);let T={},E=!1,v=0,S,I,D,O,z=new G(1/0),C=0,N=dc(n.seed)()*90,B=(k,V)=>k.head?k.head(V):k.userData?.person?k.userData.person.head(V):k.isObject3D?k.getWorldPosition(V):V.copy(k),$={get light(){return v},set light(k){v=k,k>0&&(E=!0)},get visible(){return E},set visible(k){E=k,k||(v=0)},color:y.userData.dress?.lampColor.value??Jo.clone(),pointLight:w,position:(k=new G)=>c[Q.lamp].localToWorld(k.set(0,-.17,0))},W={who:i.who,group:a,mesh:p,material:y,lantern:$,rig:o,height:n.height,colors:n.colors,speed:void 0,pose(k,V=1,{seconds:J=.55,seat:ct}={}){if(!Hf[k])throw new Error(`No pose is called ${k}`);ct!==void 0&&(o.seat=ct);let dt=o.layers.at(-1);return dt.name===k?dt.goal=V:(k==="walk"&&(o.phase=.86),o.layers.push({name:k,w:0,k:V,goal:V,seconds:J})),W},over(k,V=1,{seconds:J=.5}={}){for(let dt of o.above)dt.leaves=dt.name!==k;if(!k)return W;let ct=o.above.find(dt=>dt.name===k);return ct?Object.assign(ct,{goal:V,seconds:J}):o.above.push({name:k,w:0,k:V,goal:V,seconds:J}),W},lookAt(k){return I=k??void 0,W},reachFor(k){return D=k??void 0,W},go(k,V,J=1.1*Math.sqrt(r.hip/.86)){return O?.done(!1),new Promise(ct=>{O={x:k,z:V,speed:J,v:0,done:ct},W.pose("walk")})},hold(k,V="right"){let J=T[V];return J&&M[V].remove(J),T[V]=k??void 0,k&&M[V].add(k),J},hand(k,V=new G){return a.localToWorld(o.palm(k==="left"?1:-1,V))},head(k=new G){return c[Q.head].localToWorld(k.set(0,r.skull*.75,0))},update(k){if(O){let[et,ht]=[O.x-a.position.x,O.z-a.position.z],vt=Math.hypot(et,ht);O.v+=de(Math.min(O.speed,.25+vt*1.6)-O.v,-k*2.4,k*2.4);let At=Math.min(vt,O.v*k);if(vt>.02){let It=(Math.atan2(et,ht)-a.rotation.y+Math.PI*3)%Ye-Math.PI;a.rotation.y+=It*(1-Math.exp(-k*6)),a.position.x+=et/vt*At,a.position.z+=ht/vt*At}else{let{done:_t}=O;O=void 0,W.pose("stand",1,{seconds:.45}),_t(!0)}}a.updateMatrixWorld();let V=je.setFromMatrixPosition(a.matrixWorld);if(k>0&&z.x!==1/0){let et=Math.hypot(V.x-z.x,V.z-z.z)/k/a.scale.x;C=et<12?xt(C,et,1-Math.exp(-k*9)):C}z.copy(V),o.pace=W.speed??(C>.04?C:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((E?1:0)-o.lampK)*(1-Math.exp(-k*7));for(let[et,ht]of[["holdL",T.left||T.both],["holdR",T.right||T.both],["holdBoth",T.both]])o[et]+=((ht?1:0)-o[et])*(1-Math.exp(-k*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-k*5)),I){B(I,xe),a.worldToLocal(xe).sub(c[Q.head].position),xe.y-=r.skull;let et=1-Math.exp(-k*7);o.eye.yaw+=(Math.atan2(xe.x,xe.z)-o.eye.yaw)*et,o.eye.pitch+=(-Math.atan2(xe.y,Math.hypot(xe.x,xe.z))-o.eye.pitch)*et}let J=[...o.layers,...o.above].find(et=>["reach","lift","wave"].includes(et.name)&&!et.leaves),ct=!J||J.name==="reach"?o.giving:J.name==="lift"?o.raises:o.waves;for(let[et,ht]of[["goalL",1],["goalR",-1]]){let vt=o[et]??={at:new G,w:0};vt.w+=((D&&J&&ht===ct?J.w*J.k:0)-vt.w)*(1-Math.exp(-k*9)),D&&ht===ct&&(B(D,xe),a.worldToLocal(xe),xe.y+=.05,vt.w<.05?vt.at.copy(xe):vt.at.lerp(xe,1-Math.exp(-k*12)))}o.update(k),M.left.position.copy(o.palm(1,je)),M.right.position.copy(o.palm(-1,je)),M.both.position.copy(M.left.position).add(M.right.position).multiplyScalar(.5),Xn(Us,0,o.now[at.py]+o.now[at.sy],0);for(let et of Object.values(M))et.quaternion.copy(Us);S!==E&&(S=E,h.setDrawRange(0,E?1/0:g));let dt=o.time*1+N,Dt=v*(1+.035*Math.sin(dt*11.3)*Math.sin(dt*7.1)+.03*Math.sin(dt*3.7));y.userData.dress&&(y.userData.dress.lampLight.value=Dt,c[Q.lamp].updateWorldMatrix(!1,!1),$.position(y.userData.dress.lampAt.value)),b.visible=Dt>.004,b.material.opacity=Math.min(1,Dt)*.6,w&&(w.intensity=Dt*1.5)},dispose(){h.dispose(),i.material||y.dispose(),b.material.dispose(),a.removeFromParent()}};return a.userData.person=W,W.update(0),W}function Ww({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new Je;n.name="plumb";let s=new Je;n.add(s);let r=i/.34,o=(N,B,$)=>{let W=Hi(N);return new wa(Array.from({length:$+1},(k,V)=>{let[J,ct]=W(V/$);return new Ct(Math.max(0,ct)*r,J*r)}),B)},a=new si({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};a.onBeforeCompile=N=>{N.uniforms.uFire=c,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=Tx(new si({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new jt(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new jt(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new jt(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new jt(new Er(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let N of s.children)N.castShadow=!0;let u=new So(new wr({map:Ax(),color:Jo,blending:_i,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let f=new jt(new Sr(.0011*r,.0017*r,.34*r,5,8,!0),new To({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:_i,vertexColors:!0})),d=f.geometry.attributes.position;f.geometry.setAttribute("color",new Zt(Array.from({length:d.count},(N,B)=>{let $=de(.5-d.getY(B)/(.34*r))**1.6;return[$,$,$]}).flat(),3)),f.position.y=.318*r,s.add(f);let g=e?new Io(Jo,2,8,1.7):void 0;g&&s.add(g);let y=1,[p,m]=["stand",1],b,w,M=t*3.7,T,E=new G(1/0),[v,S,I,D]=Rx(4),O=new Je;s.add(O);let z=1.25,C={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return y},set light(N){y=N},visible:!0,pointLight:g,position:(N=new G)=>s.getWorldPosition(N)},speed:void 0,pose(N,B=1){return p=N,m=B,C},over(N,B=1){return N&&C.pose(N,B),C},lookAt(N){return b=N??void 0,C},reachFor(N){return w=N??void 0,C},go(N,B,$=1.2){return new Promise(W=>{T={x:N,z:B,v:$,done:W}})},hold(N){let B=O.children[0];return O.clear(),N&&O.add(N),B},hand:(N,B=new G)=>s.localToWorld(B.set(0,-.2*r,0)),head:(N=new G)=>s.getWorldPosition(N),update(N){M+=N;let B=M;if(T){let[ct,dt]=[T.x-n.position.x,T.z-n.position.z],Dt=Math.hypot(ct,dt),et=Math.min(Dt,Math.min(T.v,Dt*2+.05)*N);if(Dt>.01)n.position.x+=ct/Dt*et,n.position.z+=dt/Dt*et;else{let{done:ht}=T;T=void 0,ht(!0)}}n.updateMatrixWorld(),je.setFromMatrixPosition(n.matrixWorld),N>0&&E.x!==1/0&&v.lerp(xe.subVectors(je,E).divideScalar(N).clampLength(0,6),1-Math.exp(-N*6)),E.copy(je),I.set(.05*oe(B,.7),z+.05*oe(B,1.3)+.02*oe(B,2.9),.05*oe(B,.9,1));let[$,W,k]=[.05*oe(B,1.1),.05*oe(B,.8,2),1];(p==="sleep"||p==="sit")&&(I.y=xt(z,p==="sleep"?.3:.75,m)+.02*oe(B,.8),k=p==="sleep"?.35+.08*oe(B,.9):1),p==="bow"&&($=.75*m),p==="wave"&&(W=.45*m*oe(B,7)),p==="look"&&($=-.35*m),p==="lift"&&(I.y+=.5*m),p==="reach"&&(I.z+=.35*m),p==="sing"&&(I.y+=.08*oe(B,1.57),k=1+.25*oe(B,1.57)),p==="write"&&(I.x+=m*(.16*oe(B,.8)+.02*oe(B,9)),I.z+=.2+.03*oe(B,7.3),I.y-=.12,W=.12*oe(B,9)),w&&I.lerp(n.worldToLocal(Sx(w,D)).setY(D.y+.2*r),m),b&&(n.worldToLocal(Sx(b,D)).sub(I).normalize(),$+=.22*D.z,W-=.22*D.x),xe.copy(v).applyQuaternion(n.getWorldQuaternion(Us).invert()),$+=de(xe.z*.2,-.6,.6),W-=de(xe.x*.2,-.6,.6);let V=N>0?1-Math.exp(-N*5):1;s.position.lerp(I,V),S.x+=($-S.x)*(N>0?1-Math.exp(-N*7):1),S.z+=(W-S.z)*(N>0?1-Math.exp(-N*7):1),s.rotation.set(S.x,B*.25,S.z);let J=y*k*(1+.03*oe(B,9));c.value=J,u.material.opacity=de(J)*.55,f.material.opacity=.7*de(J),g&&(g.intensity=2.2*J)},dispose(){s.traverse(N=>{N.geometry?.dispose(),N.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=C,C.update(0),C}var Sx=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var zf=4;var hA=`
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
vec3 lampNow() { return (boneNow(${Q.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var fc=matchMedia("(pointer: coarse)").matches,pc=new Ci,Zf=22,pi=new sn(Zf,1,.5,200),te=Gf({who:"nora",detail:fc?1:1.4,pointLight:!0}),Ht=Gf({who:"elif",detail:fc?1:1.4,pointLight:!0}),_n={nora:{off:0,turn:1.05,x:0},elif:{off:6,turn:-1.05,x:0}},Tn={close:0,warm:0,dim:0,shown:1,front:1},Cx=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function iu(i,t,e){let[n,s,r]=[Math.floor(i),Math.floor(t),Math.floor(e)],[o,a,c]=[i-n,t-s,e-r].map(h=>h*h*(3-2*h)),l=(h,u)=>fe(Cx(n,s+h,r+u),Cx(n+1,s+h,r+u),o);return fe(fe(l(0,0),l(1,0),a),fe(l(0,1),l(1,1),a),c)-.5}var su=(i,t,e)=>iu(i,t,e)+iu(i*2.1,t*2.1,e*2.1)*.5+iu(i*4.3,t*4.3,e*4.3)*.25,Yf=17,Px=(i,t,e)=>su(i*.8,e*5,t*.8)*.16*gn((Math.abs(t)-.35)/.8)-.35*(1-gn(i/.5))**2;function qw(i){let t=new qs(Yf,13,6,fc?90:150,fc?60:100,26),e=t.attributes.position;for(let n=0;n<e.count;n++){let[s,r,o]=[e.getX(n)+Yf/2,e.getY(n)-6.5,e.getZ(n)-1.6],a=-r,c=gn(a/.5),l=a*1.15+su(o*.3,s*.22,i)*1.7,h=gn((l-Math.floor(l))/.4)-.5,u=(su(s*.45+i*9,r*.5,o*.45)*.75+su(s*1.7,r*1.5,o*1.7+i)*.22+h*.24)*c,f=1-gn(s/5);s+=(.05*a**1.25+u)*f,o>.6&&(o+=u*.8-.06*a),r+=Px(s,o,i)*(1-c),e.setXYZ(n,s*i,r,o)}if(i<0)for(let n=0;n<t.index.count;n+=3){let[s,r]=[t.index.getX(n),t.index.getX(n+1)];t.index.setX(n,r),t.index.setX(n+1,s)}return t.computeVertexNormals(),t}var ru=new Fe;ru.setAttribute("position",new Zt([-.5,0,0,.5,0,0,-.3,.6,.06,.3,.6,.06,0,1,.24],3));ru.setAttribute("normal",new Zt(Array.from({length:5},()=>[0,.8,.5]).flat(),3));ru.setIndex([0,1,2,2,1,3,2,3,4]);var Xw=new si({color:3423264,roughness:.8,side:Pe}),Ix=[-1,1].map(i=>{let t=new Je;t.add(new jt(qw(i),Yd));let e=fc?900:2200,n=new Gs(ru,Xw,e),s=new Qe,r=41+i,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<e;a++){let c=.15+o()**1.4*(Yf-1),l=o()<.7?-.55-o()*2.6:.5+o()*.8,h=gn(iu(c*1.3,l*1.3,i)*2+.55);s.position.set(c*i,Px(c,l,i)-.02,l),s.rotation.set(0,o()*6.28,0);let u=(.05+o()**2*.24)*(.25+h);s.scale.set(.012+o()*.012,u,u),s.updateMatrix(),n.setMatrixAt(a,s.matrix)}return n.frustumCulled=!1,t.add(n),pc.add(t),t}),$f=new $s(new Vt(1,.6,.26),0);$f.position.set(0,1.1,-6);var Jf=new $s(new Vt(1,.86,.72),1);Jf.position.set(.5,3.4,7);var Yw=new Ar(new Vt(.42,.5,.8),new Vt(.2,.13,.1),.6);pc.add($f,Jf,Yw,te.group,Ht.group);var Wf=new si({color:16758344,emissive:16747038,emissiveIntensity:.34,metalness:.3,roughness:.34}),Zw=new Sr(.11,.11,.03,36).rotateX(Math.PI/2),Lx=new Er(.098,.014,8,36),mc=Array.from({length:8},(i,t)=>{let e=new Je;return e.add(new jt(Zw,Wf),new jt(Lx,Wf).translateZ(.014),new jt(Lx,Wf).translateZ(-.014)),e.rotation.y=t,e.visible=!1,pc.add(e),e}),Zn=(()=>{let i=Object.assign(document.createElement("canvas"),{width:512,height:660}),t=i.getContext("2d");t.fillStyle="#f3ead4",t.fillRect(0,0,512,660),Object.assign(t,{strokeStyle:"#33405e",lineWidth:5,lineCap:"round",lineJoin:"round"});let e=23,n=()=>(e=e*16807%2147483647)/2147483647;t.beginPath();for(let o=0;o<=40;o++)t.lineTo(60+o*9.8,190-Math.sin(o/40*Math.PI)*96);t.moveTo(50,92),t.lineTo(462,92);for(let o=1;o<8;o++)t.moveTo(60+o*49,92),t.lineTo(60+o*49,190-Math.sin(o/8*Math.PI)*96);t.stroke(),t.lineWidth=4;for(let o=0;o<8;o++){let a=58,c=262+o*42;for(t.beginPath();a<250+n()*190;){let[l,h]=[n(),n()];t.moveTo(a,c-18*l),t.bezierCurveTo(a+14,c-26,a+12*h,c+4,a+14,c-12*h),t.lineTo(a+6,c),a+=21+(n()<.2?18:0)}t.stroke()}Object.assign(t,{strokeStyle:"#c04a2c",lineWidth:11}),t.beginPath(),t.moveTo(372,592),t.lineTo(400,622),t.lineTo(462,548),t.stroke();let s=new ys(i);s.anisotropy=8,s.colorSpace=Hn;let r=new jt(new ii(.58,.75),new si({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.32,roughness:.9,side:Pe}));return r.visible=!1,pc.add(r),r})(),Fs={W:1280,H:800};function $w(){let{W:i,H:t}=Fs,e=i<t*.95,n=t<520;return{wide:e?{tall:10.6,ground:.675,side:.2,edge:.62}:n?{tall:5.4,ground:.64,side:.115,edge:.8}:{tall:6,ground:.655,side:.125,edge:.95},near:e?{tall:7,ground:.66,on:.5}:n?{tall:4.2,ground:.66,on:.72}:{tall:4.3,ground:.67,on:.72}}}function Kf(i,t){let{wide:e,near:n}=$w(),s=Fs.W/Fs.H,o=e.tall/2*s*(1-2*e.side);if(Ix[0].position.set(-o+e.edge,0,0),Ix[1].position.set(o-e.edge,0,0),!t)return;for(let[u,f,d]of[[te,_n.nora,-1],[Ht,_n.elif,1]])f.x=d*(o+f.off),u.group.position.set(f.x,0,0),u.group.rotation.y=f.turn,u.update(i);let a=Tn.close,c=fe(e.tall,n.tall,a),l=fe(0,_n.elif.x-(n.on-.5)*n.tall*s,a),h=(fe(e.ground,n.ground,a)-.5)*c;pi.position.set(l,h,c/2/Math.tan(Zf*Math.PI/360)),pi.rotation.set(0,0,0),pi.aspect=s,pi.updateProjectionMatrix(),pi.updateMatrixWorld(),$f.intensity=Tn.warm*4.2,Jf.intensity=Tn.front*1.15;for(let u of mc)u.rotation.y+=i*2.6}var qf=new G;function mi(i){return qf.copy(i).project(pi),{x:(qf.x*.5+.5)*Fs.W,y:(.5-qf.y*.5)*Fs.H,metre:pi.projectionMatrix.elements[5]*Fs.H/2/(pi.position.z-i.z)}}function cs(i,t,e=0){let n=Math.tan(Zf*Math.PI/360)*(pi.position.z-e);return new G(pi.position.x+(i/Fs.W*2-1)*n*pi.aspect,pi.position.y+(1-t/Fs.H*2)*n,e)}var jf=nr({depthBuffer:!0,samples:4}),Xf=is(`uniform sampler2D picture; uniform float dim, shown;
void main(){ vec4 c = texture2D(picture, at) * shown; gl_FragColor = vec4(c.rgb, 1. - (1. - clamp(c.a, 0., 1.)) * (1. - dim)); }`,{picture:{value:jf.texture},dim:{value:0},shown:{value:1}},{transparent:!0,blending:Tl,blendSrc:Al,blendDst:Ia});function Dx(){Tn.shown<.004&&Tn.dim<.004||(Te.setRenderTarget(jf),Te.setClearColor(0,0),Te.clear(),Tn.shown>.004&&Te.render(pc,pi),Te.setClearColor(0,1),Xf.uniforms.dim.value=un(Tn.dim),Xf.uniforms.shown.value=Tn.shown,ns(Xf,ws))}function Nx(i,t,{W:e,H:n}){Fs={W:e,H:n},jf.setSize(i,t)}var Qf={en:{idea:11.18,sites:8.95,pull:10.76,stepOne:5.73,stepTwo:5.83,stepThree:6.23,name:11.04,honest:9.9,take:5.34,next:4.69},de:{idea:9.13,sites:8.35,pull:8.88,stepOne:5.43,stepTwo:5.49,stepThree:5.67,name:10.4,honest:10.71,take:4.4,next:3.7}};var Ux={en:{title:"Give It Gravity",idea:"Nora has had an idea for eleven years: a footbridge over the gorge. It could just as well be a new shop sign, or a song. But she can\u2019t do it alone.",sites:"There are websites where you find people for work. Many of them take a cut of every job. And when you leave, your good reviews stay behind.",pull:"On Horizon, you publish what you want to do. Somebody who can help searches for it, finds it, and answers. A good idea pulls people in, like gravity.",stepOne:"Nora publishes what she needs. It is signed with her key, and everybody can find it.",stepTwo:"Elif, an engineer, makes an offer. When both agree, both sign the contract.",stepThree:"The work is done, and the money goes straight from Nora to Elif. Then each of them rates the other.",name:"Those ratings are signed as well. Nobody can secretly change them, and no company can lock them away. Your good name hangs on your own key, and you take it along.",honest:"No company in the middle takes a cut. But nobody settles a quarrel for you either. So begin with a small job, and look at what others say about somebody first.",take:"A market that belongs to nobody. And your good name goes where you go.",next:"And if Nora still has to learn something for it? Who teaches her?",cues:{orSign:"a new shop sign",orSong:"a song",alone:"But she",cut:"take a cut",leave:"when you leave",stay:"stay behind",helps:"Somebody who",searches:"searches",finds:"finds it",answers:"answers",pulls:"A good idea",signed:"It is signed",everybody:"everybody can",agree:"When both",both:"both sign the",money:"the money",rates:"Then each",secretly:"Nobody can secretly",lock:"no company",hangs:"Your good name",along:"you take it",quarrel:"But nobody",small:"So begin",look:"look at what",goes:"your good name"},s1:"Say what you need",s2:"Both sign",s3:"Pay directly, rate each other",notes:{title:"FOOTBRIDGE",span:"MEASURED FOUR TIMES",wood:"LARCH",walk:"1 MINUTE INSTEAD OF 40"},nora:"Nora, a carpenter",elif:"Elif, an engineer",gorge:"the gorge",aSign:"a shop sign",aSong:"a song",nobody:"nobody to help her",site:{name:"A website for jobs",people:[["Tom\xE1s","baker"],["Elif","engineer"],["Amara","singer"]]},theCut:"the website\u2019s cut",stays:"Elif\u2019s good reviews stay here",herIdea:"Nora\u2019s idea",find:{name:"Search on Horizon",word:"bridge",title:"A footbridge over the gorge",by:"Nora\u2019s idea"},sayHelp:"I can work out what it carries.",guests:{sums:"an engineer",larch:"somebody with larch wood",climb:"somebody who can climb",rope:"a rope maker"},herJob:"Nora needs somebody to do the sums",signedNora:"signed by Nora",signedElif:"signed by Elif",sums:"the finished sums",money:["84,000 sats","less than a thousandth of a bitcoin"],noraRates:"Nora rates Elif",elifRates:"Elif rates Nora",about:"Nora about Elif",positive:"Positive",negative:"Negative",why:"She asked how heavy it is, and eleven years of drawing became a bridge.",unfit:"The signature no longer fits.",copies:"kept in many places",elifKey:"Elif\u2019s key",empty:"no company here",judge:"no judge here",sayNora:"That\u2019s not what we agreed on.",sayElif:"I think it is.",whole:"the whole bridge: later",small:"the small job first: only the sums",rated:["What others say about Elif","Positive"],carried:"Elif\u2019s good name",truth:["Horizon works in these steps: an idea, a job, an offer, a contract both sign, the payment, a rating. The pictures are cut out of the app and put together larger, the search is drawn after it, and the people are made up. The \u20BF84,000 in them are 84,000 satoshis, less than a thousandth of a bitcoin.","The signatures were calculated on your device as on Nostr, with keys made just for this film. When a word was changed, the check really failed. Nothing was sent and nobody was paid.","The arch of light over the hole is the disk behind it. Gravity bends its light over the top towards you, and every pixel was followed through that bent space while you watched. In nature, the side that turns towards you would be brighter still. That an idea pulls people in is only an image.","People trade when each wants what the other has more than what they give. Carl Menger wrote that down in 1871.","One honest limit: there is no judge in Horizon yet. A signed contract shows what was agreed. It does not force anybody to keep it, and a good past guarantees nothing."]},de:{title:"Gib ihr Gewicht",idea:"Nora hat seit elf Jahren eine Idee: einen Steg \xFCber die Schlucht. Es k\xF6nnte genauso gut ein neues Ladenschild sein oder ein Lied. Aber allein schafft sie es nicht.",sites:"Es gibt Webseiten, auf denen man Leute f\xFCr Auftr\xE4ge findet. Viele behalten von jedem Auftrag einen Teil ein. Und wenn du gehst, bleiben deine guten Bewertungen dort.",pull:"Auf Horizon ver\xF6ffentlichst du, was du vorhast. Jemand, der helfen kann, sucht danach, findet es und antwortet. Eine gute Idee zieht Leute an, wie die Schwerkraft.",stepOne:"Nora ver\xF6ffentlicht, was sie braucht. Sie unterschreibt es mit ihrem Schl\xFCssel, und jeder kann es finden.",stepTwo:"Elif ist Ingenieurin und macht ein Angebot. Sind sich beide einig, unterschreiben beide den Vertrag.",stepThree:"Die Arbeit ist fertig, und das Geld geht direkt von Nora an Elif. Danach bewerten sich die beiden gegenseitig.",name:"Auch diese Bewertungen sind unterschrieben. Niemand kann sie heimlich \xE4ndern, und keine Firma kann sie wegsperren. Dein guter Name h\xE4ngt an deinem eigenen Schl\xFCssel, und du nimmst ihn mit.",honest:"Dazwischen sitzt keine Firma, die etwas einbeh\xE4lt. Aber wenn ihr euch streitet, schlichtet auch niemand f\xFCr euch. Fang also mit einem kleinen Auftrag an, und schau vorher, was andere \xFCber jemanden sagen.",take:"Ein Markt, der niemandem geh\xF6rt. Und dein guter Name geht mit, wohin du gehst.",next:"Und wenn Nora daf\xFCr noch etwas lernen muss? Wer bringt es ihr bei?",cues:{orSign:"ein neues Ladenschild",orSong:"ein Lied",alone:"Aber allein",cut:"einen Teil",leave:"wenn du gehst",stay:"bleiben deine",helps:"Jemand, der",searches:"sucht danach",finds:"findet es",answers:"antwortet",pulls:"Eine gute Idee",signed:"Sie unterschreibt",everybody:"jeder kann",agree:"Sind sich",both:"unterschreiben beide",money:"das Geld",rates:"Danach",secretly:"Niemand kann",lock:"keine Firma",hangs:"Dein guter Name",along:"du nimmst",quarrel:"Aber wenn",small:"Fang also",look:"schau vorher",goes:"dein guter Name"},s1:"Sag, was du brauchst",s2:"Beide unterschreiben",s3:"Direkt zahlen, einander bewerten",notes:{title:"STEG",span:"VIERMAL GEMESSEN",wood:"L\xC4RCHE",walk:"1 MINUTE STATT 40"},nora:"Nora, Zimmerin",elif:"Elif, Ingenieurin",gorge:"die Schlucht",aSign:"ein Ladenschild",aSong:"ein Lied",nobody:"niemand, der ihr hilft",site:{name:"Eine Webseite f\xFCr Auftr\xE4ge",people:[["Tom\xE1s","B\xE4cker"],["Elif","Ingenieurin"],["Amara","S\xE4ngerin"]]},theCut:"der Teil f\xFCr die Webseite",stays:"Elifs gute Bewertungen bleiben hier",herIdea:"Noras Idee",find:{name:"Suche auf Horizon",word:"Steg",title:"Ein Steg \xFCber die Schlucht",by:"Noras Idee"},sayHelp:"Ich kann ausrechnen, was er tr\xE4gt.",guests:{sums:"eine Ingenieurin",larch:"jemand mit L\xE4rchenholz",climb:"jemand, der klettern kann",rope:"eine Seilmacherin"},herJob:"Nora braucht jemanden, der rechnet",signedNora:"unterschrieben von Nora",signedElif:"unterschrieben von Elif",sums:"die fertige Berechnung",money:["84.000 Sats","weniger als ein Tausendstel Bitcoin"],noraRates:"Nora bewertet Elif",elifRates:"Elif bewertet Nora",about:"Nora \xFCber Elif",positive:"Positiv",negative:"Negativ",why:"Sie hat gefragt, wie schwer er wird, und aus elf Jahren Zeichnen wurde ein Steg.",unfit:"Die Unterschrift passt nicht mehr.",copies:"an vielen Orten aufbewahrt",elifKey:"Elifs Schl\xFCssel",empty:"hier ist keine Firma",judge:"hier schlichtet niemand",sayNora:"So war das nicht ausgemacht.",sayElif:"Ich finde, doch.",whole:"der ganze Steg: sp\xE4ter",small:"zuerst der kleine Auftrag: nur rechnen",rated:["Was andere \xFCber Elif sagen","Positiv"],carried:"Elifs guter Name",truth:["Horizon geht in diesen Schritten: eine Idee, ein Auftrag, ein Angebot, ein Vertrag, den beide unterschreiben, die Bezahlung, eine Bewertung. Die Bilder sind Ausschnitte aus der App, gr\xF6\xDFer zusammengesetzt, die Suche ist ihr nachgezeichnet, und die Leute sind erfunden. Die \u20BF84,000 darauf sind 84.000 Satoshi, weniger als ein Tausendstel Bitcoin.","Die Unterschriften hat dein Ger\xE4t gerechnet wie bei Nostr, mit Schl\xFCsseln nur f\xFCr diesen Film. Als ein Wort ge\xE4ndert wurde, ist die Pr\xFCfung wirklich gescheitert. Verschickt wurde nichts, und bezahlt wurde niemand.","Der Lichtbogen \xFCber dem Loch ist die Scheibe dahinter. Die Schwerkraft biegt ihr Licht oben her\xFCber, bis zu dir, und jeder Bildpunkt wurde durch diesen gekr\xFCmmten Raum verfolgt, w\xE4hrend du zugesehen hast. In der Natur w\xE4re die Seite, die sich auf dich zudreht, noch heller. Dass eine Idee Leute anzieht, ist nur ein Bild.","Getauscht wird, wenn jeder das des anderen lieber hat als das, was er hergibt. Das hat Carl Menger 1871 aufgeschrieben.","Und ehrlich: Einen Schiedsrichter gibt es in Horizon noch nicht. Ein unterschriebener Vertrag zeigt, was ausgemacht war. Er zwingt niemanden, sich daran zu halten, und eine gute Vergangenheit garantiert nichts."]}};var Ne=(i=0,t=0,e=0)=>new G(i,t,e),hu=Ne(),au=matchMedia("(pointer: coarse)").matches,Kw=ox(au?3e3:5600);Df.add(fi,...ac,Kw,px);var $n="idea",gc=0,Vi={heavy:0,slow:1,x:0,y:0},ou=new Map;function qt(i,t,e,n=li){let s={};for(let r of Object.keys(t))s[r]=i[r],ou.has(i)||ou.set(i,{}),ou.get(i)[r]=t;return tt.during(e,r=>{for(let[o,a]of Object.entries(t))ou.get(i)?.[o]===t&&(i[o]=fe(s[o],a,n(r)))})}var fn={x:0,y:1.2,z:32,tx:0,ty:0,tz:0,fov:34},ls={fall:0,face:0,turn:0,scale:1},Fx=()=>$n!=="bridge",tt=Im({step(i,t){tn.time.value=Fn.time.value=on.time.value=t,Xg(i),Fx()?jw(i,t):(te.update(i),Ht.update(i),Ht.lantern.position(Es.lampAt.value),Es.lamp.value=Ht.lantern.light*.5,vS()),rS(),sS(),Mf(tt)},draw(i){if(!tt.isBlind){if(Fx()){mx(),xx(Dx);return}ng(tt.time),Ch(),Ts.draw()}},resize({W:i,H:t,ratio:e}){Te.setPixelRatio(e),Te.setSize(i,t,!1);let[n,s]=[Math.round(i*e),Math.round(t*e)];Hm(n,s),vx(n,s,i/t),Nx(n,s,{W:i,H:t}),eg(n,s,i/t),Ts.screen.value.set(n,s);let r=n*s;En.steps.value=r>26e5&&au?64:au?74:104,En.fine.value=au?.135:.1,pe.shot&&up(pe.shot)}});function jw(i,t){Ds.slow=Va(Ds.slow,Vi.slow,i,1.2),gc+=i*Math.sqrt(Ds.strength)*Ds.slow,En.spun.value=Ls.spun.value=gc,lx(i,gc),pe.isStanding||(tn.heavy.value=Va(tn.heavy.value,Vi.heavy,i,2.2));for(let e of vc)e.move(gc);yn.x=Va(yn.x,Vi.x,i,1.4),yn.y=Va(yn.y,Vi.y-(tt.isTall?.095:tt.H<520?.05:.06),i,1.4),yn.round+=i*.006*(He?.3:1),Uf(t),tS(i,t),Kf(i,!0)}var se=km(tt,Rt,Ux,(i,t)=>{jg(t.notes),Hg(t.site),Vg(t.find)}),hs=Bm(tt,Rt,se,Qf),rp=["s1","s2","s3"];function Os(i,t){let e=tt.time;return{done:hs.tell(i,t),at(s,r=0){let o=se.of(i),a=o.indexOf(se.of("cues")[s]);if(a<0)throw new Error(`${i} does not say ${s}`);let c=e+.1+a/o.length*Qf[se.language][i]-r;return tt.until(()=>tt.time>=c)}}}var op=i=>i*(tt.isTall?1.62:1),[lu,tp]=[new Ke,new Ke],ep=Ne();function Ox(i,{x:t,y:e,high:n,wide:s,turn:r=0},o){let a=Math.tan(Ee.fov*Math.PI/360),c=Math.max(1/(2*a*n),1.414/(2*a*Ee.aspect*s));return ep.set(t*a*c*Ee.aspect,e*a*c,-c).applyMatrix4(Ee.matrixWorld),lu.setFromEuler(new Nn(-.12+Math.sin(o*.5+t)*.05,-.16+Math.sin(o*.37+e)*.09+r,-.045+Math.sin(o*.43+t)*.02)).premultiply(Ee.quaternion),i.position.copy(ep),i.quaternion.copy(lu),{t:a,far:c}}var Qw={wide:[{x:.03,y:.3,high:.48,wide:.5},{x:.76,y:.62,high:.2,wide:.2,turn:-.12},{x:.76,y:.1,high:.2,wide:.2,turn:-.12}],tall:[{x:0,y:.5,high:.3,wide:.82},{x:-.1,y:.09,high:.12,wide:.34},{x:.62,y:.02,high:.12,wide:.34}]},np=()=>Qw[tt.isTall?"tall":"wide"];function tS(i,t){let{t:e,far:n}=Ox(fi,np()[0],t);on.lampAt.value.set(-.62*e*n*Ee.aspect,-.05*e*n,-n*.72).applyMatrix4(Ee.matrixWorld);let s=ls.fall;tp.setFromEuler(new Nn(-1.15+Math.sin(t*.3)*.2,ls.turn,.2+Math.sin(t*.24)*.2,"YXZ")),ls.turn+=i*.12,fi.position.lerp(hu,s),ls.face&&(lu.setFromEuler(new Nn(-.05+Math.sin(t*.5)*.05,Math.sin(t*.37)*.14,Math.sin(t*.43)*.03)).premultiply(Ee.quaternion),tp.slerp(lu,ls.face)),fi.quaternion.slerp(tp,gn(s*1.15));let r=Math.sin(s*Math.PI);fi.position.addScaledVector(ep.set(Math.sin(s*9),0,Math.cos(s*7)),r*.9),fi.scale.setScalar(fe(1,tt.isTall?3.9:4.4,s)*ls.scale),on.curl.value=1+r*2.2,ac.forEach((o,a)=>{o.visible=o.uniforms.shown.value>.004,o.visible&&Ox(o,np()[a+1],t)})}var ap=vf(),kx=vf(),eS=i=>()=>{let{x:t,y:e,metre:n}=mi(Ne(i.x,0,0));return{x:t,y:e+n*(tt.isTall?.16:.12)}},cu=(i,t=.16)=>()=>mi(i.head(Ne()).add(Ne(0,t+.14,0))),ip={},Yr=i=>ip[i]??=Xe(tt,eS(_n[i]),()=>se.of(i),{className:"name",grow:[-.5,0]}),Zr=i=>(dn(ip[i]),delete ip[i]),Hx=(i,t)=>()=>({x:tt.W*i,y:tt.H*t});async function Vx(i=1.9){Object.assign(_n.elif,{off:tt.isTall?1.9:2.4,turn:-Math.PI/2}),Ht.lantern.light=1,Ht.pose("walk"),await qt(_n.elif,{off:0},i,t=>1-(1-t)**1.6),Ht.pose("stand"),qt(_n.elif,{turn:-1.05},.7),Ht.lookAt(te)}var fr=i=>i.hand("right",Ne()).add(Ne(0,.12,.25)),sp=(i,t,e,n)=>i.clone().multiplyScalar((1-n)**2).addScaledVector(t,n*n).addScaledVector(Ne((i.x+t.x)/2,Math.max(i.y,t.y)+e,.3),2*n*(1-n));async function cp({high:i,seconds:t=1.5,beat:e=.13,cut:n=-1,keptAt:s}={}){await Promise.all(mc.map(async(r,o)=>{await tt.wait(o*e);let[a,c]=[fr(te),o===n?s():fr(Ht)];r.visible=!0,r.scale.setScalar(1),Rt.note("glass",74+o%4*2,{loud:.06,pan:-.5}),await tt.during(t,l=>{let h=gn(l);o===n?r.position.lerpVectors(a,c,h).add(Ne(0,Math.sin(h*Math.PI)*.2,0)):r.position.copy(sp(a,c,i,h)),r.scale.setScalar(Math.min(1,l*7)*(o===n?fe(1,1.5,gn(l*3-2)):Math.min(1,(1-l)*9)))}),o!==n&&(r.visible=!1),Rt.note(o===n?"wood":"glass",o===n?45:81+o%3*2,{loud:o===n?.3:.08,pan:o===n?0:.5})}))}var lp=["idea","job","offer","contract","rated"],vc=lp.map((i,t)=>Object.assign(yx({file:`shots/${i}${innerHeight>innerWidth?"-phone":""}.webp`,ring:6.5,phase:-t*1.047+.4,high:.7+t%2*.45}),{key:i})),nS=i=>vc[lp.indexOf(i)];for(let i of vc)i.image=Object.assign(new Image,{src:i.file}),i.isLoaded=i.image.decode().catch(t=>console.warn(`${i.file}: ${t.message}`));var pe={isStanding:!1,shot:void 0,come:0,from:()=>({x:0,y:0}),find:0,findFrom:()=>({x:0,y:0}),good:0,copies:0,key:0};function hp(i){let{W:t,H:e,isTall:n}=tt,s=e<520,r=n?128:s?52:78,[o,a]=n?[t*.92,e*.315]:s?[t*.58,e*.5]:[t*.56,e*.525],c=i.shape??(n?1.35:1.84),l=Math.min(o,a*c);return{w:l,h:l/c,x:t/2,y:r+l/c/2,shape:c}}function up(i){let{w:t,h:e,x:n,y:s}=hp(i),r=pe.from(),o=pe.come;Object.assign(Oi.style,{width:`${t}px`,height:`${e}px`,opacity:un(o*3),transform:`translate(${fe(r.x,n,o)-t/2}px, ${fe(r.y,s,o)-e/2}px) scale(${fe(.08,1,o)})`});let a=i.key==="contract";kr.classList.toggle("inside",a),Object.assign(kr.style,{top:`${a?s-e*.08:s+e/2+(tt.isTall||tt.H<520?6:14)}px`})}async function xc(i,t,e=.9){let n=nS(i),s=t?mi(fr(t)):{x:tt.W/2,y:tt.H*.4};Object.assign(pe,{shot:n,come:0,from:()=>s}),await n.isLoaded,Gg(n.image,`Horizon: ${i}`),Rt.air({from:300,to:1400,seconds:.7,loud:.08,wet:.7}),Rt.note("organ",[62,64,66,69,74][lp.indexOf(i)],{loud:.14,long:1.4,wet:1}),await tt.during(He?.4:e,r=>(pe.come=He?1:Nr(r,.5),up(n),He&&(Oi.style.opacity=r)))}async function dp(i=.45){kr.replaceChildren(),pe.shot=void 0,await tt.during(i,t=>Oi.style.opacity=1-t)}async function iS(i=1.7){let t=pe.shot,{w:e,h:n,x:s,y:r,shape:o}=hp(t);t.uniforms.shape.value=o,t.uniforms.crop.value=1,t.uniforms.box.value.set(s/tt.W*2-1,1-r/tt.H*2,e/tt.W,n/tt.H),Object.assign(t.uniforms.near,{value:1}),Object.assign(t.uniforms.shown,{value:1}),t.uniforms.lit.value=1;let[a,c]=[-1.62,-1.3];return tt.during(6,l=>t.phase=-yn.round-fe(a,c,l)-gc/t.ring**1.5),kr.replaceChildren(),pe.shot=void 0,Oi.style.opacity=0,Rt.air({from:1300,to:260,seconds:1.1,loud:.08,wet:.7}),await qt(t.uniforms.near,{value:0},He?.5:i),t}function sS(){let i=pe.find;if(rs.style.visibility=i>.004?"visible":"hidden",i<=.004)return;let[t,e]=[rs.offsetWidth,rs.offsetHeight],n=pe.findFrom(),s=tt.H*(tt.isTall?.12:tt.H<520?.09:.13)+e/2;rs.style.opacity=un(i*2),rs.style.transform=`translate(${fe(n.x,tt.W*(tt.H<520?.43:.5),i)-t/2}px, ${fe(n.y,s,i)-e/2}px) scale(${fe(.08,1,i)})`}function rS(){if(Bi.style.visibility=pe.good>.004?"visible":"hidden",pe.good<=.004)return;let{x:i,y:t}=mi(Ht.head(Ne())),[e,n]=[Bi.offsetWidth,Bi.offsetHeight],s=tt.isTall?un(i-e/2,10,tt.W-e-10):i-e-tt.H*.12,r=tt.isTall?Math.max(54,t-n-34):Math.max(tt.H<520?10:40,t-n*.52);Bi.style.opacity=pe.good,Bi.style.transform=`translate(${s}px, ${r+(1-pe.good)*14}px) rotate(${(He?0:Math.sin(tt.time*1.3)*.7*pe.key).toFixed(3)}deg)`,Bi.style.setProperty("--copies",pe.copies.toFixed(3)),Bi.style.setProperty("--key",pe.key.toFixed(3))}async function oS(){$n="idea",Object.assign(yn,{far:op(21),high:1.02,round:.6,roll:0}),on.lamp.value=tt.isTall?.72:1,on.pale.value=.18,En.stars.value=.65,En.gas.value=0,te.lantern.light=1,Ht.lantern.light=0,hs.ready("idea","sites","pull"),await tt.wait(.05),await Fm(tt,{to:()=>({...mi(te.lantern.position(Ne())),size:34}),hold:.7,seconds:1.2}),Rt.mood("alone",{loud:.4,open:420}),te.lookAt(cs(tt.W*.5,tt.H*.3,-1)),Yr("nora");let i=Os("idea",{rest:.4});await tt.wait(.8);let t=Xe(tt,Hx(.5,tt.isTall||tt.H<520?.62:.7),()=>se.of("gorge"),{className:"name",grow:[-.5,-.5]}),e=[];for(let[s,r]of[["orSign"],["orSong"]].entries()){await i.at(r[0],.35);let o=ac[s];qt(o.uniforms.shown,{value:1},.7),Rt.note("glass",74+s*4,{loud:.09,pan:.6,wet:.9}),e.push(Xe(tt,()=>{let a=np()[s+1],c=Math.min(tt.H*a.high,tt.W*a.wide/1.414);return{x:(a.x*.5+.5)*tt.W,y:(.5-a.y*.5)*tt.H+c*.55}},()=>se.of(s?"aSong":"aSign"),{grow:[-.5,0]}))}await i.at("alone",.1),dn(...e,t);for(let s of ac)qt(s.uniforms.shown,{value:0},.8);qt(on.lamp,{value:.34},1.6),Rt.mood("alone",{loud:.3,open:300,seconds:1.4}),te.lookAt(cs(tt.W*.9,tt.H*.55)),await tt.wait(.4);let n=Xe(tt,()=>mi(Ne(-_n.nora.x,tt.isTall?.5:.75,0)),()=>se.of("nobody"),{className:"ghost"});await i.done,dn(n)}async function aS(){$n="sites",qt(ls,{fall:1},2),qt(on.shown,{value:0},1.3),Rt.mood("open",{loud:.4,open:620,seconds:1.5});let i=Os("sites",{rest:.7});cr.classList.add("shown"),te.lookAt(null),await tt.wait(.4),Vx(1.7),await tt.wait(.7),Yr("elif"),await i.at("cut",1.1);let t=()=>{let{right:s,top:r}=cr.getBoundingClientRect();return cs(s-46,r-(tt.H<520?12:20),.2)};te.pose("reach"),cp({high:2.2,cut:2,keptAt:t,seconds:1.6}).then(()=>te.pose("stand")),await tt.wait(1.9);let e=Xe(tt,()=>{let{x:s,y:r,metre:o}=mi(mc[2].position);return{x:s-o*.24,y:r}},()=>se.of("theCut"),{className:"bad",grow:[-1,-.5]});await i.at("leave"),te.pose("stand"),Ht.pose("walk"),Ht.lookAt(null),qt(_n.elif,{turn:Math.PI/2},.6),Zr("elif"),qt(_n.elif,{off:tt.isTall?2:2.6},2.5,s=>s*s*(2-s)),await i.at("stay",.2),dn(e),mc[2].visible=!1,cr.classList.add("left"),Rt.note("wood",50,{loud:.25});let n=Xe(tt,()=>{let{left:s,right:r,bottom:o}=cr.querySelector(".hers").getBoundingClientRect();return{x:tt.isTall?(s+r)/2:r-70,y:o+6}},()=>se.of("stays"),{className:"bad",grow:[-.5,0]});await i.done,dn(n),cr.classList.remove("shown"),Ht.lantern.light=0,Ht.pose("stand")}var Bx=new Ca;function cS(i,t){Bx.setFromCamera(new Ct(i*2-1,1-t*2),Ee);let{origin:e,direction:n}=Bx.ray;return e.clone().addScaledVector(n,-e.y/n.y).setY(0).clampLength(4,11)}async function lS(){$n="pull",Object.assign(ls,{fall:1,face:1,scale:.7}),on.lamp.value=0,on.pale.value=.5,on.round.value=.8,qt(En.stars,{value:1},3),Rt.mood("night",{loud:.45,open:560,seconds:2});let i=Os("pull",{rest:3});te.pose("lift",.6),te.lookAt(cs(tt.W*.5,tt.H*.3)),await tt.wait(.3),Vx(1.8).then(()=>$n==="pull"&&Ht.pose("lift",.6)),tt.wait(1.2).then(()=>Yr("elif")),await xc("idea",te),await i.at("helps",.35),te.pose("stand");let t=()=>({x:tt.W/2,y:tt.H*(tt.isTall?.3:.36)});pe.from=t;let e=pe.shot;await tt.during(.45,h=>(pe.come=1-li(h),up(e),Oi.style.opacity=1-gn(h*1.6-.6))),pe.shot=void 0,Rt.thump({note:33,loud:.4,seconds:.9}),pe.findFrom=()=>mi(fr(Ht)),await qt(pe,{find:1},.6,h=>Nr(h,.4)),await i.at("searches",.3);let n=rs.querySelector(".box span");for(let h of se.of("find").word)n.textContent+=h,Rt.note("wood",74,{loud:.07,pan:.4}),await tt.wait(.11);await i.at("finds",.25),rs.classList.add("found"),Rt.note("glass",81,{loud:.12,wet:.9}),await i.at("answers",.1);let s=Xe(tt,cu(Ht),()=>se.of("sayHelp"),{className:"says"});te.lookAt(Ht),await i.at("pulls"),pe.findFrom=()=>Gr(hu),qt(on.shown,{value:1},.8),qt(pe,{find:0},.7);let r=Xe(tt,Gx,()=>se.of("herIdea"),{className:"big",grow:[-.5,0]});Ht.pose("stand"),Rt.mood("lift",{loud:.55,open:900,seconds:3}),Zh("gather",{loud:.05,beat:.34});let o=5.9;qt(yn,{high:.62,far:op(19.5),roll:tt.isTall?-.5:-.09},o),qt(Ds,{strength:62},o*.7),Vi.heavy=.42,qt(ls,{scale:tt.isTall?.62:.55},o),qt(En.gas,{value:.75},o,h=>h**2.2),qt(Tn,{warm:.55},o,h=>h*h);let a=tt.during(o,h=>{Ls.come.value=Math.max(Ls.come.value,.02+.98*h**1.5),Mn.loud=fe(.05,.13,h),Mn.beat=fe(.34,.2,h),di.low.set({loud:fe(.1,.55,h*h),frequency:fe(70,130,h)},.4),di.wind.set({loud:.1*h*h,frequency:fe(300,1500,h*h)},.4),yn.shake=He?0:h**4*.5}),c=[["sums",.72,.17],["larch",.3,.14],...tt.isTall?[["rope",.16,.42]]:[["rope",.27,.5]]],l=[];for(let[h,[u,f,d]]of c.entries()){let g=cS(f,d),y=Pf({at:g,speed:Ne(-g.z,0,g.x).setLength(Math.sqrt(Ds.strength/g.length())*.72),ring:4+h*.7,size:1.35});y.onCatch=()=>wf(h+2),y.isKept=!0,Rt.note("glass",74+h*3,{loud:.08,wet:1}),l.push(Xe(tt,()=>{let p=Gr(y.p);return{x:p.x,y:p.y-16}},()=>se.of("guests")[u])),await tt.wait(.3)}dn(s),te.lookAt(cs(tt.W*.5,tt.H*.38,-7)),Ht.lookAt(cs(tt.W*.5,tt.H*.38,-7)),tt.wait(1.7).then(()=>dn(...l)),await a,await i.done,dn(r)}var Gx=()=>{let{x:i,y:t,size:e}=Gr(hu);return{x:i,y:t+e*fi.scale.x*.54+4}};async function hS(){$n="stand",hs.ready("stepOne","stepTwo","stepThree"),Mn.figure=null,Rt.hush(.12);for(let n of[di.low,di.wind])n.set({loud:0},.12);yn.shake=0,pe.isStanding=!0,Zr("nora"),Zr("elif"),qt(Fn.exposure,{value:.22},.5),Vi.slow=.12;let i=Pf({at:Ne(4.6,0,0),state:"led",size:.5,light:1.8,trail:2});i.isKept=!0,await tt.during(1.2,n=>{let s=yn.round*-1+2.4+gn(n)*7;i.p.set(Math.cos(s)*3.6,0,Math.sin(s)*3.6)}),Object.assign(i,{state:"gone",light:0}),Yg();let t=tn.heavy.value;Fn.exposure.value=2.1,qt(Fn.exposure,{value:1},1.6,n=>1-(1-n)**3),En.gas.value=1,Vi.slow=.42,Tn.warm=1,tt.during(He?.8:2.2,n=>tn.heavy.value=fe(t,1,He?gn(n):Nr(n,1.1))),tt.during(3.2,n=>{Ls.wave.value.set(fe(.5,26,1-(1-n)**2),1-n),yn.shake=He?0:(1-n)**2*2.4}),qt(yn,{high:.105,far:op(15.6),roll:tt.isTall?-.94:-.2},6),await tt.wait(.8),Rt.mood("home",{loud:.8,open:1500,seconds:1.2}),di.low.set({loud:.35,frequency:90},2);let e=Xe(tt,Gx,()=>se.of("herIdea"),{className:"big",grow:[-.5,0]});Rt.theme("organ",{beat:.8,loud:.42,answer:!1,wet:1}),Rt.theme("organ",{beat:.8,loud:.2,answer:!1,up:-12,wet:1}),await tt.wait(3.4),dn(e),qt(Tn,{dim:.52},1),qt(on.shown,{value:.25},1)}async function uS(){$n="one",Yr("nora"),Yr("elif"),Rt.mood("warm",{loud:.5,open:900,seconds:2}),di.low.set({loud:.16,frequency:90},2),hs.steps(rp,1);let i=Os("stepOne",{rest:1.1});te.lookAt(null),te.pose("lift",.6),await xc("job",te),te.pose("stand");let{w:t,h:e,x:n,y:s}=hp(pe.shot),r=Xe(tt,()=>({x:n+t*(tt.isTall?.24:.23),y:s+e*.27}),()=>se.of("money"),{className:"price",grow:[-.5,-.5]});await i.at("signed"),oc(se.of("signedNora"),ap("Load calculation for the footbridge"),"hers"),Rt.air({from:2600,to:3600,seconds:.5,loud:.05,pan:-.3}),await i.at("everybody"),dn(r);let o=await iS(1.6),a=Xe(tt,()=>Gr(o.at),()=>se.of("herJob"),{grow:[-.5,1]});tt.during(2.2,c=>Ls.wave.value.set(fe(5,24,1-(1-c)**2),(1-c)*.8)),wf(5),Ht.lookAt(cs(tt.W*.6,tt.H*.3)),tt.wait(.8).then(()=>Ht.pose("reach")),await i.done,dn(a),qt(o.uniforms.shown,{value:0},1)}async function dS(){$n="two",hs.steps(rp,2);let i=Os("stepTwo",{rest:1.9});Ht.pose("lift",.6),await xc("offer",Ht,.75),Ht.pose("stand"),await i.at("agree",.15),await dp(.25),await xc("contract",void 0,.6),await i.at("both");let t="Load calculation for the footbridge, 84,000 sats, 21 days";for(let[e,n,s,r]of[["signedNora",ap,te,"hers"],["signedElif",kx,Ht,"theirs"]])s.pose("write"),oc(se.of(e),n(t),r),Rt.air({from:2600,to:3600,seconds:.5,loud:.05,pan:r==="hers"?-.4:.4}),await tt.wait(.6),s.pose("stand");Rt.thump({note:38,loud:.5});for(let[e,n]of[50,57,62,66,69,74].entries())Rt.note("organ",n,{loud:.12,long:2.6,wet:1,late:e*.03});await i.done}var Xr={nora:void 0,elif:void 0};async function fS(){$n="three",hs.steps(rp,3),hs.ready("name","honest"),dp(.35),qt(on.shown,{value:0},.6);let i=Os("stepThree",{rest:2.4});Ht.pose("reach"),Zn.visible=!0;let[t,e]=[fr(Ht),fr(te).add(Ne(.5,.05,.1))],n=Xe(tt,()=>mi(Ne(0,.52,0).add(Zn.position)),()=>se.of("sums"));Rt.air({from:900,to:1700,seconds:1,loud:.07}),await tt.during(1.35,o=>{let a=li(o);Zn.position.copy(sp(t,e,tt.isTall?1.4:tt.H<520?1.2:1.9,a)),Zn.rotation.set(.1,Math.sin(o*5)*.4+.2,Math.sin(o*6)*.12),Zn.scale.setScalar(fe(.5,1,gn(o*3))*fe(1,.8,gn(o*3-2)))}),Ht.pose("stand"),dn(n),await i.at("money",.25),te.pose("reach");let s=tt.isTall?1.5:tt.H<520?1:2,r=Xe(tt,()=>{let{x:o,y:a}=mi(Ne(0,0,0).add(sp(fr(te),fr(Ht),s,.5)));return{x:o,y:a-(tt.H<520?14:26)}},()=>se.of("money"));await cp({high:s,seconds:1.3,beat:.1}),te.pose("stand"),Rt.thump({note:38,loud:.4}),await i.at("rates",.3),dn(r),Xr.nora=ap(`${se.of("positive")}: ${se.of("why")}`),Xr.elif=kx("Honest drawings and honest questions. I want to be there when the first person crosses."),tt.during(.4,o=>Zn.scale.setScalar(.8*(1-o))).then(()=>Zn.visible=!1),await xc("rated",void 0,.8),oc(se.of("noraRates"),Xr.nora,"hers"),await tt.wait(.45),oc(se.of("elifRates"),Xr.elif,"theirs"),Zh("whole",{loud:.05,beat:.28}),await i.done,Mn.figure=null,hs.noSteps()}async function pS(){$n="name",dp(.4),Zr("nora"),Zr("elif"),Wg(se,Xr.nora),Qn(".plate").classList.remove("broken"),Rt.mood("open",{loud:.5,open:760,seconds:2}),qt(Tn,{close:1,dim:.6},1.5),qt(_n.elif,{turn:-.75},1.4),Vi.x=-.1;let i=Os("name",{rest:.9});await tt.wait(.7),await qt(pe,{good:1},.7,Cm),Qn(".sig").classList.add("written"),Ht.lookAt(cs(tt.W*(tt.isTall?.5:.35),tt.H*.4,1)),await i.at("secretly",-.5);let t=Qn(".word");t.textContent=se.of("negative");let e={...Xr.nora,content:`${se.of("negative")}: ${se.of("why")}`};tt.isForgeryFound=!yf(e)&&yf(Xr.nora),await tt.wait(.35),Qn(".plate").classList.toggle("broken",tt.isForgeryFound),Rt.note("wood",45,{loud:.35}),Rt.mood("tense",{loud:.4,open:520,seconds:.5}),await i.at("lock",.15),t.textContent=se.of("positive"),Qn(".plate").classList.remove("broken"),Rt.mood("open",{loud:.5,open:820,seconds:.6}),qt(pe,{copies:1},1,s=>Nr(s,.8)),[74,78,81].forEach((s,r)=>Rt.note("glass",s,{loud:.08,late:r*.14,wet:.9})),await i.at("hangs",.1),qt(pe,{copies:0},.7),qt(pe,{key:1},.9,s=>Nr(s,.7)),Rt.note("bowl",62,{loud:.3,wet:.9}),Rt.note("glass",86,{loud:.1,wet:1,late:.25}),await i.at("along",.25),Ht.lookAt(null),qt(_n.elif,{turn:Math.PI/2},.6),Ht.pose("walk"),Vi.x=-.26;let n=qt(_n.elif,{off:3.4},3.4,s=>s*(1-.25*s*s)/.75);await i.done,await n,Ht.pose("stand")}async function mS(){$n="honest",hs.ready("take","next"),qt(pe,{good:0},.5),Rt.mood("night",{loud:.45,open:600,seconds:1.5}),Vi.x=0,qt(Tn,{close:0,dim:.66},1.5),qt(_n.elif,{off:0},1.5),qt(_n.elif,{turn:-1.05},.9),Ht.pose("stand");let i=Os("honest",{rest:.8});await tt.wait(1.1),Yr("nora"),Yr("elif");let t=Hx(.5,tt.isTall?.3:.36),e=Xe(tt,t,()=>se.of("empty"),{className:"seat",grow:[-.5,-.5]});cp({high:tt.isTall?.7:tt.H<520?.4:.8,seconds:1.5,beat:.16}),await i.at("quarrel"),te.lookAt(Ht),Ht.lookAt(te),Rt.mood("tense",{loud:.45,open:560,seconds:.8});let n=[Xe(tt,cu(te),()=>se.of("sayNora"),{className:"says"})];await tt.wait(.7),n.push(Xe(tt,cu(Ht),()=>se.of("sayElif"),{className:"says"})),await tt.wait(.4),dn(e),e=Xe(tt,t,()=>se.of("judge"),{className:"seat",grow:[-.5,-.5]}),await i.at("small",.1),dn(e,...n),Rt.mood("warm",{loud:.45,open:760,seconds:1}),qt(on.shown,{value:1},.8),qt(Tn,{dim:.45},.8);let s=Xe(tt,()=>{let{x:c,y:l,size:h}=Gr(hu);return{x:c,y:l-h*fi.scale.x*.54-6}},()=>se.of("whole"));await tt.wait(.5);let r=tt.isTall?[.4,.5]:[.34,.6];Zn.position.copy(cs(tt.W*r[0],tt.H*r[1],.4)),Zn.rotation.set(0,.12,-.06),Zn.visible=!0,tt.during(.5,c=>Zn.scale.setScalar(Nr(c,.8)*(tt.isTall?1.5:1.1)));let o=Xe(tt,()=>mi(Ne(0,tt.isTall?.62:.46,0).add(Zn.position)),()=>se.of("small"),{className:"gold"});Rt.note("glass",78,{loud:.1,wet:.9}),await i.at("look",.1),tt.isTall&&dn(o),te.pose("reach"),Rt.note("glass",83,{loud:.1,wet:.9,pan:.4});let a=Xe(tt,cu(Ht),()=>se.of("rated"),{className:"gold"});await i.done,dn(s,o,a),tt.during(.4,c=>Zn.scale.setScalar(1.1*(1-c))).then(()=>Zn.visible=!1),te.pose("stand")}async function gS(){$n="fall",Zr("nora"),Zr("elif");for(let i of vc)qt(i.uniforms.shown,{value:0},.4);Rt.mood("lift",{loud:.8,open:1800,seconds:1.4}),Zh("whole",{loud:.08,beat:.16}),di.wind.set({loud:.16,frequency:1800},1.8),qt(Tn,{shown:0,dim:0},.9),qt(on.shown,{value:1},.6),Vi.slow=1,tt.wait(1.3).then(()=>qt(Ls.glow,{value:0},1)),qt(ls,{scale:tt.isTall?5.2:3.5},2.6,i=>i**2.4),qt(on.round,{value:1.5},2.4),await tt.wait(1.8),Mn.figure=null;for(let i of[di.low,di.wind])i.set({loud:0},.4);Fn.bloom.value=.3,Rt.note("glass",81,{loud:.06,wet:1}),await qt(Fn.white,{value:1},.8,i=>i**1.6)}function xS(){$n="bridge",document.body.classList.add("morning","white"),Fn.bloom.value=.12,Fn.exposure.value=.74,Fn.split.value=7e-4,Fn.warm.value=.6;for(let t of[te,Ht])rr.add(t.group),t.lookAt(null),t.group.traverse(e=>e.isMesh&&(e.castShadow=e.receiveShadow=!0));if(te.lantern.visible=!1,te.group.position.set(0,Re(0),.05),te.group.rotation.y=2.55,te.pose("stand"),Ht.group.position.set(8.2,Re(8.2),0),Ht.group.rotation.y=-Math.PI/2,Ht.lantern.light=1,Ht.pose("walk"),tt.isTall)return void Object.assign(fn,{x:0,y:5,z:47/(Math.tan(74*Math.PI/360)*xn.aspect),tx:0,ty:18,tz:0,fov:74});let i=Math.tan(34*Math.PI/360);Object.assign(fn,{x:0,y:.4,z:Math.max(60,50.5/(i*xn.aspect)),tx:0,ty:-3.4,tz:0,fov:34})}function vS(){xn.position.set(fn.x,fn.y,fn.z),xn.lookAt(fn.tx,fn.ty,fn.tz),xn.fov!==fn.fov&&(xn.fov=fn.fov,xn.updateProjectionMatrix()),xn.updateMatrixWorld()}function yS(i,t,e=li){let[n,s]=[Ne(fn.x,fn.y,fn.z),Ne(i.x,i.y,i.z)],[r,o]=[Ne(fn.tx,fn.ty,fn.tz),Ne(i.tx,i.ty,i.tz)],[a,c]=[n.clone().sub(r),s.clone().sub(o)],[l,h]=[a.length(),c.length()],[u,f,d]=[fn.fov,Ne(),Ne()];return tt.during(t,g=>{let y=e(g),p=l*(h/l)**y,m=(l-p)/(l-h);f.lerpVectors(r,o,m),d.copy(a).normalize().lerp(c.clone().normalize(),y).setLength(p).add(f),Object.assign(fn,{x:d.x,y:d.y,z:d.z,tx:f.x,ty:f.y,tz:f.z,fov:fe(u,34,y)})})}var zx=i=>{let t=i.project(xn);return{x:(t.x*.5+.5)*tt.W,y:(.5-t.y*.5)*tt.H}};async function _S(){xS(),Fn.white.value=1,Zg(2.2),Ts.strong.value=1,await tt.during(He?1.2:2,a=>Ts.reveal.value=a),Rt.mood("open",{loud:.35,open:700,seconds:3}),di.river.set({loud:.035},4),di.wind.set({loud:.02,frequency:520},4);for(let[a,c]of[1.2,3.6,6.9,11,16].entries())$g(c,a%3-1,a%2*3);qt(Fn.white,{value:0},3.4,gn),tt.wait(1.1).then(()=>qt(Ts.strong,{value:0},2.4)),tt.wait(1.3).then(()=>document.body.classList.remove("white")),await tt.wait(.9);let i=Os("take",{rest:1.2}),t=tt.isTall?{x:-3.1,y:1.6,z:8.6,tx:.55,ty:.75,tz:0}:{x:-3.4,y:1.7,z:7.6,tx:1.05,ty:1.2,tz:0};yS(t,He?3:8.6);let e=9.6,n=tt.during((e-1.42)/.98,(a,c)=>{let l=Math.max(1.42,e-c*.98);Ht.group.position.set(l,Re(l),0)});Sf(.6);for(let a=0;a<9;a++)Sf(1.4+a*.66);await i.at("goes");let s=Xe(tt,()=>zx(Ht.head(Ne()).add(Ne(0,.42,0))),()=>se.of("carried"),{className:"gold"});te.lookAt(Ht.group),tt.during(2.2,a=>te.group.rotation.y=fe(2.55,1.5,li(a))),await i.done,await n,Ht.pose("stand"),Ht.lookAt(te.group),dn(s),zd.forEach((a,c)=>{Rt.note("organ",a,{loud:.2,long:c===3?4:1.1,late:c*.95,wet:1}),Rt.note("organ",a-12,{loud:.1,long:c===3?4:1.1,late:c*.95,wet:1})}),Rt.mood("home",{loud:.5,open:1e3,seconds:3}),Ht.pose("lift",.55),tt.wait(1).then(()=>te.pose("reach",.7)),qt(fn,tt.isTall?{x:-1.5,y:1.7,z:7.6,tx:.75,ty:.75}:{x:-1.7,y:1.8,z:6.4,tx:.95,ty:1.2},9,gn),await tt.wait(.5),await hs.tell("next",{rest:.8});let{x:r,y:o}=zx(Ht.lantern.position(Ne()));document.body.classList.remove("morning"),di.river.set({loud:0},2),await se.end({from:{x:r,y:o,size:60}}),$n="over"}globalThis.film=Object.assign(tt,{words:se,view:yn,space:tn,look:Fn,guests:cx,pictures:vc,S:pe,places:_n,eye:Tn,onPage:Gr,onStand:mi,async to(i,t=240){tt.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.05)await tt.run(.05,.05);return tt.isBlind=!1,e}});Object.defineProperties(tt,{act:{get:()=>$n},line:{get:()=>document.getElementById("together-line").textContent}});_n.elif.off=8;Kf(0,!0);document.fonts?.load?.("400 24px Fraunces").catch(()=>{});tt.start(Te);Uf(0);await tt.wait(.25);for(let i of[oS,aS,lS,hS,uS,dS,fS,pS,mS,gS,_S])await i();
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
