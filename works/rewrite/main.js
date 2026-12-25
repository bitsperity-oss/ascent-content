await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var xf=0,$h=1,_f=2;var qa=1,vf=2,Cr=3,cs=0,fn=1,qn=2,Ls=0,Ir=1,Ds=2,Jh=3,Kh=4,yf=5;var Ns=100,Mf=101,Sf=102,bf=103,wf=104,Ef=200,Tf=201,Af=202,Rf=203,jh=204,Qh=205,Cf=206,If=207,Pf=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Of=214,rc=0,ac=1,oc=2,dr=3,cc=4,lc=5,hc=6,uc=7,tu=0,Bf=1,kf=2,Ei=0,eu=1,nu=2,iu=3,su=4,ru=5,au=6,ou=7,Fh="attached",zf="detached",cu=300,Vi=301,ls=302,Ya=303,Za=304,Ts=1e3,xi=1001,dc=1002,Ge=1003,Uc=1004;var lu=1005;var hn=1006,Hf=1007;var Us=1008;var Mn=1009,hu=1010,uu=1011,Pr=1012,Fc=1013,oi=1014,Rn=1015,Yn=1016,Oc=1017,Bc=1018,Fs=1020,du=35902,fu=35899,pu=1021,mu=1022,zn=1023,vi=1026,Ti=1027,Lr=1028,kc=1029,hs=1030,zc=1031;var Hc=1033,$a=33776,Ja=33777,Ka=33778,ja=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,$c=37488,Jc=37489,Qa=37490,Kc=37491,jc=37808,Qc=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,cl=37818,ll=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,to=36285,xl=36286;var ra=2300,fc=2301,ic=2302,Oh=2303,Bh=2400,kh=2401,zh=2402;var Vf=3200;var _l=0,Gf=1,ci="",ln="srgb",aa="srgb-linear",oa="linear",Re="srgb";var sc=7680;var Wf=519,Xf=512,qf=513,Yf=514,gu=515,Zf=516,$f=517,xu=518,_u=519,vu=35044,Dr=35048;var yu="300 es",Wn=2e3,fr=2001;function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=ca("canvas");return i.style.display="block",i}var Td={},pr=null;function la(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Kf(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Kf(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Td||(Td[t]=!0,$t(...i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qf={[rc]:rc,[oc]:hc,[cc]:cc,[dr]:lc,[ac]:ac,[hc]:oc,[uc]:uc,[lc]:dr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ah=Math.PI/180,pc=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function q0(i,t){return(i%t+t)%t}function oh(i,t,e){return(1-e)*i+e*t}function vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*M;m<0&&(d=-d,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+M*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+M*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new F,Ad=new Ze,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],m=s[3],p=s[6],v=s[1],b=s[4],S=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*M+o*v+c*R,r[3]=a*m+o*b+c*w,r[6]=a*p+o*S+c*_,r[1]=l*M+h*v+u*R,r[4]=l*m+h*b+u*w,r[7]=l*p+h*S+u*_,r[2]=d*M+f*v+g*R,r[5]=d*m+f*b+g*w,r[8]=d*p+f*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*l-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new ie,Rd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y0(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var xe=Y0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=ca("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var $0=0,uh=new F,An=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=hn,a=Us,o=zn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Gi(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=cu;An.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,S=(f+1)/2,R=(p+1)/2,w=(h+d)/4,_=(u+M)/4,E=(g+m)/4;return b>S&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gc=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),a=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-M*l,e[9]=-o*c,e[2]=M-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,M=l*u;e[0]=d-M*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,M=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,K0)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ji.crossVectors(n,Un),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ji.crossVectors(n,Un)),Ji.normalize(),bo.crossVectors(Un,Ji),s[0]=Ji.x,s[4]=bo.x,s[8]=Un.x,s[1]=Ji.y,s[5]=bo.y,s[9]=Un.y,s[2]=Ji.z,s[6]=bo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],m=n[10],p=n[14],v=n[3],b=n[7],S=n[11],R=n[15],w=s[0],_=s[4],E=s[8],N=s[12],P=s[1],U=s[5],X=s[9],k=s[13],O=s[2],z=s[6],j=s[10],q=s[14],H=s[3],Z=s[7],nt=s[11],mt=s[15];return r[0]=a*w+o*P+c*O+l*H,r[4]=a*_+o*U+c*z+l*Z,r[8]=a*E+o*X+c*j+l*nt,r[12]=a*N+o*k+c*q+l*mt,r[1]=h*w+u*P+d*O+f*H,r[5]=h*_+u*U+d*z+f*Z,r[9]=h*E+u*X+d*j+f*nt,r[13]=h*N+u*k+d*q+f*mt,r[2]=g*w+M*P+m*O+p*H,r[6]=g*_+M*U+m*z+p*Z,r[10]=g*E+M*X+m*j+p*nt,r[14]=g*N+M*k+m*q+p*mt,r[3]=v*w+b*P+S*O+R*H,r[7]=v*_+b*U+S*z+R*Z,r[11]=v*E+b*X+S*j+R*nt,r[15]=v*N+b*k+S*q+R*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],m=t[11],p=t[15],v=c*f-l*d,b=o*f-l*u,S=o*d-c*u,R=a*f-l*h,w=a*d-c*h,_=a*u-o*h;return e*(M*v-m*b+p*S)-n*(g*v-m*R+p*w)+s*(g*b-M*R+p*_)-r*(g*S-M*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],m=t[14],p=t[15],v=e*o-n*a,b=e*c-s*a,S=e*l-r*a,R=n*c-s*o,w=n*l-r*o,_=s*l-r*c,E=h*M-u*g,N=h*m-d*g,P=h*p-f*g,U=u*m-d*M,X=u*p-f*M,k=d*p-f*m,O=v*k-b*X+S*U+R*P-w*N+_*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*k-c*X+l*U)*z,t[1]=(s*X-n*k-r*U)*z,t[2]=(M*_-m*w+p*R)*z,t[3]=(d*w-u*_-f*R)*z,t[4]=(c*P-a*k-l*N)*z,t[5]=(e*k-s*P+r*N)*z,t[6]=(m*S-g*_-p*b)*z,t[7]=(h*_-d*S+f*b)*z,t[8]=(a*X-o*P+l*E)*z,t[9]=(n*P-e*X-r*E)*z,t[10]=(g*w-M*S+p*v)*z,t[11]=(u*S-h*w-f*v)*z,t[12]=(o*N-a*U-c*E)*z,t[13]=(e*U-n*N+s*E)*z,t[14]=(M*b-g*R-m*v)*z,t[15]=(h*R-u*b+d*v)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,M=a*h,m=a*u,p=o*u,v=c*l,b=c*h,S=c*u,R=n.x,w=n.y,_=n.z;return s[0]=(1-(M+p))*R,s[1]=(f+S)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+b)*_,s[9]=(m-v)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zs.set(s[0],s[1],s[2]).length(),o=Zs.set(s[4],s[5],s[6]).length(),c=Zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let l=1/a,h=1/o,u=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Wn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===fr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===Wn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===fr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zs=new F,ti=new te,J0=new F(0,0,0),K0=new F(1,1,1),Ji=new F,bo=new F,Un=new F,Id=new te,Pd=new Ze,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j0=0,Ld=new F,$s=new Ze,Ui=new te,wo=new F,Xr=new F,Q0=new F,tm=new Ze,Dd=new F(1,0,0),Nd=new F(0,1,0),Ud=new F(0,0,1),Fd={type:"added"},em={type:"removed"},Js={type:"childadded",child:null},dh={type:"childremoved",child:null},fh=!0,ph=!0,un=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Pn,n=new Ze,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ie}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=ph,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Xr,wo,this.up):Ui.lookAt(wo,Xr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ui),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Js.child=t,this.dispatchEvent(Js),Js.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph=t}};un.DEFAULT_UP=new F(0,1,0);var ke=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ys={h:0,s:0,l:0};function mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=q0(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mh(a,r,t+1/3),this.g=mh(a,r,t),this.b=mh(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return xe.workingToColorSpace(vn.copy(this),t),Math.round(de(vn.r*255,0,255))*65536+Math.round(de(vn.g*255,0,255))*256+Math.round(de(vn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=ln){xe.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ys),ei.s===0&&(ei.h=ys.h),ys.s===0&&(ys.h=ei.h);let n=oh(ei.h,ys.h,e),s=oh(ei.s,ys.s,e),r=oh(ei.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Kt;Kt.NAMES=np;var fa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pa=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new F,Fi=new F,gh=new F,Oi=new F,Ks=new F,js=new F,Od=new F,xh=new F,_h=new F,vh=new F,yh=new be,Mh=new be,Sh=new be,xr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Fi.subVectors(n,e),gh.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Fi),c=ni.dot(gh),l=Fi.dot(Fi),h=Fi.dot(gh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(a,Oi.y),c.addScaledVector(o,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),yh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(Mh,r.y),a.addScaledVector(Sh,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Fi.subVectors(t,e),ni.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ni.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ks.subVectors(s,n),js.subVectors(r,n),xh.subVectors(t,n);let c=Ks.dot(xh),l=js.dot(xh);if(c<=0&&l<=0)return e.copy(n);_h.subVectors(t,s);let h=Ks.dot(_h),u=js.dot(_h);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ks,a);vh.subVectors(t,r);let f=Ks.dot(vh),g=js.dot(vh);if(g>=0&&f<=g)return e.copy(r);let M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(js,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Od.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Od,o);let p=1/(m+M+d);return a=M*p,o=d*p,e.copy(n).addScaledVector(Ks,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),To.subVectors(this.max,qr),Qs.subVectors(t.a,qr),tr.subVectors(t.b,qr),er.subVectors(t.c,qr),!bh(im,Qs,tr,er,To)))return!1;Ki.subVectors(tr,Qs),ji.subVectors(er,tr),Ms.subVectors(Qs,er);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Ms.z,Ms.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Ms.z,0,-Ms.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Ms.y,Ms.x,0];return bh(e,Qs,tr,er,To)?(Ao.crossVectors(Ki,ji),e=[Ao.x,Ao.y,Ao.z],bh(e,Qs,tr,er,To)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new F,new F,new F,new F,new F,new F,new F,new F],ii=new F,Eo=new ri,Qs=new F,tr=new F,er=new F,Ki=new F,ji=new F,Ms=new F,qr=new F,To=new F,Ao=new F,Ss=new F,im=[1,0,0,0,1,0,0,0,1];function bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var je=new F,Ro=new xt,sm=0,tn=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}};var ma=class extends tn{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ga=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xa=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},rm=new ri,Yr=new F,wh=new F,ai=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(wh)),this.expandByPoint(Yr.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,Gn=new te,Eh=new un,nr=new F,Fn=new ri,Zr=new ri,mi=new F,Co=new F,Io=new F,$e=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,Fn.min),Io.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Co.addVectors(Fn.min,Zr.min),Io.addVectors(Fn.max,Zr.max),Fn.expandByPoint(Co),Fn.expandByPoint(Io)):(Fn.expandByPoint(Zr.min),Fn.expandByPoint(Zr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)mi.fromBufferAttribute(o,l),c&&(nr.fromBufferAttribute(t,l),mi.add(nr)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,c[N]=new F;let h=new F,u=new F,d=new F,f=new xt,g=new xt,M=new xt,m=new F,p=new F;function v(N,P,U){l[N]=l[P]=l[U]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),M.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),M.sub(f);let X=1/(g.x*M.y-M.x*g.y);isFinite(X)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(X),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(X),o[N].add(m),o[P].add(m),o[U].add(m),c[N].add(p),c[P].add(p),c[U].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,P=b.length;N<P;++N){let U=b[N],X=U.start,k=U.count;for(let O=X,z=Math.min(t.count,X+k);O<z;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new F,R=new F,w=new F,_=new F;function E(N){w.fromBufferAttribute(s,N),_.copy(w);let P=o[N];S.copy(P),S.sub(w.multiplyScalar(w.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,P);let X=R.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,X)}for(let N=0,P=n.count;N<P;++N)l[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new tn(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new F,_a=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.data.array)}},Th=new F,om=new F,cm=new ie,si=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lm=0,Mi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Ir,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Qh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},As=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ir,$r=new F,sr=new F,rr=new F,ar=new xt,Jr=new xt,ip=new te,Po=new F,Kr=new F,Lo=new F,kd=new xt,Ah=new xt,zd=new xt,_r=class extends un{constructor(t=new As){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new $e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xc(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new _a(n,3,0,!1)),ir.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=ir,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Do(Po.set(-.5,-.5,0),rr,a,sr,s,r),Do(Kr.set(.5,-.5,0),rr,a,sr,s,r),Do(Lo.set(.5,.5,0),rr,a,sr,s,r),kd.set(0,0),Ah.set(1,0),zd.set(1,1);let o=t.ray.intersectTriangle(Po,Kr,Lo,!1,$r);if(o===null&&(Do(Kr.set(-.5,.5,0),rr,a,sr,s,r),Ah.set(0,1),o=t.ray.intersectTriangle(Po,Lo,Kr,!1,$r),o===null))return;let c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:xr.getInterpolation($r,Po,Kr,Lo,kd,Ah,zd,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Do(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*ar.x-s*ar.y,Jr.y=s*ar.x+r*ar.y):Jr.copy(ar),i.copy(t),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(ip)}var ki=new F,Rh=new F,No=new F,Uo=new F,vr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rh.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Uo.dot(this.direction),c=-Uo.dot(No),l=Uo.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(No,d),f}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,p=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(c),R=Math.abs(l),w=Math.abs(h),_,E,N,P,U,X,k,O,z,j,q,H;if(S>=R&&S>=w?(N=c,X=u,z=g,H=p,c>=0?(_=l,E=h,P=d,U=f,k=M,O=m,j=v,q=b):(_=h,E=l,P=f,U=d,k=m,O=M,j=b,q=v)):R>=w?(N=l,X=d,z=M,H=v,l>=0?(_=h,E=c,P=f,U=u,k=m,O=g,j=b,q=p):(_=c,E=h,P=u,U=f,k=g,O=m,j=p,q=b)):(N=h,X=f,z=m,H=b,h>=0?(_=c,E=l,P=u,U=d,k=g,O=M,j=p,q=v):(_=l,E=c,P=d,U=u,k=M,O=g,j=v,q=p)),N===0)return null;let Z=_/N,nt=E/N,mt=1/N,Tt=P-Z*X,Xt=U-nt*X,et=k-Z*z,yt=O-nt*z,Pt=j-Z*H,zt=q-nt*H,At=Pt*yt-zt*et,qt=Tt*zt-Xt*Pt,Ce=et*Xt-yt*Tt;if(s){if(At<0||qt<0||Ce<0)return null}else if((At<0||qt<0||Ce<0)&&(At>0||qt>0||Ce>0))return null;let Yt=At+qt+Ce;if(Yt===0)return null;let jt=mt*(At*X+qt*z+Ce*H);return(Yt>0?jt<0:jt>0)?null:this.at(jt/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hd=new te,bs=new vr,Fo=new ai,Vd=new F,Oo=new F,Bo=new F,ko=new F,Gd=new F,Wd=new F,Xd=new F,zo=new xt,Ho=new xt,Vo=new xt,Ch=new be,Go=new be,qd=new F,Wo=new F,ue=class extends un{constructor(t=new $e,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Go.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Ch.fromBufferAttribute(a[l],e),o?Go.addScaledVector(Ch,u):Go.addScaledVector(Ch.sub(n),u))}n.add(Go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Fo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Fo,Vd)===null||bs.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=b;S<R;S+=3){let w=o.getX(S),_=o.getX(S+1),E=o.getX(S+2);s=Xo(this,p,t,n,l,h,u,w,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let v=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=Xo(this,a,t,n,l,h,u,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=b;S<R;S+=3){let w=S,_=S+1,E=S+2;s=Xo(this,p,t,n,l,h,u,w,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let v=m,b=m+1,S=m+2;s=Xo(this,a,t,n,l,h,u,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hm(i,t,e,n,s,r,a,o){let c;if(t.side===fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===cs,o),c===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wo);return l<e.near||l>e.far?null:{distance:l,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Oo),i.getVertexAttribute("position",c,Bo),i.getVertexAttribute("position",l,ko);let h=hm(i,t,e,n,Oo,Bo,ko,qd);if(h){let u=new F;xr.getBarycoord(qd,Oo,Bo,ko,u),s&&(i.getVertexAttribute("uv",o,zo),i.getVertexAttribute("uv",c,Ho),i.getVertexAttribute("uv",l,Vo),h.uv=new xt().addScaledVector(zo,u.x).addScaledVector(Ho,u.y).addScaledVector(Vo,u.z)),r&&(i.getVertexAttribute("uv1",o,zo),i.getVertexAttribute("uv1",c,Ho),i.getVertexAttribute("uv1",l,Vo),h.uv1=new xt().addScaledVector(zo,u.x).addScaledVector(Ho,u.y).addScaledVector(Vo,u.z)),a&&(i.getVertexAttribute("normal",o,Gd),i.getVertexAttribute("normal",c,Wd),i.getVertexAttribute("normal",l,Xd),h.normal=new F().addScaledVector(Gd,u.x).addScaledVector(Wd,u.y).addScaledVector(Xd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new F,materialIndex:0};xr.getNormal(Oo,Bo,ko,d.normal),h.face=d,h.barycoord=u}return h}var jr=new be,Yd=new be,Zd=new be,$d=new be,Qr=new be,qo=new F,Ih=new ai,Jd=new te,Ph=new vr,va=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(s),t.ray.intersectsSphere(Ih)!==!1&&(Jd.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&Ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ph)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Qr),n.x=Qr.x,n.y=Qr.y,n.z=Qr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Yd.fromBufferAttribute(s.attributes.skinIndex,t),Zd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(jr.copy(e),e.set(0,0,0,0)):(jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Zd.getComponent(r);if(a!==0){let o=Yd.getComponent(r);$d.copy(jr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector($d,a)}}return e.isVector4&&(e.w=jr.w),e.applyMatrix4(this.bindMatrixInverse)}},yr=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends An{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ge,h=Ge,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new te,um=new te,ya=class i{constructor(t=[],e=[]){this.uuid=Gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:um;Kd.multiplyMatrices(o,e[r]),Kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Si(e,t,t,zn,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new yr),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},es=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new te,jd=new te,Yo=[],Qd=new ri,dm=new te,ta=new ue,ea=new ai,Ma=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Qd.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),ea.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),t.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),jd.multiplyMatrices(n,or),ta.matrixWorld=jd,ta.raycast(t,Yo);for(let a=0,o=Yo.length;a<o;a++){let c=Yo[a];c.instanceId=r,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Lr,Rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ai,fm=new xt(.5,.5),Zo=new F,ns=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],m=r[10],p=r[11],v=r[12],b=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-v).normalize(),s[1].setComponents(l+a,f+h,p+g,R+v).normalize(),s[2].setComponents(l+o,f+u,p+M,R+b).normalize(),s[3].setComponents(l-o,f-u,p-M,R-b).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,R-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-S).normalize(),e===Wn)s[5].setComponents(l+c,f+d,p+m,R+S).normalize();else if(e===fr)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=fm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new te,_c=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vc=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new te,Hh=new vr,$o=new ai,Jo=new F,Sa=class extends un{constructor(t=new $e,e=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;ef.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(ef);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let m=l.getX(g);Jo.fromBufferAttribute(u,m),nf(Jo,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Jo.fromBufferAttribute(u,g),nf(Jo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nf(i,t,e,n,s,r,a){let o=Hh.distanceSqToPoint(i);if(o<e){let c=new F;Hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends An{constructor(t=[],e=Vi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends An{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends An{constructor(t,e,n=oi,s,r,a,o=Ge,c=Ge,l,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends Hi{constructor(t,e=oi,n=Vi,s,r,a=Ge,o=Ge,c,l=vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(M,m,p,v,b,S,R,w,_,E,N){let P=S/_,U=R/E,X=S/2,k=R/2,O=w/2,z=_+1,j=E+1,q=0,H=0,Z=new F;for(let nt=0;nt<j;nt++){let mt=nt*U-k;for(let Tt=0;Tt<z;Tt++){let Xt=Tt*P-X;Z[M]=Xt*v,Z[m]=mt*b,Z[p]=O,l.push(Z.x,Z.y,Z.z),Z[M]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Tt/_),u.push(1-nt/E),q+=1}}for(let nt=0;nt<E;nt++)for(let mt=0;mt<_;mt++){let Tt=d+mt+z*nt,Xt=d+mt+z*(nt+1),et=d+(mt+1)+z*(nt+1),yt=d+(mt+1)+z*nt;c.push(Tt,Xt,yt),c.push(Xt,et,yt),H+=6}o.addGroup(f,H,N),f+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wi=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],m=n/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function v(){let S=new F,R=new F,w=0,_=(e-t)/n;for(let E=0;E<=r;E++){let N=[],P=E/r,U=P*(e-t)+t;for(let X=0;X<=s;X++){let k=X/s,O=k*c+o,z=Math.sin(O),j=Math.cos(O);R.x=U*z,R.y=-P*n+m,R.z=U*j,u.push(R.x,R.y,R.z),S.set(z,_,j).normalize(),d.push(S.x,S.y,S.z),f.push(k,1-P),N.push(g++)}M.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let P=M[N][E],U=M[N+1][E],X=M[N+1][E+1],k=M[N][E+1];(t>0||N!==0)&&(h.push(P,U,k),w+=3),(e>0||N!==r-1)&&(h.push(U,X,k),w+=3)}l.addGroup(p,w,0),p+=w}function b(S){let R=g,w=new xt,_=new F,E=0,N=S===!0?t:e,P=S===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),g++;let U=g;for(let X=0;X<=s;X++){let O=X/s*c+o,z=Math.cos(O),j=Math.sin(O);_.x=N*j,_.y=m*P,_.z=N*z,u.push(_.x,_.y,_.z),d.push(0,P,0),w.x=z*.5+.5,w.y=j*.5*P+.5,f.push(w.x,w.y),g++}for(let X=0;X<s;X++){let k=R+X,O=U+X;S===!0?h.push(O,O+1,k):h.push(O+1,O,k),E+=3}l.addGroup(p,E,S===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xt:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new te;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yc=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sf=new F,rf=new F,Lh=new Mu,Dh=new Mu,Nh=new Mu,Mc=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(rf.subVectors(s[0],s[1]).add(s[0]),l=rf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),Lh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,M,m),Dh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,M,m),Nh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Dh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Nh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Lh.calc(c),Dh.calc(c),Nh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function af(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function pm(i,t){let e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function ia(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function xm(i,t){let e=1-i;return e*e*e*t}function _m(i,t){let e=1-i;return 3*e*e*i*t}function vm(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function sa(i,t,e,n,s){return xm(i,t)+_m(i,e)+vm(i,n)+ym(i,s)}var Ta=class extends Bn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends Bn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y),sa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Bn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Bn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Bn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y),ia(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(af(o,c.x,l.x,h.x,u.x),af(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Mc,CubicBezierCurve:Ta,CubicBezierCurve3:Sr,EllipseCurve:Mr,LineCurve:Aa,LineCurve3:Rs,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Ia}),br=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends br{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ra(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ta(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Mr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Pa{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}};function Mm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Tm(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return La(r,a,e,o,c,l,0),a}function sp(i,t,e,n,s){let r;if(s===Om(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=of(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=of(a/n|0,i[a],i[a+1],r);return r&&Er(r,r.next)&&(Na(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Er(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?bm(i,n,s,r):Sm(i)){t.push(c.i,i.i,l.i),Na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=wm(Cs(i),t),La(i,t,e,n,s,r,2)):a===2&&Em(i,t,e,n,s,r):La(Cs(i),t,e,n,s,r,1);break}}}function Sm(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&na(s,o,r,c,a,l,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),M=Math.max(o,c,l),m=Math.max(h,u,d),p=Vh(f,g,t,e,n),v=Vh(M,m,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=p&&S&&S.z<=v;){if(b.x>=f&&b.x<=M&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&na(o,h,c,u,l,d,b.x,b.y)&&Ve(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&na(o,h,c,u,l,d,S.x,S.y)&&Ve(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=M&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&na(o,h,c,u,l,d,b.x,b.y)&&Ve(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&na(o,h,c,u,l,d,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function wm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Er(n,s)&&ap(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Em(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let c=op(a,o);a=Cs(a,a.next),c=Cs(c,c.next),La(a,t,e,n,s,r,0),La(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=sp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Dm(l))}s.sort(Am);for(let r=0;r<s.length;r++)e=Rm(s[r],e);return e}function Am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rm(i,t){let e=Cm(i,t);if(!e)return t;let n=op(e,i);return Cs(n,n.next),Cs(e,e.next)}function Cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Er(i,e))return e;do{if(Er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Im(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Im(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Pm(i,t,e,n){let s=i;do s.z===0&&(s.z=Vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function na(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&rp(i,t,e,n,s,r,a,o)}function Nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Um(i,t)&&(Da(i,t)&&Da(t,i)&&Fm(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Er(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Er(i,t){return i.x===t.x&&i.y===t.y}function ap(i,t,e,n){let s=jo(Ve(i,t,e)),r=jo(Ve(i,t,n)),a=jo(Ve(e,n,i)),o=jo(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Ko(i,e,t)||r===0&&Ko(i,n,t)||a===0&&Ko(e,i,n)||o===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jo(i){return i>0?1:i<0?-1:0}function Um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function op(i,t){let e=Gh(i.i,i.x,i.y),n=Gh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function of(i,t,e,n){let s=Gh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wh=class{static triangulate(t,e,n=2){return Mm(t,e,n)}},Es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cf(t),lf(n,t);let a=t.length;e.forEach(cf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,lf(n,e[c]);let o=Wh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function cf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ua=class i extends $e{constructor(t=new wr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bm,b,S=!1,R,w,_,E;if(p){b=p.getSpacedPoints(h),S=!0,d=!1;let ct=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,ct),w=new F,_=new F,E=new F}d||(m=0,f=0,g=0,M=0);let N=o.extractPoints(l),P=N.shape,U=N.holes;!Es.isClockWise(P)&&(P=P.reverse());for(let ct=0,St=U.length;ct<St;ct++){let _t=U[ct];Es.isClockWise(_t)&&(U[ct]=_t.reverse())}function k(ct){let _t=10000000000000001e-36,pt=ct[0];for(let bt=1;bt<=ct.length;bt++){let Ft=bt%ct.length,It=ct[Ft],ce=It.x-pt.x,pe=It.y-pt.y,ae=ce*ce+pe*pe,G=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(pt.x),Math.abs(pt.y)),Be=_t*G*G;if(ae<=Be){ct.splice(Ft,1),bt--;continue}pt=It}}k(P),U.forEach(k);let O=U.length,z=P;for(let ct=0;ct<O;ct++){let St=U[ct];P=P.concat(St)}function j(ct,St,_t){return St||Jt("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(St,_t)}let q=P.length;function H(ct,St,_t){let pt,bt,Ft,It=ct.x-St.x,ce=ct.y-St.y,pe=_t.x-ct.x,ae=_t.y-ct.y,G=It*It+ce*ce,Be=It*ae-ce*pe;if(Math.abs(Be)>Number.EPSILON){let se=Math.sqrt(G),Ae=Math.sqrt(pe*pe+ae*ae),wt=St.x-ce/se,De=St.y+It/se,Ht=_t.x-ae/Ae,D=_t.y+pe/Ae,y=((Ht-wt)*ae-(D-De)*pe)/(It*ae-ce*pe);pt=wt+It*y-ct.x,bt=De+ce*y-ct.y;let x=pt*pt+bt*bt;if(x<=2)return new xt(pt,bt);Ft=Math.sqrt(x/2)}else{let se=!1;It>Number.EPSILON?pe>Number.EPSILON&&(se=!0):It<-Number.EPSILON?pe<-Number.EPSILON&&(se=!0):Math.sign(ce)===Math.sign(ae)&&(se=!0),se?(pt=-ce,bt=It,Ft=Math.sqrt(G)):(pt=It,bt=ce,Ft=Math.sqrt(G/2))}return new xt(pt/Ft,bt/Ft)}let Z=[];for(let ct=0,St=z.length,_t=St-1,pt=ct+1;ct<St;ct++,_t++,pt++)_t===St&&(_t=0),pt===St&&(pt=0),Z[ct]=H(z[ct],z[_t],z[pt]);let nt=[],mt,Tt=Z.concat();for(let ct=0,St=O;ct<St;ct++){let _t=U[ct];mt=[];for(let pt=0,bt=_t.length,Ft=bt-1,It=pt+1;pt<bt;pt++,Ft++,It++)Ft===bt&&(Ft=0),It===bt&&(It=0),mt[pt]=H(_t[pt],_t[Ft],_t[It]);nt.push(mt),Tt=Tt.concat(mt)}let Xt;if(m===0)Xt=Es.triangulateShape(z,U);else{let ct=[],St=[];for(let _t=0;_t<m;_t++){let pt=_t/m,bt=f*Math.cos(pt*Math.PI/2),Ft=g*Math.sin(pt*Math.PI/2)+M;for(let It=0,ce=z.length;It<ce;It++){let pe=j(z[It],Z[It],Ft);qt(pe.x,pe.y,-bt),pt===0&&ct.push(pe)}for(let It=0,ce=O;It<ce;It++){let pe=U[It];mt=nt[It];let ae=[];for(let G=0,Be=pe.length;G<Be;G++){let se=j(pe[G],mt[G],Ft);qt(se.x,se.y,-bt),pt===0&&ae.push(se)}pt===0&&St.push(ae)}}Xt=Es.triangulateShape(ct,St)}let et=Xt.length,yt=g+M;for(let ct=0;ct<q;ct++){let St=d?j(P[ct],Tt[ct],yt):P[ct];S?(_.copy(R.normals[0]).multiplyScalar(St.x),w.copy(R.binormals[0]).multiplyScalar(St.y),E.copy(b[0]).add(_).add(w),qt(E.x,E.y,E.z)):qt(St.x,St.y,0)}for(let ct=1;ct<=h;ct++)for(let St=0;St<q;St++){let _t=d?j(P[St],Tt[St],yt):P[St];S?(_.copy(R.normals[ct]).multiplyScalar(_t.x),w.copy(R.binormals[ct]).multiplyScalar(_t.y),E.copy(b[ct]).add(_).add(w),qt(E.x,E.y,E.z)):qt(_t.x,_t.y,u/h*ct)}for(let ct=m-1;ct>=0;ct--){let St=ct/m,_t=f*Math.cos(St*Math.PI/2),pt=g*Math.sin(St*Math.PI/2)+M;for(let bt=0,Ft=z.length;bt<Ft;bt++){let It=j(z[bt],Z[bt],pt);qt(It.x,It.y,u+_t)}for(let bt=0,Ft=U.length;bt<Ft;bt++){let It=U[bt];mt=nt[bt];for(let ce=0,pe=It.length;ce<pe;ce++){let ae=j(It[ce],mt[ce],pt);S?qt(ae.x,ae.y+b[h-1].y,b[h-1].x+_t):qt(ae.x,ae.y,u+_t)}}}Pt(),zt();function Pt(){let ct=s.length/3;if(d){let St=0,_t=q*St;for(let pt=0;pt<et;pt++){let bt=Xt[pt];Ce(bt[2]+_t,bt[1]+_t,bt[0]+_t)}St=h+m*2,_t=q*St;for(let pt=0;pt<et;pt++){let bt=Xt[pt];Ce(bt[0]+_t,bt[1]+_t,bt[2]+_t)}}else{for(let St=0;St<et;St++){let _t=Xt[St];Ce(_t[2],_t[1],_t[0])}for(let St=0;St<et;St++){let _t=Xt[St];Ce(_t[0]+q*h,_t[1]+q*h,_t[2]+q*h)}}n.addGroup(ct,s.length/3-ct,0)}function zt(){let ct=s.length/3,St=0;At(z,St),St+=z.length;for(let _t=0,pt=U.length;_t<pt;_t++){let bt=U[_t];At(bt,St),St+=bt.length}n.addGroup(ct,s.length/3-ct,1)}function At(ct,St){let _t=ct.length;for(;--_t>=0;){let pt=_t,bt=_t-1;bt<0&&(bt=ct.length-1);for(let Ft=0,It=h+m*2;Ft<It;Ft++){let ce=q*Ft,pe=q*(Ft+1),ae=St+pt+ce,G=St+bt+ce,Be=St+bt+pe,se=St+pt+pe;Yt(ae,G,Be,se)}}}function qt(ct,St,_t){c.push(ct),c.push(St),c.push(_t)}function Ce(ct,St,_t){jt(ct),jt(St),jt(_t);let pt=s.length/3,bt=v.generateTopUV(n,s,pt-3,pt-2,pt-1);le(bt[0]),le(bt[1]),le(bt[2])}function Yt(ct,St,_t,pt){jt(ct),jt(St),jt(pt),jt(St),jt(_t),jt(pt);let bt=s.length/3,Ft=v.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);le(Ft[0]),le(Ft[1]),le(Ft[3]),le(Ft[1]),le(Ft[2]),le(Ft[3])}function jt(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function le(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return km(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sc[s.type]().fromJSON(s)),new i(n,t.options)}},Bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,c),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],M=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new xt(a,1-c),new xt(l,1-u),new xt(d,1-g),new xt(M,1-p)]:[new xt(o,1-c),new xt(h,1-u),new xt(f,1-g),new xt(m,1-p)]}};function km(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class i extends $e{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new F,d=new xt,f=new F,g=new F,M=new F,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(g)}for(let v=0;v<=e;v++){let b=n+v*h*s,S=Math.sin(b),R=Math.cos(b);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*S,u.y=t[w].y,u.z=t[w].x*R,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let _=c[3*w+0]*S,E=c[3*w+1],N=c[3*w+0]*R;l.push(_,E,N)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let S=b+v*t.length,R=S,w=S+t.length,_=S+t.length+1,E=S+1;r.push(R,w,E),r.push(_,E,w)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var is=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let b=0;b<l;b++){let S=b*u-r;g.push(S,-v,0),M.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let b=v+l*p,S=v+l*(p+1),R=v+1+l*(p+1),w=v+1+l*p;f.push(b,S,w),f.push(S,R,w)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(M,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Is=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],M=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,S=a+b*o,R=t*Math.cos(S),w=Math.sqrt(t*t-R*R),_=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let N=E/e,P=s+N*r;u.x=-w*Math.cos(P),u.y=R,u.z=w*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(N+_,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],S=h[p][v],R=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(b,S,w),(p!==n-1||c<Math.PI)&&f.push(S,R,w)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(M,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ps=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new F,f=new F,g=new F;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let p=(s+1)*M+m-1,v=(s+1)*(M-1)+m-1,b=(s+1)*(M-1)+m,S=(s+1)*M+m;c.push(p,v,S),c.push(v,b,S)}this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Oa=class i extends $e{constructor(t=new Ca(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new xt,h=new F,u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),p()}function m(b){h=t.getPointAt(b/e,h);let S=a.normals[b],R=a.binormals[b];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,E=Math.sin(_),N=-Math.cos(_);c.x=N*S.x+E*R.x,c.y=N*S.y+E*R.y,c.z=N*S.z+E*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let S=1;S<=s;S++){let R=(s+1)*(b-1)+(S-1),w=(s+1)*b+(S-1),_=(s+1)*b+S,E=(s+1)*(b-1)+S;g.push(R,w,E),g.push(w,_,E)}}function v(){for(let b=0;b<=e;b++)for(let S=0;S<=s;S++)l.x=b/e,l.y=S/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hf(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function hf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var cp={clone:Os,merge:Sn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bc=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ba=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:r=t,o=2*e-n;break;case zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kh:a=t,c=2*n-e;break;case zh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,p=-d*m+2*d*M-d*g,v=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*M+.5*g,S=f*m-f*M;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[l+R]+b*a[c+R]+S*a[u+R];return r}},Ec=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Tc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ac=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[l+g],m=a[c+g],p=f*d+g*2,v=u[p],b=u[p+1],S=t*d+g*2,R=h[S],w=h[S+1],_=Wm(n,e,v,R,s);r[g]=lp(_,M,b,w,m)}return r}};function lp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=lp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qo(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qo(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qo(this.settings)&&(df(this.settings.inTangents,t),df(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&X0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=fc;var rs=class extends kn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ra;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Rc.prototype.ValueTypeName="color";var Cc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="number";var Ic=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ze.slerpFlat(r,0,a,l-o,a,l,c);return r}},za=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends kn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ra;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ha=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new te,ff=new F,pf=new F,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(ff),pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new F,ec=new Ze,gi=new F,Ga=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tc,ec,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new F,mf=new xt,gf=new xt,yn=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,mf,gf),e.subVectors(gf,mf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ah*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xh=class extends Va{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},os=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wa=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qh=class extends Va{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ar=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,hr=1,Rr=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(lr,hr,t,e);s.layers=this.layers,this.add(s);let r=new yn(lr,hr,t,e);r.layers=this.layers,this.add(r);let a=new yn(lr,hr,t,e);a.layers=this.layers,this.add(a);let o=new yn(lr,hr,t,e);o.layers=this.layers,this.add(o);let c=new yn(lr,hr,t,e);c.layers=this.layers,this.add(c);let l=new yn(lr,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",Xm=new RegExp("["+bu+"]","g"),wu="[^"+bu+"]",qm="[^"+bu.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",wu),Zm=/(WCOD+)?/.source.replace("WCOD",qm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Km=new RegExp("^"+Ym+Zm+$m+Jm+"$"),jm=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],Yh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(e.objectIndex)||nc.includes(s)||nc.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Yh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Zh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Eu(i,t,e,n){let s=Qm(n);switch(e){case pu:return i*t;case Lr:return i*t/s.components*s.byteLength;case kc:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case mu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Hc:return i*t*4/s.components*s.byteLength;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:case $c:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Qa:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(i){switch(i){case Mn:case hu:return{byteLength:1,components:1};case Pr:case uu:case Yn:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case oi:case Fc:case Rn:return{byteLength:4,components:1};case du:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ig(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let M=d[f],m=d[g];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,M=d.length;g<M;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ANISOTROPY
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,w_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,I_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,F_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:vg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:bg,color_pars_fragment:wg,color_pars_vertex:Eg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:$g,envmap_vertex:kg,fog_vertex:zg,fog_pars_vertex:Hg,fog_fragment:Vg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:lx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:vx,morphtarget_vertex:yx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:bx,normal_pars_vertex:wx,normal_vertex:Ex,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Ix,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Dx,project_vertex:Nx,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:zx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Zx,tonemapping_fragment:$x,tonemapping_pars_fragment:Jx,transmission_fragment:Kx,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:c_,depth_vert:l_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:w_,meshphong_vert:E_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:I_,points_vert:P_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:F_},io=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=hn),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new ue(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,t,e){return new io(i,{minFilter:Us,generateMipmaps:t,type:Yn,colorSpace:aa,depthBuffer:e})}function Ur(i,t,e){return new dn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:fn,blending:Ls,depthTest:!1,depthWrite:!1})}function up(i){return Ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(i){return Ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O_=256,fp=256,B_=512,Ru=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vl(6/r),16),O_),o=Math.min(2*a,fp),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wl(a,!1,!1),n.texture.minFilter=hn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=k_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vl(s),fp),B_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function k_(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ri={basic:{uniforms:Sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Sn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Sn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Sn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Sn([Dt.points,Dt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Sn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Sn([Dt.common,Dt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Sn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Sn([Dt.sprite,Dt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Sn([Dt.common,Dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Sn([Dt.lights,Dt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ri.physical={uniforms:Sn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Ml={r:0,b:0,g:0},z_=new te,Dp=new ie;Dp.set(-1,0,0,0,1,0,0,0,1);function H_(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,g=null;function M(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Vi||_===ls||_===Ya||_===Za)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let E=R.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==E){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Ru(i)),_.renderTarget=g.fromTexture(w,E,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function p(R){let w=!1,_=M(R);_===null?b(a,o):_&&_.isColor&&(b(_,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,w){let _=M(w);_&&_.isCubeTexture?(l===void 0&&(l=new ue(new Xn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Os(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dp),l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Re,(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ue(new is(2,2),new dn({name:"BackgroundMaterial",uniforms:Os(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function b(R,w){R.getRGB(Ml,Su(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,b(a,o)},render:p,addToRenderList:v,dispose:S}}function V_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,X,k,O,z){let j=!1,q=u(U,O,k,X);r!==q&&(r=q,l(r.object)),j=f(U,O,k,z),j&&g(U,O,k,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(U,X,k,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,X,k,O){let z=O.wireframe===!0,j=n[X.id];j===void 0&&(j={},n[X.id]=j);let q=U.isInstancedMesh===!0?U.id:0,H=j[q];H===void 0&&(H={},j[q]=H);let Z=H[k.id];Z===void 0&&(Z={},H[k.id]=Z);let nt=Z[z];return nt===void 0&&(nt=d(c()),Z[z]=nt),nt}function d(U){let X=[],k=[],O=[];for(let z=0;z<e;z++)X[z]=0,k[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:O,object:U,attributes:{},index:null}}function f(U,X,k,O){let z=r.attributes,j=X.attributes,q=0,H=k.getAttributes();for(let Z in H)if(H[Z].location>=0){let mt=z[Z],Tt=j[Z];if(Tt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Tt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Tt=U.instanceColor)),mt===void 0||mt.attribute!==Tt||Tt&&mt.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(U,X,k,O){let z={},j=X.attributes,q=0,H=k.getAttributes();for(let Z in H)if(H[Z].location>=0){let mt=j[Z];mt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor));let Tt={};Tt.attribute=mt,mt&&mt.data&&(Tt.data=mt.data),z[Z]=Tt,q++}r.attributes=z,r.attributesNum=q,r.index=O}function M(){let U=r.newAttributes;for(let X=0,k=U.length;X<k;X++)U[X]=0}function m(U){p(U,0)}function p(U,X){let k=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;k[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),z[U]!==X&&(i.vertexAttribDivisor(U,X),z[U]=X)}function v(){let U=r.newAttributes,X=r.enabledAttributes;for(let k=0,O=X.length;k<O;k++)X[k]!==U[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function b(U,X,k,O,z,j,q){q===!0?i.vertexAttribIPointer(U,X,k,z,j):i.vertexAttribPointer(U,X,k,O,z,j)}function S(U,X,k,O){M();let z=O.attributes,j=k.getAttributes(),q=X.defaultAttributeValues;for(let H in j){let Z=j[H];if(Z.location>=0){let nt=z[H];if(nt===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let mt=nt.normalized,Tt=nt.itemSize,Xt=t.get(nt);if(Xt===void 0)continue;let et=Xt.buffer,yt=Xt.type,Pt=Xt.bytesPerElement,zt=yt===i.INT||yt===i.UNSIGNED_INT||nt.gpuType===Fc;if(nt.isInterleavedBufferAttribute){let At=nt.data,qt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Ce=nt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Yt=0;Yt<Z.locationSize;Yt++)p(Z.location+Yt,At.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Yt=0;Yt<Z.locationSize;Yt++)m(Z.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Yt=0;Yt<Z.locationSize;Yt++)b(Z.location+Yt,Tt/Z.locationSize,yt,mt,qt*Pt,(Ce+Tt/Z.locationSize*Yt)*Pt,zt)}else{if(nt.isInstancedBufferAttribute){for(let At=0;At<Z.locationSize;At++)p(Z.location+At,nt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<Z.locationSize;At++)m(Z.location+At);i.bindBuffer(i.ARRAY_BUFFER,et);for(let At=0;At<Z.locationSize;At++)b(Z.location+At,Tt/Z.locationSize,yt,mt,Tt*Pt,Tt/Z.locationSize*At*Pt,zt)}}else if(q!==void 0){let mt=q[H];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(Z.location,mt);break;case 3:i.vertexAttrib3fv(Z.location,mt);break;case 4:i.vertexAttrib4fv(Z.location,mt);break;default:i.vertexAttrib1fv(Z.location,mt)}}}}v()}function R(){N();for(let U in n){let X=n[U];for(let k in X){let O=X[k];for(let z in O){let j=O[z];for(let q in j)h(j[q].object),delete j[q];delete O[z]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let X=n[U.id];for(let k in X){let O=X[k];for(let z in O){let j=O[z];for(let q in j)h(j[q].object),delete j[q];delete O[z]}}delete n[U.id]}function _(U){for(let X in n){let k=n[X];for(let O in k){let z=k[O];if(z[U.id]===void 0)continue;let j=z[U.id];for(let q in j)h(j[q].object),delete j[q];delete z[U.id]}}}function E(U){for(let X in n){let k=n[X],O=U.isInstancedMesh===!0?U.id:0,z=k[O];if(z!==void 0){for(let j in z){let q=z[j];for(let H in q)h(q[H].object),delete q[H];delete z[j]}delete k[O],Object.keys(k).length===0&&delete n[X]}}}function N(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function G_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Rn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:w}}function X_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,b=v*4,S=p.clippingState||null;c.value=S,S=h(g,d,b,f);for(let R=0;R!==b;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=c.value,g!==!0||m===null){let p=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==M;++b,S+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var pp=256,q_=3,Y_=20,Np=256,Up=16,Z_=3,$_=new F,J_=new Kt,El=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(J_));let m=new Rr(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,vl(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===ls?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wl(t,!1,!1),n=Math.log2(t)-q_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=j_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Z_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function K_(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function j_(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function Q_(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ya||f===Za)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new io(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",l),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ya||f===Za,M=f===Vi||f===ls;if(g||M){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new El(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||M&&v&&c(v)?(n===null&&(n=new El(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ya?d.mapping=Vi:f===Za&&(d.mapping=ls),d}function c(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ev(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function nv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function u(g){let M=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=M!==null?M.count:m.count-1,b=m.count>=65535?xa:ga,S=new b(Math.ceil(v/3)*6,1),R=S.array;if(M!==null){let _=M.array;p=M.version;for(let E=0,N=0;E<v;E+=3){let P=_[E+0],U=_[E+1],X=_[E+2];R[N++]=P,R[N++]=U,R[N++]=U,R[N++]=X,R[N++]=X,R[N++]=P}}else{p=m.version;for(let _=0,E=0;_<v;_+=3){let N=_+0,P=_+1,U=_+2;R[E++]=N,R[E++]=P,R[E++]=P,R[E++]=U,R[E++]=U,R[E++]=N}}S.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,S)}function d(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function iv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let m=0;m<f;m++)M+=d[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rv(i,t,e){let n=new WeakMap,s=new be;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),M===!0&&(b=3);let S=o.attributes.position.count*b,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*R*4*u),_=new ha(w,S,R,u);_.type=Rn,_.needsUpdate=!0;let E=b*4;for(let P=0;P<u;P++){let U=m[P],X=p[P],k=v[P],O=S*R*4*P;for(let z=0;z<U.count;z++){let j=z*E;f===!0&&(s.fromBufferAttribute(U,z),w[O+j+0]=s.x,w[O+j+1]=s.y,w[O+j+2]=s.z,w[O+j+3]=0),g===!0&&(s.fromBufferAttribute(X,z),w[O+j+4]=s.x,w[O+j+5]=s.y,w[O+j+6]=s.z,w[O+j+7]=0),M===!0&&(s.fromBufferAttribute(k,z),w[O+j+8]=s.x,w[O+j+9]=s.y,w[O+j+10]=s.z,w[O+j+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new xt(S,R)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function av(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ov={[eu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};function cv(i,t,e,n,s,r){let a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new $e;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,u),f=new Wa(-1,1,1,-1,0,1),g=null,M=null,m=!1,p,v=null,b=[],S=!1,R=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),c!==null&&c.setSize(w,_);for(let E=0;E<b.length;E++){let N=b[E];N.setSize&&N.setSize(w,_)}},this.setEffects=function(w){b=w,S=b.length>0&&b[0].isRenderPass===!0;let _=a.width,E=a.height;b.length>0&&o===null&&(o=new On(_,E,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new On(_,E,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&b.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new Hi(_,E),r===!0&&(l.format=Ti,l.type=Fs)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<b.length;P++){let U=b[P];U.setSize&&U.setSize(_,E),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(w,_){if(m||w.toneMapping===Ei&&b.length===0)return!1;if(v=_,_!==null){let E=_.width,N=_.height;(a.width!==E||a.height!==N)&&this.setSize(E,N)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Ei,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=p,m=!0;let _=performance.now(),E=(_-R)/1e3;R=_;let N=a,P=o;for(let U=0;U<b.length;U++){let X=b[U];X.enabled!==!1&&(X.render(w,P,N,E),X.needsSwap!==!1&&(N=P,P=P===o?c:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,u.defines={},xe.getTransfer(g)===Re&&(u.defines.SRGB_TRANSFER="");let U=ov[M];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fp=new An,Op=new Hi(1,1),Bp=new wa(1),kp=new ha,zp=new ua,Hp=new ba,mp=[],gp=[],xp=new Float32Array(16),_p=new Float32Array(9),vp=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),sn(e,n)}}function pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),sn(e,n)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),sn(e,n)}}function gv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=_u,i.needsUpdate=!0),i}function wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(Op):r=Fp,e.setTexture2D(t||r,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(Bp):r=Hp,e.setTextureCube(t||r,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function Rv(i){switch(i){case 5126:return lv;case 35664:return hv;case 35665:return uv;case 35666:return dv;case 35674:return fv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return Mv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Cv(i,t){i.uniform1fv(this.addr,t)}function Iv(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Pv(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Lv(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Dv(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nv(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Uv(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fv(i,t){i.uniform1iv(this.addr,t)}function Ov(i,t){i.uniform2iv(this.addr,t)}function Bv(i,t){i.uniform3iv(this.addr,t)}function kv(i,t){i.uniform4iv(this.addr,t)}function zv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Vv(i,t){i.uniform3uiv(this.addr,t)}function Gv(i,t){i.uniform4uiv(this.addr,t)}function Wv(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(Op):a=Fp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xv(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zp,r[a])}function qv(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(Bp):a=Hp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kp,r[a])}function Zv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return zv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}var Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rv(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},Pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function yp(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){let n=i.name,s=n.length;for(Tu.lastIndex=0;;){let r=Tu.exec(n),a=Tu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yp(e,l===void 0?new Cu(o,i,t):new Iu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Pu(o),yp(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);$v(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jv=37297,Kv=0;function jv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sp=new ie;function Qv(i){xe._getMatrix(Sp,xe.workingColorSpace,i);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jv(i.getShaderSource(t),o)}else return r}function ty(i,t){let e=Qv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[eu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[su]:"ACESFilmic",[au]:"AgX",[ou]:"Neutral",[ru]:"Custom"};function ny(i,t){let e=ey[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new F;function iy(){xe.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function ry(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function no(i){return i!==""}function wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(oy,cy)}function cy(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(ly,hy)}function hy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uy={[qa]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function dy(i){return uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[ls]:"ENVMAP_MODE_REFRACTION"};function py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":my[i.combine]||"ENVMAP_BLENDING_NONE"}function xy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=dy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=py(e),u=gy(e),d=sy(e),f=ry(r),g=s.createProgram(),M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),m.length>0&&(m+=`
`)):(M=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?re.tonemapping_pars_fragment:"",e.toneMapping!==Ei?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=Lu(a),a=wp(a,e),a=Ep(a,e),o=Lu(o),o=wp(o,e),o=Ep(o,e),a=Tp(a),o=Tp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+M+a,b=p+m+o,S=Mp(s,s.VERTEX_SHADER,v),R=Mp(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(R)||"",O=U.trim(),z=X.trim(),j=k.trim(),q=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,R);else{let Z=bp(s,S,"vertex"),nt=bp(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+Z+`
`+nt)}else O!==""?$t("WebGLProgram: Program Info Log:",O):(z===""||j==="")&&(H=!1);H&&(P.diagnostics={runnable:q,programLog:O,vertexShader:{log:z,prefix:M},fragmentShader:{log:j,prefix:m}})}s.deleteShader(S),s.deleteShader(R),_=new Nr(s,g),E=ay(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Jv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var _y=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nu(t),e.set(t,n)),n}},Nu=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function vy(i){return i===hs||i===Qa||i===to}function yy(i,t,e,n,s,r){let a=new da,o=new Du,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,E,N,P,U,X){let k=P.fog,O=U.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||z,j),H=d[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,mt=nt!==void 0?nt.length:0,Tt=0;O.morphAttributes.position!==void 0&&(Tt=1),O.morphAttributes.normal!==void 0&&(Tt=2),O.morphAttributes.color!==void 0&&(Tt=3);let Xt,et,yt,Pt;if(H){let Lt=Ri[H];Xt=Lt.vertexShader,et=Lt.fragmentShader}else{Xt=_.vertexShader,et=_.fragmentShader;let Lt=o.getVertexShaderStage(_),he=o.getFragmentShaderStage(_);o.update(_,Lt,he),yt=Lt.id,Pt=he.id}let zt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),qt=U.isInstancedMesh===!0,Ce=U.isBatchedMesh===!0,Yt=!!_.map,jt=!!_.matcap,le=!!q,ct=le&&q.isPMREMTexture===!0,St=!!_.aoMap,_t=!!_.lightMap,pt=!!_.bumpMap&&_.wireframe===!1,bt=!!_.normalMap,Ft=!!_.displacementMap,It=!!_.emissiveMap,ce=!!_.metalnessMap,pe=!!_.roughnessMap,ae=_.anisotropy>0,G=_.clearcoat>0,Be=_.diffuseRoughness>0,se=_.dispersion>0,Ae=_.retroreflectivity>0,wt=_.iridescence>0,De=_.sheen>0,Ht=_.transmission>0,D=ae&&!!_.anisotropyMap,y=G&&!!_.clearcoatMap,x=G&&!!_.clearcoatNormalMap,A=G&&!!_.clearcoatRoughnessMap,I=Be&&!!_.diffuseRoughnessMap,L=wt&&!!_.iridescenceMap,B=wt&&!!_.iridescenceThicknessMap,J=De&&!!_.sheenColorMap,V=De&&!!_.sheenRoughnessMap,$=!!_.specularMap,st=!!_.specularColorMap,lt=!!_.specularIntensityMap,C=Ht&&!!_.transmissionMap,Y=Ht&&!!_.thicknessMap,rt=!!_.gradientMap,dt=!!_.alphaMap,ft=_.alphaTest>0,gt=!!_.alphaHash,Wt=!!_.extensions,ht=Ei;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ne=ct?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Gt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Xt,fragmentShader:et,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:Ce,batchingColor:Ce&&U._colorsTexture!==null,instancing:qt,instancingColor:qt&&U.instanceColor!==null,instancingMorph:qt&&U.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:jt,envMap:le,envMapMode:le&&q.mapping,envMapPMREM:ct,envMapMaxLod:ct?ne.length-1:null,envMapSize:ct?ne[0].width:null,aoMap:St,lightMap:_t,bumpMap:pt,normalMap:bt,displacementMap:Ft,emissiveMap:It,normalMapObjectSpace:bt&&_.normalMapType===Gf,normalMapTangentSpace:bt&&_.normalMapType===_l,packedNormalMap:bt&&_.normalMapType===_l&&vy(_.normalMap.format),metalnessMap:ce,roughnessMap:pe,anisotropy:ae,anisotropyMap:D,clearcoat:G,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:A,diffuseRoughness:Be,diffuseRoughnessMap:I,dispersion:se,retroreflection:Ae,iridescence:wt,iridescenceMap:L,iridescenceThicknessMap:B,sheen:De,sheenColorMap:J,sheenRoughnessMap:V,specularMap:$,specularColorMap:st,specularIntensityMap:lt,transmission:Ht,transmissionMap:C,thicknessMap:Y,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:gt,combine:_.combine,mapUv:Yt&&f(_.map.channel),aoMapUv:St&&f(_.aoMap.channel),lightMapUv:_t&&f(_.lightMap.channel),bumpMapUv:pt&&f(_.bumpMap.channel),normalMapUv:bt&&f(_.normalMap.channel),displacementMapUv:Ft&&f(_.displacementMap.channel),emissiveMapUv:It&&f(_.emissiveMap.channel),metalnessMapUv:ce&&f(_.metalnessMap.channel),roughnessMapUv:pe&&f(_.roughnessMap.channel),anisotropyMapUv:D&&f(_.anisotropyMap.channel),clearcoatMapUv:y&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:L&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:B&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:J&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:st&&f(_.specularColorMap.channel),specularIntensityMapUv:lt&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:dt&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(bt||ae),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Yt||dt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&bt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qn,flipSided:_.side===fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function M(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(E,_),p(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let E=d[_.type],N;if(E){let P=Ri[E];N=cp.clone(P.uniforms)}else N=_.uniforms;return N}function b(_,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new xy(i,E,_,s),l.push(N),h.set(E,N)),N}function S(_){if(--_.usedTimes===0){let E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:w}}function My(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,m,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function c(d,f,g,M,m,p,v){v.reversedDepth===!0&&(m=-m);let b=o(d,f,g,M,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(d,f,g,M,m,p){let v=o(d,f,g,M,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Sy),n.length>1&&n.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function by(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cp,i.set(n,[a])):s>=r.length?(a=new Cp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ry(i){let t=new wy,e=Ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new te,a=new te;function o(l){let h=0,u=0,d=0,f=0,g=0,M=0,m=0,p=0,v=0,b=0,S=0,R=0,w=0,_=0,E=0,N=0;l.sort(Ay);for(let U=0,X=l.length;U<X;U++){let k=l[U],O=k.color,z=k.intensity,j=k.distance,q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===hs?q=k.shadow.map.texture:q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(k.isSunLight){let H=t.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,nt=e.get(k);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=q;let mt=Z.getViewportCount();for(let Tt=0;Tt<mt;Tt++)n.sunShadowMatrix[M+Tt]=Z.getMatrix(Tt),n.sunShadowCascade[M+Tt]=Z._cascadeData[Tt];M+=mt,g++}n.sun[f]=H,f++}else if(k.isDirectionalLight){let H=t.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Z=k.shadow,nt=e.get(k);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=k.shadow.matrix,R++}n.directional[m]=H,m++}else if(k.isSpotLight){let H=t.get(k);H.position.setFromMatrixPosition(k.matrixWorld),H.color.copy(O).multiplyScalar(z),H.distance=j,H.coneCos=Math.cos(k.angle),H.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),H.decay=k.decay,n.spot[v]=H;let Z=k.shadow;if(k.map&&(n.spotLightMap[E]=k.map,E++,Z.updateMatrices(k),k.castShadow&&N++),n.spotLightMatrix[v]=Z.matrix,k.castShadow){let nt=e.get(k);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,n.spotShadow[v]=nt,n.spotShadowMap[v]=q,_++}v++}else if(k.isRectAreaLight){let H=t.get(k);H.color.copy(O).multiplyScalar(z),H.halfWidth.set(k.width*.5,0,0),H.halfHeight.set(0,k.height*.5,0),n.rectArea[b]=H,b++}else if(k.isPointLight){let H=t.get(k);if(H.color.copy(k.color).multiplyScalar(k.intensity),H.distance=k.distance,H.decay=k.decay,k.castShadow){let Z=k.shadow,nt=e.get(k);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,n.pointShadow[p]=nt,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=k.shadow.matrix,w++}n.point[p]=H,p++}else if(k.isHemisphereLight){let H=t.get(k);H.skyColor.copy(k.color).multiplyScalar(z),H.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[S]=H,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==b||P.hemiLength!==S||P.numSunShadows!==g||P.numDirectionalShadows!==R||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=b,P.hemiLength=S,P.numSunShadows=g,P.numDirectionalShadows=R,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=E,n.version=Ty++)}function c(l,h){let u=0,d=0,f=0,g=0,M=0,m=0,p=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let S=l[v];if(S.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(S.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Ip(i){let t=new Ry(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Cy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ip(i),t.set(s,[o])):r>=a.length?(o=new Ip(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`,Ly=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Dy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Pp=new te,eo=new F,Au=new F;function Ny(i,t,e){let n=new ns,s=new xt,r=new xt,a=new be,o=new Ba,c=new ka,l={},h=e.maxTextureSize,u={[cs]:fn,[fn]:cs,[qn]:qn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Iy,fragmentShader:Py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let p=this.type;this.render=function(w,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===vf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ls),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=p!==this.type;k&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=w.length;O<z;O++){let j=w[O],q=j.shadow;if(q===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let H=q.getFrameExtents();s.multiply(H),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,q.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||k===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Cr){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new On(s.x,s.y,{format:hs,type:Yn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new Hi(s.x,s.y,Rn),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=vi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge}else j.isPointLight?(q.map=new io(s.x),q.map.depthTexture=new wa(s.x,oi)):(q.map=new On(s.x,s.y),q.map.depthTexture=new Hi(s.x,s.y,oi)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=vi,this.type===qa?(q.map.depthTexture.compareFunction=Z?xu:gu,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let nt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,E);let mt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Tt=0;Tt<nt;Tt++){let Xt=q.getCamera(Tt);if(j.isPointLight){let et=q.camera,yt=q.matrix,Pt=j.distance||et.far;Pt!==et.far&&(et.far=Pt,et.updateProjectionMatrix()),eo.setFromMatrixPosition(j.matrixWorld),et.position.copy(eo),Au.copy(et.position),Au.add(Ly[Tt]),et.up.copy(Dy[Tt]),et.lookAt(Au),et.updateMatrixWorld(),yt.makeTranslation(-eo.x,-eo.y,-eo.z),Pp.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Pp,et.coordinateSystem,et.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(q.map),i.clear());let et=q.getViewport(Tt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),X.viewport(a)}n=q.getFrustum(Tt),S(_,E,Xt,j,mt,this.type)}q.isPointLightShadow!==!0&&this.type===Cr&&v(q,E),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,U)};function v(w,_){let E=t.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new On(s.x,s.y,{format:hs,type:Yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,f,M,null)}function b(w,_,E,N){let P=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)P=U;else if(P=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=P.uuid,k=_.uuid,O=l[X];O===void 0&&(O={},l[X]=O);let z=O[k];z===void 0&&(z=P.clone(),O[k]=z,_.addEventListener("dispose",R)),P=z}if(P.visible=_.visible,P.wireframe=_.wireframe,N===Cr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=E}return P}function S(w,_,E,N,P,U){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let O=t.update(w),z=w.material;if(Array.isArray(z)){let j=O.groups;for(let q=0,H=j.length;q<H;q++){let Z=j[q],nt=z[Z.materialIndex];if(nt&&nt.visible){let mt=b(w,nt,N,U);w.onBeforeShadow(i,w,_,E,O,mt,Z),i.renderBufferDirect(E,null,O,mt,w,Z),w.onAfterShadow(i,w,_,E,O,mt,Z)}}}else if(z.visible){let j=b(w,z,N,U);w.onBeforeShadow(i,w,_,E,O,j,null),i.renderBufferDirect(E,null,O,j,w,null),w.onAfterShadow(i,w,_,E,O,j,null)}}let k=w.children;for(let O=0,z=k.length;O<z;O++)S(k[O],_,E,N,P,U)}function R(w){w.target.removeEventListener("dispose",R);for(let E in l){let N=l[E],P=w.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Uy(i,t){function e(){let C=!1,Y=new be,rt=null,dt=new be(0,0,0,0);return{setMask:function(ft){rt!==ft&&!C&&(i.colorMask(ft,ft,ft,ft),rt=ft)},setLocked:function(ft){C=ft},setClear:function(ft,gt,Wt,ht,ne){ne===!0&&(ft*=ht,gt*=ht,Wt*=ht),Y.set(ft,gt,Wt,ht),dt.equals(Y)===!1&&(i.clearColor(ft,gt,Wt,ht),dt.copy(Y))},reset:function(){C=!1,rt=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,rt=null,dt=null,ft=null;return{setReversed:function(gt){if(Y!==gt){let Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Y=gt;let ht=ft;ft=null,this.setClear(ht)}},getReversed:function(){return Y},setTest:function(gt){gt?At(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(gt){rt!==gt&&!C&&(i.depthMask(gt),rt=gt)},setFunc:function(gt){if(Y&&(gt=Qf[gt]),dt!==gt){switch(gt){case rc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=gt}},setLocked:function(gt){C=gt},setClear:function(gt){ft!==gt&&(ft=gt,Y&&(gt=1-gt),i.clearDepth(gt))},reset:function(){C=!1,rt=null,dt=null,ft=null,Y=!1}}}function s(){let C=!1,Y=null,rt=null,dt=null,ft=null,gt=null,Wt=null,ht=null,ne=null;return{setTest:function(Gt){C||(Gt?At(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Gt){Y!==Gt&&!C&&(i.stencilMask(Gt),Y=Gt)},setFunc:function(Gt,Lt,he){(rt!==Gt||dt!==Lt||ft!==he)&&(i.stencilFunc(Gt,Lt,he),rt=Gt,dt=Lt,ft=he)},setOp:function(Gt,Lt,he){(gt!==Gt||Wt!==Lt||ht!==he)&&(i.stencilOp(Gt,Lt,he),gt=Gt,Wt=Lt,ht=he)},setLocked:function(Gt){C=Gt},setClear:function(Gt){ne!==Gt&&(i.clearStencil(Gt),ne=Gt)},reset:function(){C=!1,Y=null,rt=null,dt=null,ft=null,gt=null,Wt=null,ht=null,ne=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,m=!1,p=null,v=null,b=null,S=null,R=null,w=null,_=null,E=new Kt(0,0,0),N=0,P=!1,U=null,X=null,k=null,O=null,z=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=H>=1):Z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=H>=2);let nt=null,mt={},Tt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),et=new be().fromArray(Tt),yt=new be().fromArray(Xt);function Pt(C,Y,rt,dt){let ft=new Uint8Array(4),gt=i.createTexture();i.bindTexture(C,gt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<rt;Wt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Y+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return gt}let zt={};zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(i.DEPTH_TEST),a.setFunc(dr),bt(!1),Ft($h),At(i.CULL_FACE),_t(Ls);function At(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function qt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Ce(C,Y){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[C]===Y?!1:(i.bindFramebuffer(C,Y),d[C]=Y,!0)}function Yt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function jt(C,Y){let rt=g,dt=!1;if(C){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));let ft=C.textures;if(rt.length!==ft.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Wt=ft.length;gt<Wt;gt++)rt[gt]=i.COLOR_ATTACHMENT0+gt;rt.length=ft.length,dt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(rt)}function le(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let ct={[Ns]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ct[bf]=i.MIN,ct[wf]=i.MAX;let St={[Ef]:i.ZERO,[Tf]:i.ONE,[Af]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Qh]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(C,Y,rt,dt,ft,gt,Wt,ht,ne,Gt){if(C===Ls){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(At(i.BLEND),m=!0),C!==yf){if(C!==p||Gt!==P){if((v!==Ns||R!==Ns)&&(i.blendEquation(i.FUNC_ADD),v=Ns,R=Ns),Gt)switch(C){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",C);break}b=null,S=null,w=null,_=null,E.set(0,0,0),N=0,p=C,P=Gt}return}ft=ft||Y,gt=gt||rt,Wt=Wt||dt,(Y!==v||ft!==R)&&(i.blendEquationSeparate(ct[Y],ct[ft]),v=Y,R=ft),(rt!==b||dt!==S||gt!==w||Wt!==_)&&(i.blendFuncSeparate(St[rt],St[dt],St[gt],St[Wt]),b=rt,S=dt,w=gt,_=Wt),(ht.equals(E)===!1||ne!==N)&&(i.blendColor(ht.r,ht.g,ht.b,ne),E.copy(ht),N=ne),p=C,P=!1}function pt(C,Y){C.side===qn?qt(i.CULL_FACE):At(i.CULL_FACE);let rt=C.side===fn;Y&&(rt=!rt),bt(rt),C.blending===Ir&&C.transparent===!1?_t(Ls):_t(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Ft(C){C!==xf?(At(i.CULL_FACE),C!==X&&(C===$h?i.cullFace(i.BACK):C===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),X=C}function It(C){C!==k&&(q&&i.lineWidth(C),k=C)}function ce(C,Y,rt){C?(At(i.POLYGON_OFFSET_FILL),(O!==Y||z!==rt)&&(O=Y,z=rt,a.getReversed()&&(Y=-Y,rt=-rt),i.polygonOffset(Y,rt))):qt(i.POLYGON_OFFSET_FILL)}function pe(C){C?At(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function ae(C){C===void 0&&(C=i.TEXTURE0+j-1),nt!==C&&(i.activeTexture(C),nt=C)}function G(C,Y,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+j-1:rt=nt);let dt=mt[rt];dt===void 0&&(dt={type:void 0,texture:void 0},mt[rt]=dt),(dt.type!==C||dt.texture!==Y)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(C,Y||zt[C]),dt.type=C,dt.texture=Y)}function Be(){let C=mt[nt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function wt(){try{i.texSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function De(){try{i.texSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function D(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function y(){try{i.texStorage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function A(){try{i.texImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function I(){try{i.texImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function L(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function B(C,Y){u[C]!==Y&&(i.pixelStorei(C,Y),u[C]=Y)}function J(C){et.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),et.copy(C))}function V(C){yt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),yt.copy(C))}function $(C,Y){let rt=l.get(Y);rt===void 0&&(rt=new WeakMap,l.set(Y,rt));let dt=rt.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,dt,dt),rt.set(C,dt))}function st(C,Y,rt){let ft=l.get(Y).get(C);c[ft]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,rt),c[ft]=rt)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,mt={},d={},c={},f=new WeakMap,g=[],M=null,m=!1,p=null,v=null,b=null,S=null,R=null,w=null,_=null,E=new Kt(0,0,0),N=0,P=!1,U=null,X=null,k=null,O=null,z=null,et.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:qt,bindFramebuffer:Ce,getBoundFramebuffer:Yt,drawBuffers:jt,useProgram:le,setBlending:_t,setMaterial:pt,setFlipSided:bt,setCullFace:Ft,setLineWidth:It,setPolygonOffset:ce,setScissorTest:pe,activeTexture:ae,bindTexture:G,unbindTexture:Be,compressedTexImage2D:se,compressedTexImage3D:Ae,texImage2D:A,texImage3D:I,pixelStorei:B,getParameter:L,updateUBOMapping:$,uniformBlockBinding:st,texStorage2D:y,texStorage3D:x,texSubImage2D:wt,texSubImage3D:De,compressedTexSubImage2D:Ht,compressedTexSubImage3D:D,scissor:J,viewport:V,reset:lt}}function Fy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(y=>g.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(y,x){return m?new OffscreenCanvas(y,x):ca("canvas")}function v(y,x,A){let I=1,L=D(y);if((L.width>A||L.height>A)&&(I=A/Math.max(L.width,L.height)),I<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let B=Math.floor(I*L.width),J=Math.floor(I*L.height);d===void 0&&(d=p(B,J));let V=x?p(B,J):d;return V.width=B,V.height=J,V.getContext("2d").drawImage(y,0,0,B,J),$t("WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+B+"x"+J+")."),V}else return"data"in y&&$t("WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),y;return y}function b(y){return y.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,x,A,I,L,B=!1){if(y!==null){if(i[y]!==void 0)return i[y];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let J;I&&(J=t.get("EXT_texture_norm16"),J||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=x;if(x===i.RED&&(A===i.FLOAT&&(V=i.R32F),A===i.HALF_FLOAT&&(V=i.R16F),A===i.UNSIGNED_BYTE&&(V=i.R8),A===i.UNSIGNED_SHORT&&J&&(V=J.R16_EXT),A===i.SHORT&&J&&(V=J.R16_SNORM_EXT)),x===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(V=i.R8UI),A===i.UNSIGNED_SHORT&&(V=i.R16UI),A===i.UNSIGNED_INT&&(V=i.R32UI),A===i.BYTE&&(V=i.R8I),A===i.SHORT&&(V=i.R16I),A===i.INT&&(V=i.R32I)),x===i.RG&&(A===i.FLOAT&&(V=i.RG32F),A===i.HALF_FLOAT&&(V=i.RG16F),A===i.UNSIGNED_BYTE&&(V=i.RG8),A===i.UNSIGNED_SHORT&&J&&(V=J.RG16_EXT),A===i.SHORT&&J&&(V=J.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(V=i.RG8UI),A===i.UNSIGNED_SHORT&&(V=i.RG16UI),A===i.UNSIGNED_INT&&(V=i.RG32UI),A===i.BYTE&&(V=i.RG8I),A===i.SHORT&&(V=i.RG16I),A===i.INT&&(V=i.RG32I)),x===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(V=i.RGB8UI),A===i.UNSIGNED_SHORT&&(V=i.RGB16UI),A===i.UNSIGNED_INT&&(V=i.RGB32UI),A===i.BYTE&&(V=i.RGB8I),A===i.SHORT&&(V=i.RGB16I),A===i.INT&&(V=i.RGB32I)),x===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),A===i.UNSIGNED_INT&&(V=i.RGBA32UI),A===i.BYTE&&(V=i.RGBA8I),A===i.SHORT&&(V=i.RGBA16I),A===i.INT&&(V=i.RGBA32I)),x===i.RGB&&(A===i.UNSIGNED_SHORT&&J&&(V=J.RGB16_EXT),A===i.SHORT&&J&&(V=J.RGB16_SNORM_EXT),A===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),A===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),x===i.RGBA){let $=B?oa:xe.getTransfer(L);A===i.FLOAT&&(V=i.RGBA32F),A===i.HALF_FLOAT&&(V=i.RGBA16F),A===i.UNSIGNED_BYTE&&(V=$===Re?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT&&J&&(V=J.RGBA16_EXT),A===i.SHORT&&J&&(V=J.RGBA16_SNORM_EXT),A===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function _(y,x){let A;return y?x===null||x===oi||x===Fs?A=i.DEPTH24_STENCIL8:x===Rn?A=i.DEPTH32F_STENCIL8:x===Pr&&(A=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===Fs?A=i.DEPTH_COMPONENT24:x===Rn?A=i.DEPTH_COMPONENT32F:x===Pr&&(A=i.DEPTH_COMPONENT16),A}function E(y,x){return b(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ge&&y.minFilter!==hn?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function N(y){let x=new WeakRef(y);n.get(y).__ref=x,g.add(x),M.register(y,x,x)}function P(y){let x=n.get(y).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function U(y){k(y.target)}function X(y){O(y.target)}function k(y){y.removeEventListener("dispose",U),P(y),j(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function O(y){y.removeEventListener("dispose",X),P(y),H(y)}function z(){for(let y of g){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):k(x))}g.clear(),u.clear()}function j(y){let x=n.get(y);if(x.__webglInit===void 0)return;let A=y.source,I=f.get(A);if(I){let L=I[x.__cacheKey];L.usedTimes--,L.usedTimes===0&&q(y),Object.keys(I).length===0&&f.delete(A)}n.remove(y)}function q(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let A=y.source,I=f.get(A);delete I[x.__cacheKey],a.memory.textures--}function H(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let A=y.depthTexture;if(A&&A.renderTarget===y&&k(A),y.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(x.__webglFramebuffer[L]))for(let B=0;B<x.__webglFramebuffer[L].length;B++)i.deleteFramebuffer(x.__webglFramebuffer[L][B]);else i.deleteFramebuffer(x.__webglFramebuffer[L]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[L])}else{if(Array.isArray(x.__webglFramebuffer))for(let L=0;L<x.__webglFramebuffer.length;L++)i.deleteFramebuffer(x.__webglFramebuffer[L]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let L=0;L<x.__webglColorRenderbuffer.length;L++)x.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[L]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let I=y.textures;for(let L=0,B=I.length;L<B;L++){let J=n.get(I[L]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(I[L])}n.remove(y)}let Z=0;function nt(){Z=0}function mt(){return Z}function Tt(y){Z=y}function Xt(){let y=Z;return y>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,y}function et(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function yt(y,x){let A=n.get(y);if(y.isVideoTexture&&De(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&A.__version!==y.version){let I=y.image;if(I===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(A,y,x);return}}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+x)}function Pt(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){_t(A,y,x);return}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+x)}function zt(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){_t(A,y,x);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+x)}function At(y,x){let A=n.get(y);if(y.version>0&&A.__version!==y.version){pt(A,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+x)}let qt={[Ts]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[dc]:i.MIRRORED_REPEAT},Ce={[Ge]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[lu]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Hf]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Yt={[Xf]:i.NEVER,[_u]:i.ALWAYS,[qf]:i.LESS,[gu]:i.LEQUAL,[Yf]:i.EQUAL,[xu]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function jt(y,x){let A=x.magFilter,I=x.minFilter;if(x.type===Rn&&x.format!==vi&&x.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((A!==Ge||I!==Ge&&I!==Uc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=Ge,I=I!==Ge&&I!==hn&&x.mipmaps.length>0?Uc:Ge),i.texParameteri(y,i.TEXTURE_WRAP_S,qt[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,qt[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,qt[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Ce[A]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Ce[I]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ge||x.minFilter!==lu&&x.minFilter!==Us||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function le(y,x){let A=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",U),N(x));let I=x.source,L=f.get(I);L===void 0&&(L={},f.set(I,L));let B=et(x);if(B!==y.__cacheKey){L[B]===void 0&&(L[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,A=!0),L[B].usedTimes++;let J=L[y.__cacheKey];J!==void 0&&(L[y.__cacheKey].usedTimes--,J.usedTimes===0&&q(x)),y.__cacheKey=B,y.__webglTexture=L[B].texture}return A}function ct(y,x,A){return Math.floor(Math.floor(y/A)/x)}function St(y,x,A,I){let B=y.updateRanges;if(B.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,A,I,x.data);else{B.sort((lt,C)=>lt.start-C.start);let J=0;for(let lt=1;lt<B.length;lt++){let C=B[J],Y=B[lt],rt=C.start+C.count,dt=ct(Y.start,x.width,4),ft=ct(C.start,x.width,4);Y.start<=rt+1&&dt===ft&&ct(Y.start+Y.count-1,x.width,4)===dt?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++J,B[J]=Y)}B.length=J+1;let V=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let lt=0,C=B.length;lt<C;lt++){let Y=B[lt],rt=Math.floor(Y.start/4),dt=Math.ceil(Y.count/4),ft=rt%x.width,gt=Math.floor(rt/x.width),Wt=dt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,ft,gt,Wt,ht,A,I,x.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,V),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function _t(y,x,A){let I=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(I=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(I=i.TEXTURE_3D);let L=le(y,x),B=x.source;e.bindTexture(I,y.__webglTexture,i.TEXTURE0+A);let J=n.get(B);if(B.version!==J.__version||L===!0){if(e.activeTexture(i.TEXTURE0+A),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ht=xe.getPrimaries(xe.workingColorSpace),ne=x.colorSpace===ci?null:xe.getPrimaries(x.colorSpace),Gt=x.colorSpace===ci||ht===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=v(x.image,!1,s.maxTextureSize);$=Ht(x,$);let st=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),C=w(x.internalFormat,st,lt,x.normalized,x.colorSpace,x.isVideoTexture);jt(I,x);let Y,rt=x.mipmaps,dt=x.isVideoTexture!==!0,ft=J.__version===void 0||L===!0,gt=B.dataReady,Wt=E(x,$);if(x.isDepthTexture)C=_(x.format===Ti,x.type),ft&&(dt?e.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,st,lt,null));else if(x.isDataTexture)if(rt.length>0){dt&&ft&&e.texStorage2D(i.TEXTURE_2D,Wt,C,rt[0].width,rt[0].height);for(let ht=0,ne=rt.length;ht<ne;ht++)Y=rt[ht],dt?gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Y.width,Y.height,st,lt,Y.data):e.texImage2D(i.TEXTURE_2D,ht,C,Y.width,Y.height,0,st,lt,Y.data);x.generateMipmaps=!1}else dt?(ft&&e.texStorage2D(i.TEXTURE_2D,Wt,C,$.width,$.height),gt&&St(x,$,st,lt)):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,st,lt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,C,rt[0].width,rt[0].height,$.depth);for(let ht=0,ne=rt.length;ht<ne;ht++)if(Y=rt[ht],x.format!==zn)if(st!==null)if(dt){if(gt)if(x.layerUpdates.size>0){let Gt=Eu(Y.width,Y.height,x.format,x.type);for(let Lt of x.layerUpdates){let he=Y.data.subarray(Lt*Gt/Y.data.BYTES_PER_ELEMENT,(Lt+1)*Gt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Lt,Y.width,Y.height,1,st,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Y.width,Y.height,$.depth,st,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Y.width,Y.height,$.depth,st,lt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,C,Y.width,Y.height,$.depth,0,st,lt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{dt&&ft&&e.texStorage2D(i.TEXTURE_2D,Wt,C,rt[0].width,rt[0].height);for(let ht=0,ne=rt.length;ht<ne;ht++)Y=rt[ht],x.format!==zn?st!==null?dt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Y.width,Y.height,st,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,C,Y.width,Y.height,0,Y.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Y.width,Y.height,st,lt,Y.data):e.texImage2D(i.TEXTURE_2D,ht,C,Y.width,Y.height,0,st,lt,Y.data)}else if(x.isDataArrayTexture)if(dt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,C,$.width,$.height,$.depth),gt)if(x.layerUpdates.size>0){let ht=Eu($.width,$.height,x.format,x.type);for(let ne of x.layerUpdates){let Gt=$.data.subarray(ne*ht/$.data.BYTES_PER_ELEMENT,(ne+1)*ht/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,$.width,$.height,1,st,lt,Gt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,st,lt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,st,lt,$.data);else if(x.isData3DTexture)dt?(ft&&e.texStorage3D(i.TEXTURE_3D,Wt,C,$.width,$.height,$.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,st,lt,$.data)):e.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,st,lt,$.data);else if(x.isFramebufferTexture){if(ft)if(dt)e.texStorage2D(i.TEXTURE_2D,Wt,C,$.width,$.height);else{let ht=$.width,ne=$.height;for(let Gt=0;Gt<Wt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,C,ht,ne,0,st,lt,null),ht>>=1,ne>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ht){ht.appendChild($),u.add(x),ht.onpaint=he=>{let Ke=he.changedElements;for(let jn of u)Ke.includes(jn.image)&&(jn.needsUpdate=!0)},ht.requestPaint();return}let ne;try{ne=ht.getElementImageDefaultSize($)}catch(he){if(he.name!=="InvalidStateError")throw he;ht.requestPaint();return}let Gt=Math.ceil(ne.width),Lt=Math.ceil(ne.height);if(Gt===0||Lt===0)return;(ft||y.__width!==Gt||y.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Gt,y.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Gt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(dt&&ft){let ht=D(rt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,C,ht.width,ht.height)}for(let ht=0,ne=rt.length;ht<ne;ht++)Y=rt[ht],dt?gt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,st,lt,Y):e.texImage2D(i.TEXTURE_2D,ht,C,st,lt,Y);x.generateMipmaps=!1}else if(dt){if(ft){let ht=D($);e.texStorage2D(i.TEXTURE_2D,Wt,C,ht.width,ht.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,lt,$)}else e.texImage2D(i.TEXTURE_2D,0,C,st,lt,$);b(x)&&x.mipmapsAutoUpdate===!0&&S(I),J.__version=B.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function pt(y,x,A){if(x.image.length!==6)return;let I=le(y,x),L=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+A);let B=n.get(L);if(L.version!==B.__version||I===!0){e.activeTexture(i.TEXTURE0+A);let J=xe.getPrimaries(xe.workingColorSpace),V=x.colorSpace===ci?null:xe.getPrimaries(x.colorSpace),$=x.colorSpace===ci||J===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,lt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Lt=0;Lt<6;Lt++)!st&&!lt?C[Lt]=v(x.image[Lt],!0,s.maxCubemapSize):C[Lt]=lt?x.image[Lt].image:x.image[Lt],C[Lt]=Ht(x,C[Lt]);let Y=C[0],rt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),ft=w(x.internalFormat,rt,dt,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,Wt=B.__version===void 0||I===!0,ht=L.dataReady,ne=E(x,Y);jt(i.TEXTURE_CUBE_MAP,x);let Gt;if(x.isDepthTexture){if(ft=_(x.format===Ti,x.type),Wt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ft,Y.width,Y.height,0,rt,dt,null)}else if(st){gt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,ft,Y.width,Y.height);for(let Lt=0;Lt<6;Lt++){Gt=C[Lt].mipmaps;for(let he=0;he<Gt.length;he++){let Ke=Gt[he];x.format!==zn?rt!==null?gt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Ke.width,Ke.height,rt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,ft,Ke.width,Ke.height,0,Ke.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Ke.width,Ke.height,rt,dt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,ft,Ke.width,Ke.height,0,rt,dt,Ke.data)}}}else{if(Gt=x.mipmaps,gt&&Wt){Gt.length>0&&ne++;let Lt=D(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,ft,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(lt){gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,C[Lt].width,C[Lt].height,rt,dt,C[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ft,C[Lt].width,C[Lt].height,0,rt,dt,C[Lt].data);for(let he=0;he<Gt.length;he++){let jn=Gt[he].image[Lt].image;gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,jn.width,jn.height,rt,dt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,ft,jn.width,jn.height,0,rt,dt,jn.data)}}else{gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,rt,dt,C[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,ft,rt,dt,C[Lt]);for(let he=0;he<Gt.length;he++){let Ke=Gt[he];gt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,rt,dt,Ke.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,ft,rt,dt,Ke.image[Lt])}}}b(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),B.__version=L.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function bt(y,x,A,I,L,B){let J=r.convert(A.format,A.colorSpace),V=r.convert(A.type),$=w(A.internalFormat,J,V,A.normalized,A.colorSpace),st=n.get(x),lt=n.get(A);if(lt.__renderTarget=x,!st.__hasExternalTextures){let C=Math.max(1,x.width>>B),Y=Math.max(1,x.height>>B);L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?e.texImage3D(L,B,$,C,Y,x.depth,0,J,V,null):e.texImage2D(L,B,$,C,Y,0,J,V,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),wt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,I,L,lt.__webglTexture,0,Ae(x)):(L===i.TEXTURE_2D||L>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,I,L,lt.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(y,x,A){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let I=x.depthTexture,L=I&&I.isDepthTexture?I.type:null,B=_(x.stencilBuffer,L),J=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(x),B,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(x),B,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,B,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,y)}else{let I=x.textures;for(let L=0;L<I.length;L++){let B=I[L],J=r.convert(B.format,B.colorSpace),V=r.convert(B.type),$=w(B.internalFormat,J,V,B.normalized,B.colorSpace);wt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(x),$,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(y,x,A){let I=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L=n.get(x.depthTexture);L.__renderTarget=x;let B=I?x.depthTexture.image[0]:x.depthTexture.image;(!L.__webglTexture||B.width!==x.width||B.height!==x.height)&&(B.width=x.width,B.height=x.height,x.depthTexture.needsUpdate=!0),I?At(x.depthTexture,0):yt(x.depthTexture,0);let J=L.__webglTexture,V=Ae(x),$=I?i.TEXTURE_CUBE_MAP_POSITIVE_X+A:i.TEXTURE_2D,st=x.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===vi)wt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,$,J,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,$,J,0);else if(x.depthTexture.format===Ti)wt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,$,J,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,st,$,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(y){let x=n.get(y),A=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let I=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),I){let L=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,I.removeEventListener("dispose",L)};I.addEventListener("dispose",L),x.__depthDisposeCallback=L}x.__boundDepthTexture=I}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(A)for(let I=0;I<6;I++)It(x.__webglFramebuffer[I],y,I);else y.texture.mipmaps.length>0?It(x.__webglFramebuffer[0],y,0):It(x.__webglFramebuffer,y,0);else if(A){x.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[I]),x.__webglDepthbuffer[I]===void 0)x.__webglDepthbuffer[I]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[I],y,!1);else{let L=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer[I];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,B)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,y,!1);else{let L=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,B)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(y,x,A){let I=n.get(y);x!==void 0&&bt(I.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&ce(y)}function ae(y){let x=y.texture,A=n.get(y),I=n.get(x);y.addEventListener("dispose",X),N(y);let L=y.textures,B=y.isWebGLCubeRenderTarget===!0,J=L.length>1;if(J||(I.__webglTexture===void 0&&(I.__webglTexture=i.createTexture()),I.__version=x.version,a.memory.textures++),B){A.__webglFramebuffer=[];for(let V=0;V<6;V++)if(x.mipmaps.length>0){A.__webglFramebuffer[V]=[];for(let $=0;$<x.mipmaps.length;$++)A.__webglFramebuffer[V][$]=i.createFramebuffer()}else A.__webglFramebuffer[V]=i.createFramebuffer()}else{if(x.mipmaps.length>0){A.__webglFramebuffer=[];for(let V=0;V<x.mipmaps.length;V++)A.__webglFramebuffer[V]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(J)for(let V=0,$=L.length;V<$;V++){let st=n.get(L[V]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&wt(y)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let V=0;V<L.length;V++){let $=L[V];A.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[V]);let st=r.convert($.format,$.colorSpace),lt=r.convert($.type),C=w($.internalFormat,st,lt,$.normalized,$.colorSpace,y.isXRRenderTarget===!0),Y=Ae(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,A.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(A.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture),jt(i.TEXTURE_CUBE_MAP,x);for(let V=0;V<6;V++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)bt(A.__webglFramebuffer[V][$],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,$);else bt(A.__webglFramebuffer[V],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);b(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(J){for(let V=0,$=L.length;V<$;V++){let st=L[V],lt=n.get(st),C=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(C=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,lt.__webglTexture),jt(C,st),bt(A.__webglFramebuffer,y,st,i.COLOR_ATTACHMENT0+V,C,0),b(st)&&S(C)}e.unbindTexture()}else{let V=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(V=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,I.__webglTexture),jt(V,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)bt(A.__webglFramebuffer[$],y,x,i.COLOR_ATTACHMENT0,V,$);else bt(A.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,V,0);b(x)?S(V):x.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&ce(y)}function G(y){let x=y.textures;for(let A=0,I=x.length;A<I;A++){let L=x[A];if(b(L)&&L.mipmapsAutoUpdate===!0){let B=R(y),J=n.get(L).__webglTexture;e.bindTexture(B,J),S(B),e.unbindTexture()}}}let Be=[];function se(y){if(y.samples>0){if(wt(y)===!1){let x=y.textures,A=y.width,I=y.height,L=i.COLOR_BUFFER_BIT,B=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(y),V=x.length>1;if(V)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let st=0;st<x.length;st++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(L|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(L|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,A,I,0,0,A,I,L,i.NEAREST),c===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+st),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Be.push(B),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let lt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ae(y){return Math.min(s.maxSamples,y.samples)}function wt(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function De(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function Ht(y,x){let A=y.colorSpace,I=y.format,L=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||A!==aa&&A!==ci&&(xe.getTransfer(A)===Re?(I!==zn||L!==Mn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",A)),x}function D(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=Xt,this.resetTextureUnits=nt,this.getTextureUnits=mt,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=Pt,this.setTexture3D=zt,this.setTextureCube=At,this.rebindTextures=pe,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=wt,this.dispose=z}function Oy(i,t){function e(n,s=ci){let r,a=xe.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===zn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Lr)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===$a||n===Ja||n===Ka||n===ja)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Qa||n===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===fl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===to||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:By,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",m=new Uu,p={},v=e.getContextAttributes(),b=null,S=null,R=[],w=[],_=new xt,E=null,N=null,P=new yn;P.viewport=new be;let U=new yn;U.viewport=new be;let X=[P,U],k=new Nc,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=R[et];return yt===void 0&&(yt=new gr,R[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=R[et];return yt===void 0&&(yt=new gr,R[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=R[et];return yt===void 0&&(yt=new gr,R[et]=yt),yt.getHandSpace()};function j(et){let yt=w.indexOf(et.inputSource);if(yt===-1)return;let Pt=R[yt];Pt!==void 0&&(Pt.update(et.inputSource,et.frame,l||a),Pt.dispatchEvent({type:et.type,data:et.inputSource}))}function q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",H);for(let et=0;et<R.length;et++){let yt=w[et];yt!==null&&(w[et]=null,R[et].disconnect(yt))}O=null,z=null,m.reset();for(let et in p)delete p[et];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,S=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),N!==null){let et=N.camera;et.fov=N.fov,et.zoom=N.zoom,et.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",q),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,zt=null,At=null;v.depth&&(At=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=v.stencil?Ti:vi,zt=v.stencil?Fs:oi);let qt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new On(d.textureWidth,d.textureHeight,{format:zn,type:Mn,depthTexture:new Hi(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new On(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(et){for(let yt=0;yt<et.removed.length;yt++){let Pt=et.removed[yt],zt=w.indexOf(Pt);zt>=0&&(w[zt]=null,R[zt].disconnect(Pt))}for(let yt=0;yt<et.added.length;yt++){let Pt=et.added[yt],zt=w.indexOf(Pt);if(zt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=w.length){w.push(Pt),zt=qt;break}else if(w[qt]===null){w[qt]=Pt,zt=qt;break}if(zt===-1)break}let At=R[zt];At&&At.connect(Pt)}}function Z(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let yt=et.near,Pt=et.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),k.near=U.near=P.near=yt,k.far=U.far=P.far=Pt,(O!==k.near||z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,z=k.far),k.layers.mask=et.layers.mask|6,P.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let zt=et.parent,At=k.cameras;Z(k,zt);for(let qt=0;qt<At.length;qt++)Z(At[qt],zt);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&et.isPerspectiveCamera&&(N={camera:et,fov:et.fov,zoom:et.zoom}),nt(et,k,zt)};function nt(et,yt,Pt){Pt===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(Pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=pc*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(et){c=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(et){return p[et]};let mt=null;function Tt(et,yt){if(h=yt.getViewerPose(l||a),g=yt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let zt=!1;Pt.length!==k.cameras.length&&(k.cameras.length=0,zt=!0);for(let Yt=0;Yt<Pt.length;Yt++){let jt=Pt[Yt],le=null;if(f!==null)le=f.getViewport(jt);else{let St=u.getViewSubImage(d,jt);le=St.viewport,Yt===0&&(t.setRenderTargetTextures(S,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(S))}let ct=X[Yt];ct===void 0&&(ct=new yn,ct.layers.enable(Yt),ct.viewport=new be,X[Yt]=ct),ct.matrix.fromArray(jt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(jt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(le.x,le.y,le.width,le.height),Yt===0&&(k.matrix.copy(ct.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),zt===!0&&k.cameras.push(ct)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Yt=u.getDepthInformation(Pt[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,s.renderState)}if(At&&At.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Pt.length;Yt++){let jt=Pt[Yt].camera;if(jt){let le=p[jt];le||(le=new Ea,p[jt]=le);let ct=u.getCameraImage(jt);le.sourceTexture=ct}}}}for(let Pt=0;Pt<R.length;Pt++){let zt=w[Pt],At=R[Pt];zt!==null&&At!==void 0&&At.update(zt,yt,l||a)}mt&&mt(et,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),g=null}let Xt=new Lp;Xt.setAnimationLoop(Tt),this.setAnimationLoop=function(et){mt=et},this.dispose=function(){}}},zy=new te,Vp=new ie;Vp.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,S=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,t,e,n){let s={},r={};function a(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(g(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(v,R);let w=t.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let b=i.createBuffer(),S=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(v){let b=s[v.id],S=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=S.length;w<_;w++){let E=S[w];if(Array.isArray(E))for(let N=0,P=E.length;N<P;N++)h(E[N],w,N,R);else h(E,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,R){if(d(v,b,S,R)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let N=0;N<_.length;N++){let P=_[N],U=M(P,!0);u(P,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,R){let w=v.value,_=b+"_"+S;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let E=R[_],N=!1;for(let P=0;P<w.length;P++)f(w[P],E,P)===!0&&(N=!0);return N}return f(w,R,_)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let R=b[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let b=v.uniforms,S=0,R=16;for(let _=0,E=b.length;_<E;_++){let N=Array.isArray(b[_])?b[_]:[b[_]];for(let P=0,U=N.length;P<U;P++){let X=N[P],k=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(b[_])||Array.isArray(X.value),z=S;for(let q=0,H=k.length;q<H;q++){let Z=k[q],nt=M(Z,O),mt=S%R,Tt=mt%nt.boundary,Xt=mt+Tt;S+=Tt,Xt!==0&&R-Xt<nt.storage&&(S+=R-Xt),q===0&&(z=S),S+=nt.storage}let j=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new j((S-z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=z}}let w=S%R;return w>0&&(S+=R-w),v.__size=S,v.__cache={},this}function M(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Wy(){return Ai===null&&(Ai=new Si(Gy,16,16,hs,Yn),Ai.name="DFG_LUT",Ai.minFilter=hn,Ai.magFilter=hn,Ai.wrapS=xi,Ai.wrapT=xi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Tl=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,m=new Set([Hc,zc,kc]),p=new Set([Mn,oi,Pr,Fs,Oc,Bc]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,_=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,X=null,k=null,O=null,z=null;this._outputColorSpace=ln;let j=0,q=0,H=null,Z=-1,nt=null,mt=new be,Tt=new be,Xt=null,et=new Kt(0),yt=0,Pt=e.width,zt=e.height,At=1,qt=null,Ce=null,Yt=new be(0,0,Pt,zt),jt=new be(0,0,Pt,zt),le=!1,ct=new ns,St=new _c,_t=!1,pt=!1,bt=new te,Ft=new F,It=new be,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ae(){return H===null?At:1}let G=n;function Be(T,W){return e.getContext(T,W)}let se,Ae,wt,De,Ht,D,y,x,A,I,L,B,J,V,$,st,lt,C,Y,rt,dt,ft,gt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),G===null){let W="webgl2";if(G=Be(W,T),G===null)throw Be(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Jt("WebGLRenderer: "+T.message),T}function Wt(){se=new ev(G),se.init(),dt=new Oy(G,se),Ae=new W_(G,se,t,dt),wt=new Uy(G,se),Ae.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),k=G.createFramebuffer(),O=G.createFramebuffer(),z=G.createFramebuffer(),De=new sv(G),Ht=new My,D=new Fy(G,se,wt,Ht,Ae,dt,De),y=new tv(P),x=new ig(G),ft=new V_(G,x),A=new nv(G,x,De,ft),I=new av(G,A,x,ft,De),C=new rv(G,Ae,D),$=new X_(Ht),L=new yy(P,y,se,Ae,ft,$),B=new Hy(P,Ht),J=new by,V=new Cy(se),lt=new H_(P,y,wt,I,g,c),st=new Ny(P,I,Ae),gt=new Vy(G,De,Ae,wt),Y=new G_(G,se,De),rt=new iv(G,se,De),De.programs=L.programs,P.capabilities=Ae,P.extensions=se,P.properties=Ht,P.renderLists=J,P.shadowMap=st,P.state=wt,P.info=De}M!==Mn&&(N=new cv(M,e.width,e.height,o,s,r));let ht=new Fu(P,G);this.xr=ht,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(T){T===void 0||T===At||(At=T,this.setSize(Pt,zt,!1))},this.getSize=function(T){return T.set(Pt,zt)},this.setSize=function(T,W,it=!0){if(ht.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=T,zt=W,e.width=Math.floor(T*At),e.height=Math.floor(W*At),it===!0&&(e.style.width=T+"px",e.style.height=W+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Pt*At,zt*At).floor()},this.setDrawingBufferSize=function(T,W,it){Pt=T,zt=W,At=it,e.width=Math.floor(T*it),e.height=Math.floor(W*it),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(M===Mn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(mt)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,W,it,Q){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,W,it,Q),wt.viewport(mt.copy(Yt).multiplyScalar(ae()).round())},this.getScissor=function(T){return T.copy(jt)},this.setScissor=function(T,W,it,Q){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,W,it,Q),wt.scissor(Tt.copy(jt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){wt.setScissorTest(le=T)},this.setOpaqueSort=function(T){qt=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,it=!0){let Q=0;if(T){let tt=!1;if(H!==null){let Rt=H.texture.format;tt=m.has(Rt)}if(tt){let Rt=H.texture.type,Ot=p.has(Rt),Ct=lt.getClearColor(),Ut=lt.getClearAlpha(),Zt=Ct.r,Qt=Ct.g,ge=Ct.b;Ot?(v[0]=Zt,v[1]=Qt,v[2]=ge,v[3]=Ut,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=Zt,b[1]=Qt,b[2]=ge,b[3]=Ut,G.clearBufferiv(G.COLOR,0,b))}else Q|=G.COLOR_BUFFER_BIT}W&&(Q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),N!==null&&N.dispose(),lt.dispose(),J.dispose(),V.dispose(),D.dispose(),Ht.dispose(),y.dispose(),I.dispose(),A.dispose(),ft.dispose(),gt.dispose(),L.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",gd),ht.removeEventListener("sessionend",xd),xs.stop()};function ne(T){T.preventDefault(),la("WebGLRenderer: Context Lost."),U=!0}function Gt(){la("WebGLRenderer: Context Restored."),U=!1;let T=De.autoReset,W=st.enabled,it=st.autoUpdate,Q=st.needsUpdate,tt=st.type;Wt(),De.autoReset=T,st.enabled=W,st.autoUpdate=it,st.needsUpdate=Q,st.type=tt}function Lt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let W=T.target;W.removeEventListener("dispose",he),Ke(W)}function Ke(T){jn(T),Ht.remove(T)}function jn(T){let W=Ht.get(T).programs;W!==void 0&&(W.forEach(function(it){L.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&L.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,it,Q,tt,Rt){W===null&&(W=ce);let Ot=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ct=z0(T,W,it,Q,tt);wt.setMaterial(Q,Ot);let Ut=it.index,Zt=1;if(Q.wireframe===!0){if(Ut=A.getWireframeAttribute(it),Ut===void 0)return;Zt=2}let Qt=it.drawRange,ge=it.attributes.position,Vt=Qt.start*Zt,me=(Qt.start+Qt.count)*Zt;Rt!==null&&(Vt=Math.max(Vt,Rt.start*Zt),me=Math.min(me,(Rt.start+Rt.count)*Zt)),Ut!==null?(Vt=Math.max(Vt,0),me=Math.min(me,Ut.count)):ge!=null&&(Vt=Math.max(Vt,0),me=Math.min(me,ge.count));let Xe=me-Vt;if(Xe<0||Xe===1/0)return;ft.setup(tt,Q,Ct,it,Ut);let Ne,Ie=Y;if(Ut!==null&&(Ne=x.get(Ut),Ie=rt,Ie.setIndex(Ne)),tt.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*ae()),Ie.setMode(G.LINES)):Ie.setMode(G.TRIANGLES);else if(tt.isLine){let gn=Q.linewidth;gn===void 0&&(gn=1),wt.setLineWidth(gn*ae()),tt.isLineSegments?Ie.setMode(G.LINES):tt.isLineLoop?Ie.setMode(G.LINE_LOOP):Ie.setMode(G.LINE_STRIP)}else tt.isPoints?Ie.setMode(G.POINTS):tt.isSprite&&Ie.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ie.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let gn=tt._multiDrawStarts,Bt=tt._multiDrawCounts,En=tt._multiDrawCount,we=Ut?x.get(Ut).bytesPerElement:1,_s=Ht.get(Q).currentProgram.getUniforms();for(let xn=0;xn<En;xn++)_s.setValue(G,"_gl_DrawID",xn),Ie.render(gn[xn]/we,Bt[xn])}else if(tt.isInstancedMesh)Ie.renderInstances(Vt,Xe,tt.count);else if(it.isInstancedBufferGeometry){let gn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Bt=Math.min(it.instanceCount,gn);Ie.renderInstances(Vt,Xe,Bt)}else Ie.render(Vt,Xe)};function md(T,W,it,Q){X!==null&&T.isNodeMaterial&&X.setObject(Q,T),_t===!0&&$.setState(T,it,!1),T.transparent===!0&&T.side===qn&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,Wr(T,W,Q),T.side=cs,T.needsUpdate=!0,Wr(T,W,Q),T.side=qn):Wr(T,W,Q)}this.compile=function(T,W,it=null){it===null&&(it=T),X!==null&&X.renderStart(T,W,it),w=V.get(it),w.init(W),E.push(w),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),pt=this.localClippingEnabled,_t=$.init(this.clippingPlanes,pt),_t===!0&&$.setGlobalState(this.clippingPlanes,W),X!==null&&st.render(w.state.shadowsArray,it,W);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Ct=Rt[Ot];md(Ct,it,W,tt),Q.add(Ct)}else md(Rt,it,W,tt),Q.add(Rt)}),w=E.pop(),X!==null&&X.renderEnd(),Q},this.compileAsync=function(T,W,it=null){let Q=this.compile(T,W,it);return new Promise(tt=>{function Rt(){if(Q.forEach(function(Ot){let Ut=Ht.get(Ot).currentProgram;(Ut===void 0||Ut.isReady())&&Q.delete(Ot)}),Q.size===0){tt(T);return}setTimeout(Rt,10)}se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let sh=null;function B0(T){sh&&sh(T)}function gd(){xs.stop()}function xd(){xs.start()}let xs=new Lp;xs.setAnimationLoop(B0),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(T){sh=T,ht.setAnimationLoop(T),T===null?xs.stop():xs.start()},ht.addEventListener("sessionstart",gd),ht.addEventListener("sessionend",xd),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;X!==null&&X.renderStart(T,W);let it=ht.enabled===!0&&ht.isPresenting===!0,Q=N!==null&&(H===null||it)&&N.begin(P,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(W),W=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,W,H),w=V.get(T,E.length),w.init(W),w.state.textureUnits=D.getTextureUnits(),E.push(w),bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?St.setFromArrayCamera(W):ct.setFromProjectionMatrix(bt,Wn,W.reversedDepth),pt=this.localClippingEnabled,_t=$.init(this.clippingPlanes,pt),R=J.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ot=P.xr.getDepthSensingMesh();Ot!==null&&rh(Ot,W,-1/0,P.sortObjects)}rh(T,W,0,P.sortObjects),R.finish(),X!==null&&X.updateLights(w.state.lightsArray),P.sortObjects===!0&&R.sort(qt,Ce),pe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,pe&&lt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),_t===!0&&$.beginShadows();let tt=w.state.shadowsArray;if(st.render(tt,T,W),_t===!0&&$.endShadows(),(Q&&N.hasRenderPass())===!1){let Ot=R.opaque,Ct=R.transmissive;if(w.setupLights(),W.isArrayCamera){let Ut=W.cameras;if(Ct.length>0)for(let Zt=0,Qt=Ut.length;Zt<Qt;Zt++){let ge=Ut[Zt];vd(Ot,Ct,T,ge)}pe&&lt.render(T);for(let Zt=0,Qt=Ut.length;Zt<Qt;Zt++){let ge=Ut[Zt];_d(R,T,ge,ge.viewport)}}else Ct.length>0&&vd(Ot,Ct,T,W),pe&&lt.render(T),_d(R,T,W)}H!==null&&q===0&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),Q&&N.end(P),T.isScene===!0&&T.onAfterRender(P,T,W),ft.resetDefaultState(),Z=-1,nt=null,E.pop(),E.length>0?(w=E[E.length-1],D.setTextureUnits(w.state.textureUnits),_t===!0&&$.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,X!==null&&X.renderEnd()};function rh(T,W,it,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ot=W.isArrayCamera?St:ct;if(!T.frustumCulled||T.intersectsFrustum(Ot)){Q&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let Ct=I.update(T),Ut=T.material;Ut.visible&&R.push(T,Ct,Ut,it,It.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=W.isArrayCamera?St:ct;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Ct=I.update(T),Ut=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),It.copy(Ct.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(Ut)){let Zt=Ct.groups;for(let Qt=0,ge=Zt.length;Qt<ge;Qt++){let Vt=Zt[Qt],me=Ut[Vt.materialIndex];me&&me.visible&&R.push(T,Ct,me,it,It.z,Vt,W)}}else Ut.visible&&R.push(T,Ct,Ut,it,It.z,null,W)}}}let Rt=T.children;for(let Ot=0,Ct=Rt.length;Ot<Ct;Ot++)rh(Rt[Ot],W,it,Q)}function _d(T,W,it,Q){let{opaque:tt,transmissive:Rt,transparent:Ot}=T;w.setupLightsView(it),_t===!0&&$.setGlobalState(P.clippingPlanes,it),Q&&wt.viewport(mt.copy(Q)),tt.length>0&&Mo(tt,W,it),Rt.length>0&&Mo(Rt,W,it),Ot.length>0&&Mo(Ot,W,it),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function vd(T,W,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){let Vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new On(1,1,{generateMipmaps:!0,type:Vt?Yn:Mn,minFilter:Us,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[Q.id],Ot=Q.viewport||mt;Rt.setSize(Ot.z*P.transmissionResolutionScale,Ot.w*P.transmissionResolutionScale);let Ct=P.getRenderTarget(),Ut=P.getActiveCubeFace(),Zt=P.getActiveMipmapLevel();P.setRenderTarget(Rt),P.getClearColor(et),yt=P.getClearAlpha(),yt<1&&P.setClearColor(16777215,.5),P.clear(),pe&&lt.render(it);let Qt=P.toneMapping;P.toneMapping=Ei;let ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),_t===!0&&$.setGlobalState(P.clippingPlanes,Q),Mo(T,it,Q),D.updateMultisampleRenderTarget(Rt),D.updateRenderTargetMipmap(Rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let me=0,Xe=W.length;me<Xe;me++){let Ne=W[me],{object:Ie,geometry:gn,material:Bt,group:En}=Ne;if(Bt.side===qn&&Ie.layers.test(Q.layers)){let we=Bt.side;Bt.side=fn,Bt.needsUpdate=!0,yd(Ie,it,Q,gn,Bt,En),Bt.side=we,Bt.needsUpdate=!0,Vt=!0}}Vt===!0&&(D.updateMultisampleRenderTarget(Rt),D.updateRenderTargetMipmap(Rt))}P.setRenderTarget(Ct,Ut,Zt),P.setClearColor(et,yt),ge!==void 0&&(Q.viewport=ge),P.toneMapping=Qt}function Mo(T,W,it){let Q=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,Rt=T.length;tt<Rt;tt++){let Ot=T[tt],{object:Ct,geometry:Ut,group:Zt}=Ot,Qt=Ot.material;Qt.allowOverride===!0&&Q!==null&&(Qt=Q),Ct.layers.test(it.layers)&&yd(Ct,W,it,Ut,Qt,Zt)}}function yd(T,W,it,Q,tt,Rt){X!==null&&tt.isNodeMaterial&&X.setObject(T,tt),T.onBeforeRender(P,W,it,Q,tt,Rt),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(P,W,it,Q,T,Rt),tt.transparent===!0&&tt.side===qn&&tt.forceSinglePass===!1?(tt.side=fn,tt.needsUpdate=!0,P.renderBufferDirect(it,W,Q,tt,T,Rt),tt.side=cs,tt.needsUpdate=!0,P.renderBufferDirect(it,W,Q,tt,T,Rt),tt.side=qn):P.renderBufferDirect(it,W,Q,tt,T,Rt),T.onAfterRender(P,W,it,Q,tt,Rt)}function Md(T){let W=0;for(let it of T)it.texture!==null&&W++;return W}function Wr(T,W,it){W.isScene!==!0&&(W=ce);let Q=Ht.get(T),tt=w.state.lights,Rt=w.state.shadowsArray,Ot=tt.state.version,Ct=L.getParameters(T,tt.state,Rt,W,it,w.state.lightProbeGridArray),Ut=L.getProgramCacheKey(Ct),Zt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=y.get(T.envMap||Q.environment,Qt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",he),Zt=new Map,Q.programs=Zt,Q.programVariants=new Map);let ge=Zt.get(Ut);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===Ot)return bd(T,Ct),ge}else Ct.uniforms=L.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,it,Ct),T.onBeforeCompile(Ct,P),ge=L.acquireProgram(Ct,Ut),Zt.set(Ut,ge),Q.uniforms=Ct.uniforms;let Vt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=$.uniform),bd(T,Ct),Q.needsLights=V0(T),Q.lightsStateVersion=Ot,Q.needsLights&&(Vt.ambientLightColor.value=tt.state.ambient,Vt.sunLights.value=tt.state.sun,Vt.sunLightShadows.value=tt.state.sunShadow,Vt.directionalLights.value=tt.state.directional,Vt.directionalLightShadows.value=tt.state.directionalShadow,Vt.spotLights.value=tt.state.spot,Vt.spotLightShadows.value=tt.state.spotShadow,Vt.rectAreaLights.value=tt.state.rectArea,Vt.ltc_1.value=tt.state.rectAreaLTC1,Vt.ltc_2.value=tt.state.rectAreaLTC2,Vt.pointLights.value=tt.state.point,Vt.pointLightShadows.value=tt.state.pointShadow,Vt.hemisphereLights.value=tt.state.hemi,Vt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Vt.sunShadowCascade.value=tt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=tt.state.spotLightMatrix,Vt.spotLightMap.value=tt.state.spotLightMap,Vt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Md(w.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function k0(T,W,it,Q,tt){let Rt=Ht.get(T),Ot=Rt.currentProgram.id+","+Q+","+tt,Ct=Rt.programVariants.get(Ot);return Ct===void 0?(Ct=Wr(T,W,it),Rt.programVariants.set(Ot,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=Q,Rt.toneMapping=tt),Ct}function Sd(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function bd(T,W){let it=Ht.get(T);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function z0(T,W,it,Q,tt){W.isScene!==!0&&(W=ce),D.resetTextureUnits();let Rt=W.fog,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Ct=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xe.workingColorSpace,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Zt=y.get(Q.envMap||Ot,Ut),Qt=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ge=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!it.morphAttributes.position,me=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,Ne=Ei;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ne=P.toneMapping);let Ie=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,gn=Ie!==void 0?Ie.length:0,Bt=Ht.get(Q),En=w.state.lights;if(_t===!0&&(pt===!0||T!==nt)){let Fe=T===nt&&Q.id===Z;$.setState(Q,T,Fe)}let we=!1,_s=!1;Q.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==En.state.version||tt.isBatchedMesh&&Bt.batching===!1||!tt.isBatchedMesh&&Bt.batching===!0||tt.isBatchedMesh&&Bt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Bt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Bt.instancing===!1||!tt.isInstancedMesh&&Bt.instancing===!0||tt.isSkinnedMesh&&Bt.skinning===!1||!tt.isSkinnedMesh&&Bt.skinning===!0||tt.isInstancedMesh&&Bt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Bt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Bt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Bt.instancingMorph===!1&&tt.morphTexture!==null||Bt.envMap!==Zt||Q.fog===!0&&Bt.fog!==Rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==$.numPlanes||Bt.numIntersection!==$.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==ge||Bt.morphTargets!==Vt||Bt.morphNormals!==me||Bt.morphColors!==Xe||Bt.morphTargetsCount!==gn||Bt.numLightProbeGrids!==Md(w.state.lightProbeGridArray)?we=!0:(Bt.outputColorSpace!==Ct||Bt.toneMapping!==Ne)&&(_s=!0):(we=!0,Bt.__version=Q.version);let xn=Bt.currentProgram;(we===!0||_s===!0)&&(xn=_s===!0?k0(Q,W,tt,Ct,Ne):Wr(Q,W,tt),X&&Q.isNodeMaterial&&X.onUpdateProgram(Q,xn,Bt));let So=!1,$i=!1,vs=!1,Se=xn.getUniforms(),cn=Bt.uniforms;if(wt.useProgram(xn.program)&&(So=!0,$i=!0,vs=!0),Q.id!==Z&&(Z=Q.id,$i=!0),So||nt!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(G,"projectionMatrix",T.projectionMatrix),Se.setValue(G,"viewMatrix",T.matrixWorldInverse);let Qe=Se.map.cameraPosition;Qe!==void 0&&Qe.setValue(G,Ft.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&Se.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Se.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,$i=!0,vs=!0)}if(Bt.needsLights&&(En.state.sunShadowMap.length>0&&Se.setValue(G,"sunShadowMap",En.state.sunShadowMap,D),En.state.directionalShadowMap.length>0&&Se.setValue(G,"directionalShadowMap",En.state.directionalShadowMap,D),En.state.spotShadowMap.length>0&&Se.setValue(G,"spotShadowMap",En.state.spotShadowMap,D),En.state.pointShadowMap.length>0&&Se.setValue(G,"pointShadowMap",En.state.pointShadowMap,D)),tt.isSkinnedMesh){Se.setOptional(G,tt,"bindMatrix"),Se.setOptional(G,tt,"bindMatrixInverse");let Fe=tt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Se.setValue(G,"boneTexture",Fe.boneTexture,D))}tt.isBatchedMesh&&(Se.setOptional(G,tt,"batchingTexture"),Se.setValue(G,"batchingTexture",tt._matricesTexture,D),Se.setOptional(G,tt,"batchingIdTexture"),Se.setValue(G,"batchingIdTexture",tt._indirectTexture,D),Se.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Se.setValue(G,"batchingColorTexture",tt._colorsTexture,D));let Qn=it.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&C.update(tt,it,xn),($i||Bt.receiveShadow!==tt.receiveShadow)&&(Bt.receiveShadow=tt.receiveShadow,Se.setValue(G,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(cn.envMapIntensity.value=W.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Wy()),$i){if(Se.setValue(G,"toneMappingExposure",P.toneMappingExposure),Bt.needsLights&&H0(cn,vs),Rt&&Q.fog===!0&&B.refreshFogUniforms(cn,Rt),B.refreshMaterialUniforms(cn,Q,At,zt,w.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Fe=S,Qe=0;for(let pi of w.state.lightProbeGridArray)pi.texture!==null&&(Fe.textures[Qe]=pi.texture,Fe.min[Qe]=pi.boundingBox.min,Fe.max[Qe]=pi.boundingBox.max,Fe.resolution[Qe]=pi.resolution,Fe.intensity[Qe]=pi.intensity,Qe++);for(let pi in Fe)Fe[pi].length=Qe;cn.probesSH.value=Fe.textures,cn.probesMin.value=Fe.min,cn.probesMax.value=Fe.max,cn.probesResolution.value=Fe.resolution,cn.probesIntensity.value=Fe.intensity}Nr.upload(G,Sd(Bt),cn,D)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Nr.upload(G,Sd(Bt),cn,D),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Se.setValue(G,"center",tt.center),Se.setValue(G,"modelViewMatrix",tt.modelViewMatrix),Se.setValue(G,"normalMatrix",tt.normalMatrix),Se.setValue(G,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Fe=Q.uniformsGroups;for(let Qe=0,pi=Fe.length;Qe<pi;Qe++){let Ed=Fe[Qe];gt.update(Ed,xn),gt.bind(Ed,xn)}}return xn}function H0(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function V0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,W,it){let Q=Ht.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=W,Ht.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let it=Ht.get(T);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,it=0){H=T,j=W,q=it;let Q=null,tt=!1,Rt=!1;if(T){let Ct=Ht.get(T);if(Ct.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,Ct.__webglFramebuffer),mt.copy(T.viewport),Tt.copy(T.scissor),Xt=T.scissorTest,wt.viewport(mt),wt.scissor(Tt),wt.setScissorTest(Xt),Z=-1;return}else if(Ct.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Ct.__hasExternalTextures)D.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Ct.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let Zt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?Q=Zt[W][it]:Q=Zt[W],tt=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?Q=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?Q=Zt[it]:Q=Zt,mt.copy(T.viewport),Tt.copy(T.scissor),Xt=T.scissorTest}else mt.copy(Yt).multiplyScalar(At).round(),Tt.copy(jt).multiplyScalar(At).round(),Xt=le;if(it!==0&&(Q=k),wt.bindFramebuffer(G.FRAMEBUFFER,Q)&&wt.drawBuffers(T,Q),wt.viewport(mt),wt.scissor(Tt),wt.setScissorTest(Xt),tt){let Ct=Ht.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,it)}else if(Rt){let Ct=W;for(let Ut=0;Ut<T.textures.length;Ut++){let Zt=Ht.get(T.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Zt.__webglTexture,it,Ct)}}else if(T!==null&&it!==0){let Ct=Ht.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,it)}Z=-1};function wd(T){let W=Ht.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Ae.textureFormatReadable(T.format),W.__typeReadable=Ae.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,it,Q,tt,Rt,Ot,Ct=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Zt=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);try{let Qt=T.textures[Ct],ge=Qt.format,Vt=Qt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let me=wd(Qt);if(me.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Q&&it>=0&&it<=T.height-tt&&G.readPixels(W,it,Q,tt,dt.convert(ge),dt.convert(Vt),Rt)}finally{wt.bindFramebuffer(G.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,W,it,Q,tt,Rt,Ot,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(W>=0&&W<=T.width-Q&&it>=0&&it<=T.height-tt){let Zt=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let Qt=T.textures[Ct],ge=Qt.format,Vt=Qt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let me=wd(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Xe),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(W,it,Q,tt,dt.convert(ge),dt.convert(Vt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(G.READ_FRAMEBUFFER,Zt);let Ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await jf(G,Ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Xe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Xe),G.deleteSync(Ne),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(T.image.width*Q),Rt=Math.floor(T.image.height*Q),Ot=W!==null?W.x:0,Ct=W!==null?W.y:0;D.setTexture2D(T,0),wt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Ot,Ct,tt,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(T,W,it=null,Q=null,tt=0,Rt=0){let Ot,Ct,Ut,Zt,Qt,ge,Vt,me,Xe,Ne=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(it!==null)Ot=it.max.x-it.min.x,Ct=it.max.y-it.min.y,Ut=it.isBox3?it.max.z-it.min.z:1,Zt=it.min.x,Qt=it.min.y,ge=it.isBox3?it.min.z:0;else{let Se=Math.pow(2,-tt);Ot=Math.floor(T.width*Se),Ct=Math.floor(T.height*Se),T.isDataArrayTexture?Ut=Ne.depth:T.isData3DTexture?Ut=Math.floor(Ne.depth*Se):Ut=1,Zt=0,Qt=0,ge=0}Q!==null?(Vt=Q.x,me=Q.y,Xe=Q.z):(Vt=0,me=0,Xe=0);let Ie=dt.convert(W.format),gn=dt.convert(W.type),Bt;W.isData3DTexture?(D.setTexture3D(W,0),Bt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),Bt=G.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),Bt=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let En=wt.getParameter(G.UNPACK_ROW_LENGTH),we=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),_s=wt.getParameter(G.UNPACK_SKIP_PIXELS),xn=wt.getParameter(G.UNPACK_SKIP_ROWS),So=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Ne.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ne.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Zt),wt.pixelStorei(G.UNPACK_SKIP_ROWS,Qt),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let $i=T.isDataArrayTexture||T.isData3DTexture,vs=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let Se=Ht.get(T),cn=Ht.get(W),Qn=Ht.get(Se.__renderTarget),Fe=Ht.get(cn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Qn.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<Ut;Qe++)$i&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,tt,ge+Qe),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.get(W).__webglTexture,Rt,Xe+Qe)),G.blitFramebuffer(Zt,Qt,Zt+Ot,Qt+Ct,Vt,me,Vt+Ot,me+Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||Ht.has(T)){let Se=Ht.get(T),cn=Ht.get(W);wt.bindFramebuffer(G.READ_FRAMEBUFFER,O),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let Qn=0;Qn<Ut;Qn++)$i?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Se.__webglTexture,tt,ge+Qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,tt),vs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,Rt,Xe+Qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,Rt),tt!==0?G.blitFramebuffer(Zt,Qt,Zt+Ot,Qt+Ct,Vt,me,Vt+Ot,me+Ct,G.COLOR_BUFFER_BIT,G.NEAREST):vs?G.copyTexSubImage3D(Bt,Rt,Vt,me,Xe+Qn,Zt,Qt,Ot,Ct):G.copyTexSubImage2D(Bt,Rt,Vt,me,Zt,Qt,Ot,Ct);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else vs?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Bt,Rt,Vt,me,Xe,Ot,Ct,Ut,Ie,gn,Ne.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,Rt,Vt,me,Xe,Ne.width,Ne.height,Ut,Ie,Ne.data):G.texSubImage3D(Bt,Rt,Vt,me,Xe,Ot,Ct,Ut,Ie,gn,Ne):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Vt,me,Ot,Ct,Ie,gn,Ne.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Vt,me,Ne.width,Ne.height,Ie,Ne.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Vt,me,Ot,Ct,Ie,gn,Ne);wt.pixelStorei(G.UNPACK_ROW_LENGTH,En),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,_s),wt.pixelStorei(G.UNPACK_SKIP_ROWS,xn),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,So),Rt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Bt),wt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){j=0,q=0,H=null,wt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ze=matchMedia("(prefers-reduced-motion: reduce)").matches,rn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),an=(i,t,e)=>i+(t-i)*e,Zn=i=>(i=rn(i))*i*(3-2*i),pn=i=>(i=rn(i))*i*i*(i*(i*6-15)+10),Gp=i=>1-(1-rn(i))**3,Bu=(i,t=1.5)=>1+(t+1)*(rn(i)-1)**3+t*(rn(i)-1)**2,Wp=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ou=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Xy(){Ou>=3||(location.replace(`#gently-${Ou+1}`),location.reload())}function Xp({step:i=()=>{},draw:t=()=>{},resize:e=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Ou),a=[],o=!1,c,l=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(v,b=()=>{}){return new Promise(S=>a.push({t:0,seconds:v,fn:b,done:S}))},wait:v=>d.during(v),until(v,b=1/0){return new Promise(S=>a.push({t:0,seconds:b,test:v,done:S}))},async run(v,b=1/30){for(let S=0;S<v;S+=b){M(b);for(let R=0;R<4;R++)await null}t(b)},sharpen(v=2){o=!0,r=v,f()},async start(v){f(),addEventListener("resize",f),addEventListener("webglcontextlost",Xy,{capture:!0});for(let b of["pointerdown","pointermove","keydown","wheel"])addEventListener(b,S=>(b!=="pointermove"||S.buttons||S.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});v&&await g(v),requestAnimationFrame(p)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,e({W:d.W,H:d.H,ratio:r})}async function g(v){let{render:b,debug:S}=v;S.checkShaderErrors=!1,v.render=(w,_)=>v.compile(w,_);try{t(0)}finally{v.render=b,v.setRenderTarget(null)}let R=performance.now()+6e3;for(;performance.now()<R&&!v.info.programs.every(w=>w.isReady());)await new Promise(w=>setTimeout(w,30))}function M(v){d.time+=v,d.idle+=v;let b=a;a=[];for(let S of b){if(S.t+=v,S.test){let R=!!S.test();R||S.t>=S.seconds?S.done(R):a.push(S);continue}S.fn(S.seconds>0?rn(S.t/S.seconds):1,S.t),S.t>=S.seconds?S.done():a.push(S)}i(v,d.time)}function m(v){if(o||v>.4||(h+=v,l.push(v)<30&&(l.length<9||h<.8)))return;let b=l.sort((S,R)=>S-R)[l.length>>1];l=[],h=0,u&&b>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,o=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):b>.026&&r>s?(u={ratio:r,usual:b},r=Math.max(s,r*rn(Math.sqrt(.018/b),.5,.85)),f()):u=void 0}function p(v){let b=c===void 0?0:(v-c)/1e3;c=v,b>0&&m(b);let S=Math.ceil(Math.min(.4,b)/.05)||1;for(let R=0;R<S;R++)M(Math.min(.4,b)/S);t(Math.min(.05,b)),requestAnimationFrame(p)}return d}var Pl=[62,69,71,66],Hu=[67,69,64,62];var qy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Wi=i=>440*2**((i-69)/12),Yp=1.8,zu=.55,kt,Ll,Cl,oo,co,Or,ao=!1,Zp=[],li={chord:"alone",loud:0,open:500},ku=new Map,He=(i,t)=>{let e=new GainNode(kt,{gain:i});return t&&e.connect(t),e};function Yy(i){let t=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,a=Math.abs(r);return a<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((a-.7)/.27))}),e=new WaveShaperNode(kt,{curve:t});return e.connect(i),He(.5,e)}function Zy(){kt=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(kt,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(Yy(kt.destination)),Ll=He(ao?0:Yp,i),Cl=He(zu,Ll),oo=He(1,Cl);let t=Math.floor(kt.sampleRate*4.6),e=kt.createBuffer(2,t,kt.sampleRate);Or=kt.createBuffer(1,kt.sampleRate*3,kt.sampleRate);let n=Or.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let a=e.getChannelData(r),o=0;for(let c=0;c<t;c++){let l=c/kt.sampleRate;l<.018||(o+=(Math.random()*2-1-o)*(.12+.55*Math.exp(-l*1.5)),a[c]=o*Math.exp(-l*1.35)*(1-c/t))}}let s=new ConvolverNode(kt,{buffer:e});co=He(1,s),s.connect(He(.9,Cl));for(let r=0;r<7;r++){let a=He(0,oo);a.connect(He(.6,co));let o=new BiquadFilterNode(kt,{type:"lowpass",frequency:500,Q:.3});o.connect(a);let c=[-6,5].map((l,h)=>{let u=new OscillatorNode(kt,{type:h?"triangle":"sawtooth",frequency:110,detune:l});return u.connect(He(h?.9:.42,o)),u.start(),u});Zp.push({loud:a,filter:o,tones:c})}Il(.05)}function Il(i){if(!kt)return;let t=Array.isArray(li.chord)?li.chord:qy[li.chord];Zp.forEach((e,n)=>{let s=t[n];if(e.loud.gain.setTargetAtTime(s===void 0?0:li.loud*.055/(1+n*.28),kt.currentTime,i),e.filter.frequency.setTargetAtTime(li.open,kt.currentTime,i),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(Wi(s),kt.currentTime,.35)})}function $y(i,t){let e=`${i}:${t}`;if(ku.has(e))return ku.get(e);let n=kt.sampleRate,s=Math.round(n/Wi(i)),r=kt.createBuffer(1,n*3,n),a=r.getChannelData(0),o=0;for(let c=0;c<s;c++)a[c]=o+=(Math.random()*2-1-o)*(1-t);for(let c=s;c<a.length;c++)a[c]=(a[c-s]*.5+a[c-s+1>=0?c-s+1:0]*.5)*.9965;return ku.set(e,r),r}var qp={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Jy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Ky={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function ro(i,t,e,n){let s=He(t),r=new StereoPannerNode(kt,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(oo),r.connect(He(n,co)),s}var ee={wake(){kt||Zy(),kt.state!=="running"&&!document.hidden&&kt.resume()},get isAwake(){return!!kt&&kt.state==="running"},get inside(){return kt?{audio:kt,out:Ll,dry:oo,hall:co,noise:Or,gain:He}:void 0},toggle(){return ao=!ao,Ll?.gain.setTargetAtTime(ao?0:Yp,kt.currentTime,.08),!ao},mood(i,{loud:t=.5,open:e=700,seconds:n=1.6}={}){li={chord:i,loud:t,open:e},Il(n)},duck(i){Cl?.gain.setTargetAtTime(i?zu*.35:zu,kt.currentTime,i?.12:.6)},hush(i=.25){li={...li,loud:0},Il(i)},rest(){li={...li,loud:li.loud*.35},Il(2.5)},note(i,t,{loud:e=.3,pan:n=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!kt||kt.state!=="running")return;let c=kt.currentTime+s;if(i in qp){let{partials:l,attack:h}=qp[i],u=ro(c,e,n,a);for(let[d,f,g]of l){let M=Wi(t)*d;if(M>15e3)continue;let m=new OscillatorNode(kt,{frequency:M}),p=He(0,u),v=g*Math.min(1.4,(440/Wi(t))**.35);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(f,c+h),p.gain.exponentialRampToValueAtTime(1e-4,c+h+v),m.connect(p),m.start(c),m.stop(c+h+v+.05)}}else if(i==="pluck"||i==="paper"){let l=ro(c,e*1.5,n,a),h=new AudioBufferSourceNode(kt,{buffer:$y(t,i==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:g}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Jy[i],M=ro(c,e*(l?1.4:1),n,a),m=He(0);m.gain.setValueAtTime(0,c),m.gain.linearRampToValueAtTime(1,c+d),m.gain.setValueAtTime(1,c+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let p=new BiquadFilterNode(kt,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[b,S,R]of Ky[o])p.connect(new BiquadFilterNode(kt,{type:"bandpass",frequency:b,Q:R})).connect(He(S,m));else p.connect(m);m.connect(M);let v=c+r+1.4;for(let[b,S,R]of h){let w=new OscillatorNode(kt,{type:b,frequency:Wi(t)*S});if(w.connect(He(R,p)),f){let _=new OscillatorNode(kt,{frequency:f}),E=He(0,w.detune);E.gain.setValueAtTime(0,c),E.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),_.connect(E),_.start(c),_.stop(v)}w.start(c),w.stop(v)}if(g){let b=new AudioBufferSourceNode(kt,{buffer:Or,loop:!0});b.connect(new BiquadFilterNode(kt,{type:"bandpass",frequency:Wi(t)*2,Q:4})).connect(He(g,m)),b.start(c),b.stop(v)}}},theme(i,{beat:t=.62,loud:e=.34,answer:n=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let c=n?[...Pl,...Hu]:Pl,l=c.map((h,u)=>u*t+(u>=4?t*.5:0));return c.forEach((h,u)=>ee.note(i,h+s,{loud:e,pan:a,wet:o,late:r+l[u],long:u%4===3?t*2.2:t*1.05})),r+l.at(-1)+t*2.5},air({from:i=800,to:t=i,seconds:e=.5,loud:n=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:c="bandpass",wet:l=.35}={}){if(!kt||kt.state!=="running")return;let h=kt.currentTime+r,u=He(0,ro(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+e);let d=new BiquadFilterNode(kt,{type:c,frequency:i,Q:a});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(t,h+o+e);let f=new AudioBufferSourceNode(kt,{buffer:Or,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+o+e+.1)},thump({note:i=38,loud:t=.8,seconds:e=1.4,late:n=0}={}){if(!kt||kt.state!=="running")return;let s=kt.currentTime+n,r=He(0,ro(s,ze?t*.5:t,0,.3)),a=new OscillatorNode(kt,{frequency:Wi(i)*2.4});a.frequency.setValueAtTime(Wi(i)*2.4,s),a.frequency.exponentialRampToValueAtTime(Wi(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),a.connect(r),a.start(s),a.stop(s+e)},bed({frequency:i=500,loud:t=0,q:e=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:i,loud:t,pan:a},c,l=()=>{if(c||!kt)return;let h=new StereoPannerNode(kt,{pan:a});h.connect(oo),h.connect(He(r,co));let u=He(0,h),d=new BiquadFilterNode(kt,{type:n,frequency:i,Q:e}),f=new AudioBufferSourceNode(kt,{buffer:Or,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let g=new OscillatorNode(kt,{frequency:s}),M=He(1,h);u.disconnect(),u.connect(M),g.connect(He(.45,M.gain)),g.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){o={...o,...h},l(),c&&(c.level.gain.setTargetAtTime(o.loud,kt.currentTime,u),c.filter.frequency.setTargetAtTime(o.frequency,kt.currentTime,u),c.side.pan.setTargetAtTime(o.pan,kt.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>ee.wake(),{capture:!0});ee.wake();document.addEventListener("visibilitychange",()=>kt&&void(document.hidden?kt.suspend():kt.resume()));var lo=Object.assign(document.createElement("div"),{id:"together-night"}),Dl=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(lo,Dl);var Ci=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Vu=document.querySelector("#together-wait");function jy(){let i=Vu;Vu=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Xi={...Ci(),light:0,turn:0};function us(i){Xi={...Xi,...i},Dl.style.transform=`translate(${Xi.x}px, ${Xi.y}px) rotate(${Xi.turn}rad) scale(${Math.max(1e-4,Xi.size/86)})`,Dl.style.opacity=Xi.light,Dl.style.visibility=Xi.light>.003?"visible":"hidden",Vu&&Xi.light>.97&&jy()}us({});var $p=(i,t,e,n)=>{let s=Math.sin(e*Math.PI)*n;return{x:an(i.x,t.x,e)+s*(t.y-i.y)*.35,y:an(i.y,t.y,e)-s*Math.abs(t.x-i.x)*.35,size:i.size*(t.size/i.size)**e}};async function Jp(i,{to:t=Ci,hold:e=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(e*=.3);let a=()=>typeof t=="function"?t():t;await i.during(.5,o=>us({...Ci(),light:o,turn:0,size:Ci().size*an(.86,1,pn(o))})),await i.during(e,o=>us({...Ci(),light:1,size:Ci().size*(1+Math.sin(o*Math.PI)*(ze?0:.05))})),await i.during(ze?.9:n,o=>{let c=pn(o);us({...$p(Ci(),a(),ze?o<.5?0:1:c,s),light:ze?Math.abs(o*2-1):1,turn:ze?0:c*Math.PI*.5}),lo.style.opacity=1-pn(rn((o-.25)/.75))}),lo.style.opacity=0,r||await i.during(.5,o=>us({...a(),light:1-o}))}async function Kp(i,{from:t=Ci,seconds:e=2.2,bend:n=-.5}={}){let s=typeof t=="function"?t():t;await i.during(.6,r=>us({...s,light:pn(r),turn:0})),await i.during(ze?1:e,r=>{let a=pn(r);us({...$p(s,Ci(),ze?r<.5?0:1:a,n),light:ze?Math.abs(r*2-1):1,turn:ze?0:a*Math.PI*.5}),lo.style.opacity=pn(rn(r/.8))}),us({...Ci(),light:1,turn:0}),lo.style.opacity=1}function jp(i,t,e,n){let s=new Map,r,a=0,o=(u,d)=>{let f=`voice/${u}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let g=await fetch(f);if(!g.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await g.arrayBuffer())})().catch(g=>console.warn(g.message))),s.get(f)},c=()=>{r?.stop(),r=void 0};async function l(u){let d=++a;c();let f=await o(e.language,u);if(d!==a||!f||!t.isAwake)return;let{audio:g,out:M,gain:m}=t.inside;r=new AudioBufferSourceNode(g,{buffer:f}),r.connect(m(.55,M)),r.start(),t.duck(!0),r.onended=()=>d===a&&t.duck(!1)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(d=>{o(e.language,d)}),async tell(u,{at:d,rest:f=.25,fill:g,isShown:M=!0}={}){let m=n[e.language]?.[u];if(!m)throw new Error(`Nobody has spoken the line ${u}`);l(u),await(M?e.say(u,{seconds:m+f,at:d,fill:g}):i.wait(m+f))},steps(u,d){h.hidden=!1,h.replaceChildren(...u.map((f,g)=>{let M=Object.assign(document.createElement("li"),{textContent:e.of(f)});return g+1===d?M.setAttribute("aria-current","step"):g+1<d&&(M.className="done"),M})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){a++,c(),t.duck(!1)}}}var Qp={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Bs=(i,t,e={})=>Object.assign(document.createElement(i),{id:t,...e});function t0(i,t,e,n=()=>{}){let s=Bs("p","together-line");s.setAttribute("aria-live","polite");let r=Bs("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={...Qp.en,...e.en},c,l=0,h=!0,u=()=>{r.setAttribute("aria-label",h?o.soundOff:o.soundOn),r.setAttribute("aria-pressed",String(h))},d=setInterval(()=>{!t.isAwake&&h&&!document.hidden?r.dataset.tap=o.tap:delete r.dataset.tap,t.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;t.wake(),h=t.toggle(),u()};function f(M){let[m]=M.map(p=>p.slice(0,2).toLowerCase()).filter(p=>e[p]);a=m??"en",o={...Qp[a],...e[a]},document.documentElement.lang=a,document.title=o.title??"",c&&(s.textContent=typeof o[c]=="function"?o[c](g.fill):o[c]),u(),n(a,o)}let g={fill:{},get language(){return a},of:M=>o[M],async say(M,{seconds:m,at:p="low",fill:v={}}={}){let b=++l;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),b!==l))return;if(!(M in o))throw new Error(`No line is called ${M}`);c=M,g.fill=v;let S=typeof o[M]=="function"?o[M](v):o[M];s.dataset.at=p,s.textContent=S,s.classList.add("shown");let R=m??Math.max(3.2,1.6+S.length*.062);R!==1/0&&(await i.wait(R),b===l&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){l++,s.classList.remove("shown")},async end({from:M,again:m=()=>location.reload()}={}){g.hush(),t.rest?.(),await Kp(i,{from:M});let p=Bs("div","together-end"),v=Bs("button","together-ask",{type:"button",textContent:o.truth}),b=Bs("button","together-again",{type:"button",textContent:o.again,hidden:!0}),S=Bs("dialog","together-truth"),R=Bs("button","together-back",{type:"button",textContent:o.back}),w=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});S.append(w,...o.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),R),S.setAttribute("aria-label",o.truth),p.append(v,b),document.body.append(p,S),requestAnimationFrame(()=>p.classList.add("shown"));let _=!0;v.onclick=()=>{_=!1,S.showModal(),w.focus({preventScroll:!0}),S.scrollTop=0},R.onclick=()=>S.close(),S.oncancel=E=>E.stopPropagation(),S.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),S.close())),S.onclose=()=>_=!0,b.onclick=m,await i.wait(6.5),await i.until(()=>_),g.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),b.hidden=!1}};for(let M of Object.values(e))M.truth_??=M.truth,delete M.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),g}var e0=new Int32Array(64),Ul=new Int32Array(8);{let i=e=>(e-Math.floor(e))*4294967296|0,t=0;for(let e=2;t<64;e++){let n=!0;for(let s=2;s*s<=e;s++)e%s===0&&(n=!1);n&&(t<8&&(Ul[t]=i(Math.sqrt(e))),e0[t++]=i(Math.cbrt(e)))}}var ks=new Int32Array(64);function Fl(i,t,e){for(let u=0;u<16;u++)ks[u]=t[e+u];for(let u=16;u<64;u++){let d=ks[u-15],f=ks[u-2];ks[u]=ks[u-16]+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)+ks[u-7]+((f>>>17|f<<15)^(f>>>19|f<<13)^f>>>10)|0}let n=i[0],s=i[1],r=i[2],a=i[3],o=i[4],c=i[5],l=i[6],h=i[7];for(let u=0;u<64;u++){let d=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))+(o&c^~o&l)+e0[u]+ks[u]|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&s^n&r^s&r)|0;h=l,l=c,c=o,o=a+d|0,a=r,r=s,s=n,n=d+f|0}i[0]+=n,i[1]+=s,i[2]+=r,i[3]+=a,i[4]+=o,i[5]+=c,i[6]+=l,i[7]+=h}function Qy(i){let t=new Uint8Array((Math.floor((i.length+8)/64)+1)*64);t.set(i),t[i.length]=128;let e=new DataView(t.buffer);return e.setUint32(t.length-4,i.length*8),Int32Array.from({length:t.length/4},(n,s)=>e.getInt32(s*4))}var t1=i=>{let t=new Uint8Array(32),e=new DataView(t.buffer);return i.forEach((n,s)=>e.setInt32(s*4,n)),t};function Nl(i){let t=Qy(i),e=Ul.slice();for(let n=0;n<t.length;n+=16)Fl(e,t,n);return t1(e)}var ho=i=>Nl(Nl(i)),Ol=i=>[...i].reverse().map(t=>t.toString(16).padStart(2,"0")).join(""),Gu=i=>Uint8Array.from(i.match(/../g),t=>parseInt(t,16));function n0(i,t){let e=BigInt(t&16777215)<<BigInt(8*((t>>>24)-3));return BigInt(`0x${i}`)<=e}var[Ln,Wu]=await Promise.all([fetch("chain.json").then(i=>i.json()),fetch("pizza.bin").then(async i=>new Uint8Array(await i.arrayBuffer()))]),Hn=57043;var uo=Gu(Ln.headers),i0=uo.length/80,kl=(i,t=uo)=>t.slice(i*80,i*80+80),ds=new Map;for(let i=0;i<i0;i++)ds.set(Ln.first+i,Ol(ho(kl(i))));Ln.last.forEach((i,t)=>ds.set(Ln.tip-Ln.last.length+1+t,i));var zl=Ln.tip,e1=new DataView(Wu.buffer),Xu=Math.floor(Ln.valueAt/64),s0=Ul.slice(),Bl=new Int32Array(16);for(let i=0;i<Xu;i++){for(let t=0;t<16;t++)Bl[t]=e1.getInt32(i*64+t*4);Fl(s0,Bl,0)}function n1(i){let t=Wu.slice(Xu*64);new DataView(t.buffer).setBigInt64(Ln.valueAt-Xu*64,BigInt(Math.round(i*1e8)),!0);let e=new Uint8Array(t.length>55?128:64);e.set(t),e[t.length]=128;let n=new DataView(e.buffer);n.setUint32(e.length-4,Wu.length*8);let s=s0.slice();for(let o=0;o<e.length;o+=64){for(let c=0;c<16;c++)Bl[c]=n.getInt32(o+c*4);Fl(s,Bl,0)}let r=new Uint8Array(32),a=new DataView(r.buffer);return s.forEach((o,c)=>a.setInt32(c*4,o)),r}var i1=(i,t)=>{let e=new Uint8Array(64);return e.set(i),e.set(t,32),e},s1=Gu(Ln.coinbase);function r0(i){let t=(i-Ln.first)*80+76;if(!(t<0||t>=uo.length))return new DataView(uo.buffer,uo.byteOffset).getUint32(t,!0)}function Hl(i){let t=kl(Hn-Ln.first);return t.set(ho(i1(s1,Nl(n1(i)))),36),t}function Vl(i){let t=new Map,e=Hl(i);for(let n=Hn;n<Ln.first+i0;n++){let s=ho(e);t.set(n,Ol(s));let r=kl(n+1-Ln.first);if(r.length<80)break;r.set(s,4),e=r}return t}var Gl=i=>Ol(ho(Hl(i))),r1=new DataView(kl(Hn-Ln.first).buffer).getUint32(72,!0),Wl=i=>n0(i,r1);var fo=new F;function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let l=.5*a/(a+o),h=1-fo.angleTo(i)/c;return Math.sign(fo[e])===1?h*l:o/(a+o)+l+l*(1-h)}var bn=class i extends Xn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new F,l=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,M=new F,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:M.set(1,0,0),f[v+0]=$n(M,l,"z","y",r,n),f[v+1]=1-$n(M,l,"y","z",r,e);break;case 1:M.set(-1,0,0),f[v+0]=1-$n(M,l,"z","y",r,n),f[v+1]=1-$n(M,l,"y","z",r,e);break;case 2:M.set(0,1,0),f[v+0]=1-$n(M,l,"x","z",r,t),f[v+1]=$n(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),f[v+0]=1-$n(M,l,"x","z",r,t),f[v+1]=1-$n(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),f[v+0]=1-$n(M,l,"x","y",r,t),f[v+1]=1-$n(M,l,"y","x",r,e);break;case 5:M.set(0,0,-1),f[v+0]=$n(M,l,"x","y",r,t),f[v+1]=1-$n(M,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var _e=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Mt=(i,t,e)=>i+(t-i)*e,ps=i=>(i=_e(i))*i*(3-2*i),Et=(i,t,e)=>ps((e-i)/(t-i)),oe=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),We=Math.PI*2;function go(i){let t=(Math.floor(i*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var K=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((i,t)=>[i,t])),ow=Object.keys(K).length,u0=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ut=Object.fromEntries(u0.map((i,t)=>[i,t])),a1={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},o1={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},c1={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},elif:{height:1.68,garment:"coat",hem:.3,flare:.075,head:"scarf",hair:"none",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,head:"wrap",hair:"none",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},l1=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],qu=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],h1=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],u1=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],Ii=(i,t)=>i[Math.floor(t*i.length)%i.length];function d1(i,t){let e=go(i+11),n=Ii(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=Ii(["none","none","flat","beanie","scarf","hat","hood","none","beanie"],e()),r=!t&&e()<.2,a={skin:Ii(l1,e()),coat:Ii(qu,e()),legs:Ii(h1,e()),accent:Ii(qu,e()),hair:r?"#e9e2d6":Ii(u1,e()),trim:Ii(qu,e()),shoe:Ii(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:Mt(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:n,hem:n==="jacket"?.78:n==="dress"?.06+e()*.3:.28+e()*.35,flare:n==="jacket"?.03:.05+e()*.09,head:s,hair:s==="scarf"||s==="hood"?"none":Ii(["short","bob","bun","long","curls","short"],e()),beard:!t&&n!=="dress"&&e()<.3?.4+e()*.6:0,scarf:s!=="scarf"&&s!=="hood"&&e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:n==="dress"&&e()<.25,bands:n==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:a}}function f1({who:i,seed:t=1,child:e=!1,height:n,look:s={},colors:r={},props:a=!0}){let o=i?c1[i]:d1(t,e);if(!o)throw new Error(`Nobody here is called ${i}`);let c={...a1,...o,...s,child:e};return n&&(c.height=n),a||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...o1,...o.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=t+(i?i.length*13+i.charCodeAt(0):0),c}function p1(i){let t=i.height,e=i.child?_e((1.5-t)/.5):0,n=Mt(.136,.121,e),s=t-n*2,r=s*Mt(.606,.575,e),a=s*Mt(.958,.945,e),o=t/1.68,c=Mt(.158,.142,e)*i.wide*Mt(1,o,.8),l=(a-r)*Mt(.55,.6,e),h=l*.86,u=1+i.belly*.1,d=[c+l*.16*u,a-.03-l*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],g=([b,S,R])=>[-b,S,R],M=.078*Mt(1,o,.7)*(1+i.belly*.2),m=.07*Mt(1,o,.6),p=Mt(m,r,.515),v=[];v[K.pelvis]=[0,r+.03*o,0],v[K.spine]=[0,Mt(r,a,.3),-.01],v[K.chest]=[0,Mt(r,a,.62),-.015],v[K.neck]=[0,a+.01,-.012],v[K.head]=[0,s+.03*o,0],v[K.armL]=[c,a-.03,-.012],v[K.foreL]=d,v[K.handL]=f,v[K.armR]=g(v[K.armL]),v[K.foreR]=g(d),v[K.handR]=g(f),v[K.legL]=[M,r,0],v[K.shinL]=[M,p,.012],v[K.footL]=[M,m,-.01],v[K.legR]=g(v[K.legL]),v[K.shinR]=g(v[K.shinL]),v[K.footR]=g(v[K.footL]);for(let b of["skirtF","skirtB","skirtL","skirtR"])v[K[b]]=[0,r+.03*o,0];return v[K.skirtF2]=[0,p,.09],v[K.skirtB2]=[0,p,-.09],v[K.tail]=[.05*o,a+.02,.1*o],v[K.tail2]=[.06*o,a-.17*o,.13*o],v[K.lamp]=[0,0,0],v[K.tool]=[0,0,0],{at:v,h:t,k:o,c:e,skull:n,top:s,hip:r,shoulder:a,sw:c,arm:l,fore:h,hx:M,ankle:m,knee:p,thigh:r-p,shin:p-m,wide:i.garment==="jacket"||i.garment==="shirt"?.05+i.belly*.08:.06+i.flare*1.6+i.belly*.08}}var Ju=class{constructor(t,e){this.detail=t,this.random=go(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:n,paint:s,bind:r,flip:a=!1,open:o=!1,rough:c=.0016,from:l=0,to:h=We}){let u=Array.isArray(e)?e:Array.from({length:e+1},(b,S)=>S/e),d=o?t+1:t,f=this.points.length/3,g=[];for(let b of u)for(let S=0;S<d;S++)g.push(n(l+(h-l)*S/t,b,S,t));let M=[];for(let b=0;b+1<u.length;b++)for(let S=0;S<t;S++){let R=b*d+S,w=b*d+(S+1)%d,_=R+d,E=w+d,N=(S+b)%2?[R,w,_,w,E,_]:[R,w,E,R,E,_];M.push(...a?N.reverse():N)}let m=()=>{let b=g.map(()=>[0,0,0]);for(let S=0;S<M.length;S+=3){let[R,w,_]=[g[M[S]],g[M[S+1]],g[M[S+2]]],[E,N,P,U,X,k]=[w[0]-R[0],w[1]-R[1],w[2]-R[2],_[0]-R[0],_[1]-R[1],_[2]-R[2]],O=[N*k-P*X,P*U-E*k,E*X-N*U];for(let z=0;z<3;z++)for(let j=0;j<3;j++)b[M[S+z]][j]+=O[j]}for(let S of b){let R=Math.hypot(...S)||1;for(let w=0;w<3;w++)S[w]/=R}return b},p=m();c>0&&(g.forEach((b,S)=>{let R=g[S+(S%d===d-1?-1:1)],w=(this.random()-.5)*2*c*_e(Math.hypot(R[0]-b[0],R[1]-b[1],R[2]-b[2])/.009);for(let _=0;_<3;_++)b[_]+=p[S][_]*w}),p=m());let v=0;for(let b of u)for(let S=0;S<d;S++,v++){let R=l+(h-l)*S/t,[w,_=1,E=0]=s(R,b,g[v]);this.points.push(...g[v]),this.normals.push(...p[v]),this.slots.push(w),this.shades.push(_),this.warms.push(E);let N=r(g[v],R,b).filter(([,U])=>U>.004).sort((U,X)=>X[1]-U[1]).slice(0,4),P=N.reduce((U,[,X])=>U+X,0)||1;for(let U=0;U<4;U++)this.bones.push(N[U]?.[0]??0),this.weights.push((N[U]?.[1]??0)/P)}for(let b of M)this.index.push(f+b)}ball(t,e,{cols:n=12,rows:s=8,paint:r,bind:a,turn:o,rough:c}){let l=o?new Ze().setFromEuler(new Pn(...o)):void 0,h=new F;this.net({cols:this.count(n,5),rows:this.count(s,3),paint:r,bind:a,rough:c,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*e[0],-Math.cos(f)*e[1],Math.cos(u)*Math.sin(f)*e[2]),l&&h.applyQuaternion(l),[t[0]+h.x,t[1]+h.y,t[2]+h.z]}})}tube(t,{cols:e=12,rows:n,paint:s,bind:r,flat:a=1,rough:o,shape:c,inside:l=!1}){let h=hi(t.map(m=>[m[0],m[1],m[2],m[3],m[4]??1])),[u,d,f,g,M]=[new F,new F,new F,[],[]];this.net({cols:this.count(e,4),rows:n??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:o,flip:!l,at:(m,p)=>{h(p,g),h(Math.min(1,p+.01),M);let v=h(Math.max(0,p-.01),[]);u.set(M[0]-v[0],M[1]-v[1],M[2]-v[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let b=g[3],S=c?c(m,p):1,[R,w]=[Math.sin(m)*b*S,Math.cos(m)*b*g[4]*a*S];return[g[0]+d.x*R+f.x*w,g[1]+d.y*R+f.y*w,g[2]+d.z*R+f.z*w]}})}patch(t,[e,n],[s,r],{lift:a=.006,cols:o=6,rows:c=6,paint:l,bind:h,round:u=0}){let[d,f]=[this.count(o,2)+2,this.count(c,2)+2],g=.01,M=(p,v)=>_e((p-1)/(v-2)),m=(p,v,b)=>{let S=Mt(e,n,p),R=Mt(s,r,v);u&&(S=Mt(S,(e+n)/2,u*(1-v)**4));let w=t(S,R),[_,E]=[t(S+g,R),t(S,R+g)],[N,P,U,X,k,O]=[_[0]-w[0],_[1]-w[1],_[2]-w[2],E[0]-w[0],E[1]-w[1],E[2]-w[2]],z=[P*O-U*k,U*X-N*O,N*k-P*X],j=Math.hypot(...z)||1;return w.map((q,H)=>q+z[H]/j*b)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(p,v)=>{let[b,S]=[Math.round(p*d),Math.round(v*f)],R=b===0||S===0||b===d||S===f;return m(M(b,d),M(S,f),R?-.004:a)}})}};function hi(i){let t=i.length-1;return(e,n=[])=>{let s=_e(e)*t,r=Math.min(t-1,Math.floor(s)),a=s-r,[o,c,l,h]=[i[Math.max(0,r-1)],i[r],i[r+1],i[Math.min(t,r+2)]];for(let u=0;u<c.length;u++)n[u]=.5*(2*c[u]+(l[u]-o[u])*a+(2*o[u]-5*c[u]+4*l[u]-h[u])*a*a+(3*c[u]-o[u]-3*l[u]+h[u])*a*a*a);return n}}function m1(i,t){let e=new Ju(t,i.seed),n=p1(i),{at:s,k:r,hip:a,shoulder:o,knee:c,ankle:l,top:h,skull:u,sw:d,arm:f,fore:g}=n,M=t>.6,m=go(i.seed+3),p=i.garment==="coat"||i.garment==="dress"||i.garment==="cloak",v=Mt(1,r,.75)*Mt(1,i.wide,.7),b=(D,y=1,x=0)=>()=>[D,y,x],S=(...D)=>()=>D.map(y=>[y,1/D.length]),R=Math.max(.03,i.hem*a),w=Mt(a,o,.7),_=Mt(a,o,.36),E=i.belly,N=i.hunch,P=i.garment==="dress"?.93:1,U=i.flare*(p?1.6:1),X=[a+.02,.158+E*.035+U*.35,.122+E*.07+U*.25,.128+E*.02+U*.3,.2],k=[...p?[[R,.165+U,.15+U*.8,.155+U,1],[Mt(R,a,.45),.162+U*.75+E*.02,.14+U*.6+E*.035,.148+U*.7,.75]]:[[R,.163+U+E*.03,.128+U+E*.06,.132+U+E*.02,.35]],X,[_,(.138+E*.066)*P,.108+E*.105,.098+E*.01+N*.02,.05],[w,.158+E*.022,.118+E*.05-N*.01,.112+N*.055,0],[o-.045,.172,.092+E*.02,.112+N*.045,0],[o-.004,.148,.072,.092+N*.02,0],[o+.026,.082,.058,.07,0],[o+.045,.056,.05,.054,0]].map(([D,y,x,A,I])=>[D,y*v*(D>w-.01?d/(.158*v):1),x*v,A*v,I]),O=hi(k),z=[5+Math.floor(m()*3),8+Math.floor(m()*4),m()*9,m()*9],j=D=>.55*Math.sin(z[0]*D+z[2])+.45*Math.sin(z[1]*D+z[3]+Math.sin(D)*1.3),q=[],H=(D,y,x=1)=>{O(y,q);let[A,I,L,B,J]=q,[V,$]=[Math.sin(D),Math.cos(D)],st=.86,lt=x*(1+J*(i.garment==="dress"?.1:p?.07:.05)*j(D));return[Math.sign(V)*Math.abs(V)**st*I*lt,A+(p?J*.012*j(D+.4):0),Math.sign($)*Math.abs($)**st*($>0?L:B)*lt-.006-N*.012*Et(_,w,A)]},Z=D=>{let[y,x]=[0,1];for(let A=0;A<18;A++)O((y+x)/2,q)[0]<D?y=(y+x)/2:x=(y+x)/2;return y},nt=(D,y)=>{let x=D[1],A=Et(Mt(a,o,.42),Mt(a,o,.75),x),I=Et(a+.02,Mt(a,o,.36),x)-A,L=Et(o-.005,o+.05,x)*.7,B=Et(a+.07*r,a-.1*r,x)*(p?1:.8),J=Et(c+.1*r,c-.07*r,x),[V,$]=[Math.sin(y)**2,Math.cos(y)],st=$>0?$*$:0,lt=$<0?$*$:0;return[[K.neck,L],[K.chest,A-L],[K.spine,I],[K.pelvis,Math.max(0,1-A-I)*(1-B)],[K.skirtF,B*st*(1-J)],[K.skirtB,B*lt*(1-J)],[mt(y)?K.skirtL:K.skirtR,B*V*(1-J*.88)],[K.skirtF2,B*J*(st+($>0?V*.88:0))],[K.skirtB2,B*J*(lt+($>0?0:V*.88))]]},mt=D=>Math.sin(D)>=0,Tt=(D,y)=>1-.2*Math.abs(Math.sin(D))**3*Et(a-.1,a+.1,y)*Et(o,w,y),Xt=k.length,et=ut.coat,yt=i.belt?[Z(_-.022*r),Z(_+.022*r)]:[2,2],Pt=D=>{if(!i.bands)return!1;let y=(D-R)/r;return y>.045&&y<.075||y>.095&&y<.16||y>.18&&y<.195},zt=[];if(i.bands)for(let D of[.045,.075,.095,.16,.18,.195])zt.push(Z(R+D*r)-.002,Z(R+D*r)+.002);if(i.piping)for(let D of[.018,.038])zt.push(Z(R+D*r)-.002,Z(R+D*r)+.002);let At=Array.from({length:e.count(p?26:20,8)+1},(D,y,x)=>y/e.count(p?26:20,8)),qt=[...new Set([...At,...M?zt:[]])].filter(D=>D>=0&&D<=1).sort((D,y)=>D-y);e.net({cols:e.count(44,9),rows:qt,at:(D,y)=>H(D,y),bind:nt,rough:.0022*r,paint:(D,y,x)=>{let A=x[1],I=Tt(D,A)*(.8+.2*Et(R,R+.45*r,A))*(1-.3*Ce(j(D))*Et(a+.05,R,A));if(Pt(A-(p?.012*j(D+.4):0)))return[ut.trim,I];let L=A-R-.012*j(D+.4)*(p?1:0);return i.piping&&L>.018*r&&L<.038*r?[ut.trim,I]:[et,I]}});function Ce(D){return _e(-D)}t>.15&&e.net({cols:e.count(28,8),rows:M?2:1,flip:!0,rough:0,at:(D,y)=>{let x=H(D,y*.16,.965);return y===0?H(D,0,1):x},bind:nt,paint:(D,y)=>[ut.lining,.9-y*.5]});let Yt=(D,y,x,A,I)=>e.patch(H,[x,A],[Z(D),Z(y)],{bind:nt,...I});if((M||i.belt)&&i.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:nt,at:(D,y)=>H(D,Mt(yt[0],yt[1],y),y===0||y===1?.99:M?1.085:1.12),paint:b(i.garment==="dress"?ut.accent:ut.trim,.95)}),M){if(i.garment==="coat"||i.garment==="jacket"){Yt(R+.006,o-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:b(ut.coat,1.06)});for(let D=0;D<(i.buttons?5:4);D++){let y=H(.085,Z(Mt(a-.02,o-.07*r,D/(i.buttons?4:3))));e.ball([y[0],y[1],y[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>nt(y,.05),paint:b(i.buttons?ut.metal:ut.trim,1.1)})}if(i.buttons)for(let D=0;D<5;D++){let y=H(-.42,Z(Mt(a-.02,o-.07*r,D/4)));e.ball([y[0],y[1],y[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>nt(y,-.4),paint:b(ut.metal,1.1)})}}if(i.pockets){for(let D of[1,-1]){let y=p?a-.1*r:a-.075*r;Yt(y-.02*r,y+.095*r,D*.42,D*1,{lift:.009,paint:(x,A)=>[ut.coat,A>.8?.8:1.05],round:.12}),Yt(y+.075*r,y+.1*r,D*.4,D*1.02,{lift:.013,rows:2,paint:b(ut.trim,1)})}p||Yt(w-.06*r,w+.03*r,.45,.86,{lift:.008,paint:b(ut.coat,1.06)})}}if(i.apron){let D=p?Math.max(R+.1,a*.35):a*.56,y=p?H:(L,B)=>{let J=Mt(D,o-.08*r,B),V=H(L,Z(Math.max(J,R))),$=_e((a+.06-J)/(a*.5));return[V[0]*(1+$*.06),J,V[2]+.012+$*.012*(1+Math.sin(L*7))-$*$*.03]},x=(L,B)=>Mt(.52,1.18,Et(.78,.66,B))*(L*2-1),A=e.count(16,4)+2,I=e.count(20,5)+2;if(e.net({cols:A,rows:I,open:!0,from:0,to:1,rough:.001,bind:(L,B,J)=>nt(L,x(B,J)),at:(L,B)=>{let[J,V]=[_e((L*A-1)/(A-2)),_e((B*I-1)/(I-2))],$=L===0||L===1||B===0||B===1,st=y(x(J,V),p?Mt(Z(D),Z(w+.02),V):V),lt=Math.hypot(st[0],st[2])||1,C=$?-.004:.012;return[st[0]+st[0]/lt*C,st[1],st[2]+st[2]/lt*C]},paint:(L,B)=>[ut.apron,(.9+.12*B)*(Math.abs(L-.5)>.47?.92:1)]}),M){p||e.net({cols:30,rows:[0,.3,.7,1],bind:nt,at:(L,B)=>{let J=H(L,Z(_+(B-.5)*.028*r+.005),B===0||B===1?1:1.075);return[J[0],J[1],J[2]+.004]},paint:b(ut.apron,.82)});for(let L of[1,-1])e.tube([0,.35,.7,1].map(B=>{let J=Mt(o-.09*r,o+.03*r,B),V=H(L*Mt(.5,1.7,B),Z(J));return[V[0]*1.03,V[1]+.006,V[2]+.012*(1-B),.0085,.6]}),{cols:6,bind:jt(K.chest),paint:b(ut.apron,.85)})}}function jt(D){return()=>[[D,1]]}let le=.062*v*(1+E*.25),ct=i.garment==="dress";for(let D of[1,-1]){let[y,x,A]=D>0?[K.legL,K.shinL,K.footL]:[K.legR,K.shinR,K.footR],I=n.hx*D,L=st=>{let lt=Et(c+.05*r,c-.05*r,st[1]);return[[y,1-lt],[x,lt]]},B=ct?.7:1;e.tube([[I,a-.01,0,le*1.12],[I,Mt(a,c,.5),.004,le*1.02*B],[I,c,.012,le*.9*B],[I,Mt(c,l,.5),-.004,le*.86*B],[I,l+.01,-.012,le*(ct?.6:.88)]],{cols:13,rows:e.count(12,5),bind:L,paint:(st,lt)=>[ut.legs,.72+.28*lt-(lt>.97?.3:0)],rough:.002});let J=.95*Mt(1,r,.85),V=hi([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),$=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[A,1]],rough:.001,flip:!0,at:(st,lt)=>{V(lt,$);let[C,Y]=[Math.sin(st),Math.cos(st)],rt=lt>.4?.008*Et(.4,1,lt):0;return[I+C*$[1]*J*(Y<0?1.04:.95)+D*.012*Et(.3,1,lt),(Y>0?$[2]*Y**.8*J+.02:.02+Y*.02)+rt,($[0]+.004)*J]},paint:(st,lt,C)=>[ut.shoe,C[1]<.016?.55:.95+.12*oe(lt,.85,.12)]}),e.tube([[I,l+.045*r,-.012,.045*J],[I,l+.01,-.01,.043*J],[I,.03,-.004,.036*J]],{cols:11,rows:M?3:[0,1],bind:()=>[[A,1]],paint:b(ut.shoe,.9)})}let St=i.sleeves==="rolled",_t=i.sleeves==="wide"?1:i.garment==="cloak"?.7:0;for(let D of[1,-1]){let[y,x,A]=D>0?[K.armL,K.foreL,K.handL]:[K.armR,K.foreR,K.handR],[I,L,B]=[s[y],s[x],s[A]],J=.05*v*(1+E*.12)*(i.shawl||i.garment==="cloak"?.86:1),V=(ft,gt,Wt)=>ft.map((ht,ne)=>Mt(ht,gt[ne],Wt)),$=ft=>{let gt=Et(L[1]+.045*r,L[1]-.045*r,ft[1]);return[[y,1-gt],[x,gt]]},lt=[[...[I[0]-D*.05*r,I[1]+.014*r,I[2]],.004],[I[0]-D*.026*r,I[1]-.004*r,I[2],J*.86,1.2],[...V(I,L,.13),J*1.12,1.16],[...V(I,L,.55),J*1.04,1.08],[...L,J*.96],...St?[[...V(L,B,.1),J*1.08]]:[[...V(L,B,.5),J*Mt(.92,1.1,_t),Mt(1,1.25,_t)],[...V(L,B,.93),J*Mt(.84,1.25,_t),Mt(1,1.6,_t)]]];e.tube(lt,{cols:13,rows:e.count(18,6),bind:$,rough:.002,paint:(ft,gt)=>[ut.coat,(.86+.16*Et(0,.4,gt))*(Math.sin(ft)*D<-.3?.82:1)*(St&&gt>.93?1.12:1)]});let C=lt[lt.length-1];if(M){let ft=St?V(L,B,.02):V(L,B,.78),gt=i.cuffs||i.piping||i.bands?ut.trim:ut.coat;(!_t||i.bands)&&e.tube([[...ft,C[3]*.985],[...V(ft,C.slice(0,3),.1),C[3]*1.1],[...V(ft,C.slice(0,3),.95),C[3]*1.1],[...V(ft,C.slice(0,3),1.04),C[3]*.9]].map(Wt=>[...Wt,C[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:$,paint:b(St?ut.coat:gt,1.05),rough:8e-4}),e.tube([[...C.slice(0,3),C[3]*.98,C[4]??1],[...V(C.slice(0,3),L,.06),C[3]*.8,C[4]??1],[...V(C.slice(0,3),L,.2),.002]],{cols:13,rows:3,bind:$,paint:b(ut.lining,.8),rough:0,inside:!0})}e.tube([[...V(L,B,St?.02:.6),.034*v*(St?1.05:1)],[...V(L,B,.6),.032*v],[...B,.0235*v],[B[0],B[1]-.014,B[2]+.002,.024*v]],{cols:10,rows:M?4:[0,1],bind:jt(x),paint:b(ut.skin,.96)});let Y=1*Mt(1,r,.75),rt=-D,dt=[[B[0],B[1]+.012,B[2],.021*Y,1.05],[B[0],B[1]-.024*Y,B[2]+.004,.0205*Y,1.75],[B[0]+rt*.002,B[1]-.06*Y,B[2]+.008,.019*Y,2.05],[B[0]+rt*.012*Y,B[1]-.094*Y,B[2]+.012,.0165*Y,2],[B[0]+rt*.028*Y,B[1]-.122*Y,B[2]+.012,.0125*Y,1.95],[B[0]+rt*.036*Y,B[1]-.132*Y,B[2]+.012,.003,1.6]];e.tube(dt,{cols:14,rows:e.count(12,4),bind:jt(A),rough:8e-4,paint:(ft,gt)=>[ut.skin,1-.1*Et(.5,1,gt)*(.5+.5*Math.cos(Math.cos(ft)*9)),.25*Et(.6,1,gt)]}),M&&e.tube([[B[0]+rt*.004,B[1]-.018*Y,B[2]+.02*Y,.012*Y],[B[0]+rt*.012*Y,B[1]-.045*Y,B[2]+.041*Y,.0125*Y],[B[0]+rt*.022*Y,B[1]-.072*Y,B[2]+.047*Y,.01*Y],[B[0]+rt*.026*Y,B[1]-.082*Y,B[2]+.046*Y,.002]],{cols:8,rows:7,bind:jt(A),paint:b(ut.skin,.98),rough:5e-4})}let pt=[0,h+u*.98,.012*r],bt=u*.76,Ft=u*.86,It=jt(K.head),ce=i.child,pe=["scarf","hood","wrap"].includes(i.head),ae=(D,y,x=0,A=1)=>{let I=Math.sqrt(Math.max(0,1-Math.abs(y)**2.25)),L=Math.cos(D),B=Math.sin(D),J=Math.atan2(B,L),V=Mt(ce?.86:.74,1,Et(-1,.05,y)),$=B*bt*I*V,st=L*Ft*I*(L>0?Mt(.93,1,Et(-1,-.2,y)):Mt(.72,1.06,Et(-.9,.2,y)));if(A&&L>0){let C=oe(J,0,.17)*(y<-.16?Et(-.27,-.16,y):Et(.3,-.16,y))*u*(ce?.13:.235),Y=(oe(J,.4,.2)+oe(J,-.4,.2))*oe(y,.02,.12)*u*.014,rt=oe(J,0,.75)*oe(y,.27,.09)*u*.045,dt=oe(J,0,.3)*(oe(y,-.43,.05)-.8*oe(y,-.5,.03)+oe(y,-.56,.05))*u*.028,ft=oe(J,0,.4)*oe(y,-.8,.16)*u*.07,gt=(oe(J,.72,.3)+oe(J,-.72,.3))*oe(y,-.2,.2)*u*.03;st+=C+rt+ft+dt-Y+gt*.6,$+=Math.sign(B)*gt}let lt=Math.hypot($/bt,st/Ft,y)||1;return[pt[0]+$+$/bt/lt*x,pt[1]+y*u+y/lt*x,pt[2]+st+st/Ft/lt*x]},G=D=>D-.6*Math.sin(D),Be=(D,y=1)=>Array.from({length:D+1},(x,A)=>-Math.cos((.02+A/D*(1-.03))*Math.PI)*y);if(e.net({cols:e.count(48,9),rows:Be(M?e.count(44,8):e.count(18,6)),rough:3e-4,bind:It,at:(D,y)=>ae(G(D),y),paint:(D,y)=>{let x=G(D),A=Math.atan2(Math.sin(x),Math.cos(x)),I=(oe(A,.4,.17)+oe(A,-.4,.17))*oe(y,.075,.075),L=M?oe(A,0,.19)*oe(y,-.5,.03):0,B=(oe(A,.62,.28)+oe(A,-.62,.28))*oe(y,-.2,.17);return[ut.skin,1-I*.2-L*.4-.22*Et(-.6,-1,y),B*.62+I*.3+.1+oe(A,0,.16)*oe(y,-.14,.1)*.5+L*.7]}}),M)for(let D of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([x,A,I])=>[...ae(D*x,A,3e-4),.0021*I*u/.13]),{cols:6,rows:10,bind:It,paint:b(ut.skin,.2),rough:0});let y=i.moustache||i.beard?1.7:1;(!i.glasses||y>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([x,A,I])=>[...ae(D*x,A,5e-4),.0031*y*I*u/.13,1.2]),{cols:6,rows:9,bind:It,paint:b(pe?ut.lining:ut.hair,.9),rough:0})}if(e.tube([[0,h+u*.5,-.004,.047*v],[0,o+.02,-.01,.05*v],[0,o-.03,-.012,.062*v]],{cols:14,rows:M?4:[0,1],bind:D=>[[K.neck,.6],[D[1]>o+.05?K.head:K.chest,.4]],paint:(D,y)=>[ut.skin,.72+.1*y]}),M&&!["scarf","hood"].includes(i.head)&&!["bob","long"].includes(i.hair))for(let D of[1,-1]){let y=ae(D*1.62,0,.004);e.ball(y,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,D*-.35,D*.12],bind:It,paint:(x,A)=>[ut.skin,.9,.5],rough:4e-4}),i.earrings&&e.ball([y[0]+D*.006,y[1]-u*.33,y[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:It,paint:b(ut.trim,1.15),rough:0})}let se=(D,y,x,{rows:A=36,cols:I=56,paint:L,bind:B=It,low:J=-1,move:V,rough:$=.0018}={})=>{let st=e.count(A,8),lt=C=>M?C-.42*Math.sin(C):C;e.net({cols:e.count(I,9),rows:Be(st).map(C=>Math.max(J,C)),rough:$*(M?1:.5),bind:B,at:(C,Y)=>{C=lt(C);let rt=Math.atan2(Math.sin(C),Math.cos(C)),dt=D(rt,Y),ft=ae(C,Y,Mt(-.018,typeof y=="function"?y(rt,Y):y,dt),0);return V?V(ft,rt,Y):ft},paint:L?(C,Y)=>(C=lt(C),L(Math.atan2(Math.sin(C),Math.cos(C)),Y)):(C,Y)=>[x,.86+.16*Et(-.2,.9,Y)+.06*Math.sin(C*13)]})},Ae=(D,y)=>{let x=Math.sin(D)*Math.sqrt(Math.max(0,1-y*y));return Math.abs(x)<.035?-1.6:Math.sin(Math.abs(x)*34+y*2)},wt=(D,y=11)=>.0026*Math.sin(D*y+1.3*Math.sin(D*3))*(M?1:0);if(i.hair!=="none"||i.head==="none"){let D=i.hair==="none"?"short":i.hair,y=["cap","flat","beanie","hat","toque"].includes(i.head)?.55:1;if(D==="short"&&se((x,A)=>{let I=Math.abs(x),L=I<.95?.44+.1*Math.sin(x*1.5+.6):I<1.42?Mt(.42,-.16,Et(.95,1.3,I)):I<1.85?.2:Mt(0,-.62,Et(1.85,2.3,I));return Et(L-.05,L+.09,A)},(x,A)=>u*y*(.11+.12*Et(.2,.8,A)+.1*oe(x,.45,.9)*oe(A,.66,.26))+(M?.0042*Math.sin(x*7+A*6)*Et(.98,.7,A)*Et(.1,.5,A+Math.abs(x)*.3):0),ut.hair,{rows:42,move:(x,A,I)=>[x[0]+.01*Et(.3,1,I),x[1],x[2]],paint:(x,A)=>[ut.hair,.88+.1*Et(0,.9,A)+.12*Math.sin(x*7+A*6)*Et(.98,.7,A)]}),D==="bob"||D==="long"){let x=D==="bob"?-.72:-1;se((A,I)=>{let L=Math.abs(A),B=L<.78?.36:Mt(.36,-1.2,Et(.78,.98,L));return Et(B-.03,B+.07,I)},(A,I)=>u*(y*.12+.1*Et(.5,-.5,I)+.05)+wt(A,14),ut.hair,{rows:40,low:x,move:(A,I,L)=>{let B=Et(.55,.95,Math.abs(I)),J=Et(0,-1,L)*B,V=D==="bob"?.02:.85,$=Math.sqrt(Math.max(.02,1-Math.min(0,L)**2)),st=Mt(1,_e(.95/$,1,D==="bob"?2.4:2.1),J);return[A[0]*st,A[1]-J*u*V,(A[2]-pt[2])*st+pt[2]-J*(D==="bob"?0:.012)]},paint:(A,I)=>[ut.hair,.9+.3*oe(I,.42,.13)+.08*Math.sin(A*14)-(I<-.93?.4:0)]})}D==="bun"&&(se((x,A)=>{let I=Math.abs(x),L=I<1.25?Mt(.5,.2,Et(0,1.2,I)):Mt(.1,-.5,Et(1.25,2.2,I));return Et(L-.05,L+.1,A)},(x,A)=>u*(.1+.05*oe(A,.55,.3))*y+(M?.003*Ae(x,A):0),ut.hair,{rows:44,rough:8e-4,paint:(x,A)=>[ut.hair,.9+.09*Ae(x,A)]}),e.ball([0,pt[1]+u*.62,pt[2]-Ft*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:It,paint:(x,A)=>[ut.hair,.9+.12*Math.sin(x*3+A*9)]}),M&&e.tube([[-.05*r,pt[1]+u*.8,pt[2]-Ft*1.2,.002],[-.045*r,pt[1]+u*.78,pt[2]-Ft*1.2,.004],[.06*r,pt[1]+u*.45,pt[2]-Ft*1.12,.0035],[.066*r,pt[1]+u*.43,pt[2]-Ft*1.12,.002]],{cols:6,rows:5,bind:It,paint:b(ut.trim,1),rough:0})),D==="curls"&&se((x,A)=>{let I=Math.abs(x),L=I<.9?.42:Mt(.42,-.55,Et(.9,1.3,I));return Et(L-.06,L+.12,A)},(x,A)=>u*(y<1?.03+.3*Et(.3,.05,A):1)*(.42+.05*Math.sin(x*7+A*5)+.05*Math.sin(A*13-x*4)),ut.hair,{rough:.006})}if(i.beard){let D=i.beard;se((y,x)=>{let A=Math.abs(y),I=A<.36?-.4+.1*Et(0,.36,A):Mt(-.3,.18,Et(.36,1.3,A)),L=oe(y,0,.17)*oe(x,-.5,.045);return Et(I+.06,I-.08,x)*Et(1.62,1.42,A)*(1-L*.9)},(y,x)=>u*(.1+.3*D*oe(x,-.75,.4))+wt(y,17),ut.hair,{rows:40,move:(y,x,A)=>{let I=Et(-.4,-1,A)*Et(1.4,.5,Math.abs(x));return[y[0]*(1+.1*I),y[1]-I*u*.5*D,y[2]+I*u*.1]},paint:(y,x)=>[ut.hair,.94+.09*Math.sin(y*17+x*4)]})}if(i.moustache||i.beard)for(let D of[1,-1]){let y=i.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*y,-.42+(i.moustache?.03:-.05),.04,.012]].map(([x,A,I,L])=>[...ae(x*D,A,I*u),L*u*y]),{cols:8,rows:e.count(8,3),bind:It,paint:b(ut.hair,i.beard?1.04:1),rough:8e-4})}if(i.roll&&M){let[D,y]=[ae(1.45,.2,.008),ae(2,.24,.02)].map(([I,L,B])=>[-I,L,B]),[x,A]=[D.map((I,L)=>I+(D[L]-y[L])*.62),D.map((I,L)=>I+(D[L]-y[L])*.84)];e.tube([[...y,.0045],[...D,.0045],[...x,.0045]],{cols:6,rows:3,bind:It,paint:b(ut.trim,2.1),rough:0}),e.tube([[...x,.0045],[...A,8e-4]],{cols:6,rows:2,bind:It,paint:(I,L)=>[L>.9?ut.lining:ut.paper,1],rough:0})}if(i.glasses)for(let D of[1,-1]){if(!M)break;let y=ae(D*.42,.06,.018),[x,A]=[u*.235,D*.24];e.tube(Array.from({length:13},(L,B)=>{let J=B/12*We,V=Math.cos(J)*x;return[y[0]+V*Math.cos(A),y[1]+Math.sin(J)*x*.96,y[2]-V*Math.sin(A)+.004,.0034]}),{cols:6,rows:26,bind:It,paint:b(ut.metal),rough:0});let I=[y[0]+D*x*Math.cos(A),y[1]+.008,y[2]-x*Math.abs(Math.sin(A))];e.tube([[...I,.003],[D*(bt+.008),pt[1]+.012,pt[2]+.02,.003],[D*(bt+.004),pt[1]+.005,pt[2]-.03,.002]],{cols:5,rows:4,bind:It,paint:b(ut.metal),rough:0}),D>0&&e.tube([[-.016,y[1]+.006,y[2]+.004,.003],[0,y[1]+.012,y[2]+.01,.003],[.016,y[1]+.006,y[2]+.004,.003]],{cols:5,rows:4,bind:It,paint:b(ut.metal),rough:0})}let De=(D,y,x)=>{let[A,I]=[D[1]-pt[1],D[2]-pt[2]];return[D[0]+x*A,D[1]-y*I-x*D[0],D[2]+y*A]},Ht=(D,{cols:y=30,slot:x,bind:A=It,turn:I=[0,0],squash:L=[1,1],paint:B,wave:J=()=>0,rows:V})=>{let $=hi(D.map(([lt,C,Y=0])=>[lt,C,Y])),st=[];e.net({cols:e.count(y,7),rows:V??e.count(D.length*3.2,D.length),bind:A,rough:.0014,at:(lt,C)=>{$(C,st);let Y=1+J(lt,C);return De([Math.sin(lt)*st[1]*u*L[0]*Y,pt[1]+st[0]*u,pt[2]+Math.cos(lt)*st[1]*u*L[1]*Y+st[2]*u],...I)},paint:B??((lt,C)=>[x,.86+.2*C])})};if(i.head==="flat"){Ht([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ut.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(y,x)=>[ut.accent,.78+.26*x+.05*Math.sin(y*8)]});let D=e.count(14,5);for(let y of[0,1])e.net({cols:D,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!y,rough:6e-4,bind:It,at:(x,A)=>[Math.sin(x)*u*.95,pt[1]+u*(.52-A*.16-y*.05),pt[2]+Math.cos(x)*u*(1+A*.4*Math.cos(x))],paint:b(ut.accent,y?.45:.9)})}if(i.head==="cap"){Ht([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ut.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(y,x)=>[ut.trim,.95]}),Ht([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ut.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(y,x)=>[ut.accent,.72+.4*x]});let D=e.count(16,6);for(let y of t>.15?[0,1]:[0])e.net({cols:D,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!y,rough:6e-4,bind:It,at:(x,A)=>{let I=.92+A*.52*Math.cos(x*.9)**.7;return De([Math.sin(x)*u*.95*(.92+A*.1),pt[1]+u*(.42-A*.17-(1-Math.cos(x))*.05-y*.035),pt[2]+Math.cos(x)*u*I*1.1],-.12,0)},paint:b(ut.lining,y?.6:1.5)});M&&e.ball(De([0,pt[1]+u*.86,pt[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:It,paint:b(ut.metal,1.1),rough:0})}if(i.head==="toque"&&(Ht([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ut.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(D,y)=>[ut.accent,.92]}),Ht([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ut.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(D,y)=>.05*Math.sin(D*9)*oe(y,.35,.35),paint:(D,y)=>[ut.accent,.78+.26*y+.07*Math.sin(D*9)]})),i.head==="beanie"&&(Ht([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ut.accent,squash:[.92,1.06],turn:[-.1,0],wave:D=>.012*Math.sin(D*24),paint:D=>[ut.accent,.85+.1*Math.sin(D*24)]}),Ht([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ut.accent,squash:[.92,1.06],turn:[-.1,0],wave:D=>.012*Math.sin(D*16)}),e.ball([0,pt[1]+u*1.36,pt[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:It,paint:b(ut.trim),rough:.004})),i.head==="hat"){let D=(y,x)=>x<.4?.03*Math.sin(y*2+1):0;Ht([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ut.accent,squash:[.95,1.08],turn:[-.14,.05],wave:D,paint:(y,x)=>x>.5&&x<.66?[ut.trim,.9]:[ut.accent,x<.2?.55:.95]})}if(i.head==="scarf"||i.head==="hood"){let D=i.head==="hood",y=D?ut.coat:ut.accent,x=u*(D?.22:.13);e.net({cols:e.count(60,10),rows:e.count(30,6),rough:.0014*(M?1:.4),bind:It,at:(L,B)=>{let J=Math.cos(L),V=(J>0?Mt(.86,D?.8:.62,J*J):Mt(.86,1.2,J*J))+.02*Math.sin(L*2+1),$=_e((B-.12)/.88),st=V+(Math.PI-.02-V)*$**1.15-.07*Math.sin(_e(B/.12)*Math.PI)*(B<.12?1:0),lt=Mt(-.012,x,Math.sin(_e(B/.12)*Math.PI*.5))+u*.035*oe(B,.13,.05)+(D?0:u*.13*oe($,.75,.3)*Math.max(0,J+.3))+(M?.003*Math.sin($*17+Math.sin(L*2+.6)*2.2)*Et(.02,.2,$)*Et(1,.7,$):0),[C,Y,rt]=[Math.sin(L)*Math.sin(st),J*Math.sin(st),Math.cos(st)],dt=Mt(.84,1,Et(-1,.1,Y)),ft=[C*bt*dt,Y*u,rt*Ft*(rt<0?1.04:1)].map((Wt,ht)=>pt[ht]+Wt+[C,Y,rt][ht]*lt);if(!D)return ft;let gt=Et(.45,1,Y);return[ft[0]*(1-.22*gt),ft[1]+u*.2*gt,ft[2]-u*.3*gt-.008]},paint:(L,B)=>{let J=_e((B-.12)/.88);return[y,B<.07?.55:.98-.14*oe(B,.22,.05)+.07*Math.sin(J*17+Math.sin(L*2+.6)*2.2)*Et(.02,.2,J)]}});let A=hi([[h+u*.62,bt*1.02,Ft*.72,Ft*1],[h+u*.2,bt*.98,Ft*.82,Ft*.98],[o+.045*r,bt*1.06,Ft*.98,Ft*1.02],[o-0*r,d*.95,Ft*1.16,Ft*1.18],[o-.075*r,d*1.12,Ft*(1.34+E*.2),Ft*1.32],[o-.09*r,d*1.08,Ft*(1.26+E*.2),Ft*1.24]]),I=[];e.net({cols:e.count(40,9),rows:e.count(18,6),flip:!0,rough:.002,at:(L,B)=>{A(B,I);let[J,V]=[Math.sin(L),Math.cos(L)],$=Et(.25,.8,B),st=1+$*.045*Math.sin(L*6+1+B*3)+(D?0:.03*Math.sin(B*24+L*1.5)*oe(B,.4,.25)),lt=$*(.07*r*Math.max(0,V)**3+.03*r*Math.max(0,-V)**3)*(D?.3:1);return[J*I[1]*st,I[0]-lt,V*(V>0?I[2]:I[3])*st-.004+0]},bind:L=>{let B=Et(o+0*r,h+u*.45,L[1]);return[[K.head,B],[K.neck,(1-B)*.35],[K.chest,(1-B)*.65]]},paint:(L,B)=>[y,.78+.22*Et(.1,.6,B)+.07*Math.sin(L*6+1+B*3)]})}if(i.head==="wrap"){se((A,I)=>{let L=Math.abs(A),B=L<1.3?Mt(.42,.24,Et(0,1.3,L)):Mt(.24,-.42,Et(1.3,2.3,L));return Et(B-.03,B+.06,I)},u*.13,ut.accent);let D=hi([[.2,.9,.02],[.28,1.05,0],[.5,1.14,-.04],[.85,1.1,-.16],[1.2,1.13,-.34],[1.55,1.12,-.52],[1.82,.92,-.66],[1.95,.55,-.72],[1.9,.02,-.7]]),y=(A,I)=>A*2+I*13,x=[];if(e.net({cols:e.count(64,9),rows:e.count(54,8),rough:.0012,bind:It,at:(A,I)=>{D(I,x);let B=(y(A,I)/We%1+1)%1,J=1+Et(0,.12,I)*Et(1,.88,I)*(.12*B**1.6*Et(1,.9,B)-.03+.012*Math.sin(A*9+I*20));return[Math.sin(A)*x[1]*J*u*.94,pt[1]+u*(x[0]+.13*Math.max(0,Math.cos(A))*Et(.4,0,I)-.12*Math.max(0,-Math.cos(A))*Et(.4,0,I)),pt[2]+u*(x[2]+Math.cos(A)*x[1]*J*1.03)]},paint:(A,I)=>{let L=(y(A,I)/We%1+1)%1;return M&&(L>.62&&L<.7||L>.76&&L<.8)?[ut.coat,.95]:[ut.accent,.72+.34*Et(0,.5,L)]}}),M)for(let A of[1,-1])e.tube([[0,.62,1.08,.1],[.22,.86,1.2,.19],[.5,1.05,1.02,.12],[.62,1.08,.9,.01]].map(([I,L,B,J])=>[I*A*u,pt[1]+L*u,pt[2]+B*u*.92,J*u,.7]),{cols:9,rows:9,bind:It,paint:b(ut.trim,1.02)})}if(i.collar&&M&&i.head!=="scarf"&&e.net({cols:34,rows:7,open:!0,from:.3,to:We-.3,rough:8e-4,bind:D=>[[K.chest,.7],[K.neck,.3]],at:(D,y)=>{let x=Math.min(D,We-D),A=oe(x,.42,.28),I=Math.sin(y*Math.PI*.5),L=Math.sin(y*Math.PI)*.034*r;return[Math.sin(D)*(.06+I*.044)*v*1.02,o+.026*r+L-y*y*(.032+.045*A)*r,Math.cos(D)*(.056+I*(.032+.036*A))*v+.004]},paint:(D,y)=>[i.piping?ut.trim:ut.coat,.85+.22*y]}),i.scarf){let D=e.count(12,5),y=(J,V,$,st,lt)=>e.net({cols:e.count(36,8),rows:D,rough:.0025,bind:C=>[[K.neck,.45],[K.chest,.4],[K.head,.15]],at:(C,Y)=>{let rt=Y*We,dt=st*(1+.1*Math.sin(C*5+lt)+.08*Math.sin(rt*3+C*4));return[Math.sin(C)*(V+Math.cos(rt)*dt)*1.05,$+Math.sin(rt)*dt*1.15+.012*r*Math.sin(C*2+lt)-.012*r*Math.cos(C),Math.cos(C)*(V+Math.cos(rt)*dt)*1.02-.004]},paint:(C,Y)=>[ut.accent,.84+.14*Math.cos(Y*We)+.08*Math.sin(C*5+lt+Y*12)]});y(0,.084*r,o+.02*r,.04*r,0),y(1,.074*r,o+.07*r,.034*r,2.2);let[x,A,I]=s[K.tail],L=.4*r,B=.42;e.tube([[x-.01,A+.02,I-.02,.012*r,B],[x,A-.01,I+.004,.036*r,.62],[x+.006,A-L*.4,I+.03*r,.046*r,B],[x+.01,A-L*.8,I+.028*r,.05*r,B*.8],[x+.01,A-L*.99,I+.026*r,.05*r,B*.7],[x+.01,A-L,I+.026*r,.004*r,B]],{cols:12,rows:e.count(16,6),bind:J=>{let V=Et(A-.12*r,A-.24*r,J[1]);return[[K.tail,1-V],[K.tail2,V]]},shape:(J,V)=>1+.07*Math.sin(J*4+V*3),paint:(J,V)=>M&&(V>.74&&V<.79||V>.84&&V<.89)?[ut.paper,.98]:[ut.accent,.86+.14*V]})}if(i.shawl){let D=[],y=hi([[o+.075*r,.066,.06,.075],[o+.03*r,.1,.086,.1],[o+.012*r,.196,.112,.138],[o-.05*r,.25,.142,.168],[Mt(o,a,.4),.262,.162,.185],[Mt(o,a,.64),.272,.172,.19],[Mt(o,a,.655),.262,.165,.18]].map(([x,...A])=>[x,...A.map(I=>I*v)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(x,A)=>{y(A,D);let[I,L]=[Math.sin(x),Math.cos(x)],B=Et(.3,1,A),J=B*(.24*r*Math.max(0,-L)**5+.13*r*oe(Math.atan2(I,L),.16,.34)-.05*r*Math.abs(I)),V=1+B*.04*Math.sin(x*8+A*2)+.03*oe(Math.atan2(I,L)+A*.3,.2,.2);return[I*D[1]*V,D[0]-J,L*(L>0?D[2]:D[3])*V-.012-N*.02*(1-B*.6)]},bind:(x,A)=>{let I=Et(Mt(a,o,.3),Mt(a,o,.66),x[1]),L=Et(.35,.8,Math.abs(Math.sin(A)))*Et(o+.03,o-.07,x[1])*.9;return[[K.chest,I*(1-L)],[K.spine,(1-I)*(1-L)],[mt(A)?K.armL:K.armR,L]]},paint:(x,A)=>{let I=M&&(A>.72&&A<.77||A>.81&&A<.9),L=Math.sin(x*24)>0;return I&&(A<.8||L)?[ut.trim,.97]:[ut.accent,.8+.2*Et(0,.5,A)+.05*Math.sin(x*8+A*2)]}}),M)for(let x=0;x<44;x++){let A=x/44*We,I=Math.cos(A);y(.97,D);let L=.24*r*Math.max(0,-I)**5+.13*r*oe(Math.atan2(Math.sin(A),I),.16,.34)-.05*r*Math.abs(Math.sin(A)),B=[Math.sin(A)*D[1]*.985,D[0]-L,I*(I>0?D[2]:D[3])*.985-.014],J=Et(.35,.8,Math.abs(Math.sin(A)))*.9;e.tube([[...B,.0055],[B[0]*1.01,B[1]-.022*r,B[2]*1.01,.005],[B[0]*1.015,B[1]-.045*r,B[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[K.spine,1-J],[mt(A)?K.armL:K.armR,J]],paint:b(ut.accent,.75)})}}if(i.garment==="cloak"){let D=[],y=hi([[o+.05*r,.07,.066,.08],[o-.01*r,.15,.1,.12],[o-.08*r,.225,.13,.16],[_,.255,.165,.19],[Mt(a,_,.1),.275,.185,.215],[Mt(a,_,.07),.262,.175,.2]].map(([x,...A])=>[x,...A.map(I=>I*v)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(x,A)=>{y(A,D);let I=1+.05*Et(.3,1,A)*Math.sin(x*7+1);return[Math.sin(x)*D[1]*I,D[0],Math.cos(x)*(Math.cos(x)>0?D[2]:D[3])*I-.008]},bind:(x,A)=>{let I=Et(Mt(a,o,.3),Mt(a,o,.7),x[1]),L=Math.sin(A)**2*Et(o,o-.12,x[1])*.45;return[[K.chest,I*(1-L)],[K.spine,(1-I)*(1-L)],[mt(A)?K.armL:K.armR,L]]},paint:(x,A)=>[ut.coat,1.06-.12*A+.05*Math.sin(x*7+1)]})}if(i.satchel){let D=(.19+i.flare*.5)*v,y=a-.03*r,x=I=>[[K.pelvis,.75],[K.skirtL,.25]],A=(I,L,B,J,V,$,st,lt,C=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:x,at:(Y,rt)=>{let dt=rt*Math.PI,[ft,gt]=[Math.sin(Y),Math.cos(Y)],Wt=Math.sin(dt)**C,ht=ne=>Math.sign(ne)*Math.abs(ne)**.4;return[I+ht(ft)*J*Wt,L-ht(Math.cos(dt))*V,B+ht(gt)*$*Wt]},paint:b(st,lt)});A(D+.02*r,y-.03*r,.01,.036*r,.09*r,.12*r,ut.wood,.88),A(D+.032*r,y+.012*r,.01,.034*r,.052*r,.127*r,ut.wood,1.08),M&&e.ball([D+.068*r,y-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:x,paint:b(ut.trim,2.2),rough:0});for(let[I,L,B]of[[1.25,-.75,1],[1.9,3.85,-1]]){let J=Array.from({length:9},(V,$)=>{let st=$/8,lt=Mt(y+.05*r,o+.012*r,st),C=H(Mt(I,L,st),Z(lt),1.05);return[C[0]+(st<.15?.012:0),C[1]+.008*st,C[2]+B*.004,.0125*r,.35]});e.tube(J,{cols:6,rows:e.count(20,8),rough:0,bind:V=>nt(V,0).filter(([$])=>![K.neck,K.skirtF,K.skirtF2].includes($)).concat([[K.chest,.01]]),paint:b(ut.wood,.8)})}}if(i.roll){let D=d+.022*r,y=o-.155*r,x=I=>[D+.02*I,y+I*.1,I-.02],A=()=>[[K.chest,1]];e.tube([[...x(-.27),.03*r],[...x(-.26),.034*r],[...x(0),.0335*r],[...x(.33),.034*r],[...x(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:A,rough:8e-4,paint:(I,L)=>[ut.paper,.92+.08*Math.cos(I*1+1)]});for(let[I,L]of[[.34,-.05],[-.27,.05]])e.tube([[...x(I),.031*r],[...x(I+L*.1),.022*r],[...x(I+L),.012*r],[...x(I+L*1.1),.001]],{cols:14,rows:4,bind:A,rough:0,paint:(B,J)=>[J>.5?ut.lining:ut.paper,J>.3?.55:.8]});if(M)for(let I of[-.12,.2])e.tube([[...x(I),.034*r],[...x(I+.004),.037*r],[...x(I+.012),.037*r],[...x(I+.016),.034*r]],{cols:16,rows:3,bind:A,rough:0,paint:b(ut.trim,1.1)})}if(i.cup){let D=jt(K.tool),y=hi([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),x=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:D,rough:4e-4,at:(A,I)=>(y(I,x),[Math.sin(A)*x[1],x[0],Math.cos(A)*x[1]]),paint:(A,I)=>I>.86?[ut.wood,.7]:I>.45&&I<.72?[ut.accent,.95]:[ut.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:D,paint:b(ut.paper),rough:0})}if(i.stick){let D=a*.93,y=jt(K.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-D*.5,-.01,.0115],[0,-D+.02,0,.01],[0,-D,0,.007]],{cols:8,rows:e.count(24,8),bind:y,paint:(x,A)=>[A>.96?ut.lining:ut.wood,1-.1*Math.sin(A*40)],rough:.0014})}{let D=i.child?.8:1,y=jt(K.lamp),x=e.points.length/3,A=(I,L,B=16)=>{let J=hi(I),V=[];e.net({cols:e.count(B,6),rows:e.count(I.length*2.4,I.length-1),bind:y,rough:4e-4,at:($,st)=>(J(st,V),[Math.sin($)*V[1]*D,V[0]*D,Math.cos($)*V[1]*D]),paint:L})};if(M&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(I=>I.map(L=>L*D)),{cols:6,rows:18,bind:y,paint:b(ut.metal,.9),rough:0}),A([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(I,L)=>[ut.metal,.75+.5*L]),A([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ut.glass,1]),A([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(I,L)=>[ut.metal,.6+.4*L]),M)for(let I=0;I<4;I++){let L=I/4*We+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([B,J])=>[Math.sin(L)*J*D,B*D,Math.cos(L)*J*D,.0032*D]),{cols:5,rows:4,bind:y,paint:b(ut.metal,.8),rough:0})}e.lampFrom=x}return{clay:e,J:n,stick:a*.93}}var kr=new Kt("#ffb45c"),g1=`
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
`,a0=i=>i.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function zr(i,{rim:t=2.6,wrap:e=.38,carve:n=.42,grain:s=1,rimTint:r="#ffd9ae",person:a=!1,crowd:o}={}){let c={uWrap:{value:e},uRim:{value:t},uCarve:{value:n},uGrain:{value:s},uRimTint:{value:new Kt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:kr.clone()},uLampAt:{value:new F},...o?.uniforms};i.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=o?o.isRough?"rough":"crowd":a?"person":"thing";return i.customProgramCacheKey=()=>`people-${l}`,i.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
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
${g1}`).replace("#include <lights_physical_pars_fragment>",a0(re.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",a0(re.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},i}var zs;function d0(){if(zs)return zs;let i=64,t=new Uint8Array(i*i*4);for(let e=0;e<i*i;e++){let n=Math.hypot(e%i-31.5,Math.floor(e/i)-31.5)/31.5,s=_e(1-n);t.set([255,255,255,255*_e(s**3.2*.75+s**14)],e*4)}return zs=new Si(t,i,i),zs.magFilter=zs.minFilter=hn,zs.needsUpdate=!0,zs}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((i,t)=>[i,t])),Br=Object.keys(at).length,x1=Array.from({length:Br},(i,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),fe=(i,t=1,e=0)=>Math.sin(i*t+e),Pi=(i,t)=>(fe(i,.61,t)+fe(i,.37,t*2.3)+fe(i,.173,t*1.7))/2.2,In=(i,t,e,n,s,r=0,a=0,o=0)=>{let c=t>0?at.Lx:at.Rx;i[c]=e,i[c+1]=n,i[c+2]=s,i[c+3]=r,i[c+4]=a,i[c+5]=o},fs=(i,t,e,n,s,r=0,a=0)=>{let o=t>0?at.fLx:at.fRx;i[o]=e,i[o+1]=n,i[o+2]=s,i[o+3]=r,i[o+4]=a},Yu=(i,t,e,...n)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let a=0;a<6;a++)i[s+a]=Mt(i[s+a],n[a]??0,r)};function o0(i,t,e){let{one:n}=t;n.roll&&In(i,1,.2,-.62,.34,.5,.1,0),n.cup&&In(i,-1,-.12,-.42+.012*fe(e,.9),.55,-.15,.35,-.15),n.stick&&In(i,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=n.lampHand>0?at.Rx:at.Lx,a=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let o=0;o<6;o++)i[r+o]=Mt(i[r+o],a[o],s)}for(let r of[1,-1]){let a=r>0?t.holdL:t.holdR;if(a<.001)continue;let o=r>0?at.Lx:at.Rx,c=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)i[o+l]=Mt(i[o+l],c[l],a)}}var Ku={stand(i,t,e){let{one:n,luck:s}=t;i.fill(0);let r=_e(Pi(e*.55,s)*2.6,-1,1),a=r*(1.15-Math.abs(r)*.15);i[at.hx]=.03*a,i[at.hy]=-.012-.006*Math.abs(a),i[at.pr]=.045*a,i[at.py]=-.05*a,i[at.sr]=-.06*a+.008*Pi(e,s+4),i[at.sy]=.05*a+.03*Pi(e*.7,s+2),i[at.sp]=.02+n.gait.lean+n.hunch*.42-n.belly*.05,i[at.pp]=n.hunch*.1;let o=Pi(e*.8,s+9);i[at.ny]=.42*Math.sign(o)*ps(Math.abs(o)*1.9-.25),i[at.np]=.05+.05*Pi(e*.6,s+7)+n.hunch*.12,i[at.nr]=.05*Pi(e*.5,s+5)-.02*a,i[at.breath]=Math.sin(e*1.45+s);for(let c of[1,-1]){let l=_e(-a*c);In(i,c,.13+n.belly*.06+.012*fe(e,.9,c+s),-.965,.07+.02*fe(e,.7,c*2+s)+n.hunch*.12,0,.12,.05),fs(i,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}o0(i,t,e)},walk(i,t,e){let{one:n,J:s,phase:r}=t,a=n.gait;i.fill(0);let o=Math.max(.05,t.pace),c=_e(o/1.2,.35,1.6),l=t.stride/s.hip,h=.61,u=Math.cos(We*(r-.03)),d=Math.sin(We*(r-.06));i[at.hx]=.026*a.sway*d,i[at.hy]=-.004-.009*a.bounce*c*Math.cos(We*2*(r-.045)),i[at.hz]=.008*Math.sin(We*2*r),i[at.py]=-.13*l*.8*u,i[at.pr]=.045*a.sway*d,i[at.pp]=.03+n.hunch*.1,i[at.sp]=.055*c+a.lean+n.hunch*.45-n.belly*.05+.014*Math.cos(We*2*r),i[at.sy]=.24*l*.8*Math.cos(We*(r-.06)),i[at.sr]=-.05*a.sway*d,i[at.np]=.06+n.hunch*.1-.02*Math.cos(We*2*r-.6),i[at.ny]=.1*Pi(e*.7,t.luck),i[at.nr]=.02*a.sway*d,i[at.breath]=Math.sin(e*2.2);for(let f of[1,-1]){let g=((f>0?r:r+.5)%1+1)%1,[M,m,p]=[0,0,0];if(g<h)M=l*(h/2-g),p=-.42*(1-Et(0,.09,g))+.8*Et(.36,h+.03,g)**1.3;else{let S=(g-h)/(1-h),R=-l*(1-h)*.8,[w,_]=[-l*h/2,l*h/2];M=(2*S**3-3*S*S+1)*w+(S**3-2*S*S+S)*R+(-2*S**3+3*S*S)*_+(S**3-S*S)*R,m=.055*a.bounce**.5*Math.sin(Math.PI*S)**1.2*(.6+.4*c),p=Mt(.8,-.42,Et(0,.85,S))}fs(i,f,-.018+.02*(a.sway-1),m,M+.015,p,.1);let v=-.52*a.swing*c**.6*Math.cos(We*((f>0?r:r+.5)-.045))+.06,b=.965-.12*_e(v+.1)*c;In(i,f,.12+n.belly*.07-.1*_e(v),-Math.cos(v)*b,Math.sin(v)*b+n.hunch*.1,0,.15,-.05-.2*v)}if(o0(i,t,e),n.stick){let f=Math.cos(We*(r-.05));In(i,-1,.14,-.7+.03*Math.max(0,-Math.sin(We*(r-.05))),.48+.16*f,.1,.4,-.3)}else t.lampK>0&&(i[n.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(We*r)*n.lampHand)},sit(i,t,e){let{J:n,one:s}=t,r=t.seat/n.hip,a=n.shin/n.hip;i[at.hx]*=.2,i[at.hy]=r+.09-1+.03,i[at.pr]*=.2,i[at.pp]=-.06,i[at.sp]=.1+s.hunch*.4+.02*Pi(e*.6,t.luck),i[at.py]=0;let o=_e(a+.085-r-.03,0,.6),c=Math.max(0,r-a-.1);for(let l of[1,-1])fs(i,l,.03,c,n.thigh/n.hip*Math.sqrt(1-(o*.9)**2)*.96+o*.35-.02+.03*l,c?.25+.12*fe(e,1.6,l):0,.12);for(let l of[1,-1])Yu(i,t,l,-.05,-.68+o*.35,.52,.55,.6,-.4);s.stick&&In(i,-1,0,-.5,.72,.1,.4,-.3)},reach(i,t,e){let n=t.giving;i[at.hz]+=.04,i[at.sp]+=.13-t.one.hunch*.26,i[at.sy]+=-n*.24,i[at.np]=.08,i[at.ny]=n*.05,fs(i,n,.02,0,.12,0,.1),fs(i,-n,.02,0,-.13,.12,.3),In(i,n,-.12,-.2+.012*fe(e,1.2),.94,.1,1.2,-.25)},lift(i,t,e){let n=t.raises;i[at.sp]-=.06,i[at.sr]+=n*.05,i[at.np]=-.24,i[at.ny]=n*.22,i[at.hy]+=.006,In(i,n,.48+.02*fe(e,.8),.42+.02*fe(e,1.3),.66,.1,.4,.3)},look(i,t,e){i[at.sp]-=.07,i[at.np]=-.42+.03*Pi(e,t.luck),i[at.ny]=.22*Pi(e*.5,t.luck+1),i[at.breath]*=1.3},sing(i,t,e){let n=(e*.125+t.luck*.1)%1,s=Et(0,.16,n)*(1-Et(.62,.98,n));i[at.sp]=t.one.hunch*.3-.02-.08*s,i[at.hx]=.03*fe(e,.785),i[at.pr]=.04*fe(e,.785),i[at.sr]=-.07*fe(e,.785,-.3),i[at.np]=.02-.3*s,i[at.ny]=.16*fe(e,.39),i[at.nr]=.07*fe(e,.785,.6),i[at.breath]=2.2*s-.6;for(let r of[1,-1])Yu(i,t,r,Mt(0,.52,s),Mt(-.55,-.26,s),Mt(.42,.62,s)+.04*fe(e,1.1,r),.35,Mt(.6,1.4,s),-.2)},write(i,t,e){i[at.sp]+=.12,i[at.np]=.42,i[at.ny]=-.08,In(i,1,-.26,-.46,.5,.2,1.2,0);let n=e*.42%1,s=Et(.86,1,n);In(i,-1,Mt(-.12,-.42,_e(n/.86)*(1-s))+.012*fe(e,17),-.4+.012*fe(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(i,t,e){i[at.sp]-=.05;for(let n of[1,-1])In(i,n,-.1,-.5+.008*fe(e,1.3),.52,.12,1.25,-.1)},wave(i,t,e){let n=t.waves,s=fe(e,7.2);i[at.sr]+=n*.07,i[at.np]=-.08,i[at.nr]=-n*.09,In(i,n,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(i,t){i[at.pp]=.42,i[at.sp]=.62,i[at.np]=.75,i[at.ny]=0,i[at.sy]=0,i[at.hz]=-.1,i[at.hy]-=.015,i[at.hx]=0,i[at.pr]=0;for(let e of[1,-1])fs(i,e,0,0,0,0,.12),Yu(i,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(i,t,e){let n=Math.sin(e*1.05);i.fill(0),i[at.tip]=1,i[at.sp]=.3+.012*n,i[at.np]=.38,i[at.nr]=-.2,i[at.breath]=n*1.8,fs(i,1,.02,0,.12,.5,0),fs(i,-1,.02,0,0,.5,0),In(i,1,-.12,.1,.86,.1,.9,0),In(i,-1,-.3,-.36,.5,.2,.5,0)}},f0=i=>Array.from({length:i},()=>new F),[qe,ye,wn,Hs,po,Zu,c0]=f0(7),[Yi,Dn,mo]=[new Ze,new Ze,new Ze],_1=new te,v1=new Pn,Cn=(i,t,e,n,s="YXZ")=>i.setFromEuler(v1.set(t,e,n,s));function qi(i,t,e){return po.copy(t).negate().normalize(),Zu.copy(e).addScaledVector(po,-e.dot(po)).normalize(),c0.crossVectors(po,Zu),i.setFromRotationMatrix(_1.makeBasis(c0,po,Zu))}var ju=class{constructor(t,e){this.one=t,this.J=e,this.luck=go(t.seed+77)()*40,this.group=new ke,this.bones=e.at.map((s,r)=>{let a=new yr;return a.name=Object.keys(K)[r],a.position.set(...s),this.group.add(a),a}),this.rest=e.at.map(s=>new F(...s));let n=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[K.armL,K.foreL,K.handL,1],[K.armR,K.foreR,K.handR,-1],[K.legL,K.shinL,K.footL,1],[K.legR,K.shinR,K.footR,-1]].map(([s,r,a,o],c)=>{let[l,h]=[n(s,r),n(r,a)],u=new F(0,0,1);return{a:s,b:r,c:a,side:o,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:qi(new Ze,l,u).invert(),lq:qi(new Ze,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Br),this.one1=new Float32Array(Br),this.still=new Float32Array(Br),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?ps(this.lampK):0,ps(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*_e(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(a=>a.name==="lift"||a.name==="wave")){let{one:a}=this,o=a.stick||a.cup;this.raises=this.lampK>.3||o?-a.lampHand:-1,this.waves=this.lampK>.3?o?-a.lampHand:a.lampHand:o?1:-1}let{now:e,one1:n,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Ku.stand(s,this,r),e.set(s);for(let a of[this.layers,this.above]){for(let o of a){o.w=_e(o.w+(t/o.seconds||0)*(o.leaves?-1:1)),o.k+=(o.goal-o.k)*(1-Math.exp(-t*14));let c=ps(o.w)*o.k;if(c<5e-4||o.name==="stand"&&a===this.layers&&!o.under){if(o.name==="stand"&&a===this.layers)for(let h=0;h<Br;h++)e[h]=Mt(e[h],s[h],ps(o.w));continue}let l=a===this.above;n.set(l?e:s),Ku[o.name](n,this,r);for(let h=0;h<Br;h++)e[h]=Mt(e[h],n[h],c*(l?x1[h]:1))}for(let o=a.length-1;o>=0;o--)a[o].leaves&&a[o].w<=0&&a.splice(o,1);if(a===this.layers){let o=a.findLastIndex(c=>c.w>=1);o>0&&a.splice(0,o)}}}solve(t){let{J:e,bones:n,now:s,rest:r,one:a}=this,o=e.hip,c=(m,p,v)=>{n[m].position.copy(p),n[m].quaternion.copy(v)},l=(m,p)=>qe.copy(r[m]).sub(r[p]).applyQuaternion(n[p].quaternion).add(n[p].position),h=s[at.tip],u=this.tipQ??=new Ze;if(Cn(u,0,0,h*-Math.PI*.5),Cn(Yi,s[at.pp],s[at.py],s[at.pr]).premultiply(u),ye.set(s[at.hx]*o,r[K.pelvis].y+s[at.hy]*o,s[at.hz]*o),h<.01){let m=1/0;for(let p of[this.limbs[2],this.limbs[3]]){this.ankle(p,wn);let[v,b]=[wn.x-(ye.x+r[p.a].x),wn.z-ye.z],S=wn.y+Math.sqrt(Math.max(.01,((p.u+p.l)*.994)**2-v*v-b*b));m=m===1/0?S:-.008*Math.log(Math.exp(-m/.008)+Math.exp(-S/.008))}ye.y=Math.min(ye.y,m+r[K.pelvis].y-r[K.legL].y)}ye.y=Mt(ye.y,.15*e.k*a.wide+.02,h),ye.x-=h*.3*e.k,c(K.pelvis,ye,Yi);let d=s[at.breath];Cn(Dn,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),n[K.spine].quaternion.copy(Yi).multiply(Dn),n[K.spine].position.copy(l(K.spine,K.pelvis)),Cn(Dn,s[at.sp]*.55-d*.011,s[at.sy]*.6,s[at.sr]*.5),n[K.chest].quaternion.copy(n[K.spine].quaternion).multiply(Dn),n[K.chest].position.copy(l(K.chest,K.spine)),n[K.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[at.py]+s[at.sy],[g,M]=[s[at.np],s[at.ny]];this.eye.w>.001&&(M=Mt(M,_e(this.eye.yaw-f,-1.25,1.25),this.eye.w),g=Mt(g,_e(this.eye.pitch,-.85,.8),this.eye.w)),Cn(Dn,g,f+M,s[at.nr]+s[at.sr]*.3).premultiply(u),mo.copy(n[K.chest].quaternion).slerp(Dn,.5),c(K.neck,l(K.neck,K.chest),mo),c(K.head,l(K.head,K.neck),Dn),Cn(this.yawQ??=new Ze,0,f,0).premultiply(u);for(let m of this.limbs){let{side:p}=m;if(m.isArm){let v=p>0?at.Lx:at.Rx;ye.set(s[v]*p,s[v+1],s[v+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let b=Et(-.4,.8,s[v+1]);l(m.a,K.chest),qe.y+=b*.035*e.k+d*.0022,qe.addScaledVector(wn.set(p,0,0).applyQuaternion(n[K.chest].quaternion),-b*.022*e.k);let S=p>0?this.goalL:this.goalR;S&&S.w>.001&&ye.lerp(wn.copy(S.at).sub(qe),S.w),wn.set(-p*.42-p*s[v+3],.3+1.4*_e(s[v+1]),.9).applyQuaternion(this.yawQ),this.bend(m,qe,ye,wn),Dn.copy(n[m.b].quaternion),n[m.c].quaternion.copy(Dn).multiply(Cn(mo,-s[v+5],-p*s[v+4],0))}else{let v=p>0?at.fLx:at.fRx;this.ankle(m,ye),Cn(Dn,s[v+3],s[v+4]*p,0),l(m.a,K.pelvis),h>0&&(Hs.set(r[m.c].x+.01*p,-o*(p<0?.56:.66),o*(.14+s[v+2])).applyQuaternion(u).add(qe),p<0&&(Hs.y=Math.max(Hs.y,.05)),ye.lerp(Hs,h),Dn.slerp(Cn(mo,.5,0,0).premultiply(u),h)),ye.sub(qe),wn.set(p*(.12+s[v+4]*.6),.25,1).applyQuaternion(Cn(mo,0,s[at.py]*.5,0)).normalize(),h>0&&wn.lerp(Hs.set(0,.3,1).applyQuaternion(u),h),this.bend(m,qe,ye,wn),n[m.c].quaternion.copy(Dn)}}this.cloth(t)}ankle({side:t,c:e},n){let{now:s,J:r,rest:a}=this,o=t>0?at.fLx:at.fRx,c=s[o+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=a[e],[f,g]=[Math.sin(c),Math.cos(c)];return n.set(h+s[o]*r.hip*t,s[o+1]*r.hip+u*g+l*f,s[o+2]*r.hip+d+l-l*g+u*f)}bend(t,e,n,s){let{bones:r}=this,{u:a,l:o}=t,c=_e(n.length(),Math.abs(a-o)+.02,(a+o)*.9985),l=Hs.copy(n).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(a*a-o*o+c*c)/(2*c),d=Math.sqrt(Math.max(0,a*a-u*u))*(t.isArm?-1:1);r[t.a].position.copy(e);let f=r[t.b].position.copy(e).addScaledVector(l,u).addScaledVector(h,d),g=r[t.c].position.copy(e).addScaledVector(l,c),M=new F().subVectors(f,e),m=new F().subVectors(g,f);qi(r[t.a].quaternion,M,h).multiply(t.uq),qi(r[t.b].quaternion,m,h).multiply(t.lq)}cloth(t){let{bones:e,skirt:n,rest:s,J:r,one:a}=this,o=(N,P)=>(qe.copy(e[P].position).sub(e[N].position).applyQuaternion(Yi.copy(this.tipQ).invert()),Math.atan2(qe.z,-qe.y)),[c,l,h,u]=[o(K.legL,K.shinL),o(K.legR,K.shinR),o(K.shinL,K.footL),o(K.shinR,K.footR)],d=(N,P,U=130,X=15)=>{let k=`v${N}`;if(!(t>0)||t>.2){n[N]=P,n[k]=0;return}let O=Math.ceil(t/.012);for(let z=0;z<O;z++)n[k]+=((P-n[N])*U-n[k]*X)*(t/O),n[N]+=n[k]*(t/O)},f=Math.max(c,l),g=Et(.8,1.3,f);d("f",Math.max(0,f)*Mt(.9,.98,g)),d("f2",Mt(_e(Math.max(h,u),0,.6)*.9,Math.max(h,u),g));let M=Math.min(c,l);d("b",Mt(Math.min(0,M)*.85,.2,g)),d("b2",Mt(Math.max(-.42,Math.min(0,h,u)*.55),0,g),90,12);let m=.012*fe(this.time,1.7,this.luck),p=(N,P,U,X=0)=>{let k=N===K.skirtF2||N===K.skirtB2?qe.copy(s[N]).sub(s[P]).applyQuaternion(e[P].quaternion).add(e[P].position):qe.copy(s[N]).sub(s[K.pelvis]).applyQuaternion(e[K.pelvis].quaternion).add(e[K.pelvis].position);e[N].position.copy(k),Cn(e[N].quaternion,-U,this.now[at.py]*.7,X).premultiply(this.tipQ)};p(K.skirtF,K.pelvis,n.f+m),p(K.skirtB,K.pelvis,n.b-m);let v=(c+l)/2;p(K.skirtL,K.pelvis,Mt(c*.42+v*.1,f*.9,g),this.now[at.pr]*.5+g*.05),p(K.skirtR,K.pelvis,Mt(l*.42+v*.1,f*.9,g),this.now[at.pr]*.5-g*.05),p(K.skirtF2,K.skirtF,n.f2+m*2),p(K.skirtB2,K.skirtB,n.b2-m*2);let b=this.group.matrixWorld,S=y1.copy(b).invert(),R=(N,P,U,X,k)=>{let O=ye.copy(P).applyMatrix4(b),z=this.swing[N];(!z||!(t>0)||t>.2||z.at.distanceTo(O)>U*4+.5)&&(z=this.swing[N]={at:O.clone().setY(O.y-U),v:new F});let j=Math.max(1,Math.ceil(t/.01)),q=t/j;for(let H=0;H<j&&q>0;H++)z.v.y-=9.8*q,z.v.x+=k*fe(this.time,1.3,this.luck)*q,z.v.z+=k*fe(this.time,.9,this.luck+1)*q,z.v.multiplyScalar(Math.exp(-X*q)),wn.copy(z.at).addScaledVector(z.v,q).sub(O).setLength(U).add(O),z.v.subVectors(wn,z.at).divideScalar(q),z.at.copy(wn);return Hs.copy(z.at).applyMatrix4(S).sub(P)},w=(N,P)=>{let U=N>0?K.handL:K.handR;return P.set(-N*.014,-.075*r.k,.018).applyQuaternion(e[U].quaternion).add(e[U].position)};this.palm=w;let _=w(-a.lampHand,e[K.lamp].position),E=R("lamp",_,.34,3.4,.1);if(Cn(Yi,0,this.now[at.py]+this.now[at.sy],0),wn.set(0,0,1).applyQuaternion(Yi),qi(e[K.lamp].quaternion,E,wn),a.scarf){let N=e[K.tail];N.position.copy(qe.copy(s[K.tail]).sub(s[K.chest]).applyQuaternion(e[K.chest].quaternion).add(e[K.chest].position));let P=new F(0,0,1).applyQuaternion(e[K.chest].quaternion),U=(q,H)=>{let Z=q.dot(P);return Z<H&&q.addScaledVector(P,H-Z),q},X=s[K.tail].distanceTo(s[K.tail2]),k=U(R("tail",N.position,X,3,.7).clone(),.03*r.k+a.belly*.03),O=s[K.tail2].clone().sub(s[K.tail]);qi(N.quaternion,k,P).multiply(qi(Dn,O,l0).invert());let z=e[K.tail2];z.position.copy(qe.copy(O).applyQuaternion(N.quaternion).add(N.position));let j=U(R("tail2",z.position,X,3,1.2).clone(),-.01);qi(z.quaternion,j,P).multiply(qi(Dn,O.setX(0).setZ(0),l0).invert())}if(a.cup||a.stick){let N=e[K.tool];w(-1,N.position);let P=[...this.layers,...this.above].reduce((U,X)=>["write","carry","sleep"].includes(X.name)?Math.max(U,ps(X.w)*X.k):U,this.holdR);if(N.scale.setScalar(Math.max(1e-4,1-Et(.2,.6,P))),a.cup)N.position.add(qe.set(.03,.03,.02).applyQuaternion(this.yawQ)),Cn(N.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let U=r.hip*.93,X=this.layers.find(z=>z.name==="walk")?.w??0,k=Math.sin(We*(this.phase-.1))*.17*ps(X)+.05;Cn(N.quaternion,k,this.now[at.py]*.5,.05);let O=N.position.y-Math.cos(k)*U;(O<0||X<.5)&&(N.position.y-=O)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},y1=new te,l0=new F(0,0,1);function Xl(i={}){if(i.who==="plumb")return M1(i);let{detail:t=1,pointLight:e=!1}=i,n=f1(i),{clay:s,J:r}=m1(n,t),a=new ju(n,r),{group:o,bones:c}=a;o.name=i.who??"somebody";let l=s.slots.length,h=new $e,u=new Float32Array(l*3),d=new Float32Array(l*2),f=u0.map(H=>new Kt(n.colors[H]));for(let H=0;H<l;H++){let Z=f[s.slots[H]],nt=s.shades[H];u.set([Z.r*nt,Z.g*nt,Z.b*nt],H*3),d.set([s.slots[H]===ut.glass?1:0,s.warms[H]],H*2)}h.setAttribute("position",new ve(s.points,3)),h.setAttribute("normal",new ve(s.normals,3)),h.setAttribute("color",new tn(u,3)),h.setAttribute("wear",new tn(d,2)),h.setAttribute("skinIndex",new ma(s.bones,4)),h.setAttribute("skinWeight",new ve(s.weights,4));let g=s.index.findIndex(H=>H>=s.lampFrom);h.setIndex(s.index);let M=i.material??zr(new en({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),m=new va(h,M);m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0;let p=c.map(H=>new te().makeTranslation(H.position.clone().negate()));p[K.lamp].identity(),p[K.tool].identity(),o.add(m),m.bind(new ya(c,p),new te);let v=new _r(new As({map:d0(),color:kr,blending:Ds,depthWrite:!1,transparent:!0,opacity:0}));v.scale.setScalar(.62),v.visible=!1,c[K.lamp].add(v),v.position.y=-.17;let b=e?new os(kr,0,9,1.7):void 0;b&&(M.userData.dress&&(M.userData.dress.lampSelf.value=.3),c[K.lamp].add(b),b.position.y=-.17);let S={left:new ke,right:new ke,both:new ke};o.add(S.left,S.right,S.both);let R={},w=!1,_=0,E,N,P,U,X=new F(1/0),k=0,O=go(n.seed)()*90,z=(H,Z)=>H.head?H.head(Z):H.userData?.person?H.userData.person.head(Z):H.isObject3D?H.getWorldPosition(Z):Z.copy(H),j={get light(){return _},set light(H){_=H,H>0&&(w=!0)},get visible(){return w},set visible(H){w=H,H||(_=0)},color:M.userData.dress?.lampColor.value??kr.clone(),pointLight:b,position:(H=new F)=>c[K.lamp].localToWorld(H.set(0,-.17,0))},q={who:i.who,group:o,mesh:m,material:M,lantern:j,rig:a,height:n.height,colors:n.colors,speed:void 0,pose(H,Z=1,{seconds:nt=.55,seat:mt}={}){if(!Ku[H])throw new Error(`No pose is called ${H}`);mt!==void 0&&(a.seat=mt);let Tt=a.layers.at(-1);return Tt.name===H?Tt.goal=Z:(H==="walk"&&(a.phase=.86),a.layers.push({name:H,w:0,k:Z,goal:Z,seconds:nt})),q},over(H,Z=1,{seconds:nt=.5}={}){for(let Tt of a.above)Tt.leaves=Tt.name!==H;if(!H)return q;let mt=a.above.find(Tt=>Tt.name===H);return mt?Object.assign(mt,{goal:Z,seconds:nt}):a.above.push({name:H,w:0,k:Z,goal:Z,seconds:nt}),q},lookAt(H){return N=H??void 0,q},reachFor(H){return P=H??void 0,q},go(H,Z,nt=1.1*Math.sqrt(r.hip/.86)){return U?.done(!1),new Promise(mt=>{U={x:H,z:Z,speed:nt,v:0,done:mt},q.pose("walk")})},hold(H,Z="right"){let nt=R[Z];return nt&&S[Z].remove(nt),R[Z]=H??void 0,H&&S[Z].add(H),nt},hand(H,Z=new F){return o.localToWorld(a.palm(H==="left"?1:-1,Z))},head(H=new F){return c[K.head].localToWorld(H.set(0,r.skull*.75,0))},update(H){if(U){let[et,yt]=[U.x-o.position.x,U.z-o.position.z],Pt=Math.hypot(et,yt);U.v+=_e(Math.min(U.speed,.25+Pt*1.6)-U.v,-H*2.4,H*2.4);let zt=Math.min(Pt,U.v*H);if(Pt>.02){let qt=(Math.atan2(et,yt)-o.rotation.y+Math.PI*3)%We-Math.PI;o.rotation.y+=qt*(1-Math.exp(-H*6)),o.position.x+=et/Pt*zt,o.position.z+=yt/Pt*zt}else{let{done:At}=U;U=void 0,q.pose("stand",1,{seconds:.45}),At(!0)}}o.updateMatrixWorld();let Z=qe.setFromMatrixPosition(o.matrixWorld);if(H>0&&X.x!==1/0){let et=Math.hypot(Z.x-X.x,Z.z-X.z)/H/o.scale.x;k=et<12?Mt(k,et,1-Math.exp(-H*9)):k}X.copy(Z),a.pace=q.speed??(k>.04?k:1.1*Math.sqrt(r.hip/.86)),a.lampK+=((w?1:0)-a.lampK)*(1-Math.exp(-H*7));for(let[et,yt]of[["holdL",R.left||R.both],["holdR",R.right||R.both],["holdBoth",R.both]])a[et]+=((yt?1:0)-a[et])*(1-Math.exp(-H*8));if(a.eye.w+=((N?1:0)-a.eye.w)*(1-Math.exp(-H*5)),N){z(N,ye),o.worldToLocal(ye).sub(c[K.head].position),ye.y-=r.skull;let et=1-Math.exp(-H*7);a.eye.yaw+=(Math.atan2(ye.x,ye.z)-a.eye.yaw)*et,a.eye.pitch+=(-Math.atan2(ye.y,Math.hypot(ye.x,ye.z))-a.eye.pitch)*et}let nt=[...a.layers,...a.above].find(et=>["reach","lift","wave"].includes(et.name)&&!et.leaves),mt=!nt||nt.name==="reach"?a.giving:nt.name==="lift"?a.raises:a.waves;for(let[et,yt]of[["goalL",1],["goalR",-1]]){let Pt=a[et]??={at:new F,w:0};Pt.w+=((P&&nt&&yt===mt?nt.w*nt.k:0)-Pt.w)*(1-Math.exp(-H*9)),P&&yt===mt&&(z(P,ye),o.worldToLocal(ye),ye.y+=.05,Pt.w<.05?Pt.at.copy(ye):Pt.at.lerp(ye,1-Math.exp(-H*12)))}a.update(H),S.left.position.copy(a.palm(1,qe)),S.right.position.copy(a.palm(-1,qe)),S.both.position.copy(S.left.position).add(S.right.position).multiplyScalar(.5),Cn(Yi,0,a.now[at.py]+a.now[at.sy],0);for(let et of Object.values(S))et.quaternion.copy(Yi);E!==w&&(E=w,h.setDrawRange(0,w?1/0:g));let Tt=a.time*1+O,Xt=_*(1+.035*Math.sin(Tt*11.3)*Math.sin(Tt*7.1)+.03*Math.sin(Tt*3.7));M.userData.dress&&(M.userData.dress.lampLight.value=Xt,c[K.lamp].updateWorldMatrix(!1,!1),j.position(M.userData.dress.lampAt.value)),v.visible=Xt>.004,v.material.opacity=Math.min(1,Xt)*.6,b&&(b.intensity=Xt*1.5)},dispose(){h.dispose(),i.material||M.dispose(),v.material.dispose(),o.removeFromParent()}};return o.userData.person=q,q.update(0),q}function M1({height:i=.34,seed:t=3,pointLight:e=!1}={}){let n=new ke;n.name="plumb";let s=new ke;n.add(s);let r=i/.34,a=(O,z,j)=>{let q=hi(O);return new Fa(Array.from({length:j+1},(H,Z)=>{let[nt,mt]=q(Z/j);return new xt(Math.max(0,mt)*r,nt*r)}),z)},o=new en({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};o.onBeforeCompile=O=>{O.uniforms.uFire=c,O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=zr(new en({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new ue(a([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),o)),s.add(new ue(a([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new ue(a([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new ue(new Ps(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let O of s.children)O.castShadow=!0;let u=new _r(new As({map:d0(),color:kr,blending:Ds,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new ue(new wi(.0011*r,.0017*r,.34*r,5,8,!0),new ts({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:Ds,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new ve(Array.from({length:f.count},(O,z)=>{let j=_e(.5-f.getY(z)/(.34*r))**1.6;return[j,j,j]}).flat(),3)),d.position.y=.318*r,s.add(d);let g=e?new os(kr,2,8,1.7):void 0;g&&s.add(g);let M=1,[m,p]=["stand",1],v,b,S=t*3.7,R,w=new F(1/0),[_,E,N,P]=f0(4),U=new ke;s.add(U);let X=1.25,k={who:"plumb",group:n,mesh:s,height:i,lantern:{get light(){return M},set light(O){M=O},visible:!0,pointLight:g,position:(O=new F)=>s.getWorldPosition(O)},speed:void 0,pose(O,z=1){return m=O,p=z,k},over(O,z=1){return O&&k.pose(O,z),k},lookAt(O){return v=O??void 0,k},reachFor(O){return b=O??void 0,k},go(O,z,j=1.2){return new Promise(q=>{R={x:O,z,v:j,done:q}})},hold(O){let z=U.children[0];return U.clear(),O&&U.add(O),z},hand:(O,z=new F)=>s.localToWorld(z.set(0,-.2*r,0)),head:(O=new F)=>s.getWorldPosition(O),update(O){S+=O;let z=S;if(R){let[mt,Tt]=[R.x-n.position.x,R.z-n.position.z],Xt=Math.hypot(mt,Tt),et=Math.min(Xt,Math.min(R.v,Xt*2+.05)*O);if(Xt>.01)n.position.x+=mt/Xt*et,n.position.z+=Tt/Xt*et;else{let{done:yt}=R;R=void 0,yt(!0)}}n.updateMatrixWorld(),qe.setFromMatrixPosition(n.matrixWorld),O>0&&w.x!==1/0&&_.lerp(ye.subVectors(qe,w).divideScalar(O).clampLength(0,6),1-Math.exp(-O*6)),w.copy(qe),N.set(.05*fe(z,.7),X+.05*fe(z,1.3)+.02*fe(z,2.9),.05*fe(z,.9,1));let[j,q,H]=[.05*fe(z,1.1),.05*fe(z,.8,2),1];(m==="sleep"||m==="sit")&&(N.y=Mt(X,m==="sleep"?.3:.75,p)+.02*fe(z,.8),H=m==="sleep"?.35+.08*fe(z,.9):1),m==="bow"&&(j=.75*p),m==="wave"&&(q=.45*p*fe(z,7)),m==="look"&&(j=-.35*p),m==="lift"&&(N.y+=.5*p),m==="reach"&&(N.z+=.35*p),m==="sing"&&(N.y+=.08*fe(z,1.57),H=1+.25*fe(z,1.57)),m==="write"&&(N.x+=p*(.16*fe(z,.8)+.02*fe(z,9)),N.z+=.2+.03*fe(z,7.3),N.y-=.12,q=.12*fe(z,9)),b&&N.lerp(n.worldToLocal(h0(b,P)).setY(P.y+.2*r),p),v&&(n.worldToLocal(h0(v,P)).sub(N).normalize(),j+=.22*P.z,q-=.22*P.x),ye.copy(_).applyQuaternion(n.getWorldQuaternion(Yi).invert()),j+=_e(ye.z*.2,-.6,.6),q-=_e(ye.x*.2,-.6,.6);let Z=O>0?1-Math.exp(-O*5):1;s.position.lerp(N,Z),E.x+=(j-E.x)*(O>0?1-Math.exp(-O*7):1),E.z+=(q-E.z)*(O>0?1-Math.exp(-O*7):1),s.rotation.set(E.x,z*.25,E.z);let nt=M*H*(1+.03*fe(z,9));c.value=nt,u.material.opacity=_e(nt)*.55,d.material.opacity=.7*_e(nt),g&&(g.intensity=2.2*nt)},dispose(){s.traverse(O=>{O.geometry?.dispose(),O.material?.dispose?.()}),n.removeFromParent()}};return n.userData.person=k,k.update(0),k}var h0=(i,t)=>i.head?i.head(t):i.userData?.person?i.userData.person.head(t):i.isObject3D?i.getWorldPosition(t):t.copy(i);var $u=4;var cw=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${($u-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${($u*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${$u.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var Jn=5,Qu=.8,p0=new F(-.84,-.56,2.12),m0=new Kt("#e2a02f"),S1=new Kt("#7d7872");function b1(){let[i,t]=[1280,128],e=Object.assign(document.createElement("canvas"),{width:i,height:t}),n=e.getContext("2d");n.fillStyle="#f6efe0",n.fillRect(0,0,i,t),n.font="700 104px Martian",n.textAlign="center",n.textBaseline="alphabetic";for(let r=0;r<=10;r++)n.fillStyle="#b9ae99",n.fillRect((r+.5)*i/10-2,0,4,t),n.save(),n.translate(r*i/10,t/2),n.rotate(Math.PI/2),n.fillStyle="#17120d",n.fillText(String(r%10),0,37,100),n.restore();let s=new bi(e);return s.colorSpace=ln,s.wrapS=Ts,s.anisotropy=8,s}function g0(i){let t=(v,b,S=.15)=>zr(new en({color:v,roughness:b,metalness:S}),{rim:1.2,carve:.05,grain:.4}),e=(v,b,S=i)=>{let R=new Ma(v,b,S);return R.frustumCulled=!1,R.instanceMatrix.setUsage(Dr),n.add(R),R},n=new ke,s=e(new bn(1.72,.84,.44,4,.12),new en({roughness:.38,metalness:.2})),r=e(new bn(1.48,.5,.06,2,.028).translate(0,0,.215),new en({color:"#17130f",roughness:.8})),a=new br;a.add(new Rs(new F(-.52,0,0),new F(-.52,.62,0))),a.add(new Sr(new F(-.52,.62,0),new F(-.52,1.28,0),new F(.52,1.28,0),new F(.52,.62,0))),a.add(new Rs(new F(.52,.62,0),new F(.52,0,0)));let o=e(new Oa(a,60,.115,14),t("#cfcac2",.3,.25)),c=e(new wi(.27,.27,.23,36,1).rotateZ(Math.PI/2),[new en({map:b1(),roughness:.7}),new en({color:"#8a8072"}),new en({color:"#8a8072"})],i*Jn),l=new te,h=new te,u=new te,d=new te().makeScale(0,0,0),f=new Kt,g=new Pn(0,0,0,"YZX"),M=new F(Qu,Qu,Qu),m=new Ze,p=new F;for(let v=0;v<i;v++)s.setColorAt(v,m0);return{group:n,at:p0,hide(v){for(let b of[s,r,o])b.setMatrixAt(v,d);for(let b=0;b<Jn;b++)c.setMatrixAt(v*Jn+b,d)},set(v,{x:b,y:S,z:R,yaw:w,roll:_},E,N){m.setFromEuler(g.set(0,w,_)),p.copy(p0).applyQuaternion(m),l.compose(p.set(p.x+b,p.y+S,p.z+R),m,M),E<1&&l.multiply(u.makeRotationZ((1-E)*.1)),s.setMatrixAt(v,l),r.setMatrixAt(v,l),s.setColorAt(v,f.copy(S1).lerp(m0,Math.max(0,E)));let P=1-E;h.copy(l).multiply(u.makeTranslation(-.52,.3+P*.3,0)).multiply(u.makeRotationY(P*.95)).multiply(u.makeTranslation(.52,0,0)),o.setMatrixAt(v,h);for(let U=0;U<Jn;U++)h.copy(l).multiply(u.makeTranslation((U-2)*.275,0,.09)).multiply(u.makeRotationX(N[U])),c.setMatrixAt(v*Jn+U,h)},done(){for(let v of[s,r,o,c])v.instanceMatrix.needsUpdate=!0;s.instanceColor.needsUpdate=!0}}}var Ee=1.5,Yl=4,ui=72,x0="0123456789abcdef.,",ql=80,Vn={fogColor:{value:new Kt(14473425).convertLinearToSRGB()},thick:{value:.012},sea:{value:-12},time:{value:0},sun:{value:new F(-.55,.62,.56).normalize()}};async function _0(){await document.fonts.load("700 100px Martian");let i=document.createElement("canvas"),[t,e]=[128,192];i.width=t*8,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,i.width,i.height),n.fillStyle="#fff",n.font="700 150px Martian",n.textAlign="center",n.textBaseline="alphabetic",[...x0].forEach((r,a)=>n.fillText(r,(a%8+.5)*t,(Math.floor(a/8)+.79)*e,t*.96));let s=new bi(i);return s.colorSpace=ci,s.anisotropy=8,s.flipY=!1,s}var xo=`
uniform vec3 fogColor, sun; uniform float thick, sea, time;
float rand(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rand(i), rand(i + vec2(1, 0)), f.x), mix(rand(i + vec2(0, 1)), rand(i + 1.), f.x), f.y); }
vec3 sky(vec3 d) {
  vec3 c = mix(fogColor, vec3(.62,.645,.67), smoothstep(.02, .75, d.y));
  float to = max(dot(d, sun), 0.); return c + vec3(.12,.10,.07) * pow(to, 6.);
}
vec3 veil(vec3 c, vec3 p, vec3 eye) {
  vec3 d = p - eye; float far = length(d); d /= far;
  float f = 1. - exp(-far * thick);
  float waves = noise(p.xz * .06 + time * .03) * 3. + noise(p.xz * .19 - time * .05) * 1.4;
  float low = smoothstep(sea + 5. + waves, sea - 7. + waves, p.y);
  return mix(c, mix(sky(d), fogColor, .7), clamp(max(f, low), 0., 1.));
}
`,Zl=`
vec3 stone(vec3 n, vec3 v, vec3 p, float seed) {
  float grain = noise(p.xy * 7. + seed) * .5 + noise(p.zy * 9. + seed * 2.) * .5, fine = rand(floor(p.xy * 90. + p.zz * 70.));
  vec3 c = vec3(.040,.038,.040) + grain * .020 + fine * .008;
  float to = max(dot(n, sun), 0.), up = n.y * .5 + .5;
  c *= .55 + 2.6 * to + .9 * up;
  float shine = pow(1. - max(dot(n, v), 0.), 4.);
  c += sky(reflect(-v, n)) * (.028 + .42 * shine) * (.55 + .45 * up);
  c += vec3(1.,.97,.92) * pow(max(dot(normalize(sun + v), n), 0.), 60.) * .22;
  return c;
}
const vec3 EMBER = vec3(1.02,.33,.03);
`,v0=()=>new bn(Yl,Ee-.09,Yl,3,.07);function y0(i,t,e){let n=new Ar;n.index=i.index,n.attributes.position=i.attributes.position,n.attributes.normal=i.attributes.normal;for(let[s,r]of Object.entries(e)){let a=new es(new Float32Array(t*r),r);a.setUsage(Dr),n.setAttribute(s,a)}return n.instanceCount=t,n}var M0="mat3 turn(vec2 a) { float c = cos(a.x), s = sin(a.x), k = cos(a.y), t = sin(a.y); return mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(k, t, 0., -t, k, 0., 0., 0., 1.); }";function S0(i){let t=new Uint8Array(ql*ui).fill(255),e=new Si(t,ql,ui,Lr,Mn);e.needsUpdate=!0;let n=y0(v0(),ui,{place:4,pose:4}),s=new dn({uniforms:{...Vn,glyphs:{value:i},text:{value:e},hole:{value:-1},open:{value:0},hot:{value:0}},vertexShader:`attribute vec4 place, pose; varying vec3 at, on, n, own; varying vec4 state; ${M0}
void main() { mat3 m = turn(pose.xy); on = position; own = normal; n = m * normal; at = m * position + place.xyz; state = vec4(place.w, pose.z, pose.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`${xo}${Zl}
varying vec3 at, on, n, own; varying vec4 state; uniform sampler2D glyphs, text; uniform float hole, open, hot;
float sign_(float which, vec2 p) { if (which > 60. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 0.;
  vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); vec2 rim = smoothstep(vec2(.0), vec2(.05), p) * smoothstep(vec2(1.), vec2(.95), p); return rim.x * rim.y * textureGrad(glyphs, (cell + clamp(p, .04, .96)) / vec2(8., 4.), dFdx(on.xy + on.zy) * vec2(.55, -.25), dFdy(on.xy + on.zy) * vec2(.55, -.25)).r; }
float at_(float column, float row) { return floor(texelFetch(text, ivec2(int(column), int(row)), 0).r * 255. + .5); }
void main() {
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float row = state.x, heat = state.y, spin = state.z;
  vec3 c = stone(m, v, on + row * 3.7, row);
  float edge = (${Ee.toFixed(2)} - .09) * .5 - abs(on.y);
  c *= own.y > .7 ? 1.5 : .55 + .45 * smoothstep(0., .22, edge);
  float isZero = 0., ink = 0.;
  if (own.z > .7) {
    // The beginning of the hash, one short line beside the padlock.
    vec2 p = vec2((on.x + .02) / 1.80 * 10., (.17 - on.y) / .34);
    if (p.x > 0. && p.x < 10. && p.y > 0. && p.y < 1.) {
      float column = floor(p.x), which = at_(column, row);
      if (spin > rand(vec2(column, row))) which = floor(rand(vec2(column + floor(time * 24.), row)) * 16.);
      ink = sign_(which, (fract(p) - vec2(.06, .02)) / vec2(.88, .96));
      isZero = 1.; for (float i = 0.; i <= column; i++) { if (at_(i, row) > .5) { isZero = 0.; break; } }
    }
  } else if (own.x > .7 && abs(hole - row) > .5) {
    vec2 p = vec2((1.68 - on.z) / 3.36 * 7., (.38 - on.y) / .76); float which = p.x > 0. && p.x < 7. ? at_(64. + floor(p.x), row) : 255.;
    if (p.y > 0. && p.y < 1.) ink = sign_(which, (vec2(fract(p.x), p.y) - vec2(.05, 0.)) / vec2(.9, 1.)) * .6;
  }
  vec3 cut = mix(vec3(.36,.35,.34), EMBER * mix(.55, 1.25, isZero) + vec3(.18,.13,.04) * isZero, min(1., heat)) * (1. + .5 * max(0., heat - 1.));
  c = mix(c, cut, ink * mix(.62, .96, min(1., heat)));
  // The joint glows and lights the edges of the stone.
  // On top it is the rim that glows, and the middle stays stone, so that somebody can stand there.
  float rim = own.y > .7 ? 1.94 - max(abs(on.x), abs(on.z)) : edge;
  c += EMBER * heat * (exp(-rim * 15.) * .95 + exp(-rim * 4.) * .16) * (.88 + .12 * sin(time * 1.7 + row));
  if (abs(hole - row) < .5 && own.x > .7) {
    vec2 q = abs(vec2(on.z, on.y)) - vec2(.80, .36); float inside = smoothstep(.02, -.02, max(q.x, q.y)), near_ = exp(-max(max(q.x, q.y), 0.) * 5.);
    float glow = mix(1., .0, open);
    c += EMBER * near_ * hot * .5; c = mix(c, mix(vec3(.012), EMBER * .8, glow), inside);
  }
  c += EMBER * hot * step(abs(hole - row), .5) * (.10 + .22 * noise(on.xy * 3. + time * 2.)) * smoothstep(-1., 1.2, noise(on.zy * 2. - time));
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`}),r=new ue(n,s);r.frustumCulled=!1;let a=new Map([...x0].map((o,c)=>[o,c]));return{mesh:r,material:s,place:n.attributes.place,pose:n.attributes.pose,write(o,c,l=""){for(let h=0;h<64;h++)t[o*ql+h]=a.get(c[h])??255;for(let h=0;h<16;h++)t[o*ql+64+h]=a.get(l[h])??255;e.needsUpdate=!0}}}function b0(i,t){let e=[];for(let o=0;e.length<i;o++){let c=o*2.399963,l=15+Math.sqrt(o)*t,[h,u]=[Math.cos(c)*l,Math.sin(c)*l];e.push([h+Math.sin(o*12.9)*t*.22,u+Math.sin(o*78.2)*t*.22,Math.sin(o*5.1)*.9,l])}let n={...Vn,top:{value:0},fall:{value:9},pulse:{value:0},answer:{value:0},room:{value:0}},s=(o,c)=>{let l=y0(o,i,{spot:4});e.forEach((u,d)=>l.attributes.spot.setXYZW(d,...u));let h=new ue(l,new dn({uniforms:n,vertexShader:`attribute vec4 spot; varying vec3 at, n; varying float drop, off; uniform float top, fall, room; ${M0}
void main() { mat3 m = turn(vec2(spot.z, 0.)); n = m * normal; vec3 p = position; off = spot.w;
  // The news needs a moment to reach the far ones.
  float t = fall - spot.w * .0042; drop = t;
  ${c?`float h = t < 0. ? 60. : 26. * max(0., 1. - t / .62) * (1. - t / .62) * 1.; h += t > .62 ? .16 * exp(-(t - .62) * 9.) * abs(sin((t - .62) * 22.)) : 0.; p.y += top + h - ${Ee.toFixed(2)} * .5;`:`p.y = p.y > 0. ? top - ${Ee.toFixed(2)} - .045 : -45.;`}
  // Whoever stands between the eye and the own tower makes room.
  vec2 to = -cameraPosition.xz, from = spot.xy - cameraPosition.xz; float wide = length(to), along = dot(from, to / wide), aside = abs(from.x * to.y - from.y * to.x) / wide;
  p.y -= room * 60. * smoothstep(12., 8., aside) * smoothstep(wide - 3., wide - 9., along) * smoothstep(-14., -8., along);
  at = m * p + vec3(spot.x, 0., spot.y); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`${xo}${Zl}
varying vec3 at, n; varying float drop, off; uniform float top, pulse, answer;
void main() {
  if (${c?"drop < 0.":"false"}) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float far = distance(cameraPosition, at);
  vec3 c = stone(m, v, at, off);
  float down = top - at.y, y = fract(down / ${Ee.toFixed(2)}) * ${Ee.toFixed(2)}, edge = min(y, ${Ee.toFixed(2)} - y);
  float width = max(fwidth(at.y) * .8, .001), side = step(abs(m.y), .5);
  // Light lies on the tops, and the newest one arrives hot.
  c += (1. - side) * (vec3(.10,.098,.094) + .05 * noise(at.xz * 2.));
  ${c?"c += EMBER * smoothstep(.55, .66, drop) * exp(-max(0., drop - .62) * 1.5) * (1. - side) * 1.1;":""}
  // A thud runs down the joints.
  float beat = exp(-abs(down - max(drop - .62, 0.) * 46.) * .10) * step(.62, drop) * exp(-max(drop - .62, 0.) * .9);
  float heat = .62 + beat * 1.6 + answer * exp(-abs(off - (answer < 1. ? answer : 1.) * 400.) * .01);
  float near_ = smoothstep(260., 40., far);
  c *= mix(1., .6 + .4 * smoothstep(0., .25, edge), side);
  c = mix(c, EMBER, side * min(1., heat * (smoothstep(.045 + width, .045 - width * .5, edge) * mix(.42, 1., near_))));
  c += EMBER * side * heat * exp(-edge * 7.) * .26;
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`}));return h.frustumCulled=!1,h},r=new Xn(Yl,1,Yl),a=new ke;return a.add(s(r,!1),s(v0(),!0)),{group:a,shared:n,spots:e}}function td(i){let t={...Vn,glyphs:{value:i},heat:{value:1},roll:{value:0},slide:{value:0},isPlain:{value:i?0:1},mark:{value:17},ghost:{value:0}},e=new dn({uniforms:t,vertexShader:"varying vec3 at, n, on, own; void main() { on = position; own = normal; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`${xo}${Zl}
varying vec3 at, n, on, own; uniform sampler2D glyphs; uniform float heat, roll, slide, isPlain, mark, ghost;
void main() {
  // A payment that is said to have never happened has holes.
  if (ghost > 0. && rand(floor(on.xy * 26.) + floor(on.z * 26.)) < ghost) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float to = max(dot(m, sun), 0.);
  float ripple = noise(on.xy * vec2(1.6, 4.) + time * .35) * .5 + noise(on.xz * 3. - time * .5) * .5;
  vec3 c = EMBER * (.80 + .35 * ripple + .25 * to) + vec3(.10,.22,.04) * (.35 + .65 * to);
  c += vec3(1.,.72,.38) * pow(1. - max(dot(m, v), 0.), 2.4) * .45 + vec3(1.) * pow(max(dot(normalize(sun + v), m), 0.), 40.) * .5;
  c = mix(stone(m, v, on, 3.) + EMBER * .16, c, heat);
  if (own.z > .7 && isPlain < .5) {
    float text[6] = float[6](1., 0., mark, 0., 0., 0.);
    vec2 p = vec2((on.x - slide + 1.02) / 2.04 * 6., (.27 - on.y) / .54);
    if (p.x > 0. && p.x < 6. && p.y > 0. && p.y < 1.) {
      float which = text[int(p.x)], y = p.y;
      if (p.x < 1.) { y += roll; which = y > 1. ? 0. : 1.; y = fract(y); }
      vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); float ink = textureLod(glyphs, (cell + vec2(clamp((fract(p.x) - .04) / .92, .02, .98), clamp(y, .02, .98))) / vec2(8., 4.), 1.).r;
      c = mix(c, vec3(.16,.035,.01), ink * .92); }
  }
  gl_FragColor = vec4(veil(c, at, cameraPosition), 1.);
}`});return Object.assign(new ue(new bn(3.4,.68,1.56,3,.05),e),{set:t})}function w0(){let i=new ue(new Is(900,32,24),new dn({uniforms:Vn,side:fn,depthWrite:!1,vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }",fragmentShader:`${xo} varying vec3 d; void main() { vec3 e = normalize(d); vec3 c = sky(e);
  c = mix(c, vec3(1.,.985,.95), smoothstep(.9975, .9982, dot(e, normalize(vec3(-.32, .16, -.93)))) * .85);
  c += vec3(.10,.085,.06) * pow(max(dot(e, normalize(vec3(-.32, .16, -.93))), 0.), 30.);
  gl_FragColor = vec4(c + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.); }`}));return i.frustumCulled=!1,i.renderOrder=-1,i}function E0(i=260){let t=new $e,e=new tn(new Float32Array(i*3),3),n=new tn(new Float32Array(i*2),2);t.setAttribute("position",e),t.setAttribute("kind",n);let s={value:1},r=new Sa(t,new dn({uniforms:{...Vn,size:s},transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 kind; varying vec2 k; varying vec3 at; uniform float size; void main() { k = kind; at = position; vec4 p = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = kind.x <= 0. ? 0. : size * mix(.035, .042, kind.y) / -p.z; }",fragmentShader:`${xo}${Zl} varying vec2 k; varying vec3 at; void main() { vec2 p = gl_PointCoord * 2. - 1.; float r = max(abs(p.x), abs(p.y)); if (k.y > .5 ? length(p) > 1. : r > .8) discard;
  gl_FragColor = vec4(veil(k.y > .5 ? mix(EMBER, vec3(1.1,.85,.45), k.x) : vec3(.07), at, cameraPosition), min(1., k.x * 2.5)); }`}));r.frustumCulled=!1;let a=Array.from({length:i},()=>({life:0,at:[0,0,0],go:[0,0,0],spark:1,fade:1})),o=0;return{points:r,size:s,throw(c,l,h,u){Object.assign(a[o++%i],{life:1,at:[...c],go:[...l],spark:h,fade:1/u})},move(c){a.forEach((l,h)=>{if(l.life>0){l.life-=c*l.fade,l.go[1]-=c*9;for(let u=0;u<3;u++)l.at[u]+=l.go[u]*c}e.setXYZ(h,...l.at),n.setXY(h,Math.max(0,l.life),l.spark)}),e.needsUpdate=n.needsUpdate=!0}}}var w1=ee.bed({type:"bandpass",frequency:300,q:.5,wet:.6}),E1=ee.bed({type:"bandpass",frequency:1300,q:.8,wet:.4});function $l({from:i,to:t,seconds:e,loud:n,hiss:s=0,cut:r=900,far:a=1}){if(!ee.isAwake)return;let{audio:o,dry:c,hall:l,noise:h,gain:u}=ee.inside,d=o.currentTime,f=u(n,c);f.connect(u(a,l)),f.gain.setValueAtTime(n,d),f.gain.exponentialRampToValueAtTime(1e-4,d+e);let g=new OscillatorNode(o,{frequency:i});if(g.frequency.setValueAtTime(i,d),g.frequency.exponentialRampToValueAtTime(t,d+e*.6),g.connect(f),g.start(d),g.stop(d+e),!s)return;let M=new AudioBufferSourceNode(o,{buffer:h}),m=u(s,f);m.gain.setValueAtTime(s,d),m.gain.exponentialRampToValueAtTime(1e-4,d+e*.5),M.connect(new BiquadFilterNode(o,{type:"lowpass",frequency:r})).connect(m),M.start(d,Math.random(),e)}var mn={turn(i,t){w1.set({loud:.05+i*.5,frequency:260+i*800}),E1.set({loud:t*.12})},thud:i=>$l({from:74,to:29,seconds:1.7,loud:.4+i*.6,hiss:1.2,cut:320+i*500,far:.8}),crack:i=>$l({from:210+i*260,to:60+i*60,seconds:.2,loud:.4,hiss:2.4,cut:2600,far:.4}),snap:i=>$l({from:330-i*120,to:160,seconds:.12,loud:.24,hiss:1.4,cut:3600,far:.4}),slide:i=>ee.air({from:170,to:240,seconds:i,loud:.5,attack:.15,q:2.2}),strike:()=>$l({from:900+Math.random()*500,to:620,seconds:.09,loud:.07,hiss:1.5,cut:7e3,far:.4}),theme(i=.62){[...Pl,...Hu].forEach((t,e)=>{let n=e*i+(e>3?i*.5:0);ee.note("wood",t,{loud:.42,late:n,wet:1}),ee.note("deep",t,{loud:.3,late:n,wet:.9}),ee.note("ice",t+12,{loud:.05,late:n,wet:1})})}};var Hr=(i,t=.6,e=0)=>zr(new en({color:i,roughness:t,metalness:e}),{rim:1.6,carve:.1,grain:.5});function T1(){let i=new ke,t=Hr("#1f7f7c",.34,.1),e=Hr("#191c20",.5),n=new en({color:"#2b3d47",roughness:.12,metalness:.4}),s=Hr("#d8d4cc",.3,.3),r=(c,l,h,u)=>{let d=new wr;d.moveTo(...c[0]);for(let M of c.slice(1))M.length===2?d.lineTo(...M):d.bezierCurveTo(...M);let f=new Ua(d,{depth:l,bevelEnabled:!0,bevelSize:h,bevelThickness:h,bevelSegments:5,curveSegments:20});f.translate(0,0,-l/2);let g=new ue(f,u);return i.add(g),g};r([[-1.55,.36],[1.52,.36],[1.64,.4,1.66,.62,1.6,.7],[1.5,.84,1,.86,.78,.88],[-1.3,.9],[-1.62,.9,-1.68,.4,-1.55,.36]],1.2,.12,t),r([[-1.2,.9],[.86,.88],[.7,.98,.42,1.32,.3,1.38],[.1,1.46,-.8,1.46,-.95,1.38],[-1.1,1.3,-1.2,1,-1.2,.9]],1.08,.06,n),r([[.34,1.4],[.1,1.53,-.84,1.53,-1.02,1.4],[-.9,1.44,-.7,1.45,-.36,1.45],[0,1.45,.2,1.44,.34,1.4]],1.12,.055,t);let a=(c,l,h,u,d=.09)=>[1,-1].forEach(f=>{let g=new ue(new bn(d,u,.07,2,.03),t);g.position.set(c,l,f*.585),g.rotation.z=h,i.add(g)});a(.6,1.14,.72,.66),a(-.32,1.17,0,.56,.1),a(-1.12,1.15,-.2,.56,.16);for(let[c,l]of[[1,1],[1,-1],[-1.02,1],[-1.02,-1]]){let h=new ue(new Ps(.225,.095,14,32),e),u=new ue(new wi(.17,.19,.1,28).rotateX(Math.PI/2),s),d=new ue(new wi(.385,.385,.06,32).rotateX(Math.PI/2),e);d.position.set(c,.38,l*.7),h.position.set(c,.32,l*.72),u.position.set(c,.32,l*.73),i.add(d,h,u)}let o=new en({color:"#fff3d8",roughness:.3,emissive:"#ffd48a",emissiveIntensity:0});for(let c of[1,-1]){let l=new ue(new Is(.13,20,14),o);l.scale.x=.55,l.position.set(1.66,.66,c*.47);let h=new ue(new bn(.05,.16,.1,2,.02),Hr("#b3261a",.4));h.position.set(-1.72,.68,c*.5);let u=new ue(new bn(.16,.035,.03,2,.012),s);u.position.set(-.16,.8,c*.73),i.add(l,h,u)}for(let c of[1.72,-1.72]){let l=new ue(new bn(.1,.1,1.36,3,.045),s);l.position.set(c,.42,0),i.add(l)}for(let[c,l,h,u,d]of[[.52,.68,.014,.42,-.1],[-.34,.68,.014,.42,0],[.11,.47,.84,.014,0]]){let f=new ue(new Xn(h,u,.01),e);f.position.set(c,l,.718),f.rotation.z=d,i.add(f)}return{group:i,lamp:o}}function A1(){let i=new ke,t=Hr("#2c2a2a",.75),e=new ue(new bn(.62,.98,.5,3,.03),t);e.position.y=.49;let n=new ke,s=new ue(new bn(1.34,.07,.86,3,.02),t),r=Object.assign(document.createElement("canvas"),{width:1024,height:640}),a=r.getContext("2d"),o=new bi(r);o.colorSpace=ln,o.anisotropy=8;let c=(g,M,m)=>{a.save(),a.translate(g,M),a.scale(m,m),a.beginPath(),a.moveTo(-50,0),a.lineTo(-48,-20),a.lineTo(-30,-23),a.quadraticCurveTo(-24,-44,-10,-44),a.lineTo(12,-44),a.quadraticCurveTo(22,-40,30,-23),a.quadraticCurveTo(50,-22,50,0),a.fill();for(let p of[-28,28])a.beginPath(),a.arc(p,1,11,0,7),a.fill();a.restore()};function l(g){a.fillStyle="#f3ecdc",a.fillRect(0,0,1024,640);let M=a.createLinearGradient(420,0,604,0);M.addColorStop(0,"rgb(120 100 70 / 0)"),M.addColorStop(.5,"rgb(90 70 45 / .55)"),M.addColorStop(1,"rgb(120 100 70 / 0)"),a.fillStyle=M,a.fillRect(420,0,184,640),a.strokeStyle="rgb(60 50 40 / .5)",a.lineWidth=7,a.lineCap="round";for(let m of[70,580])for(let p=0;p<6;p++)if(!(m>500&&(p===2||p===3))){a.beginPath();for(let v=0;v<=30;v++)a.lineTo(m+v*12,90+p*92+Math.sin(v*1.9+p*2+m)*7);a.stroke()}a.fillStyle="#1d1813",c(660,338,1.35),a.font="700 66px Martian",a.fillText("10.000".replace(".",l.mark??","),745,338,230),g>0&&(a.strokeStyle="#ff5a0a",a.lineWidth=20,a.beginPath(),a.moveTo(570,330),a.lineTo(570+425*g,330-24*g),a.stroke()),o.needsUpdate=!0}let h=new is(1.24,.78,48,1),u=h.attributes.position;for(let g=0;g<u.count;g++){let M=Math.abs(u.getX(g))/.62;u.setZ(g,.06+.075*Math.sin(Math.min(1,M*1.1)*Math.PI)**.8*(1-M*.35))}h.computeVertexNormals();let d=new ue(h.rotateX(-Math.PI/2),new en({map:o,roughness:.9,side:qn})),f=new ue(new bn(1.3,.05,.82,2,.02),Hr("#7c2f14",.6));return f.position.y=.05,d.position.y=.01,n.add(s,f,d),n.position.y=1.03,n.rotation.x=.5,i.add(e,n),{group:i,draw:l}}function ed(i,t){let e=Object.assign(document.createElement("canvas"),{width:128,height:128}),n=e.getContext("2d"),s=n.createRadialGradient(64,64,8,64,64,64);s.addColorStop(0,"rgb(0 0 0 / .85)"),s.addColorStop(1,"rgb(0 0 0 / 0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new ue(new is(i,t).rotateX(-Math.PI/2),new ts({map:new bi(e),transparent:!0,depthWrite:!1}));return r.position.y=.012,r}function T0(){let i=new ke,t=Xl({seed:5,look:{garment:"coat",head:"none",hair:"bob",scarf:!0,satchel:!1,beard:0},colors:{coat:"#e9e2d3",accent:"#1f7f7c",legs:"#2b3040",hair:"#3a2419"}}),e=Xl({seed:9,look:{garment:"jacket",head:"hat",hair:"short",scarf:!1,satchel:!1,beard:.6,height:1.8},colors:{coat:"#5b4a7d",accent:"#5b4a7d",legs:"#23252e",hair:"#2c1a14",trim:"#2a2230"}}),n=Xl({seed:14,look:{garment:"coat",head:"none",hair:"short",glasses:!0,scarf:!1,satchel:!1,belt:!1},colors:{coat:"#3d4a63",hair:"#d8d0c4",legs:"#23252e"}}),s=T1(),r=A1(),a=[t,e,n];for(let l of a)l.group.add(ed(1.1,1.1)),i.add(l.group);s.group.add(ed(4.4,2.6)),r.group.add(ed(1.6,1.4)),i.add(s.group,r.group);let o=new os("#ff6a1c",0,0,1.6),c=[new Ha("#f2f1ee","#6b5a4e",2.1),new Xa("#fff1dc",2.6)];return c[1].position.set(-5.5,6.2,5.6),{group:i,you:t,buyer:e,clerk:n,car:s,desk:r,glow:o,lights:c,show(...l){let h={you:t.group,buyer:e.group,clerk:n.group,car:s.group,desk:r.group};for(let[u,d]of Object.entries(h))d.visible=l.includes(u);i.visible=l.length>0},update(l){if(i.visible)for(let h of a)h.group.visible&&h.update(l)}}}var A0={en:{title:"Take It Back",paid:"Somebody buys your car and pays with bitcoin. A week later they want the payment to never have happened, and keep the car.",book:"If one person held the pen, they would only have to talk to that person. But thousands of computers keep this book.",stepOne:"Payments are collected on a page. In Bitcoin a page is called a block.",stepTwo:"Every page is sealed onto the one before it. Change a single digit, and all the seals after it break.",stepThree:"Sealing a page is like trying numbers on a padlock until one fits. Machines all over the world need about ten minutes for each page. Whoever changes an old one has to do it all again.",race:"And meanwhile the others keep writing. You would have to be faster than all of them together.",deeper:"So with every new page, the old ones become safer.",honest:"That also means: if you send a payment by mistake, nobody can call it back for you.",take:"What is deep in the book stays there. Cheating would cost more work than anybody has.",next:"And who decides how many bitcoin there are?",s1:"Payments become a page",s2:"Pages hang together",s3:"Every page takes work",cues:{pays:"pays with",week:"A week later",never:"to never",keep:"keep the car",talk:"talk to",thousands:"But thousands",called:"In Bitcoin",change:"Change a",machines:"Machines all",again:"Whoever",faster:"You would",nobody:"nobody can"},you:"you",buyer:"the buyer",theirs:"keeps the car",payment:"the payment",later:i=>i===1?"1 day later":`${i} days later`,never:"\u201Cnever happened\u201D",pen:"one person with the pen",copy:["the book","every tower is one computer\u2019s copy"],others:"other payments",yours:"the payment for your car",page:"a page",block:"a page = a block",seal:["the seal: a padlock","only one number in billions shuts it"],old:["the old payment","tap to change it"],changed:["the changed payment","1 became 0"],broken:["the padlock springs open","its number no longer fits"],after:"every padlock after it: open",tries:i=>[`${i} numbers tried`,"none fits yet"],fits:["one fits!","that is very rare luck"],minute:i=>i<10?`minute ${i}: still trying`:"about minute 10: one fits",above:i=>[`${i} pages`,"every padlock from the start"],ahead:i=>["everybody else",i===1?"1 page ahead":`${i} pages ahead`],cheat:"the changed book",refused:["the changed book","nobody accepts it"],depth:i=>i===1?"1 page on top":`${i} pages on top`,mistake:["your payment","sent by mistake"],fresh:"new bitcoin",touch:"The old payment. Change it",truth:["The page is real: block 57,043 of Bitcoin. The payment in it is real, too: 10,000 bitcoin for two pizzas, on 22 May 2010. It stood in for your car.","The padlock is a comparison. Really the machines put a number into the page, run all of it through a calculation called SHA-256, and look at the result, the short line beside the lock. For this page it has to begin with eight zeros. If it doesn\u2019t, they take the next number. The digits on the old locks are the end of the number that was really found.","Your device really did the same: it worked out what becomes of this page and the 65 after it, and tried numbers for a new seal. Higher up, most digits are only drawn. In 2010 sealing was easy. Today a page takes about ten trillion times as many tries.","Here a new page lands every few seconds, in reality about every ten minutes. And that page held a single payment besides the miner\u2019s wage. Today it is often thousands.","One honest limit: the newest page can still be replaced now and then, and whoever had more computing power than all the others together could rewrite recent ones. That is why people wait for a few pages, often six, when a lot is at stake."]},de:{title:"Nimm es zur\xFCck",paid:"Jemand kauft dein Auto und zahlt mit Bitcoin. Eine Woche sp\xE4ter soll es die Zahlung nie gegeben haben, und das Auto will er behalten.",book:"H\xE4tte ein Einziger den Stift in der Hand, m\xFCsste er nur den \xFCberreden. Aber dieses Buch f\xFChren Tausende Computer.",stepOne:"Zahlungen werden auf einer Seite gesammelt. Bei Bitcoin hei\xDFt so eine Seite Block.",stepTwo:"Jede Seite wird auf die davor gesiegelt. \xC4ndere eine einzige Ziffer, und alle Siegel danach brechen.",stepThree:"Eine Seite siegeln, das ist wie an einem Zahlenschloss probieren, bis eine Zahl passt. Maschinen auf der ganzen Welt brauchen f\xFCr jede Seite etwa zehn Minuten. Wer eine alte \xE4ndert, muss alles noch einmal machen.",race:"Und die anderen schreiben w\xE4hrenddessen weiter. Du m\xFCsstest schneller sein als sie alle zusammen.",deeper:"Mit jeder neuen Seite werden die alten also sicherer.",honest:"Das hei\xDFt aber auch: Schickst du eine Zahlung aus Versehen ab, kann sie dir niemand zur\xFCckholen.",take:"Was tief im Buch steht, bleibt dort. Betr\xFCgen w\xFCrde mehr Arbeit kosten, als irgendwer hat.",next:"Und wer bestimmt, wie viele Bitcoin es gibt?",s1:"Zahlungen werden zur Seite",s2:"Die Seiten h\xE4ngen zusammen",s3:"Jede Seite macht Arbeit",cues:{pays:"zahlt mit",week:"Eine Woche",never:"nie gegeben",keep:"das Auto will",talk:"\xFCberreden",thousands:"Aber dieses",called:"Bei Bitcoin",change:"\xC4ndere",machines:"Maschinen",again:"Wer eine",faster:"Du m\xFCsstest",nobody:"kann sie dir"},you:"du",buyer:"der K\xE4ufer",theirs:"beh\xE4lt das Auto",payment:"die Zahlung",later:i=>i===1?"1 Tag sp\xE4ter":`${i} Tage sp\xE4ter`,never:"\u201Enie passiert\u201C",pen:"ein Einziger mit dem Stift",copy:["das Buch","jeder Turm ist die Kopie eines Computers"],others:"andere Zahlungen",yours:"die Zahlung f\xFCr dein Auto",page:"eine Seite",block:"eine Seite = ein Block",seal:["das Siegel: ein Zahlenschloss","nur eine Zahl unter Milliarden schlie\xDFt es"],old:["die alte Zahlung","tippen, um sie zu \xE4ndern"],changed:["die ge\xE4nderte Zahlung","aus der 1 wurde eine 0"],broken:["das Schloss springt auf","seine Zahl passt nicht mehr"],after:"alle Schl\xF6sser danach: offen",tries:i=>[`${i} Zahlen probiert`,"noch passt keine"],fits:["eine passt!","das ist seltenes Gl\xFCck"],minute:i=>i<10?`Minute ${i}: noch keine`:"etwa Minute 10: eine passt",above:i=>[`${i} Seiten`,"jedes Schloss von vorn"],ahead:i=>["alle anderen",i===1?"1 Seite voraus":`${i} Seiten voraus`],cheat:"das ge\xE4nderte Buch",refused:["das ge\xE4nderte Buch","niemand nimmt es an"],depth:i=>i===1?"1 Seite dar\xFCber":`${i} Seiten dar\xFCber`,mistake:["deine Zahlung","aus Versehen abgeschickt"],fresh:"neue Bitcoin",touch:"Die alte Zahlung. \xC4ndern",truth:["Die Seite ist echt: Block 57.043 von Bitcoin. Auch die Zahlung darin gibt es wirklich: 10.000 Bitcoin f\xFCr zwei Pizzen, am 22. Mai 2010. Hier stand sie f\xFCr dein Auto.","Das Zahlenschloss ist ein Vergleich. In Wirklichkeit setzen die Maschinen eine Zahl in die Seite ein, schicken alles durch eine Rechnung namens SHA-256 und sehen sich das Ergebnis an, die kurze Zeile neben dem Schloss. Bei dieser Seite muss es mit acht Nullen beginnen. Tut es das nicht, nehmen sie die n\xE4chste Zahl. Die Ziffern auf den alten Schl\xF6ssern sind das Ende der Zahl, die damals wirklich gefunden wurde.","Dein Ger\xE4t hat dasselbe wirklich getan: Es hat berechnet, was aus dieser Seite und den 65 danach wird, und Zahlen f\xFCr ein neues Siegel probiert. Weiter oben sind die meisten Ziffern nur gemalt. 2010 war das Siegeln leicht. Heute braucht eine Seite rund zehn Billionen Mal so viele Versuche.","Hier landet alle paar Sekunden eine neue Seite, in Wirklichkeit etwa alle zehn Minuten. Und auf dieser Seite stand au\xDFer dem Lohn f\xFCr den Miner nur eine einzige Zahlung. Heute sind es oft Tausende.","Und ehrlich: Die neueste Seite kann ab und zu noch ersetzt werden, und wer mehr Rechenkraft h\xE4tte als alle anderen zusammen, k\xF6nnte junge Seiten umschreiben. Darum wartet man ein paar Seiten ab, oft sechs, wenn es um viel geht."]}};var Vs={en:{paid:7.76,book:6.88,stepOne:5,stepTwo:7.18,stepThree:12.4,race:5.4,deeper:3.89,honest:5.77,take:6,next:2.37},de:{paid:6.86,book:6.59,stepOne:4.91,stepTwo:5.46,stepThree:10.87,race:4.34,deeper:2.7,honest:4.95,take:5.09,next:2.34}};var Te=560,C1="0123456789abcdef",Kn=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},L0=document.querySelector("canvas"),R0=document.querySelector("#mist"),Jl=new Tl({canvas:L0,antialias:!0,powerPreference:"high-performance"}),eh=new pa;eh.fog=new fa(14473425,0,60);var di=new yn(34,1,.3,2e3),D0=await _0(),Gs=S0(D0),ad=Math.min(innerWidth,innerHeight)<600,_o=b0(ad?700:1700,ad?9.5:8.6),Ye=td(D0),hd=Array.from({length:40},()=>Object.assign(td(),{visible:!1})),Gr=E0(),ms=g0(ui),Le=T0();Le.group.scale.setScalar(.62);Le.show();Ye.add(Le.glow);eh.add(w0(),Gs.mesh,_o.group,Ye,...hd,ms.group,Gr.points,Le.group,...Le.lights);var od={far:10},Me={x:0,y:0,yaw:.4,pitch:.2,far:.5,open:0},ot={isFree:!0,pull:0,digit:0,hover:0,isBlank:!0,spin:0,heat:0,forging:0,broken:-1,whole:1/0,ownTop:-1,othersTop:-1,fell:9,answer:0,shake:0,jolt:0,wind:0,glow:new Map,safer:0,lock:{shut:0,spin:0,isThere:!1},latest:new Map,isTrying:!1,crossed:0},jl,Nn="opening",Zi={tries:0,last:"",nonce:0,found:void 0},ud=new Worker("forge.js");ud.onmessage=({data:i})=>Object.assign(Zi,i,{found:Zi.found??i.found});var cd=i=>ud.postMessage({isOn:i});document.addEventListener("visibilitychange",()=>document.hidden&&cd(!1));function dd(i){return i<60?Hn+i:i>Te-60?zl-(Te-i):Math.round(an(Hn+60,zl-60,(i-60)/(Te-120)))}function I1(i){let t=dd(i),e=i>=0&&i<=ot.broken&&i<ot.whole;if(e&&jl?.has(t))return jl.get(t);if(!e&&ds.has(t))return ds.get(t);let n=e?0:Math.round(8+11*rn(i/Te)),s="0".repeat(n);for(let r=n;r<64;r++)s+=C1[Math.floor(Kn(i*71.7+r*3.1+(e?9:0))*16)];return s}var ld=i=>Math.round(i).toLocaleString(Pe.language),C0=Array(Jn).fill(0);function P1(i,t){for(let e=0;e<Jn;e++){let n=Math.floor(i/10**(Jn-1-e))%10;C0[e]=n/10*Math.PI*2+t*t*(5+e*2.6)*(e%2?-1:1)}return C0}var nd=Array(Jn).fill(0);function L1(){for(let i=0;i<Jn;i++){let e=((Math.floor(Zi.nonce/10**(Jn-1-i))%10/10*Math.PI*2-nd[i])%(Math.PI*2)+Math.PI*2)%(Math.PI*2);nd[i]+=e*.34}return nd}var Vr={x:0,y:0,z:0,yaw:0,roll:0};function D1(i,t,e,n,s){let r=t===0?ot.lock:ot.latest.get(t);if(s||!ot.lock.isThere)return ms.hide(i);let a=r?r.shut:n?1-Bu(e*1.6,2.4):1;t===0&&ot.isTrying&&(a+=.34*Math.max(0,Math.sin(vt.time*7.5))**6);let o=r0(dd(t))??Math.floor(Kn(t*3.3)*99999);ms.set(i,Vr,a,t===0&&ot.isTrying&&Zi.tries?L1():P1(o,r?.spin??0))}async function fd(i,t,e=.3){i.shut=0;let n=0;await vt.during(t,s=>{i.spin=1.6*(1-s),e&&s*t*14>n&&(n++,ee.note("wood",76+n%3,{loud:.05*(e/.3)}))}),i.spin=0,await vt.during(.13,s=>i.shut=s),i.shut=1,e&&(mn.snap(0),ee.note("ice",74,{loud:e*.6,wet:.7}))}var id=Array(ui).fill(),I0=0;function N1(i){let t=Math.floor(Me.y/Ee)-Math.floor(ui*.42);for(let r=0;r<ui;r++){let a=t+r,o=(a%ui+ui)%ui,c=a===0,l=a>=0&&a<=ot.broken&&a<ot.whole,h;c&&(h=ot.isBlank?"":ot.forging>.3&&Zi.last?Zi.last:ot.digit>.5&&!(ot.whole<=0)?jl.get(Hn):ds.get(Hn));let u=c?`0${h}${Pe.language}`:`${a}${l}${Pe.language}`;id[o]!==u&&(a>0&&Math.abs(a*Ee-Me.y)<26&&id[o]===`${a}${!l}${Pe.language}`&&i-I0>.03&&((l?mn.crack:mn.snap)(rn(a/30)),I0=i),id[o]=u,Gs.write(o,h??I1(a),ld(dd(a)).padStart(7).replace(/[^\d.,]/g," ")));let d=l?rn((ot.broken-a)/3.2):ot.whole<1/0?1-rn((a-ot.whole)/2.4):0,f=a>0?l?Math.sin(Math.min(1,d*1.15)*1.9)*1.06:pn(d)*(a<=ot.broken?1:0):0,g=a*3.7,M=a*Ee;a>=ot.ownTop+1?M=c&&ot.hover>0?M+ot.hover:-900:a>ot.ownTop&&(M+=(1-(ot.ownTop-a+1)**2)*13);let m=c?ot.forging*.012*Math.sin(i*61)*(ze?0:1):0;Object.assign(Vr,{x:(Kn(g)-.5)*.62*f+m,y:M,z:(Kn(g+1)-.5)*.62*f,yaw:(Kn(g+2)-.5)*.36*f,roll:(Kn(g+3)-.5)*.022*f}),D1(o,a,d,l,M<-800),Gs.place.setXYZW(o,Vr.x,M,Vr.z,o);let p=(ot.glow.get(a)??0)+ot.safer*rn((ot.ownTop-a)/6)*.35,v=ot.latest.get(a)?.shut??1;Gs.pose.setXYZW(o,Vr.yaw,Vr.roll,c?ot.heat+p:l?Math.max(0,1-d*3)*1.6:.2+.8*v+p,c?ot.spin:l&&d<1?1-d*.8:v<1?1:0)}ms.done(),Gs.place.needsUpdate=Gs.pose.needsUpdate=!0;let{hole:e,open:n,hot:s}=Gs.material.uniforms;e.value=t<=0?0:-9,n.value=rn(ot.pull*3),s.value=Math.max(ot.forging,ot.pull>0&&ot.pull<1.1?.35:0)}var U1=i=>({x:.55+i*3.5,y:ot.hover,z:0});function F1(i){if(Ye.set.roll.value=pn(ot.digit),ot.isFree)return;let{x:t,y:e,z:n}=U1(ot.pull),s=ot.jolt*(Math.sin(i*47)*.012+Math.sin(i*71)*.01)*(ze?0:1);Ye.position.set(t+ot.jolt*.07*Math.max(0,Math.sin(i*5))**3,e+s,n),Ye.rotation.set(0,0,0),Ye.scale.setScalar(1),Ye.set.slide.value=.52}var vt=Xp({highest:ad?1.6:2,resize({W:i,H:t,ratio:e}){Jl.setPixelRatio(e),Jl.setSize(i,t,!1),di.aspect=i/t,di.setViewOffset(i,t,0,t*(i<t*.95?.1:.085),i,t);let n=Math.tan(34*Math.PI/360);od.far=Math.max(3.05/n,3.55/(n*di.aspect)),Gr.size.value=t*e/n},step(i,t){ot.fell+=i,ot.shake=Wp(ot.shake,0,i,4),ot.answer=Math.max(0,ot.answer-i*.5);for(let[e,n]of ot.glow)n<.01?ot.glow.delete(e):ot.glow.set(e,n*Math.exp(-i*1.5));if(ot.forging>.3&&Math.random()<i*7){mn.strike();for(let e=0;e<3;e++)Gr.throw([-.92+(Math.random()-.5)*1.2,-.2,2.35],[(Math.random()-.5)*5,1+Math.random()*4,1+Math.random()*3],1,.7)}Le.update(i),F1(t),N1(t),Gr.move(i),mn.turn(ot.wind,ot.forging),O1(t),pd()},draw:()=>vt.isBlind||Jl.render(eh,di)}),Pe=t0(vt,ee,A0,()=>queueMicrotask(k1)),fi=jp(vt,ee,Pe,Vs),{tell:Ni}=fi;L0.addEventListener("pointerdown",()=>vt.touched());function O1(i){let t=34+16*Me.open;Math.abs(di.fov-t)>.01&&(di.fov=t,di.updateProjectionMatrix()),Vn.sea.value=an(Math.max(-12,Me.y-27),Me.y-27,Me.open),Vn.thick.value=an(.017*Math.min(1,10.5/od.far),.0034,Me.open),Vn.time.value=i,eh.fog.far=an(60,320,Me.open);let e=ze?.2:1,n=Me.yaw+Math.sin(i*.21)*.022*e,s=Me.pitch+Math.sin(i*.17)*.012*e,r=od.far*(vt.isTall&&Me.far>1?1+(Me.far-1)*.55:Me.far),a=ot.shake*.06*(ze?0:1);di.position.set(Me.x+Math.sin(n)*Math.cos(s)*r+Math.sin(i*71)*a,Me.y+Math.sin(s)*r+Math.sin(i*83)*a,Math.cos(n)*Math.cos(s)*r),di.lookAt(Me.x,Me.y,0),di.updateMatrixWorld(),Object.assign(_o.shared.top,{value:ot.othersTop*Ee+Ee/2}),_o.shared.fall.value=ot.fell,_o.shared.answer.value=ot.answer,_o.shared.room.value=Math.max(Me.open,Zn((Me.y-6)/30))}var vo=0;function Li(i,t,e=pn){let n=++vo,s={...Me};return vt.during(t,r=>{if(n===vo)for(let a of Object.keys(i))Me[a]=an(s[a],i[a],e(r))})}async function Di(i,t){await vt.during(.5,e=>R0.style.opacity=Zn(e)),vo++,B1(),i(),Object.assign(Me,t),await vt.wait(.12),vt.during(.8,e=>R0.style.opacity=1-Zn(e))}async function N0(i,t){if(ze)return Di(()=>{},{open:0,...i});let e=++vo,n={...Me},s=i.y>n.y;await vt.during(t,r=>{if(e!==vo)return;let a=pn(r);for(let o of Object.keys(i))Me[o]=an(n[o],i[o],a);Me.open=rn(Me.y/(Te*Ee))**8,s&&(Me.pitch=an(n.pitch,i.pitch,a)-.18*Math.sin(a*Math.PI)),ot.wind=Math.sin(r*Math.PI)}),ot.wind=0}var Nt=(i,t)=>vt.isTall?i:t,nh=(i,t={})=>({x:0,y:i*Ee,yaw:1.06,pitch:.3,far:3.1,open:1,...t}),Kl=new F,Je=(i,t,e)=>(Kl.set(i,t,e).project(di),{x:(Kl.x+1)*vt.W/2,y:(1-Kl.y)*vt.H/2}),U0=i=>Je(Math.cos(Me.yaw)*2.7,i,-Math.sin(Me.yaw)*2.7),sd=(i,t,e)=>()=>{let{position:n,scale:s}=Le.group;return Je(n.x+i*s.x,n.y+t*s.x,n.z+e*s.x)},F0=i=>()=>Je(Nt(ms.at.x,-1.62),i*Ee+Nt(-.98,-.56),2.3),yo=(i=0,t=0,e=0)=>()=>{let n=Kl.set(i,t,e).applyMatrix4(Ye.matrixWorld);return Je(n.x,n.y,n.z)},Xs=[];function Ue(i,t,e="right",n=""){let s=Object.assign(document.createElement("p"),{className:`tag ${n}`});s.append(document.createElement("span")),document.body.append(s);let r={box:s,at:i,side:e,lines:t,off:vt.H<480?16:24};return Xs.push(r),gs(r),pd(),requestAnimationFrame(()=>requestAnimationFrame(()=>r.isGone||s.classList.add("shown"))),r}function gs({box:i,lines:t}){let e=typeof t=="function"?t():Pe.of(t),[n,s]=Array.isArray(e)?e:[e];i.firstChild.replaceChildren(n,...s?[Object.assign(document.createElement("small"),{textContent:s})]:[])}function ih(i,t,e){i.lines=t,e!==void 0&&(i.box.className=`tag shown ${e}`),gs(i)}function on(...i){for(let t of i)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),Xs.splice(Xs.indexOf(t),1)),400))}var B1=()=>on(...Xs);function pd(){for(let{box:i,at:t,side:e,off:n}of Xs){let{x:s,y:r}=t(),[a,o]=[i.offsetWidth,i.offsetHeight],c=e==="right"?s+n:e==="left"?s-n-a:s-a/2,l=e==="up"?r-n*.7-o:e==="down"?r+n*.7:r-o/2;i.dataset.side=e,i.style.transform=`translate(${Math.round(rn(c,10,Math.max(10,vt.W-a-10)))}px, ${Math.round(Math.max(8,l))}px)`}if(!Ws.hidden){let[i,t]=[yo(-.75,.34,.78)(),yo(1.7,-.34,.78)()],e=Math.max(64,Math.abs(t.x-i.x)),n=Math.max(64,Math.abs(t.y-i.y)+20);Object.assign(Ws.style,{width:`${e}px`,height:`${n}px`,transform:`translate(${(i.x+t.x-e)/2}px, ${(i.y+t.y-n)/2}px)`})}}var Ws=Object.assign(document.createElement("button"),{type:"button",id:"payment",hidden:!0});document.body.append(Ws);function k1(){if(!Pe.of)return;Ws.setAttribute("aria-label",Pe.of("touch"));let i=Pe.language==="de"?".":",";Ye.set.mark.value=i==="."?16:17,Le.desk.draw.mark=i,Le.desk.draw(0),Xs.forEach(gs)}function qs(i,t,e=vt.time){let n=Pe.of(i),s=n.indexOf(Pe.of("cues")[t]);if(s<0)throw new Error(`${i} does not say ${t}`);return vt.wait(Math.max(0,e+.15+s/n.length*Vs[Pe.language][i]-vt.time))}async function Ql(i=.4,{loud:t=.6,tries:e=.4}={}){let n=ot.ownTop,s=n+1,r={shut:0,spin:1.6};ot.latest.set(s,r),await vt.during(i,a=>ot.ownTop=n+a),ot.ownTop=n+1,ot.shake=.3,mn.thud(t),await fd(r,e,t*.5),ot.glow.set(s,2.2),ot.latest.delete(s)}async function th(i=1){ot.othersTop++,ot.fell=0,await vt.wait(.62),mn.thud(i),ot.shake=Math.max(ot.shake,.3)}function rd(i,t,{heat:e=1,ghost:n=0,turn:s=Me.yaw}={}){ot.isFree=!0,Ye.position.set(i.x,i.y,i.z),Ye.scale.setScalar(t),Ye.rotation.set(0,s,0),Ye.set.slide.value=0,Ye.set.heat.value=e,Ye.set.ghost.value=n}var P0=(i,t,e)=>new F(i,t,e).multiplyScalar(Le.group.scale.x).add(Le.group.position),O0=i=>Le.group.position.set(0,i*Ee+(Ee-.09)/2,0);async function z1(){Nn="deal";let{you:i,buyer:t,car:e}=Le;O0(-1),Le.show("you","buyer","car"),e.group.position.set(-.7,0,-1.25),e.group.rotation.y=-.12,i.group.position.set(2.25,0,.7),i.group.rotation.y=-Math.PI/2+.35,t.group.position.set(.15,0,.95),t.group.rotation.y=Math.PI/2-.35,i.lookAt(t),t.lookAt(i),t.pose("reach",.7),Object.assign(Me,{x:Nt(.12,.35),y:Nt(.02,-.12),yaw:Nt(.2,.3),pitch:.2,far:Nt(.52,.52),open:0});let n=P0(.85,1.5,1.1),s=P0(1.72,1.35,1.05),r=.17;rd(n,r),Le.glow.intensity=1.6,ee.mood("open",{loud:.45,open:700,seconds:2}),fi.ready("paid","book","stepOne"),await Jp(vt,{to:()=>({...yo()(),size:70}),hold:.8,seconds:1.4});let a=[Ue(sd(2.25,1.75,.7),"you","up"),Ue(()=>{let g=t.head(new F);return Je(g.x,g.y+.16,g.z)},"buyer","up")];Li({far:Nt(.47,.47),yaw:Nt(.12,.2)},6);let o=Ni("paid",{rest:.7});await qs("paid","pays"),on(...a),ee.note("ice",74,{loud:.16,wet:.8}),ee.air({from:700,to:1500,seconds:.9,loud:.05,attack:.2}),i.pose("carry",.8),await vt.during(1.1,g=>rd({x:an(n.x,s.x,pn(g)),y:an(n.y,s.y,pn(g))+Math.sin(g*Math.PI)*.22,z:an(n.z,s.z,g)},r)),ee.note("wood",62,{loud:.3}),ee.note("glass",69,{loud:.12});let c=Ue(sd(Nt(1.1,1.2),1.1,1.05),"payment","down","fire");t.pose("stand"),await vt.wait(.9);let l=1,h=Ue(()=>({x:vt.W/2,y:vt.H*.16}),()=>Pe.of("later")(l),"none","dead");t.go(-.75,.35,1.5);let u=Vn.sun.value.clone(),d=new F(0,1,0);for(;l<=7;l++){gs(h),ee.note("wood",54+l,{loud:.16});let g=l-1;await vt.during(.24,M=>{ze||Vn.sun.value.copy(u).applyAxisAngle(d,(g+M)/7*Math.PI*2),Le.lights[1].position.copy(Vn.sun.value).multiplyScalar(10)})}l=7,Vn.sun.value.copy(u),t.lookAt(i),t.pose("lift",.55),ee.mood("tense",{loud:.45,open:420,seconds:.8}),ih(c,"never","dead"),ee.air({from:900,to:240,seconds:1,loud:.1}),i.lookAt(Ye),await vt.during(.9,g=>rd(s,r,{heat:1-Zn(g),ghost:.62*Zn(g)})),Le.glow.intensity=0,i.lookAt(t),await vt.wait(.3),on(h);let f=Ue(sd(-1.6,1.5,-1.2),"theirs","up","dead");e.lamp.emissiveIntensity=3,ee.note("horn",62,{loud:.1,long:.18}),ee.note("horn",62,{loud:.1,long:.18,late:.3}),t.pose("wave"),await o,await vt.wait(.9),on(c,f)}async function H1(){Nn="book";let{buyer:i,clerk:t,desk:e,car:n}=Le;await Di(()=>{n.lamp.emissiveIntensity=0,Ye.visible=!1,Le.show("buyer","clerk","desk"),e.group.position.set(.1,0,.3),e.group.rotation.y=.1,t.group.position.set(1.15,0,.05),t.group.rotation.y=-Math.PI/2+.25,t.pose("write"),i.group.position.set(-1,0,.2),i.group.rotation.y=Math.PI/2-.2,i.pose("stand"),i.lookAt(t),Le.desk.draw(0)},{x:.05,y:Nt(-.02,-.08),yaw:.02,pitch:.3,far:Nt(.34,.36),open:0}),ee.mood("night",{loud:.4,open:520,seconds:1.5});let s=Ue(()=>{let o=t.head(new F);return Je(o.x+.02,o.y+.17,o.z)},"pen","up"),r=Ni("book",{rest:.6});Li({far:Nt(.31,.33)},4),await qs("book","talk"),i.pose("reach",.8),ee.air({from:2400,to:3600,seconds:.6,loud:.07}),vt.during(.7,o=>Le.desk.draw(ot.crossed=o)),t.lookAt(i),await vt.wait(Vs[Pe.language].book*.1),on(s),ee.mood("lift",{loud:.6,open:1200,seconds:1.6}),ee.thump({note:38,loud:.6,seconds:2}),ot.wind=.7,vt.during(2.6,o=>ot.wind=.7*(1-o)),await Li(nh(-1,{yaw:.75,y:-1.2}),ze?1.6:3.2);let a=Ue(()=>U0(-4.2),"copy","right");await r,await vt.wait(1.7),on(a)}async function V1(){Nn="pages",fi.ready("stepOne","stepTwo"),await Di(()=>{Le.show(),Ye.visible=!0,Ye.set.heat.value=1,Ye.set.ghost.value=0,Object.assign(ot,{isFree:!1,pull:1.75,hover:1.05,isBlank:!0,heat:.25})},{x:Nt(.3,.75),y:1.35,yaw:.56,pitch:.13,far:Nt(1.1,1.24),open:0}),fi.steps(["s1","s2","s3"],1),ee.mood("open",{loud:.5,open:760,seconds:1.5}),hd.forEach((s,r)=>{let a=Kn(r+3)*Math.PI*2,o=new F(Math.sin(a)*9+1,2+Kn(r+40)*6,Math.abs(Math.cos(a))*6+2),c=.17+Kn(r+9)*.17;(async()=>(await vt.wait(r*.115),s.visible=!0,await vt.during(1.5,l=>{let h=pn(l);s.position.set(an(o.x,(Kn(r)-.5)*2,h),an(o.y,ot.hover,h)+Math.sin(l*Math.PI)*.8,an(o.z,.6,h)),s.rotation.set((1-h)*2*Kn(r+5),Me.yaw+(1-h)*3*(Kn(r+6)-.5),0),s.scale.setScalar(c*Zn(l*5))}),s.visible=!1,ot.heat=Math.min(.75,ot.heat+.02),ee.note("wood",[62,66,69,74,78,81][r%6],{loud:.12,wet:.7,pan:Math.sin(a)*.5})))()});let i=Ue(()=>({x:vt.W*Nt(.72,.2),y:vt.H*Nt(.2,.17)}),"others","none","fire"),t=Ue(()=>Je(Nt(-1,-2),ot.hover-Nt(.6,0),2),"page",Nt("down","left")),e=Ni("stepOne",{rest:.5});await qs("stepOne","called"),ih(t,"block"),on(i);let n=Ue(yo(Nt(.4,.6),Nt(.34,-.34),.78),"yours",Nt("up","down"),"fire");mn.slide(1.4),await vt.during(1.9,s=>ot.pull=1.75*(1-pn(s))),ee.note("wood",57,{loud:.4}),await e,on(t,n)}async function G1(){Nn="seals",fi.steps(["s1","s2","s3"],2),fi.ready("stepTwo","stepThree"),Li({x:Nt(.2,-.35),y:1,far:Nt(1.05,1.24)},1.4),await vt.during(.4,r=>ot.hover=1.05*(1-r*r)),Object.assign(ot,{hover:0,ownTop:0,isBlank:!1,heat:.25,shake:.4}),ot.lock.isThere=!0,mn.thud(.7),vt.during(1,r=>ot.spin=1-r);let i=vt.time,t=Ni("stepTwo",{rest:.2}),e=Ue(F0(0),"seal",Nt("down","left"));await fd(ot.lock,1),ot.heat=1,ot.glow.set(0,2.4);for(let r=0;r<3;r++)await Ql(.36,{tries:.2});await qs("stepTwo","change",i),on(e),Li({x:Nt(.95,1.25),y:.1,far:Nt(1.06,1)},1.3),(async()=>{for(;ot.ownTop<40;)await vt.during(.05,()=>ot.ownTop+=.5);ot.ownTop=ot.othersTop=Te})(),mn.slide(.9),await vt.during(1,r=>ot.pull=.66*pn(r));let n=Ue(yo(.45,-.34,.78),"old","down","fire"),s=!1;Ws.hidden=!1,pd(),Ws.onclick=()=>(vt.touched(),s=!0),vt.asks=!0,await vt.until(()=>s,.4+Vs[Pe.language].stepTwo*.35+6),vt.asks=!1,Ws.hidden=!0,await W1(n),await t}async function W1(i){Nn="change",jl??=Vl(0),ee.mood("tense",{loud:.5,open:380,seconds:.4}),ee.note("wood",50,{loud:.5}),await vt.during(ze?.2:.45,n=>ot.digit=n),ot.digit=1,ih(i,"changed","fire"),mn.crack(0),ot.shake=.5,vt.during(.9,n=>(ot.spin=1-n,ot.heat=1-Zn(n*1.4))),vt.during(.32,n=>ot.lock.shut=1-Bu(n,3));let t=Ue(Nt(()=>Je(ms.at.x,.62,2.3),F0(0)),"broken",Nt("up","left"),"dead");await vt.wait(2.1),ot.broken=0,vt.during(5,(n,s)=>ot.broken=.6+s**1.7*9).then(()=>ot.broken=Te+99),vt.during(2.6,n=>{Math.random()<.6&&Gr.throw([(Math.random()-.5)*4,Math.min(ot.broken*Ee,24),2.1],[(Math.random()-.5)*2,Math.random(),Math.random()*2],0,1.8)}),await vt.wait(.7),on(t,i),await Li({x:.4,y:17,pitch:ze?-.2:-.45,far:Nt(1.35,1.5)},2);let e=Ue(()=>Je(Nt(-.9,-2.1),17.6,2),"after",Nt("down","left"),"dead");await vt.wait(2),on(e)}async function X1(){Nn="work",fi.steps(["s1","s2","s3"],3),fi.ready("stepThree","race"),ud.postMessage({header:Hl(0)}),cd(!0),ot.isTrying=!0,ee.mood("dark",{loud:.45,open:480,seconds:1.2}),vt.during(1.2,h=>(ot.forging=Zn(h),ot.heat=.35*Zn(h))),await Li({x:Nt(-1.5,-1.15),y:Nt(-.2,-.3),yaw:.34,pitch:.1,far:Nt(.72,.8)},1.6);let i=0,t=Ue(()=>Je(Nt(ms.at.x,-.25),Nt(.78,.48),2.3),()=>Zi.found?Pe.of("fits"):Pe.of("tries")(ld(i=Math.max(i,Zi.tries))),Nt("up","right"),"fire");vt.until(()=>(t.isGone||gs(t),t.isGone)),await vt.wait(.6);let e=vt.time,n=Ni("stepThree",{rest:.7});await qs("stepThree","machines",e-.45);let s={shut:0,spin:3};await Di(()=>{cd(!1),ot.latest.set(Te,s),Object.assign(ot,{isTrying:!1,forging:0,broken:-1,fell:9})},{x:Nt(-.3,0),y:Te*Ee+Nt(-.2,0),yaw:.5,pitch:.2,far:Nt(.72,.86),open:.3}),on(t),ee.mood("warm",{loud:.5,open:800,seconds:.8});let r=1,a=Ue(()=>Je(ms.at.x,Te*Ee+.95,2.3),()=>Pe.of("minute")(r),"up"),o=Pe.of("stepThree"),c=Math.max(1.4,e+o.indexOf(Pe.of("cues").again)/o.length*Vs[Pe.language].stepThree-vt.time-1);vt.during(c,h=>(r=1+Math.floor(h*8.99),gs(a))),await fd(s,c),r=10,ih(a,a.lines,"fire"),ot.latest.delete(Te),ot.glow.set(Te,2.4),mn.thud(.5),await qs("stepThree","again",e-.1),await Di(()=>Object.assign(ot,{broken:Te+99,heat:0}),{x:Nt(0,.3),y:5,yaw:.5,pitch:.05,far:Nt(1.05,1.1),open:0}),ee.mood("tense",{loud:.5,open:420,seconds:.6});let l=Ue(()=>({x:vt.W*.5,y:Math.max(88,vt.H*Nt(.24,.17))}),()=>Pe.of("above")(ld(zl-Hn)),"none","dead");await N0(nh(Te),4.2),await n,on(l)}async function q1(){Nn="race",fi.noSteps(),fi.ready("race","deeper","honest"),ee.mood("lift",{loud:.55,open:900,seconds:1.5}),Li({yaw:1.35},3,r=>r);let i=vt.time,t=Ni("race",{rest:.6});th(),await vt.wait(.5);let e=Ue(Nt(()=>Je(0,(Te+.6)*Ee,0),()=>U0((Te-1)*Ee)),"cheat",Nt("up","right"),"dead");await qs("race","faster",i);let n=Ue(()=>({x:vt.W*Nt(.5,.72),y:vt.H*Nt(.13,.12)}),()=>Pe.of("ahead")(ot.othersTop-Te),"none","fire");Li({x:0,y:Te*Ee+Nt(1.6,2.2),yaw:.72,pitch:-.2,far:Nt(1.5,1.5),open:.62},ze?.8:2);for(let r=0;r<8;r++)th(.5+r*.06),gs(n),await vt.wait(.55);await t,on(n,e),await Di(()=>{},{x:Nt(0,-.1),y:(Te-1.1)*Ee,yaw:.5,pitch:.12,far:Nt(1.05,1.18),open:.25});let s=Ue(()=>Je(Nt(-.9,-2.1),(Te-Nt(-.7,.4))*Ee,2.2),"refused",Nt("up","left"),"dead");await vt.wait(1.7),ee.mood("hope",{loud:.6,open:1100,seconds:1.2}),ot.answer=1,on(s),await vt.during(2,r=>ot.whole=Te+2.5-9*r),ee.thump({note:38,loud:.6}),await vt.wait(.7)}async function Y1(){Nn="deeper",await Di(()=>Object.assign(ot,{broken:-1,whole:1/0,digit:0,pull:0,heat:1,ownTop:0,othersTop:0,forging:0,safer:1,isBlank:!1,lock:{shut:1,spin:0,isThere:!0}}),{x:Nt(.2,0),y:Nt(3.6,3.3),yaw:.62,pitch:.1,far:Nt(1.5,1.62),open:0}),ee.mood("warm",{loud:.55,open:900,seconds:1.4});let i=Ue(()=>Je(2,Nt(-.4,0),Nt(0,-.9)),"yours",Nt("down","right"),"fire"),t=Ni("deeper",{rest:1.2});await vt.wait(.4),await Ql(.4,{tries:.18});let e=Ue(()=>Je(-2,ot.ownTop*Ee/2+.6,2),()=>Pe.of("depth")(Math.max(1,Math.floor(ot.ownTop+.01))),Nt("up","left"));vt.isTall&&(e.at=()=>Je(-.6,ot.ownTop*Ee+.7,2));for(let n=0;n<4;n++)await vt.wait(.15),await Ql(.4,{loud:.5,tries:.18}),gs(e);await t,on(i,e)}async function Z1(){Nn="honest";let{you:i}=Le;await Di(()=>{ot.ownTop=ot.othersTop=1,ot.safer=0,O0(1),Le.group.scale.setScalar(.95),Le.show("you"),i.group.position.set(1.62,0,.75),i.group.rotation.y=Math.PI/2-.5,i.pose("bow",.75),i.lookAt(Ye)},{x:Nt(.9,1.1),y:Nt(2.2,2),yaw:.72,pitch:.12,far:Nt(1.08,1.16),open:0}),ee.mood("alone",{loud:.45,open:460,seconds:1.4});let t=Ue(()=>Je(2,Nt(-.4,0),Nt(0,-.9)),"mistake",Nt("down","right"),"fire"),e=Ue(()=>{let s=i.head(new F);return Je(s.x,s.y+.25,s.z)},"you","up"),n=Ni("honest",{rest:.7});for(let s=0;s<2;s++)await vt.wait(s?.9:1.2),mn.slide(.5),await vt.during(1.1,r=>(ot.jolt=Math.sin(r*Math.PI),ot.pull=.045*Math.sin(r*Math.PI))),mn.snap(.4),ot.pull=ot.jolt=0;i.pose("stand"),await n,on(t,e)}async function $1(){Nn="take",fi.ready("take","next"),await Di(()=>{Le.show(),Object.assign(ot,{ownTop:Te,othersTop:Te,fell:9,heat:1})},nh(Te+1,{yaw:1.4,far:3.3})),ee.mood("home",{loud:.7,open:1e3,seconds:2}),Li({yaw:1.3},1.6,e=>e),await vt.wait(.7),th(.6),await vt.wait(.7);let i=Ni("take",{rest:1.8});await N0({x:Nt(.6,.75),y:.05,yaw:.56,pitch:.13,far:Nt(1.05,1.02)},Vs[Pe.language].take*.72),ot.shake=.5,ot.glow.set(0,2.6);for(let e=0;e<40;e++)Gr.throw([2.1,(Math.random()-.5)*.8,(Math.random()-.5)*1.6],[2+Math.random()*4,Math.random()*3.4,(Math.random()-.5)*5],1,1.1);mn.thud(.8),mn.theme();let t=Ue(()=>Je(2,Nt(-.4,0),Nt(0,-.9)),"yours",Nt("down","right"),"fire");await i,await vt.wait(1.8),on(t)}async function J1(){Nn="next";let i=hd[0];await Di(()=>{Ye.visible=!1,Object.assign(ot,{ownTop:Te,othersTop:Te,fell:9})},nh(Te+1,{y:(Te+1.4)*Ee,far:Nt(1.5,1.3),pitch:.24,yaw:.6})),ee.mood("open",{loud:.4,open:800,seconds:2});let t=Ni("next",{rest:2});await vt.wait(.3),th(.5),await Ql(.62,{tries:.2}),i.visible=!0,ot.glow.set(Te+1,2.4);let e=()=>({x:0,y:(Te+1)*Ee+1.5,z:0});vt.until(()=>(i.rotation.y=Me.yaw+(ze?0:Math.sin(vt.time*.8)*.5),Nn==="over")),await vt.during(1,s=>(i.position.set(0,an((Te+1)*Ee,e().y,Gp(s)),0),i.scale.setScalar(.42*Zn(s*2)))),ee.note("glass",74,{loud:.14,wet:.9});let n=Ue(()=>Je(.7,e().y,0),"fresh","right","fire");await t,on(n),vt.during(1.2,s=>i.scale.setScalar(.42*(1-Zn(s)))),await Pe.end({from:()=>({...Je(e().x,e().y,e().z),size:70})}),Nn="over"}vt.start(Jl);globalThis.film=Object.assign(vt,{S:ot,eye:Me,forge:Zi,words:Pe,yard:Le,isValid:Wl,PIZZA:Hn,isReal:()=>Gl(1e4)===ds.get(Hn)&&Wl(ds.get(Hn))&&!Wl(Gl(0))&&Vl(0).size>60&&Vl(0).get(Hn)===Gl(0),async to(i,t=240){vt.isBlind=!0;let e=!1;for(let n=0;n<t&&!(e=!!i());n+=.05)await vt.run(.05,.05);return vt.isBlind=!1,e}});Object.defineProperties(vt,{act:{get:()=>Nn},line:{get:()=>document.getElementById("together-line").textContent},tags:{get:()=>Xs.filter(i=>!i.isGone).map(i=>i.box.textContent)}});await z1();await H1();await V1();await G1();await X1();await q1();await Y1();await Z1();await $1();await J1();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
