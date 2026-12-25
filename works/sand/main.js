await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var qd=0,Nh=1,Xd=2;var Ao=1,Yd=2,kr=3,kn=0,rn=1,Pt=2,Zs=0,Hr=1,Ri=2,Uh=3,Fh=4,_s=5;var $s=100,Zd=101,$d=102,Jd=103,El=104,Kd=200,Ci=201,jd=202,Qd=203,Oh=204,ys=205,ef=206,tf=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,Va=0,Wa=1,qa=2,Rr=3,Xa=4,Ya=5,Za=6,$a=7,Bh=0,hf=1,uf=2,Ii=0,zh=1,kh=2,Hh=3,Gh=4,Vh=5,Wh=6,qh=7;var Xh=300,$i=301,Ms=302,Ro=303,Co=304,hs=1e3,yi=1001,Ja=1002,vt=1003,Al=1004;var Yh=1005;var $t=1006,df=1007;var Ji=1008;var Hn=1009,Zh=1010,$h=1011,Gr=1012,Rl=1013,Gn=1014,_n=1015,on=1016,Cl=1017,Il=1018,Js=1020,Jh=35902,Kh=35899,jh=1021,Qh=1022,ui=1023,Si=1026,Pi=1027,Ss=1028,Pl=1029,bs=1030,Ll=1031;var Dl=1033,Io=33776,Po=33777,Lo=33778,Do=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Hl=37488,Gl=37489,No=37490,Vl=37491,Wl=37808,ql=37809,Xl=37810,Yl=37811,Zl=37812,$l=37813,Jl=37814,Kl=37815,jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,Uo=36285,cc=36286;var fo=2300,Ka=2301,ka=2302,Eh=2303,Ah=2400,Rh=2401,Ch=2402;var ff=3200;var eu=0,pf=1,Ki="",Bn="srgb",Hs="srgb-linear",po="linear",St="srgb";var Ha=7680;var mf=519,gf=512,xf=513,vf=514,tu=515,_f=516,yf=517,nu=518,iu=519,Mf=35044;var su="300 es",Zn=2e3,mo=2001;function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gm.Float16Array=Float16Array);function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Cr("canvas");return i.style.display="block",i}var ud={},Ir=null;function ru(...i){let e="THREE."+i.shift();Ir?Ir("log",e,...i):console.log(e,...i)}function bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=bf(i);let e="THREE."+i.shift();if(Ir)Ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=bf(i);let e="THREE."+i.shift();if(Ir)Ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in ud||(ud[e]=!0,ke(...i))}function wf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tf={[Va]:Va,[qa]:Za,[Xa]:Xa,[Rr]:Ya,[Wa]:Wa,[Za]:qa,[$a]:$a,[Ya]:Rr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,ja=180/Math.PI;function Fo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function vm(i,e){return(i%e+e)%e}function th(i,e,t){return(1-t)*i+t*e}function hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _m(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ym(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,a=Math.sin(a*_)/y,l=l*p+u*a,c=c*p+f*a,h=h*p+m*a,d=d*p+v*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+m*a,d=d*p+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new C,dd=new wi,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],M=s[7],E=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+l*E,r[3]=o*g+a*y+l*S,r[6]=o*p+a*M+l*x,r[1]=c*v+h*_+d*E,r[4]=c*g+h*y+d*S,r[7]=c*p+h*M+d*x,r[2]=u*v+f*_+m*E,r[5]=u*g+f*y+m*S,r[8]=u*p+f*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new Ge,fd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:e,whitePoint:n,transfer:po,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var at=Mm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Cr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var bm=0,rh=new C,Rn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=$t,o=Ji,a=ui,l=Hn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Fo(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Xh;Rn.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(f+1)/2,E=(p+1)/2,S=(h+u)/4,x=(d+v)/4,T=(m+g)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,m,v,g)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Tm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),os.crossVectors(n,Fn),os.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),os.crossVectors(n,Fn)),os.normalize(),da.crossVectors(Fn,os),s[0]=os.x,s[4]=da.x,s[8]=Fn.x,s[1]=os.y,s[5]=da.y,s[9]=Fn.y,s[2]=os.z,s[6]=da.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],M=n[11],E=n[15],S=s[0],x=s[4],T=s[8],P=s[12],R=s[1],N=s[5],F=s[9],D=s[13],O=s[2],H=s[6],X=s[10],V=s[14],K=s[3],W=s[7],j=s[11],ye=s[15];return r[0]=o*S+a*R+l*O+c*K,r[4]=o*x+a*N+l*H+c*W,r[8]=o*T+a*F+l*X+c*j,r[12]=o*P+a*D+l*V+c*ye,r[1]=h*S+d*R+u*O+f*K,r[5]=h*x+d*N+u*H+f*W,r[9]=h*T+d*F+u*X+f*j,r[13]=h*P+d*D+u*V+f*ye,r[2]=m*S+v*R+g*O+p*K,r[6]=m*x+v*N+g*H+p*W,r[10]=m*T+v*F+g*X+p*j,r[14]=m*P+v*D+g*V+p*ye,r[3]=_*S+y*R+M*O+E*K,r[7]=_*x+y*N+M*H+E*W,r[11]=_*T+y*F+M*X+E*j,r[15]=_*P+y*D+M*V+E*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15],_=l*f-c*u,y=a*f-c*d,M=a*u-l*d,E=o*f-c*h,S=o*u-l*h,x=o*d-a*h;return t*(v*_-g*y+p*M)-n*(m*_-g*E+p*S)+s*(m*y-v*E+p*x)-r*(m*M-v*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=t*a-n*o,y=t*l-s*o,M=t*c-r*o,E=n*l-s*a,S=n*c-r*a,x=s*c-r*l,T=h*v-d*m,P=h*g-u*m,R=h*p-f*m,N=d*g-u*v,F=d*p-f*v,D=u*p-f*g,O=_*D-y*F+M*N+E*R-S*P+x*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*D-l*F+c*N)*H,e[1]=(s*F-n*D-r*N)*H,e[2]=(v*x-g*S+p*E)*H,e[3]=(u*S-d*x-f*E)*H,e[4]=(l*R-o*D-c*P)*H,e[5]=(t*D-s*R+r*P)*H,e[6]=(g*M-m*x-p*y)*H,e[7]=(h*x-u*M+f*y)*H,e[8]=(o*F-a*R+c*T)*H,e[9]=(n*R-t*F-r*T)*H,e[10]=(m*S-v*M+p*_)*H,e[11]=(d*M-h*S-f*_)*H,e[12]=(a*P-o*N-l*T)*H,e[13]=(t*N-n*P+s*T)*H,e[14]=(v*y-m*E-g*_)*H,e[15]=(h*E-d*y+u*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,v=o*h,g=o*d,p=a*d,_=l*c,y=l*h,M=l*d,E=n.x,S=n.y,x=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+M)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(u+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,h=1/a,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Zn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mo)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Zn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===mo)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new C,si=new xt,wm=new C(0,0,0),Tm=new C(1,1,1),os=new C,da=new C,Fn=new C,md=new xt,gd=new wi,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,xd=new C,pr=new wi,ki=new xt,fa=new C,so=new C,Am=new C,Rm=new wi,vd=new C(1,0,0),_d=new C(0,1,0),yd=new C(0,0,1),Md={type:"added"},Cm={type:"removed"},mr={type:"childadded",child:null},oh={type:"childremoved",child:null},ah=!0,lh=!0,ci=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Ti,n=new wi,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ge}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(so,fa,this.up):ki.lookAt(fa,so,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ki),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),mr.child=e,this.dispatchEvent(mr),mr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=e}};ci.DEFAULT_UP=new C(0,1,0);var An=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=vm(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ch(o,r,e+1/3),this.g=ch(o,r,e),this.b=ch(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return at.workingToColorSpace(Tn.copy(this),e),Math.round(et(Tn.r*255,0,255))*65536+Math.round(et(Tn.g*255,0,255))*256+Math.round(et(Tn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Bn){at.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Fs),ri.s===0&&(ri.h=Fs.h),Fs.s===0&&(Fs.h=ri.h);let n=th(ri.h,Fs.h,t),s=th(ri.s,Fs.s,t),r=th(ri.l,Fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new tt;tt.NAMES=Ef;var Gs=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new C,Hi=new C,hh=new C,Gi=new C,gr=new C,xr=new C,Sd=new C,uh=new C,dh=new C,fh=new C,ph=new _t,mh=new _t,gh=new _t,xo=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Hi.subVectors(n,t),hh.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Hi),l=oi.dot(hh),c=Hi.dot(Hi),h=Hi.dot(hh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Hi.subVectors(e,t),oi.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),oi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),uh.subVectors(e,n);let l=gr.dot(uh),c=xr.dot(uh);if(l<=0&&c<=0)return t.copy(n);dh.subVectors(e,s);let h=gr.dot(dh),d=xr.dot(dh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(gr,o);fh.subVectors(e,r);let f=gr.dot(fh),m=xr.dot(fh);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(xr,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Sd.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Sd,a);let p=1/(g+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),ma.subVectors(this.max,ro),vr.subVectors(e.a,ro),_r.subVectors(e.b,ro),yr.subVectors(e.c,ro),!xh(Pm,vr,_r,yr,ma)))return!1;as.subVectors(_r,vr),ls.subVectors(yr,_r),Os.subVectors(vr,yr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Os.z,Os.y,as.z,0,-as.x,ls.z,0,-ls.x,Os.z,0,-Os.x,-as.y,as.x,0,-ls.y,ls.x,0,-Os.y,Os.x,0];return xh(t,vr,_r,yr,ma)?(ga.crossVectors(as,ls),t=[ga.x,ga.y,ga.z],xh(t,vr,_r,yr,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new C,new C,new C,new C,new C,new C,new C,new C],ai=new C,pa=new Ei,vr=new C,_r=new C,yr=new C,as=new C,ls=new C,Os=new C,ro=new C,ma=new C,ga=new C,Bs=new C,Pm=[1,0,0,0,1,0,0,0,1];function xh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new C,xa=new ae,Lm=0,Ft=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_m(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ym(e,this.array)}};var Nr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=new Ei,oo=new C,vh=new C,Xi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(vh)),this.expandByPoint(oo.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nm=0,Yn=new xt,_h=new ci,Mr=new C,On=new Ei,ao=new Ei,vi=new C,va=new C,_a=new C,Tt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,On.min),_a.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(va.addVectors(On.min,ao.min),_a.addVectors(On.max,ao.max),On.expandByPoint(va),On.expandByPoint(_a)):(On.expandByPoint(ao.min),On.expandByPoint(ao.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(e,c),vi.add(Mr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let h=new C,d=new C,u=new C,f=new ae,m=new ae,v=new ae,g=new C,p=new C;function _(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(F),a[P].add(g),a[R].add(g),a[N].add(g),l[P].add(p),l[R].add(p),l[N].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){let N=y[P],F=N.start,D=N.count;for(let O=F,H=Math.min(e.count,F+D);O<H;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new C,E=new C,S=new C,x=new C;function T(P){S.fromBufferAttribute(s,P),x.copy(S);let R=a[P];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,R);let F=E.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Ft(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yh=new C,Um=new C,Fm=new Ge,li=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yh.subVectors(n,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Om=0,us=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Fo(),this.name="",this.type="Material",this.blending=Hr,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=ys,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new C,Mh=new C,ya=new C,Ma=new C,Fr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mh.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mh).addScaledVector(ya,u),f}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,v=t.y-o.y,g=t.z-o.z,p=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,T,P,R,N,F,D,O,H,X,V,K;if(M>=E&&M>=S?(P=l,F=d,H=m,K=p,l>=0?(x=c,T=h,R=u,N=f,D=v,O=g,X=_,V=y):(x=h,T=c,R=f,N=u,D=g,O=v,X=y,V=_)):E>=S?(P=c,F=u,H=v,K=_,c>=0?(x=h,T=l,R=f,N=d,D=g,O=m,X=y,V=p):(x=l,T=h,R=d,N=f,D=m,O=g,X=p,V=y)):(P=h,F=f,H=g,K=y,h>=0?(x=l,T=c,R=d,N=u,D=m,O=v,X=p,V=_):(x=c,T=l,R=u,N=d,D=v,O=m,X=_,V=p)),P===0)return null;let W=x/P,j=T/P,ye=1/P,Se=R-W*F,it=N-j*F,$=D-W*H,xe=O-j*H,we=X-W*K,Le=V-j*K,ve=we*xe-Le*$,Xe=Se*Le-it*we,tn=$*it-xe*Se;if(s){if(ve<0||Xe<0||tn<0)return null}else if((ve<0||Xe<0||tn<0)&&(ve>0||Xe>0||tn>0))return null;let Oe=ve+Xe+tn;if(Oe===0)return null;let wt=ye*(ve*F+Xe*H+tn*K);return(Oe>0?wt<0:wt>0)?null:this.at(wt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bd=new xt,zs=new Fr,Sa=new Xi,wd=new C,ba=new C,wa=new C,Ta=new C,Td=new C,Ed=new C,Ad=new C,Ea=new ae,Aa=new ae,Ra=new ae,Sh=new _t,Ca=new _t,Rd=new C,Ia=new C,pt=class extends ci{constructor(e=new Tt,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ca.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Sh.fromBufferAttribute(o[c],t),a?Ca.addScaledVector(Sh,d):Ca.addScaledVector(Sh.sub(n),d))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Sa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Sa,wd)===null||zs.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(bd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=y;M<E;M+=3){let S=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);s=Pa(this,p,e,n,c,h,d,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Pa(this,o,e,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=y;M<E;M+=3){let S=M,x=M+1,T=M+2;s=Pa(this,p,e,n,c,h,d,S,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,M=g+2;s=Pa(this,o,e,n,c,h,d,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bm(i,e,t,n,s,r,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===kn,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ba),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Ta);let h=Bm(i,e,t,n,ba,wa,Ta,Rd);if(h){let d=new C;xo.getBarycoord(Rd,ba,wa,Ta,d),s&&(i.getVertexAttribute("uv",a,Ea),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,Ra),h.uv=new ae().addScaledVector(Ea,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),r&&(i.getVertexAttribute("uv1",a,Ea),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,Ra),h.uv1=new ae().addScaledVector(Ea,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),o&&(i.getVertexAttribute("normal",a,Td),i.getVertexAttribute("normal",l,Ed),i.getVertexAttribute("normal",c,Ad),h.normal=new C().addScaledVector(Td,d.x).addScaledVector(Ed,d.y).addScaledVector(Ad,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};xo.getNormal(ba,wa,Ta,u.normal),h.face=u,h.barycoord=d}return h}var Vs=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vt,h=vt,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new xt,Cd=new xt,La=[],Id=new Ei,zm=new xt,lo=new pt,co=new Xi,vo=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Id.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),co.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Cd.multiplyMatrices(n,Sr),lo.matrixWorld=Cd,lo.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Ss,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Xi,km=new ae(.5,.5),Da=new C,Ws=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,p-m,E-_).normalize(),s[1].setComponents(c+o,f+h,p+m,E+_).normalize(),s[2].setComponents(c+a,f+d,p+v,E+y).normalize(),s[3].setComponents(c-a,f-d,p-v,E-y).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,p-g,E-M).normalize();else if(s[4].setComponents(c-l,f-u,p-g,E-M).normalize(),t===Zn)s[5].setComponents(c+l,f+u,p+g,E+M).normalize();else if(t===mo)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=km.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new xt,nl=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var il=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ld=new xt,Ih=new Fr,Na=new Xi,Ua=new C,qs=class extends ci{constructor(e=new Tt,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Ld.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(Ld);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,v=f;m<v;m++){let g=c.getX(m);Ua.fromBufferAttribute(d,g),Dd(Ua,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Ua.fromBufferAttribute(d,m),Dd(Ua,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dd(i,e,t,n,s,r,o){let a=Ih.distanceSqToPoint(i);if(a<t){let l=new C;Ih.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _o=class extends Rn{constructor(e=[],t=$i,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends Rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends Rn{constructor(e,t,n=Gn,s,r,o,a=vt,l=vt,c,h=Si,d=1){if(h!==Si&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mo=class extends hi{constructor(e,t=Gn,n=$i,s,r,o=vt,a=vt,l,c=Si){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},So=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function m(v,g,p,_,y,M,E,S,x,T,P){let R=M/x,N=E/T,F=M/2,D=E/2,O=S/2,H=x+1,X=T+1,V=0,K=0,W=new C;for(let j=0;j<X;j++){let ye=j*N-D;for(let Se=0;Se<H;Se++){let it=Se*R-F;W[v]=it*_,W[g]=ye*y,W[p]=O,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(Se/x),d.push(1-j/T),V+=1}}for(let j=0;j<T;j++)for(let ye=0;ye<x;ye++){let Se=u+ye+H*j,it=u+ye+H*(j+1),$=u+(ye+1)+H*(j+1),xe=u+(ye+1)+H*j;l.push(Se,it,xe),l.push(it,$,xe),K+=6}a.addGroup(f,K,P),f+=K,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ai=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function _(){let M=new C,E=new C,S=0,x=(t-e)/n;for(let T=0;T<=r;T++){let P=[],R=T/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,O=D*l+a,H=Math.sin(O),X=Math.cos(O);E.x=N*H,E.y=-R*n+g,E.z=N*X,d.push(E.x,E.y,E.z),M.set(H,x,X).normalize(),u.push(M.x,M.y,M.z),f.push(D,1-R),P.push(m++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let R=v[P][T],N=v[P+1][T],F=v[P+1][T+1],D=v[P][T+1];(e>0||P!==0)&&(h.push(R,N,D),S+=3),(t>0||P!==r-1)&&(h.push(N,F,D),S+=3)}c.addGroup(p,S,0),p+=S}function y(M){let E=m,S=new ae,x=new C,T=0,P=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let N=m;for(let F=0;F<=s;F++){let O=F/s*l+a,H=Math.cos(O),X=Math.sin(O);x.x=P*X,x.y=g*R,x.z=P*H,d.push(x.x,x.y,x.z),u.push(0,R,0),S.x=H*.5+.5,S.y=X*.5*R+.5,f.push(S.x,S.y),m++}for(let F=0;F<s;F++){let D=E+F,O=N+F;M===!0?h.push(O,O+1,D):h.push(O+1,O,D),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new xt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bo=class extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends bo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nd=new C,Ud=new C,bh=new au,wh=new au,Th=new au,rl=class extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),bh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),wh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Th.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),wh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Th.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(bh.calc(l),wh.calc(l),Th.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hm(i,e){let t=1-i;return t*t*e}function Gm(i,e){return 2*(1-i)*i*e}function Vm(i,e){return i*i*e}function ho(i,e,t,n){return Hm(i,e)+Gm(i,t)+Vm(i,n)}function Wm(i,e){let t=1-i;return t*t*t*e}function qm(i,e){let t=1-i;return 3*t*t*i*e}function Xm(i,e){return 3*(1-i)*i*i*e}function Ym(i,e){return i*i*i*e}function uo(i,e,t,n,s){return Wm(i,e)+qm(i,t)+Xm(i,n)+Ym(i,s)}var ol=class extends Kn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Kn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y),uo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Kn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Kn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Kn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends Kn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y),ho(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Fd(a,l.x,c.x,h.x,d.x),Fd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Zm=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:ol,CubicBezierCurve3:al,EllipseCurve:bo,LineCurve:ll,LineCurve3:cl,QuadraticBezierCurve:hl,QuadraticBezierCurve3:fs,SplineCurve:ul});var ps=class i extends Tt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new C,u=new ae,f=new C,m=new C,v=new C,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){let y=n+_*h*s,M=Math.sin(y),E=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*M,d.y=e[S].y,d.z=e[S].x*E,o.push(d.x,d.y,d.z),u.x=_/t,u.y=S/(e.length-1),a.push(u.x,u.y);let x=l[3*S+0]*M,T=l[3*S+1],P=l[3*S+0]*E;c.push(x,T,P)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,E=M,S=M+e.length,x=M+e.length+1,T=M+1;r.push(E,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var pn=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let y=0;y<c;y++){let M=y*d-r;m.push(M,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,M=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;f.push(y,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yi=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new C,u=new C,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,M=o+y*a,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let P=T/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=E,d.z=S*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],M=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(y,M,S),(p!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ms=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new C,f=new C,m=new C;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let p=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,y=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(p,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Or=class i extends Tt{constructor(e=new fs(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new ae,h=new C,d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){h=e.getPointAt(y/t,h);let M=o.normals[y],E=o.binormals[y];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,T=Math.sin(x),P=-Math.cos(x);l.x=P*M.x+T*E.x,l.y=P*M.y+T*E.y,l.z=P*M.z+T*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let E=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),x=(s+1)*y+M,T=(s+1)*(y-1)+M;m.push(E,S,T),m.push(S,x,T)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Od(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $m(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Oo={clone:Ks,merge:Cn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=$m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends $e{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fl=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=e,a=2*t-n;break;case Ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=e,l=2*n-t;break;case Ch:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[c+E]+y*o[l+E]+M*o[d+E];return r}},gl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},xl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let v=o[c+m],g=o[l+m],p=f*u+m*2,_=d[p],y=d[p+1],M=e*u+m*2,E=h[M],S=h[M+1],x=Qm(n,t,_,E,s);r[m]=Af(x,v,y,S,g)}return r}};function Af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Af(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=jm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ka;var xs=class extends zn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=fo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var yl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="number";var Ml=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends zn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=fo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new bl,Br=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,wl=class extends Br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=wr.get(o);d===void 0&&(d=[],wr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Cr("img");function l(){h(),t&&t(this);let d=wr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ga.remove(`image:${e}`);let u=wr.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var To=class extends Br{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Oa=new C,Ba=new wi,_i=new C,Xs=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,Ba,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oa,Ba,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new C,Hd=new ae,Gd=new ae,En=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Gd),t.subVectors(Gd,Hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zi=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Tr=-90,Er=1,zr=class extends ci{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Tr,Er,e,t);s.layers=this.layers,this.add(s);let r=new En(Tr,Er,e,t);r.layers=this.layers,this.add(r);let o=new En(Tr,Er,e,t);o.layers=this.layers,this.add(o);let a=new En(Tr,Er,e,t);a.layers=this.layers,this.add(a);let l=new En(Tr,Er,e,t);l.layers=this.layers,this.add(l);let c=new En(Tr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Tl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",e0=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",t0="[^"+cu.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",hu),i0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),o0=new RegExp("^"+n0+i0+s0+r0+"$"),a0=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Ph=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);a0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(t.objectIndex)||za.includes(s)||za.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Ph;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var Vd=new xt,Eo=class{constructor(e,t,n=0,s=1/0){this.ray=new Fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return Lh(e,this,n,t),n.sort(Wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lh(e[s],this,n,t);return n.sort(Wd),n}};function Wd(i,e){return i.distance-e.distance}function Lh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lh(r[o],e,t,!0)}}var Dh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function uu(i,e,t,n){let s=l0(n);switch(t){case jh:return i*e;case Ss:return i*e/s.components*s.byteLength;case Pl:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Ol:return Math.max(i,16)*Math.max(e,8)/4;case Nl:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case zl:case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case No:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sc:case rc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(i){switch(i){case Hn:case Zh:return{byteLength:1,components:1};case Gr:case $h:case on:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case Gn:case Rl:case _n:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let v=u[f],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:x0,alphahash_pars_fragment:v0,alphamap_fragment:_0,alphamap_pars_fragment:y0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:I0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:z0,common:k0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:q0,colorspace_fragment:X0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:$0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Ig,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:qg,premultiplied_alpha_fragment:Xg,project_vertex:Yg,dithering_fragment:Zg,dithering_pars_fragment:$g,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:ex,shadowmask_pars_fragment:tx,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:dx,uv_pars_vertex:fx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:vx,backgroundCube_frag:_x,cube_vert:yx,cube_frag:Mx,depth_vert:Sx,depth_frag:bx,distance_vert:wx,distance_frag:Tx,equirect_vert:Ex,equirect_frag:Ax,linedashed_vert:Rx,linedashed_frag:Cx,meshbasic_vert:Ix,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Dx,meshmatcap_vert:Nx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:zx,meshphysical_vert:kx,meshphysical_frag:Hx,meshtoon_vert:Gx,meshtoon_frag:Vx,points_vert:Wx,points_frag:qx,shadow_vert:Xx,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:$x},ko=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=$t),new zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zr(1,10,null),this._boxMesh=new pt(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(i,e,t){return new ko(i,{minFilter:Ji,generateMipmaps:e,type:on,colorSpace:Hs,depthBuffer:t})}function Wr(i,e,t){return new $e({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:rn,blending:Zs,depthTest:!1,depthWrite:!1})}function Cf(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jx=256,Pf=256,Kx=512,pu=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(hc(6/r),16),Jx),a=Math.min(2*o,Pf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=pc(o,!1,!1),n.texture.minFilter=$t);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hc(s),Pf),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jx(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Di={basic:{uniforms:Cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Cn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Cn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Cn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Cn([ge.points,ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Cn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Cn([ge.common,ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Cn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Cn([ge.sprite,ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Cn([ge.common,ge.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Cn([ge.lights,ge.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Di.physical={uniforms:Cn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var uc={r:0,b:0,g:0},Qx=new xt,Kf=new Ge;Kf.set(-1,0,0,0,1,0,0,0,1);function ev(i,e,t,n,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===$i||x===Ms||x===Ro||x===Co)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=e.get(S)}return S}function g(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new pu(i)),x.renderTarget=m.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(E){let S=!1,x=v(E);x===null?y(o,a):x&&x.isColor&&(y(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new pt(new Jn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ks(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=at.getTransfer(x.colorSpace)!==St,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pt(new pn(2,2),new $e({name:"BackgroundMaterial",uniforms:Ks(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,S){E.getRGB(uc,lu(i)),t.buffers.color.setClear(uc.r,uc.g,uc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,y(o,a)},render:p,addToRenderList:_,dispose:M}}function tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,F,D,O,H){let X=!1,V=d(N,O,D,F);r!==V&&(r=V,c(r.object)),X=f(N,O,D,H),X&&m(N,O,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(N,F,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,F,D,O){let H=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let V=N.isInstancedMesh===!0?N.id:0,K=X[V];K===void 0&&(K={},X[V]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let j=W[H];return j===void 0&&(j=u(l()),W[H]=j),j}function u(N){let F=[],D=[],O=[];for(let H=0;H<t;H++)F[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:N,attributes:{},index:null}}function f(N,F,D,O){let H=r.attributes,X=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ye=H[W],Se=X[W];if(Se===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),ye===void 0||ye.attribute!==Se||Se&&ye.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(N,F,D,O){let H={},X=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ye=X[W];ye===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor));let Se={};Se.attribute=ye,ye&&ye.data&&(Se.data=ye.data),H[W]=Se,V++}r.attributes=H,r.attributesNum=V,r.index=O}function v(){let N=r.newAttributes;for(let F=0,D=N.length;F<D;F++)N[F]=0}function g(N){p(N,0)}function p(N,F){let D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),H[N]!==F&&(i.vertexAttribDivisor(N,F),H[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==N[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function y(N,F,D,O,H,X,V){V===!0?i.vertexAttribIPointer(N,F,D,H,X):i.vertexAttribPointer(N,F,D,O,H,X)}function M(N,F,D,O){v();let H=O.attributes,X=D.getAttributes(),V=F.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ye=j.normalized,Se=j.itemSize,it=e.get(j);if(it===void 0)continue;let $=it.buffer,xe=it.type,we=it.bytesPerElement,Le=xe===i.INT||xe===i.UNSIGNED_INT||j.gpuType===Rl;if(j.isInterleavedBufferAttribute){let ve=j.data,Xe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,tn=j.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<W.locationSize;Oe++)p(W.location+Oe,ve.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Oe=0;Oe<W.locationSize;Oe++)y(W.location+Oe,Se/W.locationSize,xe,ye,Xe*we,(tn+Se/W.locationSize*Oe)*we,Le)}else{if(j.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)p(W.location+ve,j.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<W.locationSize;ve++)g(W.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<W.locationSize;ve++)y(W.location+ve,Se/W.locationSize,xe,ye,Se*we,Se/W.locationSize*ve*we,Le)}}else if(V!==void 0){let ye=V[K];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(W.location,ye);break;case 3:i.vertexAttrib3fv(W.location,ye);break;case 4:i.vertexAttrib4fv(W.location,ye);break;default:i.vertexAttrib1fv(W.location,ye)}}}}_()}function E(){P();for(let N in n){let F=n[N];for(let D in F){let O=F[D];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let D in F){let O=F[D];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[N.id]}function x(N){for(let F in n){let D=n[F];for(let O in D){let H=D[O];if(H[N.id]===void 0)continue;let X=H[N.id];for(let V in X)h(X[V].object),delete X[V];delete H[N.id]}}}function T(N){for(let F in n){let D=n[F],O=N.isInstancedMesh===!0?N.id:0,H=D[O];if(H!==void 0){for(let X in H){let V=H[X];for(let K in V)h(V[K].object),delete V[K];delete H[X]}delete D[O],Object.keys(D).length===0&&delete n[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function nv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==_n&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:S}}function sv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,y=_*4,M=p.clippingState||null;l.value=M,M=h(m,u,y,f);for(let E=0;E!==y;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Lf=256,rv=3,ov=20,jf=256,Qf=16,av=3,lv=new C,cv=new tt,mc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=lv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cv));let g=new zr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,hc(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===Ms?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-rv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hv(),this._integrationMaterial=uv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-av)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hv(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function uv(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function dv(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function fv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ro||f===Co)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ko(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ro||f===Co,v=f===$i||f===Ms;if(m||v){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new mc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new mc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ro?u.mapping=$i:f===Co&&(u.mapping=Ms),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function d(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,y=g.count>=65535?Ur:Nr,M=new y(Math.ceil(_/3)*6,1),E=M.array;if(v!==null){let x=v.array;p=v.version;for(let T=0,P=0;T<_;T+=3){let R=x[T+0],N=x[T+1],F=x[T+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=F,E[P++]=F,E[P++]=R}}else{p=g.version;for(let x=0,T=0;x<_;x+=3){let P=x+0,R=x+1,N=x+2;E[T++]=P,E[T++]=R,E[T++]=R,E[T++]=N,E[T++]=N,E[T++]=P}}M.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function gv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vv(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*d),x=new go(S,M,E,d);x.type=_n,x.needsUpdate=!0;let T=y*4;for(let R=0;R<d;R++){let N=g[R],F=p[R],D=_[R],O=M*E*4*R;for(let H=0;H<N.count;H++){let X=H*T;f===!0&&(s.fromBufferAttribute(N,H),S[O+X+0]=s.x,S[O+X+1]=s.y,S[O+X+2]=s.z,S[O+X+3]=0),m===!0&&(s.fromBufferAttribute(F,H),S[O+X+4]=s.x,S[O+X+5]=s.y,S[O+X+6]=s.z,S[O+X+7]=0),v===!0&&(s.fromBufferAttribute(D,H),S[O+X+8]=s.x,S[O+X+9]=s.y,S[O+X+10]=s.z,S[O+X+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ae(M,E)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var yv={[zh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function Mv(i,e,t,n,s,r){let o=new Jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Tt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,d),f=new Zi(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,_=null,y=[],M=!1,E=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let T=0;T<y.length;T++){let P=y[T];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,T=o.height;y.length>0&&a===null&&(a=new Jt(x,T,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(x,T,{type:on,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&y.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new hi(x,T),r===!0&&(c.format=Pi,c.type=Js)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<y.length;R++){let N=y[R];N.setSize&&N.setSize(x,T),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===Ii&&y.length===0)return!1;if(_=x,x!==null){let T=x.width,P=x.height;(o.width!==T||o.height!==P)&&this.setSize(T,P)}return M===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let P=o,R=a;for(let N=0;N<y.length;N++){let F=y[N];F.enabled!==!1&&(F.render(S,R,P,T),F.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,d.defines={},at.getTransfer(m)===St&&(d.defines.SRGB_TRANSFER="");let N=yv[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ep=new Rn,tp=new hi(1,1),np=new Mo(1),ip=new go,sp=new tl,rp=new _o,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),hn(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),hn(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),hn(t,n)}}function Cv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vc(tp):r=ep,t.setTexture2D(e||r,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sp,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vc(np):r=rp,t.setTextureCube(e||r,s)}function kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ip,s)}function Hv(i){switch(i){case 5126:return Sv;case 35664:return bv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function Vv(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wv(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function qv(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yv(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zv(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Jv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Qv(i,e){i.uniform1uiv(this.addr,e)}function e_(i,e){i.uniform2uiv(this.addr,e)}function t_(i,e){i.uniform3uiv(this.addr,e)}function n_(i,e){i.uniform4uiv(this.addr,e)}function i_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=vc(tp):o=ep;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sp,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vc(np):o=rp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function o_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ip,r[o])}function a_(i){switch(i){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return qv;case 35674:return Xv;case 35675:return Yv;case 35676:return Zv;case 5124:case 35670:return $v;case 35667:case 35671:return Jv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function l_(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(t,c===void 0?new mu(a,i,e):new gu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new xu(a),Bf(t,d)),t=d}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);l_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c_=37297,h_=0;function u_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kf=new Ge;function d_(i){at._getMatrix(kf,at.workingColorSpace,i);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(e),a)}else return r}function f_(i,e){let t=d_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[zh]:"Linear",[kh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Vh]:"Custom"};function m_(i,e){let t=p_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new C;function g_(){at.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function v_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function zo(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(y_,M_)}function M_(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vu(t)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(S_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var w_={[Ao]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return w_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[Ms]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),d=C_(t),u=x_(t),f=v_(r),m=s.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(v=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ii?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),o=vu(o),o=Gf(o,t),o=Vf(o,t),a=vu(a),a=Gf(a,t),a=Vf(a,t),o=Wf(o),a=Wf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+v+o,y=p+g+a,M=zf(s,s.VERTEX_SHADER,_),E=zf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",O=N.trim(),H=F.trim(),X=D.trim(),V=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let W=Hf(s,M,"vertex"),j=Hf(s,E,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(E),x=new Vr(s,m),T=__(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,c_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var P_=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function L_(i){return i===bs||i===No||i===Uo}function D_(i,e,t,n,s,r){let o=new Lr,a=new _u,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,P,R,N,F){let D=R.fog,O=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,X),K=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=j!==void 0?j.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let it,$,xe,we;if(K){let me=Di[K];it=me.vertexShader,$=me.fragmentShader}else{it=x.vertexShader,$=x.fragmentShader;let me=a.getVertexShaderStage(x),Ke=a.getFragmentShaderStage(x);a.update(x,me,Ke),xe=me.id,we=Ke.id}let Le=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,tn=N.isBatchedMesh===!0,Oe=!!x.map,wt=!!x.matcap,Ot=!!V,rt=Ot&&V.isPMREMTexture===!0,xn=!!x.aoMap,Yt=!!x.lightMap,Vn=!!x.bumpMap&&x.wireframe===!1,Bt=!!x.normalMap,ti=!!x.displacementMap,vn=!!x.emissiveMap,Un=!!x.metalnessMap,Wn=!!x.roughnessMap,qn=x.anisotropy>0,U=x.clearcoat>0,Xn=x.diffuseRoughness>0,zt=x.dispersion>0,kt=x.retroreflectivity>0,le=x.iridescence>0,an=x.sheen>0,Be=x.transmission>0,We=qn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,ee=Xn&&!!x.diffuseRoughnessMap,J=le&&!!x.iridescenceMap,re=le&&!!x.iridescenceThicknessMap,ce=an&&!!x.sheenColorMap,Y=an&&!!x.sheenRoughnessMap,Z=!!x.specularMap,oe=!!x.specularColorMap,be=!!x.specularIntensityMap,I=Be&&!!x.transmissionMap,q=Be&&!!x.thicknessMap,te=!!x.gradientMap,ie=!!x.alphaMap,de=x.alphaTest>0,pe=!!x.alphaHash,ze=!!x.extensions,ne=Ii;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Je=rt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ce={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:$,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:tn,batchingColor:tn&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:wt,envMap:Ot,envMapMode:Ot&&V.mapping,envMapPMREM:rt,envMapMaxLod:rt?Je.length-1:null,envMapSize:rt?Je[0].width:null,aoMap:xn,lightMap:Yt,bumpMap:Vn,normalMap:Bt,displacementMap:ti,emissiveMap:vn,normalMapObjectSpace:Bt&&x.normalMapType===pf,normalMapTangentSpace:Bt&&x.normalMapType===eu,packedNormalMap:Bt&&x.normalMapType===eu&&L_(x.normalMap.format),metalnessMap:Un,roughnessMap:Wn,anisotropy:qn,anisotropyMap:We,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Xn,diffuseRoughnessMap:ee,dispersion:zt,retroreflection:kt,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:re,sheen:an,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:oe,specularIntensityMap:be,transmission:Be,transmissionMap:I,thicknessMap:q,gradientMap:te,opaque:x.transparent===!1&&x.blending===Hr&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:pe,combine:x.combine,mapUv:Oe&&f(x.map.channel),aoMapUv:xn&&f(x.aoMap.channel),lightMapUv:Yt&&f(x.lightMap.channel),bumpMapUv:Vn&&f(x.bumpMap.channel),normalMapUv:Bt&&f(x.normalMap.channel),displacementMapUv:ti&&f(x.displacementMap.channel),emissiveMapUv:vn&&f(x.emissiveMap.channel),metalnessMapUv:Un&&f(x.metalnessMap.channel),roughnessMapUv:Wn&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:be&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ie&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Bt||qn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Oe||ie),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:vn&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||tn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let T=u[x.type],P;if(T){let R=Di[T];P=Oo.clone(R.uniforms)}else P=x.uniforms;return P}function y(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new I_(i,T,x,s),c.push(P),h.set(T,P)),P}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function N_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,g,p){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=p),e++,_}function l(u,f,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);let y=a(u,f,m,v,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function c(u,f,m,v,g,p){let _=a(u,f,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||U_),n.length>1&&n.sort(f||Xf),s.length>1&&s.sort(f||Xf)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function F_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new tt};break;case"SpotLight":t={position:new C,direction:new C,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function k_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H_(i){let e=new O_,t=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new xt,o=new xt;function a(c){let h=0,d=0,u=0,f=0,m=0,v=0,g=0,p=0,_=0,y=0,M=0,E=0,S=0,x=0,T=0,P=0;c.sort(k_);for(let N=0,F=c.length;N<F;N++){let D=c[N],O=D.color,H=D.intensity,X=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=V;let ye=W.getViewportCount();for(let Se=0;Se<ye;Se++)n.sunShadowMatrix[v+Se]=W.getMatrix(Se),n.sunShadowCascade[v+Se]=W._cascadeData[Se];v+=ye,m++}n.sun[f]=K,f++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=K,g++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[_]=K;let W=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=V,x++}_++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=K,y++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=K,p++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(H),K.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=K,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=_,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=T,n.version=z_++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let e=new H_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function G_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zf(i),e.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,q_=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],X_=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],$f=new xt,Bo=new C,fu=new C;function Y_(i,e,t){let n=new Ws,s=new ae,r=new ae,o=new _t,a=new fl,l=new pl,c={},h=t.maxTextureSize,d={[kn]:rn,[rn]:kn,[Pt]:Pt},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:V_,fragmentShader:W_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let p=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Yd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Zs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=S.length;O<H;O++){let X=S[O],V=X.shadow;if(V===void 0){ke("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===kr){if(X.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Jt(s.x,s.y,{format:bs,type:on,minFilter:$t,magFilter:$t,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new hi(s.x,s.y,_n),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=Si,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vt,V.map.depthTexture.magFilter=vt}else X.isPointLight?(V.map=new ko(s.x),V.map.depthTexture=new Mo(s.x,Gn)):(V.map=new Jt(s.x,s.y),V.map.depthTexture=new hi(s.x,s.y,Gn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=Si,this.type===Ao?(V.map.depthTexture.compareFunction=W?nu:tu,V.map.depthTexture.minFilter=$t,V.map.depthTexture.magFilter=$t):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vt,V.map.depthTexture.magFilter=vt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,T);let ye=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Se=0;Se<j;Se++){let it=V.getCamera(Se);if(X.isPointLight){let $=V.camera,xe=V.matrix,we=X.distance||$.far;we!==$.far&&($.far=we,$.updateProjectionMatrix()),Bo.setFromMatrixPosition(X.matrixWorld),$.position.copy(Bo),fu.copy($.position),fu.add(q_[Se]),$.up.copy(X_[Se]),$.lookAt(fu),$.updateMatrixWorld(),xe.makeTranslation(-Bo.x,-Bo.y,-Bo.z),$f.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix($f,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(Se);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=V.getFrustum(Se),M(x,T,it,X,ye,this.type)}V.isPointLightShadow!==!0&&this.type===kr&&_(V,T),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,N)};function _(S,x){let T=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Jt(s.x,s.y,{format:bs,type:on}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,f,v,null)}function y(S,x,T,P){let R=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[D];H===void 0&&(H=R.clone(),O[D]=H,x.addEventListener("dispose",E)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,P===kr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=T}return R}function M(S,x,T,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let O=e.update(S),H=S.material;if(Array.isArray(H)){let X=O.groups;for(let V=0,K=X.length;V<K;V++){let W=X[V],j=H[W.materialIndex];if(j&&j.visible){let ye=y(S,j,P,N);S.onBeforeShadow(i,S,x,T,O,ye,W),i.renderBufferDirect(T,null,O,ye,S,W),S.onAfterShadow(i,S,x,T,O,ye,W)}}}else if(H.visible){let X=y(S,H,P,N);S.onBeforeShadow(i,S,x,T,O,X,null),i.renderBufferDirect(T,null,O,X,S,null),S.onAfterShadow(i,S,x,T,O,X,null)}}let D=S.children;for(let O=0,H=D.length;O<H;O++)M(D[O],x,T,P,R,N)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let P=c[T],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Z_(i,e){function t(){let I=!1,q=new _t,te=null,ie=new _t(0,0,0,0);return{setMask:function(de){te!==de&&!I&&(i.colorMask(de,de,de,de),te=de)},setLocked:function(de){I=de},setClear:function(de,pe,ze,ne,Je){Je===!0&&(de*=ne,pe*=ne,ze*=ne),q.set(de,pe,ze,ne),ie.equals(q)===!1&&(i.clearColor(de,pe,ze,ne),ie.copy(q))},reset:function(){I=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,te=null,ie=null,de=null;return{setReversed:function(pe){if(q!==pe){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),q=pe;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return q},setTest:function(pe){pe?ve(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){te!==pe&&!I&&(i.depthMask(pe),te=pe)},setFunc:function(pe){if(q&&(pe=Tf[pe]),ie!==pe){switch(pe){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=pe}},setLocked:function(pe){I=pe},setClear:function(pe){de!==pe&&(de=pe,q&&(pe=1-pe),i.clearDepth(pe))},reset:function(){I=!1,te=null,ie=null,de=null,q=!1}}}function s(){let I=!1,q=null,te=null,ie=null,de=null,pe=null,ze=null,ne=null,Je=null;return{setTest:function(Ce){I||(Ce?ve(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ce){q!==Ce&&!I&&(i.stencilMask(Ce),q=Ce)},setFunc:function(Ce,me,Ke){(te!==Ce||ie!==me||de!==Ke)&&(i.stencilFunc(Ce,me,Ke),te=Ce,ie=me,de=Ke)},setOp:function(Ce,me,Ke){(pe!==Ce||ze!==me||ne!==Ke)&&(i.stencilOp(Ce,me,Ke),pe=Ce,ze=me,ne=Ke)},setLocked:function(Ce){I=Ce},setClear:function(Ce){Je!==Ce&&(i.clearStencil(Ce),Je=Ce)},reset:function(){I=!1,q=null,te=null,ie=null,de=null,pe=null,ze=null,ne=null,Je=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,E=null,S=null,x=null,T=new tt(0,0,0),P=0,R=!1,N=null,F=null,D=null,O=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let j=null,ye={},Se=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),$=new _t().fromArray(Se),xe=new _t().fromArray(it);function we(I,q,te,ie){let de=new Uint8Array(4),pe=i.createTexture();i.bindTexture(I,pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<te;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(q+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return pe}let Le={};Le[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Rr),Bt(!1),ti(Nh),ve(i.CULL_FACE),Yt(Zs);function ve(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Xe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function tn(I,q){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[I]===q?!1:(i.bindFramebuffer(I,q),u[I]=q,!0)}function Oe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function wt(I,q){let te=m,ie=!1;if(I){te=f.get(q),te===void 0&&(te=[],f.set(q,te));let de=I.textures;if(te.length!==de.length||te[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,ze=de.length;pe<ze;pe++)te[pe]=i.COLOR_ATTACHMENT0+pe;te.length=de.length,ie=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ie=!0);ie&&i.drawBuffers(te)}function Ot(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let rt={[$s]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};rt[Jd]=i.MIN,rt[El]=i.MAX;let xn={[Kd]:i.ZERO,[Ci]:i.ONE,[jd]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[ys]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(I,q,te,ie,de,pe,ze,ne,Je,Ce){if(I===Zs){g===!0&&(Xe(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),I!==_s){if(I!==p||Ce!==R){if((_!==$s||E!==$s)&&(i.blendEquation(i.FUNC_ADD),_=$s,E=$s),Ce)switch(I){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",I);break}else switch(I){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",I);break}y=null,M=null,S=null,x=null,T.set(0,0,0),P=0,p=I,R=Ce}return}de=de||q,pe=pe||te,ze=ze||ie,(q!==_||de!==E)&&(i.blendEquationSeparate(rt[q],rt[de]),_=q,E=de),(te!==y||ie!==M||pe!==S||ze!==x)&&(i.blendFuncSeparate(xn[te],xn[ie],xn[pe],xn[ze]),y=te,M=ie,S=pe,x=ze),(ne.equals(T)===!1||Je!==P)&&(i.blendColor(ne.r,ne.g,ne.b,Je),T.copy(ne),P=Je),p=I,R=!1}function Vn(I,q){I.side===Pt?Xe(i.CULL_FACE):ve(i.CULL_FACE);let te=I.side===rn;q&&(te=!te),Bt(te),I.blending===Hr&&I.transparent===!1?Yt(Zs):Yt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ie=I.stencilWrite;a.setTest(ie),ie&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Un(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function ti(I){I!==qd?(ve(i.CULL_FACE),I!==F&&(I===Nh?i.cullFace(i.BACK):I===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),F=I}function vn(I){I!==D&&(V&&i.lineWidth(I),D=I)}function Un(I,q,te){I?(ve(i.POLYGON_OFFSET_FILL),(O!==q||H!==te)&&(O=q,H=te,o.getReversed()&&(q=-q,te=-te),i.polygonOffset(q,te))):Xe(i.POLYGON_OFFSET_FILL)}function Wn(I){I?ve(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function qn(I){I===void 0&&(I=i.TEXTURE0+X-1),j!==I&&(i.activeTexture(I),j=I)}function U(I,q,te){te===void 0&&(j===null?te=i.TEXTURE0+X-1:te=j);let ie=ye[te];ie===void 0&&(ie={type:void 0,texture:void 0},ye[te]=ie),(ie.type!==I||ie.texture!==q)&&(j!==te&&(i.activeTexture(te),j=te),i.bindTexture(I,q||Le[I]),ie.type=I,ie.texture=q)}function Xn(){let I=ye[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function le(){try{i.texSubImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function an(){try{i.texSubImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function B(){try{i.texImage2D(...arguments)}catch(I){Ne("WebGLState:",I)}}function ee(){try{i.texImage3D(...arguments)}catch(I){Ne("WebGLState:",I)}}function J(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function re(I,q){d[I]!==q&&(i.pixelStorei(I,q),d[I]=q)}function ce(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Y(I){xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function Z(I,q){let te=c.get(q);te===void 0&&(te=new WeakMap,c.set(q,te));let ie=te.get(I);ie===void 0&&(ie=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,ie,ie),te.set(I,ie))}function oe(I,q,te){let de=c.get(q).get(I);l[de]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,te),l[de]=te)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ye={},u={},l={},f=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,E=null,S=null,x=null,T=new tt(0,0,0),P=0,R=!1,N=null,F=null,D=null,O=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Xe,bindFramebuffer:tn,getBoundFramebuffer:Oe,drawBuffers:wt,useProgram:Ot,setBlending:Yt,setMaterial:Vn,setFlipSided:Bt,setCullFace:ti,setLineWidth:vn,setPolygonOffset:Un,setScissorTest:Wn,activeTexture:qn,bindTexture:U,unbindTexture:Xn,compressedTexImage2D:zt,compressedTexImage3D:kt,texImage2D:B,texImage3D:ee,pixelStorei:re,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:oe,texStorage2D:A,texStorage3D:b,texSubImage2D:le,texSubImage3D:an,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:ce,viewport:Y,reset:be}}function $_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return g?new OffscreenCanvas(A,b):Cr("canvas")}function _(A,b,B){let ee=1,J=We(A);if((J.width>B||J.height>B)&&(ee=B/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let re=Math.floor(ee*J.width),ce=Math.floor(ee*J.height);u===void 0&&(u=p(re,ce));let Y=b?p(re,ce):u;return Y.width=re,Y.height=ce,Y.getContext("2d").drawImage(A,0,0,re,ce),ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+re+"x"+ce+")."),Y}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function y(A){return A.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,b,B,ee,J,re=!1){if(A!==null){if(i[A]!==void 0)return i[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),B===i.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),B===i.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),B===i.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){let Z=re?po:at.getTransfer(J);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===St?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),B===i.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,b){let B;return A?b===null||b===Gn||b===Js?B=i.DEPTH24_STENCIL8:b===_n?B=i.DEPTH32F_STENCIL8:b===Gr&&(B=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===Js?B=i.DEPTH_COMPONENT24:b===_n?B=i.DEPTH_COMPONENT32F:b===Gr&&(B=i.DEPTH_COMPONENT16),B}function T(A,b){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==vt&&A.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);n.get(A).__ref=b,m.add(b),v.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function N(A){D(A.target)}function F(A){O(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),K(A)}function H(){for(let A of m){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):D(b))}m.clear(),d.clear()}function X(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,ee=f.get(B);if(ee){let J=ee[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(A),Object.keys(ee).length===0&&f.delete(B)}n.remove(A)}function V(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let B=A.source,ee=f.get(B);delete ee[b.__cacheKey],o.memory.textures--}function K(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let re=0;re<b.__webglFramebuffer[J].length;re++)i.deleteFramebuffer(b.__webglFramebuffer[J][re]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ee=A.textures;for(let J=0,re=ee.length;J<re;J++){let ce=n.get(ee[J]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(ee[J])}n.remove(A)}let W=0;function j(){W=0}function ye(){return W}function Se(A){W=A}function it(){let A=W;return A>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function $(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function xe(A,b){let B=n.get(A);if(A.isVideoTexture&&an(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let ee=A.image;if(ee===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function we(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Yt(B,A,b);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Le(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Yt(B,A,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function ve(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Vn(B,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Xe={[hs]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},tn={[vt]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[Yh]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Oe={[gf]:i.NEVER,[iu]:i.ALWAYS,[xf]:i.LESS,[tu]:i.LEQUAL,[vf]:i.EQUAL,[nu]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function wt(A,b){let B=b.magFilter,ee=b.minFilter;if(b.type===_n&&b.format!==Si&&b.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((B!==vt||ee!==vt&&ee!==Al)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=vt,ee=ee!==vt&&ee!==$t&&b.mipmaps.length>0?Al:vt),i.texParameteri(A,i.TEXTURE_WRAP_S,Xe[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Xe[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Xe[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,tn[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,tn[ee]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vt||b.minFilter!==Yh&&b.minFilter!==Ji||b.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ot(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),P(b));let ee=b.source,J=f.get(ee);J===void 0&&(J={},f.set(ee,J));let re=$(b);if(re!==A.__cacheKey){J[re]===void 0&&(J[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[re].usedTimes++;let ce=J[A.__cacheKey];ce!==void 0&&(J[A.__cacheKey].usedTimes--,ce.usedTimes===0&&V(b)),A.__cacheKey=re,A.__webglTexture=J[re].texture}return B}function rt(A,b,B){return Math.floor(Math.floor(A/B)/b)}function xn(A,b,B,ee){let re=A.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,ee,b.data);else{re.sort((be,I)=>be.start-I.start);let ce=0;for(let be=1;be<re.length;be++){let I=re[ce],q=re[be],te=I.start+I.count,ie=rt(q.start,b.width,4),de=rt(I.start,b.width,4);q.start<=te+1&&ie===de&&rt(q.start+q.count-1,b.width,4)===ie?I.count=Math.max(I.count,q.start+q.count-I.start):(++ce,re[ce]=q)}re.length=ce+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let be=0,I=re.length;be<I;be++){let q=re[be],te=Math.floor(q.start/4),ie=Math.ceil(q.count/4),de=te%b.width,pe=Math.floor(te/b.width),ze=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,de,pe,ze,ne,B,ee,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Yt(A,b,B){let ee=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=i.TEXTURE_3D);let J=Ot(A,b),re=b.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+B);let ce=n.get(re);if(re.version!==ce.__version||J===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ne=at.getPrimaries(at.workingColorSpace),Je=b.colorSpace===Ki?null:at.getPrimaries(b.colorSpace),Ce=b.colorSpace===Ki||ne===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=_(b.image,!1,s.maxTextureSize);Z=Be(b,Z);let oe=r.convert(b.format,b.colorSpace),be=r.convert(b.type),I=S(b.internalFormat,oe,be,b.normalized,b.colorSpace,b.isVideoTexture);wt(ee,b);let q,te=b.mipmaps,ie=b.isVideoTexture!==!0,de=ce.__version===void 0||J===!0,pe=re.dataReady,ze=T(b,Z);if(b.isDepthTexture)I=x(b.format===Pi,b.type),de&&(ie?t.texStorage2D(i.TEXTURE_2D,1,I,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,oe,be,null));else if(b.isDataTexture)if(te.length>0){ie&&de&&t.texStorage2D(i.TEXTURE_2D,ze,I,te[0].width,te[0].height);for(let ne=0,Je=te.length;ne<Je;ne++)q=te[ne],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,be,q.data):t.texImage2D(i.TEXTURE_2D,ne,I,q.width,q.height,0,oe,be,q.data);b.generateMipmaps=!1}else ie?(de&&t.texStorage2D(i.TEXTURE_2D,ze,I,Z.width,Z.height),pe&&xn(b,Z,oe,be)):t.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,oe,be,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,te[0].width,te[0].height,Z.depth);for(let ne=0,Je=te.length;ne<Je;ne++)if(q=te[ne],b.format!==ui)if(oe!==null)if(ie){if(pe)if(b.layerUpdates.size>0){let Ce=uu(q.width,q.height,b.format,b.type);for(let me of b.layerUpdates){let Ke=q.data.subarray(me*Ce/q.data.BYTES_PER_ELEMENT,(me+1)*Ce/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,me,q.width,q.height,1,oe,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,oe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,I,q.width,q.height,Z.depth,0,q.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,oe,be,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,I,q.width,q.height,Z.depth,0,oe,be,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(i.TEXTURE_2D,ze,I,te[0].width,te[0].height);for(let ne=0,Je=te.length;ne<Je;ne++)q=te[ne],b.format!==ui?oe!==null?ie?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,I,q.width,q.height,0,q.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,be,q.data):t.texImage2D(i.TEXTURE_2D,ne,I,q.width,q.height,0,oe,be,q.data)}else if(b.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,I,Z.width,Z.height,Z.depth),pe)if(b.layerUpdates.size>0){let ne=uu(Z.width,Z.height,b.format,b.type);for(let Je of b.layerUpdates){let Ce=Z.data.subarray(Je*ne/Z.data.BYTES_PER_ELEMENT,(Je+1)*ne/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,Z.width,Z.height,1,oe,be,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,oe,be,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,oe,be,Z.data);else if(b.isData3DTexture)ie?(de&&t.texStorage3D(i.TEXTURE_3D,ze,I,Z.width,Z.height,Z.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,oe,be,Z.data)):t.texImage3D(i.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,oe,be,Z.data);else if(b.isFramebufferTexture){if(de)if(ie)t.texStorage2D(i.TEXTURE_2D,ze,I,Z.width,Z.height);else{let ne=Z.width,Je=Z.height;for(let Ce=0;Ce<ze;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,I,ne,Je,0,oe,be,null),ne>>=1,Je>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ne){ne.appendChild(Z),d.add(b),ne.onpaint=Ke=>{let nn=Ke.changedElements;for(let ni of d)nn.includes(ni.image)&&(ni.needsUpdate=!0)},ne.requestPaint();return}let Je;try{Je=ne.getElementImageDefaultSize(Z)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ne.requestPaint();return}let Ce=Math.ceil(Je.width),me=Math.ceil(Je.height);if(Ce===0||me===0)return;(de||A.__width!==Ce||A.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,me,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ce,A.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ce,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&de){let ne=We(te[0]);t.texStorage2D(i.TEXTURE_2D,ze,I,ne.width,ne.height)}for(let ne=0,Je=te.length;ne<Je;ne++)q=te[ne],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,be,q):t.texImage2D(i.TEXTURE_2D,ne,I,oe,be,q);b.generateMipmaps=!1}else if(ie){if(de){let ne=We(Z);t.texStorage2D(i.TEXTURE_2D,ze,I,ne.width,ne.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,be,Z)}else t.texImage2D(i.TEXTURE_2D,0,I,oe,be,Z);y(b)&&b.mipmapsAutoUpdate===!0&&M(ee),ce.__version=re.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Vn(A,b,B){if(b.image.length!==6)return;let ee=Ot(A,b),J=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let re=n.get(J);if(J.version!==re.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let ce=at.getPrimaries(at.workingColorSpace),Y=b.colorSpace===Ki?null:at.getPrimaries(b.colorSpace),Z=b.colorSpace===Ki||ce===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,I=[];for(let me=0;me<6;me++)!oe&&!be?I[me]=_(b.image[me],!0,s.maxCubemapSize):I[me]=be?b.image[me].image:b.image[me],I[me]=Be(b,I[me]);let q=I[0],te=r.convert(b.format,b.colorSpace),ie=r.convert(b.type),de=S(b.internalFormat,te,ie,b.normalized,b.colorSpace),pe=b.isVideoTexture!==!0,ze=re.__version===void 0||ee===!0,ne=J.dataReady,Je=T(b,q);wt(i.TEXTURE_CUBE_MAP,b);let Ce;if(b.isDepthTexture){if(de=x(b.format===Pi,b.type),ze)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,q.width,q.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,q.width,q.height,0,te,ie,null)}else if(oe){pe&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,de,q.width,q.height);for(let me=0;me<6;me++){Ce=I[me].mipmaps;for(let Ke=0;Ke<Ce.length;Ke++){let nn=Ce[Ke];b.format!==ui?te!==null?pe?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,nn.width,nn.height,te,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,de,nn.width,nn.height,0,nn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,0,0,nn.width,nn.height,te,ie,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke,de,nn.width,nn.height,0,te,ie,nn.data)}}}else{if(Ce=b.mipmaps,pe&&ze){Ce.length>0&&Je++;let me=We(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,de,me.width,me.height)}for(let me=0;me<6;me++)if(be){pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,I[me].width,I[me].height,te,ie,I[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,I[me].width,I[me].height,0,te,ie,I[me].data);for(let Ke=0;Ke<Ce.length;Ke++){let ni=Ce[Ke].image[me].image;pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,ni.width,ni.height,te,ie,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,de,ni.width,ni.height,0,te,ie,ni.data)}}else{pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te,ie,I[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,te,ie,I[me]);for(let Ke=0;Ke<Ce.length;Ke++){let nn=Ce[Ke];pe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,0,0,te,ie,nn.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ke+1,de,te,ie,nn.image[me])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Bt(A,b,B,ee,J,re){let ce=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=S(B.internalFormat,ce,Y,B.normalized,B.colorSpace),oe=n.get(b),be=n.get(B);if(be.__renderTarget=b,!oe.__hasExternalTextures){let I=Math.max(1,b.width>>re),q=Math.max(1,b.height>>re);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,re,Z,I,q,b.depth,0,ce,Y,null):t.texImage2D(J,re,Z,I,q,0,ce,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,be.__webglTexture,0,kt(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,be.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ti(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let ee=b.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,re=x(b.stencilBuffer,J),ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(b),re,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,A)}else{let ee=b.textures;for(let J=0;J<ee.length;J++){let re=ee[J],ce=r.convert(re.format,re.colorSpace),Y=r.convert(re.type),Z=S(re.internalFormat,ce,Y,re.normalized,re.colorSpace);le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(b),Z,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vn(A,b,B){let ee=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let re=ee?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||re.width!==b.width||re.height!==b.height)&&(re.width=b.width,re.height=b.height,b.depthTexture.needsUpdate=!0),ee?ve(b.depthTexture,0):xe(b.depthTexture,0);let ce=J.__webglTexture,Y=kt(b),Z=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,oe=b.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Si)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,ce,0);else if(b.depthTexture.format===Pi)le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=ee}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)vn(b.__webglFramebuffer[ee],A,ee);else A.texture.mipmaps.length>0?vn(b.__webglFramebuffer[0],A,0):vn(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=i.createRenderbuffer(),ti(b.__webglDepthbuffer[ee],A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ti(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(A,b,B){let ee=n.get(A);b!==void 0&&Bt(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Un(A)}function qn(A){let b=A.texture,B=n.get(A),ee=n.get(b);A.addEventListener("dispose",F),P(A);let J=A.textures,re=A.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=b.version,o.memory.textures++),re){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Y=0,Z=J.length;Y<Z;Y++){let oe=n.get(J[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&le(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Z=J[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let oe=r.convert(Z.format,Z.colorSpace),be=r.convert(Z.type),I=S(Z.internalFormat,oe,be,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),q=kt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ti(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),wt(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Bt(B.__webglFramebuffer[Y][Z],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Bt(B.__webglFramebuffer[Y],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,Z=J.length;Y<Z;Y++){let oe=J[Y],be=n.get(oe),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,be.__webglTexture),wt(I,oe),Bt(B.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+Y,I,0),y(oe)&&M(I)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),wt(Y,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Bt(B.__webglFramebuffer[Z],A,b,i.COLOR_ATTACHMENT0,Y,Z);else Bt(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Y,0);y(b)?M(Y):b.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Un(A)}function U(A){let b=A.textures;for(let B=0,ee=b.length;B<ee;B++){let J=b[B];if(y(J)&&J.mipmapsAutoUpdate===!0){let re=E(A),ce=n.get(J).__webglTexture;t.bindTexture(re,ce),M(re),t.unbindTexture()}}}let Xn=[];function zt(A){if(A.samples>0){if(le(A)===!1){let b=A.textures,B=A.width,ee=A.height,J=i.COLOR_BUFFER_BIT,re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(A),Y=b.length>1;if(Y)for(let oe=0;oe<b.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<b.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let be=n.get(b[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,B,ee,0,0,B,ee,J,i.NEAREST),l===!0&&(Xn.length=0,Xn.push(i.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Xn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<b.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let be=n.get(b[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function kt(A){return Math.min(s.maxSamples,A.samples)}function le(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function an(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Be(A,b){let B=A.colorSpace,ee=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Hs&&B!==Ki&&(at.getTransfer(B)===St?(ee!==ui||J!==Hn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",B)),b}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=j,this.getTextureUnits=ye,this.setTextureUnits=Se,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=Wn,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=le,this.dispose=H}function J_(i,e){function t(n,s=Ki){let r,o=at.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ui)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ss)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Lo||n===Do)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===No||n===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===No)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ac||n===lc||n===Uo||n===cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $e({vertexShader:K_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Mu,p={},_=t.getContextAttributes(),y=null,M=null,E=[],S=[],x=new ae,T=null,P=null,R=new En;R.viewport=new _t;let N=new En;N.viewport=new _t;let F=[R,N],D=new Tl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=E[$];return xe===void 0&&(xe=new Dr,E[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=E[$];return xe===void 0&&(xe=new Dr,E[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=E[$];return xe===void 0&&(xe=new Dr,E[$]=xe),xe.getHandSpace()};function X($){let xe=S.indexOf($.inputSource);if(xe===-1)return;let we=E[xe];we!==void 0&&(we.update($.inputSource,$.frame,c||o),we.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let $=0;$<E.length;$++){let xe=S[$];xe!==null&&(S[$]=null,E[$].disconnect(xe))}O=null,H=null,g.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(y),f=null,u=null,d=null,s=null,M=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?Pi:Si,Le=_.stencil?Js:Gn);let Xe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Jt(u.textureWidth,u.textureHeight,{format:ui,type:Hn,depthTexture:new hi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Jt(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K($){for(let xe=0;xe<$.removed.length;xe++){let we=$.removed[xe],Le=S.indexOf(we);Le>=0&&(S[Le]=null,E[Le].disconnect(we))}for(let xe=0;xe<$.added.length;xe++){let we=$.added[xe],Le=S.indexOf(we);if(Le===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=S.length){S.push(we),Le=Xe;break}else if(S[Xe]===null){S[Xe]=we,Le=Xe;break}if(Le===-1)break}let ve=E[Le];ve&&ve.connect(we)}}function W($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xe=$.near,we=$.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),D.near=N.near=R.near=xe,D.far=N.far=R.far=we,(O!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Le=$.parent,ve=D.cameras;W(D,Le);for(let Xe=0;Xe<ve.length;Xe++)W(ve[Xe],Le);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),j($,D,Le)};function j($,xe,we){we===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return p[$]};let ye=null;function Se($,xe){if(h=xe.getViewerPose(c||o),m=xe,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Le=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let Oe=0;Oe<we.length;Oe++){let wt=we[Oe],Ot=null;if(f!==null)Ot=f.getViewport(wt);else{let xn=d.getViewSubImage(u,wt);Ot=xn.viewport,Oe===0&&(e.setRenderTargetTextures(M,xn.colorTexture,xn.depthStencilTexture),e.setRenderTarget(M))}let rt=F[Oe];rt===void 0&&(rt=new En,rt.layers.enable(Oe),rt.viewport=new _t,F[Oe]=rt),rt.matrix.fromArray(wt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(wt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Oe===0&&(D.matrix.copy(rt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(rt)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Oe=d.getDepthInformation(we[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Oe=0;Oe<we.length;Oe++){let wt=we[Oe].camera;if(wt){let Ot=p[wt];Ot||(Ot=new So,p[wt]=Ot);let rt=d.getCameraImage(wt);Ot.sourceTexture=rt}}}}for(let we=0;we<E.length;we++){let Le=S[we],ve=E[we];Le!==null&&ve!==void 0&&ve.update(Le,xe,c||o)}ye&&ye($,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),m=null}let it=new Jf;it.setAnimationLoop(Se),this.setAnimationLoop=function($){ye=$},this.dispose=function(){}}},Q_=new xt,op=new Ge;op.set(-1,0,0,0,1,0,0,0,1);function ey(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,lu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(op),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,e,t,n){let s={},r={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,y){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let T=M[S];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],S,P,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,E){if(u(_,y,M,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let R=x[P],N=v(R,!0);d(R,_.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,E){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let T=E[x],P=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(P=!0);return P}return f(S,E,x)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let E=y[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,E=16;for(let x=0,T=y.length;x<T;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,N=P.length;R<N;R++){let F=P[R],D=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(y[x])||Array.isArray(F.value),H=M;for(let V=0,K=D.length;V<K;V++){let W=D[V],j=v(W,O),ye=M%E,Se=ye%j.boundary,it=ye+Se;M+=Se,it!==0&&E-it<j.storage&&(M+=E-it),V===0&&(H=M),M+=j.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function iy(){return Li===null&&(Li=new Vs(ny,16,16,bs,on),Li.name="DFG_LUT",Li.minFilter=$t,Li.magFilter=$t,Li.wrapS=yi,Li.wrapT=yi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var gc=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Hn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=f,g=new Set([Dl,Ll,Pl]),p=new Set([Hn,Gn,Gr,Js,Cl,Il]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,D=null,O=null,H=null;this._outputColorSpace=Bn;let X=0,V=0,K=null,W=-1,j=null,ye=new _t,Se=new _t,it=null,$=new tt(0),xe=0,we=t.width,Le=t.height,ve=1,Xe=null,tn=null,Oe=new _t(0,0,we,Le),wt=new _t(0,0,we,Le),Ot=!1,rt=new Ws,xn=new nl,Yt=!1,Vn=!1,Bt=new xt,ti=new C,vn=new _t,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function qn(){return K===null?ve:1}let U=n;function Xn(w,L){return t.getContext(w,L)}let zt,kt,le,an,Be,We,A,b,B,ee,J,re,ce,Y,Z,oe,be,I,q,te,ie,de,pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){let L="webgl2";if(U=Xn(L,w),U===null)throw Xn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ne("WebGLRenderer: "+w.message),w}function ze(){zt=new pv(U),zt.init(),ie=new J_(U,zt),kt=new iv(U,zt,e,ie),le=new Z_(U,zt),kt.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),an=new xv(U),Be=new N_,We=new $_(U,zt,le,Be,kt,ie,an),A=new fv(R),b=new g0(U),de=new tv(U,b),B=new mv(U,b,an,de),ee=new _v(U,B,b,de,an),I=new vv(U,kt,We),Z=new sv(Be),J=new D_(R,A,zt,kt,de,Z),re=new ey(R,Be),ce=new F_,Y=new G_(zt),be=new ev(R,A,le,ee,m,l),oe=new Y_(R,ee,kt),pe=new ty(U,an,kt,le),q=new nv(U,zt,an),te=new gv(U,zt,an),an.programs=J.programs,R.capabilities=kt,R.extensions=zt,R.properties=Be,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=an}v!==Hn&&(P=new Mv(v,t.width,t.height,a,s,r));let ne=new Su(R,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w===void 0||w===ve||(ve=w,this.setSize(we,Le,!1))},this.getSize=function(w){return w.set(we,Le)},this.setSize=function(w,L,G=!0){if(ne.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Le=L,t.width=Math.floor(w*ve),t.height=Math.floor(L*ve),G===!0&&(t.style.width=w+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(we*ve,Le*ve).floor()},this.setDrawingBufferSize=function(w,L,G){we=w,Le=L,ve=G,t.width=Math.floor(w*G),t.height=Math.floor(L*G),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(v===Hn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ye)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,L,G,z){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,L,G,z),le.viewport(ye.copy(Oe).multiplyScalar(qn()).round())},this.getScissor=function(w){return w.copy(wt)},this.setScissor=function(w,L,G,z){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,L,G,z),le.scissor(Se.copy(wt).multiplyScalar(qn()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){le.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){tn=w},this.getClearColor=function(w){return w.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,G=!0){let z=0;if(w){let k=!1;if(K!==null){let he=K.texture.format;k=g.has(he)}if(k){let he=K.texture.type,Te=p.has(he),ue=be.getClearColor(),_e=be.getClearAlpha(),Pe=ue.r,He=ue.g,ot=ue.b;Te?(_[0]=Pe,_[1]=He,_[2]=ot,_[3]=_e,U.clearBufferuiv(U.COLOR,0,_)):(y[0]=Pe,y[1]=He,y[2]=ot,y[3]=_e,U.clearBufferiv(U.COLOR,0,y))}else z|=U.COLOR_BUFFER_BIT}L&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P!==null&&P.dispose(),be.dispose(),ce.dispose(),Y.dispose(),We.dispose(),Be.dispose(),A.dispose(),ee.dispose(),B.dispose(),de.dispose(),pe.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",td),ne.removeEventListener("sessionend",nd),Ds.stop()};function Je(w){w.preventDefault(),ru("WebGLRenderer: Context Lost."),N=!0}function Ce(){ru("WebGLRenderer: Context Restored."),N=!1;let w=an.autoReset,L=oe.enabled,G=oe.autoUpdate,z=oe.needsUpdate,k=oe.type;ze(),an.autoReset=w,oe.enabled=L,oe.autoUpdate=G,oe.needsUpdate=z,oe.type=k}function me(w){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ke(w){let L=w.target;L.removeEventListener("dispose",Ke),nn(L)}function nn(w){ni(w),Be.remove(w)}function ni(w){let L=Be.get(w).programs;L!==void 0&&(L.forEach(function(G){J.releaseProgram(G)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,G,z,k,he){L===null&&(L=Un);let Te=k.isMesh&&k.matrixWorld.determinantAffine()<0,ue=dm(w,L,G,z,k);le.setMaterial(z,Te);let _e=G.index,Pe=1;if(z.wireframe===!0){if(_e=B.getWireframeAttribute(G),_e===void 0)return;Pe=2}let He=G.drawRange,ot=G.attributes.position,Re=He.start*Pe,nt=(He.start+He.count)*Pe;he!==null&&(Re=Math.max(Re,he.start*Pe),nt=Math.min(nt,(he.start+he.count)*Pe)),_e!==null?(Re=Math.max(Re,0),nt=Math.min(nt,_e.count)):ot!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,ot.count));let Zt=nt-Re;if(Zt<0||Zt===1/0)return;de.setup(k,z,ue,G,_e);let It,Rt=q;if(_e!==null&&(It=b.get(_e),Rt=te,Rt.setIndex(It)),k.isMesh)z.wireframe===!0?(le.setLineWidth(z.wireframeLinewidth*qn()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(k.isLine){let Sn=z.linewidth;Sn===void 0&&(Sn=1),le.setLineWidth(Sn*qn()),k.isLineSegments?Rt.setMode(U.LINES):k.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else k.isPoints?Rt.setMode(U.POINTS):k.isSprite&&Rt.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Sn=k._multiDrawStarts,Ee=k._multiDrawCounts,In=k._multiDrawCount,yt=_e?b.get(_e).bytesPerElement:1,Ns=Be.get(z).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)Ns.setValue(U,"_gl_DrawID",bn),Rt.render(Sn[bn]/yt,Ee[bn])}else if(k.isInstancedMesh)Rt.renderInstances(Re,Zt,k.count);else if(G.isInstancedBufferGeometry){let Sn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,Sn);Rt.renderInstances(Re,Zt,Ee)}else Rt.render(Re,Zt)};function ed(w,L,G,z){F!==null&&w.isNodeMaterial&&F.setObject(z,w),Yt===!0&&Z.setState(w,G,!1),w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,io(w,L,z),w.side=kn,w.needsUpdate=!0,io(w,L,z),w.side=Pt):io(w,L,z)}this.compile=function(w,L,G=null){G===null&&(G=w),F!==null&&F.renderStart(w,L,G),S=Y.get(G),S.init(L),T.push(S),G.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Vn=this.localClippingEnabled,Yt=Z.init(this.clippingPlanes,Vn),Yt===!0&&Z.setGlobalState(this.clippingPlanes,L),F!==null&&oe.render(S.state.shadowsArray,G,L);let z=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let ue=he[Te];ed(ue,G,L,k),z.add(ue)}else ed(he,G,L,k),z.add(he)}),S=T.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(w,L,G=null){let z=this.compile(w,L,G);return new Promise(k=>{function he(){if(z.forEach(function(Te){let _e=Be.get(Te).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Te)}),z.size===0){k(w);return}setTimeout(he,10)}zt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let jc=null;function hm(w){jc&&jc(w)}function td(){Ds.stop()}function nd(){Ds.start()}let Ds=new Jf;Ds.setAnimationLoop(hm),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(w){jc=w,ne.setAnimationLoop(w),w===null?Ds.stop():Ds.start()},ne.addEventListener("sessionstart",td),ne.addEventListener("sessionend",nd),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(w,L);let G=ne.enabled===!0&&ne.isPresenting===!0,z=P!==null&&(K===null||G)&&P.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(L),L=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,L,K),S=Y.get(w,T.length),S.init(L),S.state.textureUnits=We.getTextureUnits(),T.push(S),Bt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?xn.setFromArrayCamera(L):rt.setFromProjectionMatrix(Bt,Zn,L.reversedDepth),Vn=this.localClippingEnabled,Yt=Z.init(this.clippingPlanes,Vn),E=ce.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Qc(Te,L,-1/0,R.sortObjects)}Qc(w,L,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Xe,tn),Wn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Wn&&be.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&Z.beginShadows();let k=S.state.shadowsArray;if(oe.render(k,w,L),Yt===!0&&Z.endShadows(),(z&&P.hasRenderPass())===!1){let Te=E.opaque,ue=E.transmissive;if(S.setupLights(),L.isArrayCamera){let _e=L.cameras;if(ue.length>0)for(let Pe=0,He=_e.length;Pe<He;Pe++){let ot=_e[Pe];sd(Te,ue,w,ot)}Wn&&be.render(w);for(let Pe=0,He=_e.length;Pe<He;Pe++){let ot=_e[Pe];id(E,w,ot,ot.viewport)}}else ue.length>0&&sd(Te,ue,w,L),Wn&&be.render(w),id(E,w,L)}K!==null&&V===0&&(We.updateMultisampleRenderTarget(K),We.updateRenderTargetMipmap(K)),z&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,L),de.resetDefaultState(),W=-1,j=null,T.pop(),T.length>0?(S=T[T.length-1],We.setTextureUnits(S.state.textureUnits),Yt===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function Qc(w,L,G,z){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Te=L.isArrayCamera?xn:rt;if(!w.frustumCulled||w.intersectsFrustum(Te)){z&&vn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);let ue=ee.update(w),_e=w.material;_e.visible&&E.push(w,ue,_e,G,vn.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=L.isArrayCamera?xn:rt;if(!w.frustumCulled||w.intersectsFrustum(Te)){let ue=ee.update(w),_e=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vn.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),vn.copy(ue.boundingSphere.center)),vn.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(_e)){let Pe=ue.groups;for(let He=0,ot=Pe.length;He<ot;He++){let Re=Pe[He],nt=_e[Re.materialIndex];nt&&nt.visible&&E.push(w,ue,nt,G,vn.z,Re,L)}}else _e.visible&&E.push(w,ue,_e,G,vn.z,null,L)}}}let he=w.children;for(let Te=0,ue=he.length;Te<ue;Te++)Qc(he[Te],L,G,z)}function id(w,L,G,z){let{opaque:k,transmissive:he,transparent:Te}=w;S.setupLightsView(G),Yt===!0&&Z.setGlobalState(R.clippingPlanes,G),z&&le.viewport(ye.copy(z)),k.length>0&&ha(k,L,G),he.length>0&&ha(he,L,G),Te.length>0&&ha(Te,L,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function sd(w,L,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Re=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Jt(1,1,{generateMipmaps:!0,type:Re?on:Hn,minFilter:Ji,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let he=S.state.transmissionRenderTarget[z.id],Te=z.viewport||ye;he.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor($),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),Wn&&be.render(G);let He=R.toneMapping;R.toneMapping=Ii;let ot=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Yt===!0&&Z.setGlobalState(R.clippingPlanes,z),ha(w,G,z),We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Zt=L.length;nt<Zt;nt++){let It=L[nt],{object:Rt,geometry:Sn,material:Ee,group:In}=It;if(Ee.side===Pt&&Rt.layers.test(z.layers)){let yt=Ee.side;Ee.side=rn,Ee.needsUpdate=!0,rd(Rt,G,z,Sn,Ee,In),Ee.side=yt,Ee.needsUpdate=!0,Re=!0}}Re===!0&&(We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,_e,Pe),R.setClearColor($,xe),ot!==void 0&&(z.viewport=ot),R.toneMapping=He}function ha(w,L,G){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,he=w.length;k<he;k++){let Te=w[k],{object:ue,geometry:_e,group:Pe}=Te,He=Te.material;He.allowOverride===!0&&z!==null&&(He=z),ue.layers.test(G.layers)&&rd(ue,L,G,_e,He,Pe)}}function rd(w,L,G,z,k,he){F!==null&&k.isNodeMaterial&&F.setObject(w,k),w.onBeforeRender(R,L,G,z,k,he),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(R,L,G,z,w,he),k.transparent===!0&&k.side===Pt&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,R.renderBufferDirect(G,L,z,k,w,he),k.side=kn,k.needsUpdate=!0,R.renderBufferDirect(G,L,z,k,w,he),k.side=Pt):R.renderBufferDirect(G,L,z,k,w,he),w.onAfterRender(R,L,G,z,k,he)}function od(w){let L=0;for(let G of w)G.texture!==null&&L++;return L}function io(w,L,G){L.isScene!==!0&&(L=Un);let z=Be.get(w),k=S.state.lights,he=S.state.shadowsArray,Te=k.state.version,ue=J.getParameters(w,k.state,he,L,G,S.state.lightProbeGridArray),_e=J.getProgramCacheKey(ue),Pe=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=A.get(w.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",Ke),Pe=new Map,z.programs=Pe,z.programVariants=new Map);let ot=Pe.get(_e);if(ot!==void 0){if(z.currentProgram===ot&&z.lightsStateVersion===Te)return ld(w,ue),ot}else ue.uniforms=J.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,G,ue),w.onBeforeCompile(ue,R),ot=J.acquireProgram(ue,_e),Pe.set(_e,ot),z.uniforms=ue.uniforms;let Re=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=Z.uniform),ld(w,ue),z.needsLights=pm(w),z.lightsStateVersion=Te,z.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.sunLights.value=k.state.sun,Re.sunLightShadows.value=k.state.sunShadow,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.sunShadowMatrix.value=k.state.sunShadowMatrix,Re.sunShadowCascade.value=k.state.sunShadowCascade,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=od(S.state.lightProbeGridArray),z.currentProgram=ot,z.uniformsList=null,ot}function um(w,L,G,z,k){let he=Be.get(w),Te=he.currentProgram.id+","+z+","+k,ue=he.programVariants.get(Te);return ue===void 0?(ue=io(w,L,G),he.programVariants.set(Te,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=z,he.toneMapping=k),ue}function ad(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function ld(w,L){let G=Be.get(w);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function dm(w,L,G,z,k){L.isScene!==!0&&(L=Un),We.resetTextureUnits();let he=L.fog,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ue=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:at.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Pe=A.get(z.envMap||Te,_e),He=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ot=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,Zt=!!G.morphAttributes.color,It=Ii;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(It=R.toneMapping);let Rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Sn=Rt!==void 0?Rt.length:0,Ee=Be.get(z),In=S.state.lights;if(Yt===!0&&(Vn===!0||w!==j)){let Nt=w===j&&z.id===W;Z.setState(z,w,Nt)}let yt=!1,Ns=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==In.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Pe||z.fog===!0&&Ee.fog!==he||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Z.numPlanes||Ee.numIntersection!==Z.numIntersection)||Ee.vertexAlphas!==He||Ee.vertexTangents!==ot||Ee.morphTargets!==Re||Ee.morphNormals!==nt||Ee.morphColors!==Zt||Ee.morphTargetsCount!==Sn||Ee.numLightProbeGrids!==od(S.state.lightProbeGridArray)?yt=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==It)&&(Ns=!0):(yt=!0,Ee.__version=z.version);let bn=Ee.currentProgram;(yt===!0||Ns===!0)&&(bn=Ns===!0?um(z,L,k,ue,It):io(z,L,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,bn,Ee));let ua=!1,rs=!1,Us=!1,ft=bn.getUniforms(),fn=Ee.uniforms;if(le.useProgram(bn.program)&&(ua=!0,rs=!0,Us=!0),z.id!==W&&(W=z.id,rs=!0),ua||j!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ft.setValue(U,"projectionMatrix",w.projectionMatrix),ft.setValue(U,"viewMatrix",w.matrixWorldInverse);let ln=ft.map.cameraPosition;ln!==void 0&&ln.setValue(U,ti.setFromMatrixPosition(w.matrixWorld)),kt.logarithmicDepthBuffer&&ft.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,rs=!0,Us=!0)}if(Ee.needsLights&&(In.state.sunShadowMap.length>0&&ft.setValue(U,"sunShadowMap",In.state.sunShadowMap,We),In.state.directionalShadowMap.length>0&&ft.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,We),In.state.spotShadowMap.length>0&&ft.setValue(U,"spotShadowMap",In.state.spotShadowMap,We),In.state.pointShadowMap.length>0&&ft.setValue(U,"pointShadowMap",In.state.pointShadowMap,We)),k.isSkinnedMesh){ft.setOptional(U,k,"bindMatrix"),ft.setOptional(U,k,"bindMatrixInverse");let Nt=k.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ft.setValue(U,"boneTexture",Nt.boneTexture,We))}k.isBatchedMesh&&(ft.setOptional(U,k,"batchingTexture"),ft.setValue(U,"batchingTexture",k._matricesTexture,We),ft.setOptional(U,k,"batchingIdTexture"),ft.setValue(U,"batchingIdTexture",k._indirectTexture,We),ft.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&ft.setValue(U,"batchingColorTexture",k._colorsTexture,We));let ii=G.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&I.update(k,G,bn),(rs||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,ft.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(fn.envMapIntensity.value=L.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=iy()),rs){if(ft.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&fm(fn,Us),he&&z.fog===!0&&re.refreshFogUniforms(fn,he),re.refreshMaterialUniforms(fn,z,ve,Le,S.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Nt=M,ln=0;for(let xi of S.state.lightProbeGridArray)xi.texture!==null&&(Nt.textures[ln]=xi.texture,Nt.min[ln]=xi.boundingBox.min,Nt.max[ln]=xi.boundingBox.max,Nt.resolution[ln]=xi.resolution,Nt.intensity[ln]=xi.intensity,ln++);for(let xi in Nt)Nt[xi].length=ln;fn.probesSH.value=Nt.textures,fn.probesMin.value=Nt.min,fn.probesMax.value=Nt.max,fn.probesResolution.value=Nt.resolution,fn.probesIntensity.value=Nt.intensity}Vr.upload(U,ad(Ee),fn,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Vr.upload(U,ad(Ee),fn,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(U,"center",k.center),ft.setValue(U,"modelViewMatrix",k.modelViewMatrix),ft.setValue(U,"normalMatrix",k.normalMatrix),ft.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Nt=z.uniformsGroups;for(let ln=0,xi=Nt.length;ln<xi;ln++){let hd=Nt[ln];pe.update(hd,bn),pe.bind(hd,bn)}}return bn}function fm(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function pm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,L,G){let z=Be.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(w.texture).__webglTexture=L,Be.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let G=Be.get(w);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,G=0){K=w,X=L,V=G;let z=null,k=!1,he=!1;if(w){let ue=Be.get(w);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),ye.copy(w.viewport),Se.copy(w.scissor),it=w.scissorTest,le.viewport(ye),le.scissor(Se),le.setScissorTest(it),W=-1;return}else if(ue.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ue.__hasExternalTextures)We.rebindTextures(w,Be.get(w.texture).__webglTexture,Be.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Be.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(he=!0);let Pe=Be.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?z=Pe[L][G]:z=Pe[L],k=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?z=Be.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?z=Pe[G]:z=Pe,ye.copy(w.viewport),Se.copy(w.scissor),it=w.scissorTest}else ye.copy(Oe).multiplyScalar(ve).round(),Se.copy(wt).multiplyScalar(ve).round(),it=Ot;if(G!==0&&(z=D),le.bindFramebuffer(U.FRAMEBUFFER,z)&&le.drawBuffers(w,z),le.viewport(ye),le.scissor(Se),le.setScissorTest(it),k){let ue=Be.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,G)}else if(he){let ue=L;for(let _e=0;_e<w.textures.length;_e++){let Pe=Be.get(w.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,Pe.__webglTexture,G,ue)}}else if(w!==null&&G!==0){let ue=Be.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,G)}W=-1};function cd(w){let L=Be.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=kt.textureFormatReadable(w.format),L.__typeReadable=kt.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,G,z,k,he,Te,ue=0){if(!(w&&w.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te]),Array.isArray(_e)&&(_e=_e[0]),_e){let Pe=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{let He=w.textures[ue],ot=He.format,Re=He.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let nt=cd(He);if(nt.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-z&&G>=0&&G<=w.height-k&&U.readPixels(L,G,z,k,ie.convert(ot),ie.convert(Re),he)}finally{le.bindFramebuffer(U.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,L,G,z,k,he,Te,ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Be.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te]),Array.isArray(_e)&&(_e=_e[0]),_e)if(L>=0&&L<=w.width-z&&G>=0&&G<=w.height-k){let Pe=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,_e);let He=w.textures[ue],ot=He.format,Re=He.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let nt=cd(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(L,G,z,k,ie.convert(ot),ie.convert(Re),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(U.READ_FRAMEBUFFER,Pe);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wf(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Zt),U.deleteSync(It),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,G=0){let z=Math.pow(2,-G),k=Math.floor(w.image.width*z),he=Math.floor(w.image.height*z),Te=L!==null?L.x:0,ue=L!==null?L.y:0;We.setTexture2D(w,0),le.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,Te,ue,k,he),le.unbindTexture()},this.copyTextureToTexture=function(w,L,G=null,z=null,k=0,he=0){let Te,ue,_e,Pe,He,ot,Re,nt,Zt,It=w.isCompressedTexture?w.mipmaps[he]:w.image;if(G!==null)Te=G.max.x-G.min.x,ue=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,He=G.min.y,ot=G.isBox3?G.min.z:0;else{let ft=Math.pow(2,-k);Te=Math.floor(w.width*ft),ue=Math.floor(w.height*ft),w.isDataArrayTexture?_e=It.depth:w.isData3DTexture?_e=Math.floor(It.depth*ft):_e=1,Pe=0,He=0,ot=0}z!==null?(Re=z.x,nt=z.y,Zt=z.z):(Re=0,nt=0,Zt=0);let Rt=ie.convert(L.format),Sn=ie.convert(L.type),Ee;L.isData3DTexture?(We.setTexture3D(L,0),Ee=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),Ee=U.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),Ee=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let In=le.getParameter(U.UNPACK_ROW_LENGTH),yt=le.getParameter(U.UNPACK_IMAGE_HEIGHT),Ns=le.getParameter(U.UNPACK_SKIP_PIXELS),bn=le.getParameter(U.UNPACK_SKIP_ROWS),ua=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),le.pixelStorei(U.UNPACK_SKIP_ROWS,He),le.pixelStorei(U.UNPACK_SKIP_IMAGES,ot);let rs=w.isDataArrayTexture||w.isData3DTexture,Us=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let ft=Be.get(w),fn=Be.get(L),ii=Be.get(ft.__renderTarget),Nt=Be.get(fn.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,ii.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let ln=0;ln<_e;ln++)rs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(w).__webglTexture,k,ot+ln),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,he,Zt+ln)),U.blitFramebuffer(Pe,He,Pe+Te,He+ue,Re,nt,Re+Te,nt+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Be.has(w)){let ft=Be.get(w),fn=Be.get(L);le.bindFramebuffer(U.READ_FRAMEBUFFER,O),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let ii=0;ii<_e;ii++)rs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.__webglTexture,k,ot+ii):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,k),Us?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,he,Zt+ii):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,he),k!==0?U.blitFramebuffer(Pe,He,Pe+Te,He+ue,Re,nt,Re+Te,nt+ue,U.COLOR_BUFFER_BIT,U.NEAREST):Us?U.copyTexSubImage3D(Ee,he,Re,nt,Zt+ii,Pe,He,Te,ue):U.copyTexSubImage2D(Ee,he,Re,nt,Pe,He,Te,ue);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Us?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ee,he,Re,nt,Zt,Te,ue,_e,Rt,Sn,It.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,he,Re,nt,Zt,It.width,It.height,_e,Rt,It.data):U.texSubImage3D(Ee,he,Re,nt,Zt,Te,ue,_e,Rt,Sn,It):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,Re,nt,Te,ue,Rt,Sn,It.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,Re,nt,It.width,It.height,Rt,It.data):U.texSubImage2D(U.TEXTURE_2D,he,Re,nt,Te,ue,Rt,Sn,It);le.pixelStorei(U.UNPACK_ROW_LENGTH,In),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Ns),le.pixelStorei(U.UNPACK_SKIP_ROWS,bn),le.pixelStorei(U.UNPACK_SKIP_IMAGES,ua),he===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),le.unbindTexture()},this.initRenderTarget=function(w){Be.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){X=0,V=0,K=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Et=matchMedia("(prefers-reduced-motion: reduce)").matches,qe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ye=(i,e,t)=>i+(e-i)*t,De=i=>(i=qe(i))*i*(3-2*i),ji=i=>(i=qe(i))*i*i*(i*(i*6-15)+10),Qs=i=>1-(1-qe(i))**3,_c=(i,e=1.5)=>1+(e+1)*(qe(i)-1)**3+e*(qe(i)-1)**2,Lt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),bu=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function sy(){bu>=3||(location.replace(`#gently-${bu+1}`),location.reload())}function ap({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**bu),o=[],a=!1,l,c=[],h=0,d,u={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){u.idle=0},during(p,_=()=>{}){return new Promise(y=>o.push({t:0,seconds:p,fn:_,done:y}))},wait:p=>u.during(p),until(p,_=1/0){return new Promise(y=>o.push({t:0,seconds:_,test:p,done:y}))},async run(p,_=1/30){for(let y=0;y<p;y+=_){m(_);for(let M=0;M<4;M++)await null}e(_)},sharpen(p=2){a=!0,r=p,f()},start(){f(),addEventListener("resize",f),addEventListener("webglcontextlost",sy,{capture:!0});for(let p of["pointerdown","pointermove","keydown","wheel"])addEventListener(p,_=>(p!=="pointermove"||_.buttons||_.pointerType==="mouse")&&u.touched(),{capture:!0,passive:!0});requestAnimationFrame(g)}};function f(){u.W=innerWidth,u.H=innerHeight,u.isTall=innerWidth<innerHeight*.95,u.ratio=r,t({W:u.W,H:u.H,ratio:r})}function m(p){u.time+=p,u.idle+=p;let _=o;o=[];for(let y of _){if(y.t+=p,y.test){let M=!!y.test();M||y.t>=y.seconds?y.done(M):o.push(y);continue}y.fn(y.seconds>0?qe(y.t/y.seconds):1,y.t),y.t>=y.seconds?y.done():o.push(y)}i(p,u.time)}function v(p){if(a||p>.4||(h+=p,c.push(p)<30&&(c.length<9||h<.8)))return;let _=c.sort((y,M)=>y-M)[c.length>>1];c=[],h=0,d&&_>d.usual*.9?(d.isAgain||r<=s?(r=d.ratio,a=!0):(d.isAgain=!0,r=Math.max(s,r*.65)),f()):_>.026&&r>s?(d={ratio:r,usual:_},r=Math.max(s,r*qe(Math.sqrt(.018/_),.5,.85)),f()):d=void 0}function g(p){let _=l===void 0?0:(p-l)/1e3;l=p,_>0&&v(_),m(Math.min(.05,_)),e(Math.min(.05,_)),requestAnimationFrame(g)}return u}var lp=[62,69,71,66],ry=[67,69,64,62],Tu=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],oy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},di=i=>440*2**((i-69)/12),Ae,yc,Vo,Wo,Xr,Go=!1,hp=[],fi={chord:"alone",loud:0,open:500},wu=new Map,Wt=(i,e)=>{let t=new GainNode(Ae,{gain:i});return e&&t.connect(e),t};function ay(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(Ae,{curve:e});return t.connect(i),Wt(.5,t)}function ly(){Ae=new AudioContext({latencyHint:"interactive"});let i=new DynamicsCompressorNode(Ae,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(ay(Ae.destination)),yc=Wt(Go?0:.85,i),Vo=Wt(1,yc);let e=Math.floor(Ae.sampleRate*4.6),t=Ae.createBuffer(2,e,Ae.sampleRate);Xr=Ae.createBuffer(1,Ae.sampleRate*3,Ae.sampleRate);let n=Xr.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;for(let r of[0,1]){let o=t.getChannelData(r),a=0;for(let l=0;l<e;l++){let c=l/Ae.sampleRate;c<.018||(a+=(Math.random()*2-1-a)*(.12+.55*Math.exp(-c*1.5)),o[l]=a*Math.exp(-c*1.35)*(1-l/e))}}let s=new ConvolverNode(Ae,{buffer:t});Wo=Wt(1,s),s.connect(Wt(.9,yc));for(let r=0;r<7;r++){let o=Wt(0,Vo);o.connect(Wt(.6,Wo));let a=new BiquadFilterNode(Ae,{type:"lowpass",frequency:500,Q:.3});a.connect(o);let l=[-6,5].map((c,h)=>{let d=new OscillatorNode(Ae,{type:h?"triangle":"sawtooth",frequency:110,detune:c});return d.connect(Wt(h?.9:.42,a)),d.start(),d});hp.push({loud:o,filter:a,tones:l})}Mc(.05)}function Mc(i){if(!Ae)return;let e=Array.isArray(fi.chord)?fi.chord:oy[fi.chord];hp.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:fi.loud*.055/(1+n*.28),Ae.currentTime,i),t.filter.frequency.setTargetAtTime(fi.open,Ae.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(di(s),Ae.currentTime,.35)})}function cy(i,e){let t=`${i}:${e}`;if(wu.has(t))return wu.get(t);let n=Ae.sampleRate,s=Math.round(n/di(i)),r=Ae.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return wu.set(t,r),r}var cp={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},hy={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},uy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Ho(i,e,t,n){let s=Wt(e),r=new StereoPannerNode(Ae,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Vo),r.connect(Wt(n,Wo)),s}var Ve={wake(){Ae||ly(),Ae.state!=="running"&&!document.hidden&&Ae.resume()},get isAwake(){return!!Ae&&Ae.state==="running"},get inside(){return Ae?{audio:Ae,dry:Vo,hall:Wo,noise:Xr,gain:Wt}:void 0},toggle(){return Go=!Go,yc?.gain.setTargetAtTime(Go?0:.85,Ae.currentTime,.08),!Go},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){fi={chord:i,loud:e,open:t},Mc(n)},hush(i=.25){fi={...fi,loud:0},Mc(i)},rest(){fi={...fi,loud:fi.loud*.35},Mc(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Ae||Ae.state!=="running")return;let l=Ae.currentTime+s;if(i in cp){let{partials:c,attack:h}=cp[i],d=Ho(l,t,n,o);for(let[u,f,m]of c){let v=di(e)*u;if(v>15e3)continue;let g=new OscillatorNode(Ae,{frequency:v}),p=Wt(0,d),_=m*Math.min(1.4,(440/di(e))**.35);p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(f,l+h),p.gain.exponentialRampToValueAtTime(1e-4,l+h+_),g.connect(p),g.start(l),g.stop(l+h+_+.05)}}else if(i==="pluck"||i==="paper"){let c=Ho(l,t*1.5,n,o),h=new AudioBufferSourceNode(Ae,{buffer:cy(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:d,attack:u,shake:f,air:m}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:hy[i],v=Ho(l,t*(c?1.4:1),n,o),g=Wt(0);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(1,l+u),g.gain.setValueAtTime(1,l+Math.max(u,r-.1)),g.gain.setTargetAtTime(0,l+Math.max(u,r-.1),.18);let p=new BiquadFilterNode(Ae,{type:"lowpass",frequency:d,Q:.4});if(c)for(let[y,M,E]of uy[a])p.connect(new BiquadFilterNode(Ae,{type:"bandpass",frequency:y,Q:E})).connect(Wt(M,g));else p.connect(g);g.connect(v);let _=l+r+1.4;for(let[y,M,E]of h){let S=new OscillatorNode(Ae,{type:y,frequency:di(e)*M});if(S.connect(Wt(E,p)),f){let x=new OscillatorNode(Ae,{frequency:f}),T=Wt(0,S.detune);T.gain.setValueAtTime(0,l),T.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),x.connect(T),x.start(l),x.stop(_)}S.start(l),S.stop(_)}if(m){let y=new AudioBufferSourceNode(Ae,{buffer:Xr,loop:!0});y.connect(new BiquadFilterNode(Ae,{type:"bandpass",frequency:di(e)*2,Q:4})).connect(Wt(m,g)),y.start(l),y.stop(_)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...lp,...ry]:lp,c=l.map((h,d)=>d*e+(d>=4?e*.5:0));return l.forEach((h,d)=>Ve.note(i,h+s,{loud:t,pan:o,wet:a,late:r+c[d],long:d%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Ae||Ae.state!=="running")return;let h=Ae.currentTime+r,d=Wt(0,Ho(h,1,s,c));d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+a),d.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let u=new BiquadFilterNode(Ae,{type:l,frequency:i,Q:o});u.frequency.setValueAtTime(i,h),u.frequency.exponentialRampToValueAtTime(e,h+a+t);let f=new AudioBufferSourceNode(Ae,{buffer:Xr,loop:!0});f.connect(u).connect(d),f.start(h,Math.random()*2),f.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Ae||Ae.state!=="running")return;let s=Ae.currentTime+n,r=Wt(0,Ho(s,Et?e*.5:e,0,.3)),o=new OscillatorNode(Ae,{frequency:di(i)*2.4});o.frequency.setValueAtTime(di(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(di(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!Ae)return;let h=new StereoPannerNode(Ae,{pan:o});h.connect(Vo),h.connect(Wt(r,Wo));let d=Wt(0,h),u=new BiquadFilterNode(Ae,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(Ae,{buffer:Xr,loop:!0});if(f.connect(u).connect(d),f.start(0,Math.random()*2),s){let m=new OscillatorNode(Ae,{frequency:s}),v=Wt(1,h);d.disconnect(),d.connect(v),m.connect(Wt(.45,v.gain)),m.start()}l={level:d,filter:u,side:h}};return{set(h,d=.15){a={...a,...h},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Ae.currentTime,d),l.filter.frequency.setTargetAtTime(a.frequency,Ae.currentTime,d),l.side.pan.setTargetAtTime(a.pan,Ae.currentTime,d))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Ve.wake(),{capture:!0});document.addEventListener("visibilitychange",()=>Ae&&void(document.hidden?Ae.suspend():Ae.resume()));var qo=Object.assign(document.createElement("div"),{id:"together-night"}),Sc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(qo,Sc);var Ni=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Eu=document.querySelector("#together-wait");function dy(){let i=Eu;Eu=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Qi={...Ni(),light:0,turn:0};function ws(i){Qi={...Qi,...i},Sc.style.transform=`translate(${Qi.x}px, ${Qi.y}px) rotate(${Qi.turn}rad) scale(${Math.max(1e-4,Qi.size/86)})`,Sc.style.opacity=Qi.light,Sc.style.visibility=Qi.light>.003?"visible":"hidden",Eu&&Qi.light>.97&&dy()}ws({});var up=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Ye(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Ye(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function dp(i,{to:e=Ni,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>ws({...Ni(),light:a,turn:0,size:Ni().size*Ye(.86,1,ji(a))})),await i.during(t,a=>ws({...Ni(),light:1,size:Ni().size*(1+Math.sin(a*Math.PI)*(Et?0:.05))})),await i.during(Et?.9:n,a=>{let l=ji(a);ws({...up(Ni(),o(),Et?a<.5?0:1:l,s),light:Et?Math.abs(a*2-1):1,turn:Et?0:l*Math.PI*.5}),qo.style.opacity=1-ji(qe((a-.25)/.75))}),qo.style.opacity=0,r||await i.during(.5,a=>ws({...o(),light:1-a}))}async function fp(i,{from:e=Ni,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>ws({...s,light:ji(r),turn:0})),await i.during(Et?1:t,r=>{let o=ji(r);ws({...up(s,Ni(),Et?r<.5?0:1:o,n),light:Et?Math.abs(r*2-1):1,turn:Et?0:o*Math.PI*.5}),qo.style.opacity=ji(qe(r/.8))}),ws({...Ni(),light:1,turn:0}),qo.style.opacity=1}var bc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fy=new Zi(-1,1,1,-1,0,1),Au=class extends Tt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},py=new Au,wc=class{constructor(e){this._mesh=new pt(py,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yr=class i extends bc{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Jt(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Jt(r,o,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Jt(r,o,{type:on,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=pp;this.highPassUniforms=Oo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Oo.clone(Tc.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:Tc.vertexShader,fragmentShader:Tc.fragmentShader,premultipliedAlpha:!0,blending:Ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new tt,this._oldClearAlpha=1,this._basic=new ds,this._fsQuad=new wc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new $e({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $e({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Yr.BlurDirectionX=new ae(1,0);Yr.BlurDirectionY=new ae(0,1);var jn=document.querySelector("#beach"),Ht=new gc({canvas:jn,powerPreference:"high-performance",antialias:!1});Ht.outputColorSpace=Hs;Ht.setClearColor(0,0);Ht.autoClear=!1;var Dt=new Gs,lt=new En(40,1,.1,1500),my=(()=>{let e=new Uint8Array(1048576),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let o of[0,3]){let a=new Float32Array(262144);for(let h=8,d=1;h<=128;h*=2,d*=.55){let u=Float32Array.from({length:h*h},n),f=512/h;for(let m=0;m<512;m++){let v=Math.floor(m/f),g=m/f-v,p=g*g*(3-2*g);for(let _=0;_<512;_++){let y=Math.floor(_/f),M=_/f-y,E=M*M*(3-2*M),S=(y+1)%h,x=(v+1)%h;a[m*512+_]+=d*((u[v*h+y]*(1-E)+u[v*h+S]*E)*(1-p)+(u[x*h+y]*(1-E)+u[x*h+S]*E)*p)}}}let l=9,c=-9;for(let h of a)l=Math.min(l,h),c=Math.max(c,h);a.forEach((h,d)=>e[d*4+o]=255*(h-l)/(c-l))}for(let o=0;o<512*512;o++)e[o*4+1]=n()*255;let s=new Float32Array(512*512);for(let[o,a]of[[20,.62],[46,.38]]){let l=Array.from({length:o*o},()=>[n(),n()]),c=512/o;for(let h=0;h<512;h++)for(let d=0;d<512;d++){let u=d/c,f=h/c,m=Math.floor(u),v=Math.floor(f),g=9,p=9;for(let _=-1;_<=1;_++)for(let y=-1;y<=1;y++){let[M,E]=l[(v+_+o)%o*o+(m+y+o)%o],S=Math.hypot(m+y+M-u,v+_+E-f);S<g?(p=g,g=S):S<p&&(p=S)}s[h*512+d]+=a*qe((p-g)*1.7)}}s.forEach((o,a)=>e[a*4+2]=255*o);let r=new Vs(e,512,512);return r.wrapS=r.wrapT=hs,r.magFilter=$t,r.minFilter=Ji,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r})(),Zr=(...i)=>({value:new C(...i)}),Ie={time:{value:0},noise:{value:my},eye:{value:lt.position},sunDir:Zr(0,1,0),sunCol:Zr(),zenith:Zr(),horizon:Zr(),glow:Zr(),night:{value:0},pool:{value:new _t(0,0,1,0)},lampAt:Zr(0,6,0),lamp:{value:0},beams:{value:new ae(0,0)},boxed:{value:0},shadowMap:{value:null},shadowMat:{value:new xt}},Ec=[{at:0,high:19,side:-40,sun:[3.05,2.1,1.22],zenith:[.1,.27,.5],horizon:[.66,.56,.44],glow:[.7,.42,.2]},{at:.35,high:12,side:-32,sun:[2.9,1.5,.66],zenith:[.075,.17,.36],horizon:[.78,.44,.27],glow:[1,.42,.15]},{at:.65,high:4.5,side:-24,sun:[1.5,.52,.24],zenith:[.018,.055,.155],horizon:[.33,.155,.185],glow:[1.25,.36,.12]},{at:1,high:8,side:30,sun:[.018,.04,.06],zenith:[.0022,.0085,.026],horizon:[.0075,.036,.062],glow:[.004,.02,.03]}];function xp(i){let e=0;for(;e<Ec.length-2&&i>Ec[e+1].at;)e++;let[t,n]=[Ec[e],Ec[e+1]],s=qe((i-t.at)/(n.at-t.at)),r=h=>t[h].map((d,u)=>Ye(d,n[h][u],s)),o=e===2,a=(o?Ye(4.5,2,De(s*2))+De(s*2-1)*20:Ye(t.high,n.high,s))*(Math.PI/180),l=(o?s<.5?t.side:n.side:Ye(t.side,n.side,s))*(Math.PI/180),c=o?Math.abs(1-s*2)**.7:1;Ie.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),Ie.sunCol.value.set(...r("sun")).multiplyScalar(o&&s<.5?c*1:c),Ie.zenith.value.set(...r("zenith")),Ie.horizon.value.set(...r("horizon")),Ie.glow.value.set(...r("glow")).multiplyScalar(o?1-De(s*1.4)*.8:1),Ie.night.value=De((i-.6)/.4)}var jt=`
uniform float time, night, lamp, boxed;
uniform sampler2D noise, shadowMap;
uniform mat4 shadowMat;
uniform vec3 eye, sunDir, sunCol, zenith, horizon, glow, lampAt;
uniform vec4 pool; uniform vec2 beams;
const vec3 TEAL = vec3(.045,.92,.78);
const vec3 GOLD = vec3(1.,.62,.20);
float rand(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.);
  vec3 c = mix(horizon, zenith, 1. - exp(-y * 3.4));
  float a = max(dot(d, sunDir), 0.);
  c += glow * (pow(a, 5.) * .30 + pow(a, 40.) * .55);
  return c * (1. - boxed);
}
vec3 skyFull(vec3 d){
  vec3 c = skyAt(d);
  vec2 s = d.xz / (max(d.y, 0.) + .16);
  float w = texture2D(noise, s * vec2(.035,.07) + time * .0007).r * .65 + texture2D(noise, s * vec2(.09,.2) - time * .001).a * .35;
  float cloud = smoothstep(.50, .86, w) * smoothstep(.0, .12, d.y);
  float a = max(dot(d, sunDir), 0.);
  vec3 lit = horizon * 1.15 + sunCol * (.10 + .5 * pow(a, 8.));
  c = mix(c, lit * (1. - boxed), cloud * mix(.62, .25, night));
  return c;
}
/** What reaches a place besides the sun: sky, the green light, the lamp and its two beams. */
vec3 softLight(vec3 p, vec3 n){
  vec3 c = mix(horizon * .34 + sunCol * .035, zenith * .75 + horizon * .32, n.y * .5 + .5) * (1. - boxed * .72);
  c += night * vec3(.010,.026,.040) * (n.y * .5 + .5);
  if (pool.w > 0.) {
    float far = length(p.xz - pool.xy);
    float ring = far / pool.z;
    c += TEAL * pool.w * (smoothstep(1.08, .86, ring) * .75 * (.3 + .7 * max(n.y, 0.)) + .34 / (1. + pow(max(far - pool.z * .7, 0.), 2.) * .42));
  }
  if (lamp + beams.y <= 0.) return c;
  vec3 v = lampAt - p; float d = length(v); v /= d;
  c += GOLD * lamp * (5.5 + boxed * 9.) * max(dot(n, v) * .8 + .2, 0.) / (5. + d * d * .55);
  float turn = atan(-v.x, -v.z) - beams.x;
  float off = abs(mod(turn + 1.5708, 3.14159) - 1.5708);
  c += GOLD * beams.y * exp(-off * off * 28.) * smoothstep(1.5, 7., d) * .42 / (1. + d * .03);
  return c;
}
float sunOn(vec3 p){
  vec4 q = shadowMat * vec4(p, 1.); vec3 s = q.xyz / q.w * .5 + .5;
  if (s.x < .002 || s.y < .002 || s.x > .998 || s.y > .998) return 1.;
  float sum = 0., turn = rand(gl_FragCoord.xy) * 6.28;
  for (int i = 0; i < 6; i++) { float a = turn + float(i) * 2.4; sum += step(s.z - .0007, texture2D(shadowMap, s.xy + vec2(cos(a), sin(a)) * .0011 * sqrt(float(i) + .4)).r); }
  return sum / 6.;
}
vec3 haze(vec3 c, vec3 p){
  vec3 v = p - eye; float d = length(v); v /= d;
  float k = 1. - exp(-pow(max(d - 12., 0.) / mix(95., 210., night), 1.25));
  return mix(c, skyAt(normalize(vec3(v.x, .015, v.z))), k * (1. - boxed));
}`,Ru=new pt(new pn(2,2));Ru.frustumCulled=!1;var gy=new Zi(-1,1,1,-1,0,1),Cu="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",tr=(i,e)=>{Ru.material=i,Ht.setRenderTarget(e),Ht.render(Ru,gy)},vp=i=>new Jt(4,4,{type:on,...i}),Rc=vp({samples:4}),Ic=vp({samples:0}),Cc=new Jt(1024,1024,{depthTexture:new hi(1024,1024,Gn)});Cc.depthTexture.minFilter=Cc.depthTexture.magFilter=vt;Ie.shadowMap.value=Cc.depthTexture;var er=new Zi(-11,11,9,-9,1,80),xy=new ds({colorWrite:!1,side:Pt}),Iu=1,es=2,Ui=new En,Ac=new Yr(new ae(256,256),.3,.7,1),Yo={picture:{value:Rc.texture},time:Ie.time,dark:{value:0},shape:{value:1},night:Ie.night,bright:{value:1},warm:{value:0}},vy=new $e({depthTest:!1,depthWrite:!1,uniforms:Yo,vertexShader:Cu,fragmentShader:`varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, shape, night, bright;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; vec2 o = d * vec2(min(shape, 1.35), 1.); float r = dot(o, o);
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0020).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0020).b);
  c *= 1. - smoothstep(.12, .95, r) * mix(.42, .62, night);
  c = film(c * bright * (1. - dark));
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .22);
  float l = dot(c, vec3(.3,.59,.11)); c = mix(vec3(l), c, 1.12);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .022, 1.);
}`});function _p({W:i,H:e,ratio:t}){Ht.setPixelRatio(t),Ht.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Rc.setSize(n,s),Ac.setSize(n,s),Ic.setSize(Math.round(n/2),Math.round(s/2)),lt.aspect=i/e,Yo.shape.value=i/e}var mp=new xt,_y=new xt().makeScale(-1,1,1),gp=new C,Xo={y:0,isOn:!0};function yp(i,e=()=>{}){lt.updateProjectionMatrix(),lt.updateMatrixWorld();let{value:t}=Ie.sunDir;er.position.copy(t).multiplyScalar(40).add({x:0,y:0,z:-1}),er.lookAt(0,0,-1),er.updateMatrixWorld(),Ie.shadowMat.value.multiplyMatrices(er.projectionMatrix,er.matrixWorldInverse),er.layers.set(Iu),Dt.overrideMaterial=xy,Ht.setRenderTarget(Cc),Ht.clear(),Ht.render(Dt,er),Dt.overrideMaterial=null,e("mirror"),Ht.setRenderTarget(Ic),Ht.clear(),Xo.isOn&&(Ui.projectionMatrix.copy(lt.projectionMatrix).premultiply(_y),Ui.projectionMatrixInverse.copy(Ui.projectionMatrix).invert(),gp.set(lt.position.x,2*Xo.y-lt.position.y,lt.position.z),Ie.eye.value=gp,mp.set(1,0,0,0,0,-1,0,2*Xo.y,0,0,1,0,0,0,0,1),Ui.matrixAutoUpdate=!1,Ui.matrixWorldAutoUpdate=!1,Ui.matrixWorld.multiplyMatrices(mp,lt.matrixWorld),Ui.matrixWorldInverse.copy(Ui.matrixWorld).invert(),Ui.layers.set(es),Ht.render(Dt,Ui),Ie.eye.value=lt.position),e("picture"),Ht.setRenderTarget(Rc),Ht.clear(),Ht.render(Dt,lt),Ac.strength=Ye(.13,.3,Ie.night.value),Ac.threshold=Ye(1.7,.85,Ie.night.value),Ac.render(Ht,null,Rc,i,!1),tr(vy,null)}var Zo=new pt(new Yi(900,48,32),new $e({side:rn,depthWrite:!1,uniforms:{...Ie},vertexShader:"varying vec3 to; void main(){ to = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 to; ${jt}
void main(){
  vec3 d = normalize(to); vec3 c = skyFull(vec3(d.x, max(d.y, 0.002), d.z));
  float a = dot(d, sunDir);
  c += sunCol * smoothstep(.99955, .99975, a) * 9. * (1. - smoothstep(.15, .5, night));
  // Stars, a few of them large, and the long cloud of all the others.
  if (night > .05) {
    float along = dot(d, normalize(vec3(.75, .28, .6))), off = dot(d, normalize(vec3(-.52, .70, .33))) - .34; vec2 m = vec2(atan(along, d.z) * .6, off);
    float fog_ = texture2D(noise, m * vec2(.55, .8) + .1).r * .6 + texture2D(noise, m * vec2(1.7, 2.3)).a * .4; float river = exp(-off * off * 26.) * smoothstep(.25, .8, fog_) * (1. - .75 * exp(-off * off * 300.) * smoothstep(.45, .65, texture2D(noise, m * vec2(1.2, 2.6) + .4).r));
    c += river * vec3(.030,.052,.075) * night * smoothstep(.04, .35, d.y) * (1. - boxed);
    vec3 q2 = d * 330.; vec3 i2 = floor(q2); float r2 = rand(i2.xy + i2.z * 9.1); c += step(.985 - river * .05, r2) * smoothstep(.45, .0, length(fract(q2) - .5)) * vec3(.10,.13,.16) * (.5 + river * 2.5) * night * smoothstep(.03, .25, d.y) * (1. - boxed);
    vec3 q = d * 160.; vec3 i = floor(q); vec3 f = fract(q) - .5; float r = rand(i.xy + i.z * 17.3);
    float on = step(.985, r); float s = rand(i.yz + i.x * 7.1);
    c += on * smoothstep(.34, .0, length(f)) * (.12 + 1.6 * pow(s, 9.)) * vec3(.75,.92,1.) * night * smoothstep(.02, .2, d.y) * (.75 + .25 * sin(time * (1. + s * 3.) + s * 40.)) * (1. - boxed);
  }
  gl_FragColor = vec4(c, 1.);
}`}));Zo.frustumCulled=!1;Zo.renderOrder=50;Dt.add(Zo);var bt={x:-12,z:-9},ut={x:24,z:16},Ko=Math.min(screen.width,screen.height)<500,nr=Ko?[1152,768]:[1536,1024],ts=Ko?[480,320]:[768,512],yy=ut.x/ts[0],Lc=i=>-4.6+.35*Math.sin(i*.42+.6);function Dc(i,e){let t=Math.max(-4.6-i,0),n=(t/34)**.909,s=(o,a)=>Math.exp(-(((t-o)/a)**2)),r=e>0?4.6*Math.sin(t*.047+.5)+2.6*Math.sin(t*.125+2)-11*s(92,17)+7*s(140,24):5.2*Math.sin(t*.034+2.6)+2.2*Math.sin(t*.15)-9*s(52,12)+8*s(84,17)-12*s(205,30);return 14+36*n/(1+n)+r*Math.min(1,t/22)*(1+t*.004)}var My=(i,e)=>Math.max(e-Lc(i),(Math.abs(i)-Dc(e,i))*.9),yn=(i,e)=>Math.max(-2.5,.052*My(i,e))+.028*Math.sin(i*.5+1.3*Math.sin(e*.35))*Math.sin(e*.62+.4),Nc=`
float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); }
float hill(float o, float at, float wide){ float q = (o - at) / wide; return exp(-q * q); }
float narrowAt(float z, float side){ float o = max(-4.6 - z, 0.), r = pow(o / 34., .909); float own = side > 0. ? 4.6 * sin(o * .047 + .5) + 2.6 * sin(o * .125 + 2.) - 11. * hill(o, 92., 17.) + 7. * hill(o, 140., 24.) : 5.2 * sin(o * .034 + 2.6) + 2.2 * sin(o * .15) - 9. * hill(o, 52., 12.) + 8. * hill(o, 84., 17.) - 12. * hill(o, 205., 30.); return 14. + 36. * r / (1. + r) + own * min(1., o / 22.) * (1. + o * .004); }
float inland(vec2 p){ return max(p.y - coastAt(p.x), (abs(p.x) - narrowAt(p.y, p.x)) * .9); }
float bedAt(vec2 p){ return max(-2.5, .052 * inland(p)) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }
const vec2 LOW = vec2(${bt.x.toFixed(1)}, ${bt.z.toFixed(1)}), SIZE = vec2(${ut.x.toFixed(1)}, ${ut.z.toFixed(1)});
uniform float level, crest; uniform vec3 bore;
/** The long low waves that come in from outside. */
float waveAt(vec2 p, float t){ float w = p.y * .62 - t * 1.25 + .5 * sin(p.x * .21 + t * .13) + .25 * sin(p.x * .57); return crest * (pow(.5 + .5 * sin(w), 7.) * 1.1 + pow(.5 + .5 * sin(w * .61 + 2.), 9.) * .8 - .12); }
/** The one large wave: where it is, how high, how steep. */
float boreAt(vec2 p){ float d = p.y + 1.6 * sin(p.x * .06 + .4) - bore.x; return bore.y * (d > 0. ? exp(-d * d * bore.z) : exp(-d * d * bore.z * .07)); }
`,pi=(i,e={})=>new Jt(...i,{type:on,depthBuffer:!1,minFilter:$t,magFilter:$t,...e}),Uu=[pi(nr),pi(nr)],Fu=[pi(ts),pi(ts)],Ou=[pi(ts,{minFilter:vt,magFilter:vt}),pi(ts,{minFilter:vt,magFilter:vt})],Bu=pi(nr),Sp={minFilter:vt,magFilter:vt,format:Ss,type:Ht.extensions.has("EXT_color_buffer_float")?_n:on},bp=pi(ts,Sp),wp=pi(ts,Sp),Tp=[nr[0]/16,nr[1]/16],Ep=pi(Tp,{format:Ss}),Ap=pi(Tp,{format:Ss}),qt={level:{value:0},crest:{value:.09},front:{value:-20},tower:{value:new _t(0,0,1,0)},push:{value:new _t(0,0,0,0)},erode:{value:1},wild:{value:0},soaked:{value:0},bore:{value:new C(-90,0,1.4)}},ns={sandMap:{value:null},waterMap:{value:null},flowMap:{value:null},marks:{value:Bu.texture},floorMap:{value:bp.texture},bedMap:{value:wp.texture},patchMap:{value:Ep.texture},dt:{value:.005},noise:Ie.noise,time:Ie.time,...qt},ir=(i,e=ns)=>new $e({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:Cu,fragmentShader:`varying vec2 uv_; uniform sampler2D sandMap, waterMap, flowMap, floorMap, bedMap, patchMap, marks, noise; uniform float dt, time, front, erode, wild; uniform vec4 tower, push; ${Nc}
const vec2 E = 1. / vec2(${ts.map(t=>t.toFixed(1)).join(", ")}); const vec2 G = 1. / vec2(${nr.map(t=>t.toFixed(1)).join(", ")}); const float CELL = ${yy.toFixed(6)};
float rand(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
${i}`}),Sy=ir("void main(){ gl_FragColor = vec4(bedAt(LOW + uv_ * SIZE)); }"),by=ir(`
void main(){ vec2 p = LOW + uv_ * SIZE; gl_FragColor = vec4(texture2D(bedMap, uv_).r + texture2D(sandMap, uv_).r + tower.w * 2. * smoothstep(tower.z + .05, tower.z - .12, length(p - tower.xy))); }`),wy=ir(`
void main(){ float most = 0.; for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) most = max(most, abs(texture2D(sandMap, uv_ + (vec2(float(i), float(j)) * 2. - 7.) * G).r)); gl_FragColor = vec4(most); }`),Ty=ir(`
void main(){ float most = 0.; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) most = max(most, texture2D(patchMap, uv_ + vec2(float(i), float(j)) * 16. * G).r); gl_FragColor = vec4(most); }`),Ey=ir(`
void main(){
  float d = texture2D(waterMap, uv_).r;
  // Nothing runs off dry sand.
  if (d <= 0.) { gl_FragColor = vec4(0.); return; }
  float b = texture2D(floorMap, uv_).r;
  vec4 f = texture2D(flowMap, uv_), next = vec4(0.);
  vec2 way[4]; way[0] = vec2(-E.x, 0.); way[1] = vec2(E.x, 0.); way[2] = vec2(0., -E.y); way[3] = vec2(0., E.y);
  for (int i = 0; i < 4; i++) {
    vec2 u = uv_ + way[i];
    if (u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) continue;
    float dn = texture2D(waterMap, u).r, bn = texture2D(floorMap, u).r;
    float gap = b + d - bn - dn;
    float deep = clamp(max(b + d, bn + dn) - max(b, bn), 0., .9);
    next[i] = max(0., f[i] * exp(-dt * (.35 + .012 / max(d, .004))) + dt * 13. * deep * gap / CELL);
  }
  vec2 p = LOW + uv_ * SIZE; vec2 o = p - push.xy; float near = exp(-dot(o, o) * 1.1) * dt * d;
  next.x += max(-push.z, 0.) * near; next.y += max(push.z, 0.) * near; next.z += max(-push.w, 0.) * near; next.w += max(push.w, 0.) * near;
  float sum = (next.x + next.y + next.z + next.w) * dt / CELL;
  gl_FragColor = next * min(1., d / max(sum, 1e-5));
}`),Ay=ir(`
void main(){
  vec4 w = texture2D(waterMap, uv_), f = texture2D(flowMap, uv_);
  float l = texture2D(flowMap, uv_ - vec2(E.x, 0.)).y * step(E.x, uv_.x), r = texture2D(flowMap, uv_ + vec2(E.x, 0.)).x * step(uv_.x, 1. - E.x);
  float t = texture2D(flowMap, uv_ - vec2(0., E.y)).w * step(E.y, uv_.y), b = texture2D(flowMap, uv_ + vec2(0., E.y)).z * step(uv_.y, 1. - E.y);
  float d = max(0., w.r + dt / CELL * (l + r + t + b - f.x - f.y - f.z - f.w));
  float mid = max((w.r + d) * .5, .012);
  vec2 v = clamp(vec2(l - f.x + f.y - r, t - f.z + f.w - b) * .5 / mid, -4., 4.);
  vec2 p = LOW + uv_ * SIZE;
  // Outside the sea does what it wants. At the edges and where the hand holds it, the water follows.
  float k = smoothstep(-7.4, -8.6, p.y) * 9.; k = max(k, smoothstep(9.6, 11.8, abs(p.x)) * 6.);
  k = max(k, smoothstep(front - 1.5, front - 4., p.y + (texture2D(noise, p * .02).r - .5) * 3.) * 2.);
  if (k > 0.) d = mix(d, max(0., level + waveAt(p, time) + boreAt(p) - texture2D(floorMap, uv_).r), 1. - exp(-dt * k));
  // The sand drinks.
  d = max(0., d - dt * .006 * step(d, .03) - dt * .0015);
  float gone = length(v) * smoothstep(.14, .015, d) * smoothstep(.001, .008, d);
  // The first water that comes over dry sand foams.
  gone = max(gone, smoothstep(.015, .09, (d - w.r) / dt) * smoothstep(.06, .015, d) * smoothstep(.001, .006, d));
  gl_FragColor = vec4(d, v, mix(w.a, gone, .3));
}`),Ry=ir(`
void main(){
  vec4 s = texture2D(sandMap, uv_); vec4 w = texture2D(waterMap, uv_); vec4 m = texture2D(marks, uv_);
  vec2 p = LOW + uv_ * SIZE; float r = rand(gl_FragCoord.xy + fract(time) * 531.7);
  float h = s.r, wet = s.g, foam = s.b, turned = s.a;
  // Too steep a slope gives way, damp sand holds more. What one grain loses its neighbour gets.
  float cell = SIZE.x * G.x, run = 0., sum = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 o = i == 0 ? vec2(G.x, 0.) : i == 1 ? vec2(-G.x, 0.) : i == 2 ? vec2(0., G.y) : vec2(0., -G.y);
    vec4 n = texture2D(sandMap, uv_ + o); float gap = n.r - h; sum += n.r;
    float hold = cell * (.58 + .35 * (wet + n.g));
    run += sign(gap) * max(abs(gap) - hold, 0.);
  }
  h += run * .2;
  // The finger: out of the furrow, onto the rim, in lumps.
  float lump = m.r + m.g > 0. || w.r > .002 ? texture2D(noise, p * .9).r * .7 + texture2D(noise, p * 3.1).a * .6 : 0.;
  if (m.r > 0.) { h = min(h, -m.r + (lump - .6) * .012); turned = max(turned, smoothstep(0., .03, m.r)); }
  // Hardly any of it falls into a furrow that is already there.
  h += m.g * (.62 + .62 * lump) * (1. - smoothstep(.045, .10, h)) * (1. - smoothstep(0., .012, m.r)) * mix(.12, 1., smoothstep(-.022, -.004, h));
  turned = max(turned, smoothstep(.012, .05, m.g) * .65 * lump);
  // Water smooths, softens and carries away.
  float d = w.r, fast = length(w.yz), under = smoothstep(.003, .03, d);
  float wash = under * dt * erode * (.35 + 2.1 * min(fast, 1.6));
  h += (sum * .25 - h) * min(.8, wash * 3.); h *= 1. - min(.5, wash * 1.05);
  turned *= 1. - min(1., wash * 2.);
  wet = max(wet, smoothstep(.0008, .006, d));
  float base = 1. - smoothstep(.015, .20, texture2D(bedMap, uv_).r + .055);
  float dry = step(r, .08) / .08;
  if (d < .002) { wet += (max(base, turned * .45) - wet) * dt * .085 * dry; turned -= dt * .012 * dry * step(.0, turned); }
  // Foam is born where the water is shallow and quick, swims with it and is left behind on the sand.
  vec2 back = uv_ - w.yz * dt / SIZE;
  if (d > .002) foam = texture2D(sandMap, back).b;
  float seaward = smoothstep(-8.8, -6.8, p.y);
  // The first edge of the water carries a white line, and where it runs over a rim it breaks.
  float relief = d < .002 || d > .14 ? 0. : abs(h - .25 * (texture2D(sandMap, uv_ + vec2(5., 0.) * G).r + texture2D(sandMap, uv_ - vec2(5., 0.) * G).r + texture2D(sandMap, uv_ + vec2(0., 5.) * G).r + texture2D(sandMap, uv_ - vec2(0., 5.) * G).r));
  foam += dt * seaward * (smoothstep(.05, .22, w.z) * smoothstep(.003, .010, d) * smoothstep(.055, .018, d) * max(lump - .25, 0.) * 5. + smoothstep(.10, .40, fast) * smoothstep(.002, .01, d) * 34. * relief * smoothstep(.14, .03, d));
  foam += dt * (w.a * (w.z > -.03 ? 4.4 : .75) * (1. + wild) + wild * (1.2 * smoothstep(.12, .7, fast) + tower.w * 2.6 * exp(-max(length(p - tower.xy) - tower.z, 0.) * 1.1)) * under) * seaward * smoothstep(.25, .8, w.a + lump * .3 + wild * .3);
  foam *= exp(-dt * (d > .002 ? .52 + 3.6 * smoothstep(.08, .28, d) * (1. - wild) : .95)); foam = clamp(foam, 0., .86);
  gl_FragColor = vec4(clamp(h, -.3, .3), clamp(wet, 0., 1.), foam, clamp(turned, 0., 1.));
}`),zu=1500,sr=new Ys;sr.setAttribute("position",new Ft(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));sr.setIndex([0,1,2,0,2,3]);var Lu=new $n(new Float32Array(zu*4),4),Du=new $n(new Float32Array(zu*4),4);sr.setAttribute("ends",Lu);sr.setAttribute("kind",Du);sr.instanceCount=0;var Rp=new pt(sr,new $e({depthTest:!1,depthWrite:!1,blending:_s,blendEquation:El,blendSrc:Ci,blendDst:Ci,uniforms:{noise:Ie.noise},vertexShader:`attribute vec4 ends, kind; varying vec2 p; varying vec4 e, k; ${Nc}
void main(){ e = ends; k = kind; vec2 a = ends.xy, b = ends.zw; vec2 mid = (a + b) * .5, half_ = abs(a - b) * .5 + kind.x * 2.6; p = mid + position.xy * half_; gl_Position = vec4((p - LOW) / SIZE * 2. - 1., 0., 1.); }`,fragmentShader:`varying vec2 p; varying vec4 e, k; uniform sampler2D noise;
void main(){ vec2 a = e.xy, b = e.zw - a, o = p - a; float t = clamp(dot(o, b) / max(dot(b, b), 1e-6), 0., 1.); float q = length(o - b * t) / k.x;
  q += (texture2D(noise, p * 1.7).r - .5) * .42 * k.w;
  float cut = k.y * (1. - pow(min(q, 1.), 2.4));
  float l = length(b), raw = dot(o, b) / max(l, 1e-4);
  // The sand goes to the sides. One piece of the line joins the next without a lump.
  float side = l < .012 ? 1. : smoothstep(-.016, 0., raw) * smoothstep(l + .016, l, raw);
  float rim = k.z * exp(-pow((q - 1.38) / .36, 2.)) * side;
  gl_FragColor = vec4(q < 1. ? max(cut, 0.0001) : 0., rim, 0., 1.); }`}));Rp.frustumCulled=!1;var Cp=new Gs;Cp.add(Rp);var Cy=new Xs,Nu=[];function Qn(i,e,t,n,{radius:s=.1,depth:r=.06,rim:o=.045,rough:a=1}={}){Nu.push([i,e,t,n,s,r,o,a])}function Pu(i,e,t){tr(i,e[1]),e.reverse(),ns[t].value=e[0].texture}for(let i of[...Uu,...Fu,...Ou,Bu])Ht.setRenderTarget(i),Ht.clear();ns.sandMap.value=Uu[0].texture;ns.waterMap.value=Fu[0].texture;ns.flowMap.value=Ou[0].texture;tr(Sy,wp);var Mp=Ko?.0068:.0043,$o=0;function Ip(i,e){if($o+=i,$o<=0||e&&$o<.028)return;let t=Math.min($o,.05);if($o=0,Ht.setRenderTarget(Bu),Ht.clear(),Nu.length){let s=Nu.splice(0,zu);s.forEach((r,o)=>(Lu.setXYZW(o,r[0],r[1],r[2],r[3]),Du.setXYZW(o,r[4],r[5],r[6],r[7]))),Lu.needsUpdate=Du.needsUpdate=!0,sr.instanceCount=s.length,Ht.render(Cp,Cy)}let n=Math.min(9,Math.ceil(t/Mp));ns.dt.value=Math.min(Mp,t/n),tr(by,bp);for(let s=0;s<n;s++)Pu(Ey,Ou,"flowMap"),Pu(Ay,Fu,"waterMap");ns.dt.value=t,Pu(Ry,Uu,"sandMap"),tr(wy,Ep),tr(Ty,Ap)}var rr={...Ie,...qt,sandMap:ns.sandMap,waterMap:ns.waterMap,roughMap:{value:Ap.texture},mirrorMap:{value:Ic.texture},screen:{value:new ae(1,1)},under:{value:Array.from({length:10},()=>new _t(0,0,1,0))}},Iy=`
varying vec3 at, lies; varying vec2 uv_;
uniform sampler2D sandMap, waterMap, mirrorMap, roughMap; uniform vec2 screen; uniform vec4 under[10], tower; uniform float soaked;
${jt}
${Nc}
vec2 uvOf(vec2 p){ return (p - LOW) / SIZE; }
float inside(vec2 u){ vec2 e = min(u, 1. - u) * SIZE; return smoothstep(0., .5, e.y) * smoothstep(0., 2.2, e.x); }
const vec2 G = 1. / vec2(${nr.map(i=>i.toFixed(1)).join(", ")});
const vec2 E = 1. / vec2(${ts.map(i=>i.toFixed(1)).join(", ")});
float H(vec2 u){ return texture2D(sandMap, u).r; }
/** The colour of the sand at a place with all the light on it. wetness and film come back for the shine. */
vec3 sandAt(vec2 p, float bed, vec2 slope, float in_, vec3 to, float px, float drown, out vec3 n, out float wet, out float film){
  vec2 u = uvOf(p); vec4 s = texture2D(sandMap, u) * in_;
  float rest = 1. - smoothstep(.015, .20, bed + .055); rest = max(rest, .64 * (1. - smoothstep(-.02, .12, bed - soaked)));
  wet = in_ > 0. ? mix(rest, s.g, in_) : rest;
  // Whether there is a furrow or a heap anywhere near.
  bool isRough = in_ > 0. && texture2D(roughMap, u).r > .0008;
  vec2 cell = SIZE * G;
  if (isRough) slope += in_ * vec2(H(u + vec2(G.x, 0.)) - H(u - vec2(G.x, 0.)), H(u + vec2(0., G.y)) - H(u - vec2(0., G.y))) / (2. * cell);
  // Wind has combed the dry part, and nothing is quite flat.
  float near = 1. / (1. + px * 60.);
  vec4 big = texture2D(noise, p * .11), mid_ = texture2D(noise, p * .83), fine = texture2D(noise, p * 3.7);
  float dry = 1. - smoothstep(.05, .6, wet);
  float calm = 1. - clamp(s.a * 2. + abs(s.r) * 22., 0., 1.);
  slope += vec2(.05, .20) * cos((p.y + p.x * .22 + (big.r - .5) * 1.7 + (mid_.r - .5) * .16) * 15.) * dry * calm * smoothstep(.25, .75, big.a) * near;
  slope += (vec2(mid_.r, mid_.a) - .5) * (.20 + .35 * s.a) + (vec2(fine.r, fine.a) - .5) * (.34 + .9 * s.a) * near;
  vec4 g1 = texture2D(noise, p * 1.31), g2 = texture2D(noise, p * 2.7 + .37);
  slope += (vec2(g1.g, g2.g) - .5) * mix(.75, .30, wet) * near;
  n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 dryC = mix(vec3(.47,.315,.180), vec3(.56,.395,.24), big.r * .7 + mid_.a * .3);
  dryC *= .84 + .32 * g1.g; dryC = mix(dryC, vec3(.20,.13,.09), step(.955, g2.g) * near * .6); dryC = mix(dryC, vec3(.92,.84,.72), step(.97, g1.g) * near * .5);
  vec3 wetC = pow(dryC, vec3(1.42)) * vec3(.40,.38,.38);
  float dark = clamp(wet * .95 + s.a * .42 * (1. - wet), 0., 1.);
  vec3 c = mix(dryC, wetC, dark);
  vec3 q = vec3(p.x, bed + s.r, p.y);
  // The low sun: every rim throws its own shadow.
  float lit = 1.; vec2 way = sunDir.xz / max(length(sunDir.xz), .001); float climb = sunDir.y / max(length(sunDir.xz), .001);
  if (isRough && night < .99) {
    float t = .014 + .008 * rand(gl_FragCoord.xy + time);
    for (int i = 0; i < 13; i++) { float over = H(uvOf(p + way * t)) * in_ - s.r - climb * t + dot(way, vec2(0., .052)) * t; lit = min(lit, 1. - smoothstep(-.002, .004 + t * .035, over)); t *= 1.31; }
  }
  lit *= sunOn(q);
  float nl = max(dot(n, sunDir), 0.);
  float open = 1.; if (isRough) { float around = (H(u + vec2(6., 0.) * G) + H(u - vec2(6., 0.) * G) + H(u + vec2(0., 6.) * G) + H(u - vec2(0., 6.) * G)) * .25; open = clamp(1. - (around - s.r) * 11., .32, 1.25); }
  float covered = 1.; for (int i = 0; i < 10; i++) { float o = length(p - under[i].xy) / under[i].z; covered *= 1. - under[i].w * smoothstep(1., .15, o); }
  vec3 light = sunCol * lit * pow(nl, .82) * 1.0 + softLight(q, n) * open * covered;
  light += sunCol * vec3(.10,.055,.03) * (1. - lit) * open; // light that wanders through the sand
  vec3 out_ = c * light;
  // Single grains catch the sun.
  float size = exp2(ceil(log2(max(px * .8, .003)))); vec2 id = floor(p / size); float r1 = rand(id), r2 = rand(id + 71.3);
  vec3 h = normalize(to + sunDir); vec3 gn = normalize(n + (vec3(r1, .5, r2) - .5) * 1.5);
  float spark = pow(max(dot(gn, h), 0.), 900.) * step(.72, rand(id + 13.1)) * (1. - drown) * in_;
  out_ += (sunCol * lit * 5. + vec3(.05,.5,.45) * pool.w * step(length(p - pool.xy), pool.z * 2.2) * 2.) * spark * mix(1., .4, wet);
  film = smoothstep(.72, 1., wet) * (1. - clamp(s.a * 1.6, 0., .9));
  return out_;
}
void main(){
  vec2 p = at.xz; vec2 u = uvOf(p);
  #ifndef OUTER
  // The net is coarse. From where it lies the look goes on to where the sand really is.
  if (tower.w <= 0. && min(u.x, u.y) > 0. && max(u.x, u.y) < 1.) {
    vec3 ray = normalize(eye - at); vec2 lean = ray.xz / max(ray.y, .2);
    for (int i = 0; i < 2; i++) { u = uvOf(p); p = at.xz + lean * clamp((lies.x + dot(lies.yz, p - at.xz) + H(u) + texture2D(waterMap, u).r - at.y) * inside(u), -.12, .12); }
    u = uvOf(p);
  }
  #endif
  float in_ = u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1. ? inside(u) : 0.;
  #ifdef OUTER
  if (boxed > .995) discard;
  #endif
  vec3 to = eye - at; float far = length(to); to /= far;
  float px = far * screen.y / max(to.y, .12);
  #ifdef OUTER
  float bed = bedAt(p); vec2 slope = vec2(bedAt(p + vec2(.2, 0.)), bedAt(p + vec2(0., .2))) / .2 - bed / .2;
  #else
  float bed = lies.x + dot(lies.yz, p - at.xz); vec2 slope = lies.yz;
  #endif
  vec4 w = in_ > 0. ? texture2D(waterMap, u) : vec4(0.);
  float out_ = in_ >= 1. ? 0. : max(level + waveAt(p, time) * smoothstep(60., 10., length(p)) + boreAt(p) - bed, 0.);
  float d = mix(out_, w.r, in_); vec2 v = w.yz * in_;
  float under_ = smoothstep(.0015, .016, d);
  // The skin of the water.
  float k = 1. / (1. + px * 10.);
  vec2 wn = vec2(0.);
  if (d > .001) {
    vec2 a = p * vec2(.055,.10) + time * vec2(.012, .028), b = p * vec2(.17,.31) + time * vec2(-.02, .045), c = p * vec2(.61, .93) + vec2(time * .06, time * .07);
    float open_ = smoothstep(.0, .5, d);
    wn = (texture2D(noise, a).ra - .5) * .42 * open_ + (texture2D(noise, b).ar - .5) * (.12 + .30 * open_) + (texture2D(noise, c).ra - .5) * (.10 + .10 * open_) * k;
    wn += v * .02;
    if (in_ > 0.) { vec2 o = E * 1.0; vec2 q = vec2(
      H(u + vec2(o.x, 0.)) + texture2D(waterMap, u + vec2(o.x, 0.)).r - H(u - vec2(o.x, 0.)) - texture2D(waterMap, u - vec2(o.x, 0.)).r,
      H(u + vec2(0., o.y)) + texture2D(waterMap, u + vec2(0., o.y)).r - H(u - vec2(0., o.y)) - texture2D(waterMap, u - vec2(0., o.y)).r) / (2. * o * SIZE) + slope;
      wn += q * 1.7 * in_ * smoothstep(-8.6, -6.6, p.y); }
    if (bore.y > .01) wn.y += (1. - in_) * (boreAt(p + vec2(0., .2)) - boreAt(p - vec2(0., .2))) * 2.;
    wn *= mix(1., .35, smoothstep(30., 220., far));
  }
  vec3 n; float wet, film;
  vec2 bent = p - wn * min(d, .5) * .7;
  vec3 gone = exp(-d * vec3(4.4, 1.05, .95) * (1. + .5 / max(to.y, .3)));
  bent = mix(p, bent, under_);
  vec3 c = vec3(0.); n = vec3(0., 1., 0.); wet = film = 0.;
  // Nobody sees the ground where the water is deep.
  if (gone.z > .012) c = sandAt(bent, bed + dot(slope, bent - p), slope, in_, to, px, under_, n, wet, film);
  vec3 skin = normalize(vec3(-wn.x, 1., -wn.y));
  vec3 shine = normalize(mix(mix(n, vec3(0.,1.,0.), film * .86), skin, under_));
  float lit = sunOn(at);
  if (d > .001) {
    // Light bundles on the ground, and the deeper the greener.
    float web = texture2D(noise, p * .13 + wn * .12 + time * vec2(.012, .008)).b * texture2D(noise, p * .11 - time * vec2(.010, .007) + .3).b;
    c *= mix(1., .80 + 1.1 * pow(1. - web, 4.) * lit * (1. - night), under_ * exp(-d * 1.2) * smoothstep(.01, .10, d));
    vec3 body = vec3(.012,.155,.150) * (zenith * .9 + horizon * .55 + sunCol * .13 * lit + TEAL * pool.w * .5 * exp(-max(length(p - pool.xy) - pool.z, 0.) * .5));
    body += night * vec3(.001,.014,.022) + boxed * (TEAL * .050 + vec3(.0,.012,.02));
    float crestLight = max(dot(normalize(vec3(-sunDir.x, 0., -sunDir.z)), vec3(skin.x, 0., skin.z)), 0.);
    body += vec3(.03,.42,.34) * sunCol * crestLight * .55 * smoothstep(.05, .4, d);
    c = mix(c, c * gone + body * (1. - gone), under_);
  }
  // The shine: the sky, the things that stand there, and the sun itself.
  float glossy = max(film * .92, under_);
  if (glossy > .01) {
    float edge = .025 + .975 * pow(max(1. - max(dot(shine, to), 0.), 0.), 5.);
    edge = mix(edge * .8, edge, under_);
    vec3 r = reflect(-to, shine); r.y = abs(r.y) + .01; r = normalize(r);
    vec3 back = skyAt(r); if (far < 130.) back = mix(back, skyFull(r), .4);
    vec2 suv = gl_FragCoord.xy * screen + vec2(shine.x, -shine.z) * vec2(.16, .22); vec4 m = texture2D(mirrorMap, vec2(1. - suv.x, suv.y));
    float hit = clamp(m.a, 0., 1.);
    back = back * (1. - hit) + m.rgb;
    back = min(back, vec3(24.));
    c = mix(c, c * (1. - edge) + back * edge, glossy);
    vec3 h = normalize(to + sunDir); float nh = max(dot(shine, h), 0.);
    float sharp = mix(1800., 260., clamp(px * 14., 0., 1.));
    c += sunCol * lit * glossy * (pow(nh, sharp) * 7. + pow(nh, 60.) * .10) * (.25 + 3. * edge) * (1. - night * .3);
    // Lamp and beams lie on the water as long broken paths.
    vec3 v2 = lampAt - at; float l = length(v2); v2 /= l; vec3 h2 = normalize(to + v2);
    c += GOLD * lamp * glossy * pow(max(dot(shine, h2), 0.), 240.) * 4.5 / (1. + l * .05);
  }
  // Foam: a net of bubbles that swims with the water, drawn twice and faded over so that it never tears.
  float f = in_ > 0. ? texture2D(sandMap, u).b * in_ : 0.;
  f += (1. - in_) * smoothstep(.30, .0, d) * smoothstep(.0, .02, d) * .55 * smoothstep(120., 20., far);
  if (p.y < -6.) { float top = smoothstep(.02, .10, waveAt(p, time)) * smoothstep(.55, .85, texture2D(noise, p * vec2(.13, .5) + time * .01).r + .12) * smoothstep(-6., -9., p.y); f += top * .45 * step(.05, d); }
  if (bore.y > .1) { float roll = boreAt(p); f += (1. - in_ * .5) * smoothstep(.62, .95, roll / max(bore.y, .01)) * smoothstep(.1, .5, bore.y) * (.5 + .8 * texture2D(noise, p * vec2(.09, .3)).r); }
  if (f > .01) {
    float t1 = fract(time * .5), t2 = fract(time * .5 + .5);
    vec2 curl = (texture2D(noise, p * .16).ra - .5) * .9;
    vec2 o1 = p + curl - v * t1 * .8, o2 = p + curl - v * t2 * .8 + 3.3;
    vec2 b1 = vec2(texture2D(noise, o1 * .17).b, texture2D(noise, o1 * .56).b), b2 = vec2(texture2D(noise, o2 * .17).b, texture2D(noise, o2 * .56).b);
    vec2 cells = mix(b1, b2, abs(t1 * 2. - 1.)); float fizz = texture2D(noise, p * 2.6 - v * t1 * .4).b;
    float thick = f * (.72 + .7 * texture2D(noise, p * .33 - v * t1 * .3).a);
    float web = cells.x * .55 + cells.y * .33 + fizz * .22;
    float a = smoothstep(web - .02, web + .20, thick * .95 - .05) * smoothstep(.02, .16, f);
    float puff = clamp((thick - web) * 1.6, 0., 1.);
    vec3 fn = normalize(vec3((fizz - .5) * .8 + curl.x * .5 + (cells.y - .5) * .5, 1., (texture2D(noise, p * 2.6 + .4).b - .5) * .8 + curl.y * .5) + vec3(n.x, 0., n.z) * .5);
    vec3 white = mix(vec3(.62,.70,.68), vec3(.90,.90,.87), puff) * (sunCol * lit * (.10 + .74 * max(dot(fn, sunDir), 0.)) + softLight(at, fn) * 1.05);
    c = mix(c * (1. - .35 * smoothstep(web - .25, web, thick * .95 - .05) * (1. - under_ * .5)), white, a * mix(.62, .96, puff));
    // Its small shadow on the sand makes it thick.
  }
  c = haze(c, at);
  gl_FragColor = vec4(c, 1.);
}`,Py=`
varying vec3 at, lies; varying vec2 uv_; uniform sampler2D sandMap, waterMap, noise; uniform float time;
${Nc}
void main(){
  vec2 p = position.xz; vec2 u = (p - LOW) / SIZE; float b = bedAt(p), y;
  #ifdef OUTER
  float s = inland(p); float wide = smoothstep(14., 24., abs(p.x));
  b += wide * (smoothstep(4., 60., s) * (5. + 13. * texture2D(noise, p * .0023).r) * (.35 + texture2D(noise, p * .007 + .2).a) + smoothstep(25., 210., s) * (30. + 90. * pow(texture2D(noise, p * .00105 + .13).r, 1.6)) + smoothstep(2.5, 9., s) * 1.5 * texture2D(noise, p * .03).r);
  y = max(b, level + waveAt(p, time) * smoothstep(60., 10., length(p)) + boreAt(p));
  #else
  vec2 e = min(u, 1. - u) * SIZE; float in_ = smoothstep(0., .5, e.y) * smoothstep(0., 2.2, e.x);
  float d = mix(max(level + waveAt(p, time) + boreAt(p) - b, 0.), texture2D(waterMap, u).r, in_);
  y = b + texture2D(sandMap, u).r * in_ + d;
  lies = vec3(b, vec2(bedAt(p + vec2(.1, 0.)), bedAt(p + vec2(0., .1))) / .1 - b / .1);
  #endif
  at = vec3(p.x, y, p.y); uv_ = u; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.);
}`,Pp=(i={})=>new $e({defines:i,uniforms:rr,vertexShader:Py,fragmentShader:Iy}),Jo=new pn(ut.x,ut.z,Ko?360:560,Ko?240:384).rotateX(-Math.PI/2).translate(bt.x+ut.x/2,0,bt.z+ut.z/2),Lp=new pt(Jo,Pp()),Pc=new Map([[1,Jo.index]]);function Dp(i){if(!Pc.has(i)){let{widthSegments:e,heightSegments:t}=Jo.parameters,n=[];for(let s=0;s<t;s+=i)for(let r=0;r<e;r+=i){let[o,a]=[s*(e+1)+r,(s+i)*(e+1)+r];n.push(o,a,o+i,a,a+i,o+i)}Pc.set(i,new Ft(new Uint32Array(n),1))}Jo.index!==Pc.get(i)&&Jo.setIndex(Pc.get(i))}Lp.frustumCulled=!1;Dt.add(Lp);var Np=(()=>{let i=(l,c,h,d)=>{let u=[l];for(let f=l,m=h;Math.abs(f)<Math.abs(c);m*=d)u.push(f+=Math.sign(c-l)*m);return u},e=[...i(bt.x,-520,.6,1.07).reverse(),...Array.from({length:39},(l,c)=>bt.x+(c+1)*ut.x/40),...i(bt.x+ut.x,520,.6,1.07)],t=[...i(bt.z,-640,.4,1.055).reverse(),...Array.from({length:27},(l,c)=>bt.z+(c+1)*ut.z/28),...i(bt.z+ut.z,90,.6,1.12)],n=[];for(let l of t)for(let c of e)n.push(c,0,l);let s=[],r=(l,c)=>l>bt.x&&l<bt.x+ut.x&&c>bt.z&&c<bt.z+ut.z;for(let l=0;l<t.length-1;l++)for(let c=0;c<e.length-1;c++){if(r((e[c]+e[c+1])/2,(t[l]+t[l+1])/2))continue;let h=l*e.length+c;s.push(h,h+e.length,h+1,h+1,h+e.length,h+e.length+1)}let o=new Tt;o.setAttribute("position",new je(n,3)),o.setIndex(s);let a=new pt(o,Pp({OUTER:1}));return a.frustumCulled=!1,Dt.add(a),a})();var Up={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},or=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function Fp(i,e,t,n=()=>{}){let s=or("p","together-line");s.setAttribute("aria-live","polite");let r=or("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Up.en,...t.en},l,c=0,h=!0,d=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))};r.onclick=()=>{e.wake(),h=e.toggle(),d()};function u(m){let[v]=m.map(g=>g.slice(0,2).toLowerCase()).filter(g=>t[g]);o=v??"en",a={...Up[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](f.fill):a[l]),d(),n(o,a)}let f={fill:{},get language(){return o},of:m=>a[m],async say(m,{seconds:v,at:g="low",fill:p={}}={}){let _=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),_!==c))return;if(!(m in a))throw new Error(`No line is called ${m}`);l=m,f.fill=p;let y=typeof a[m]=="function"?a[m](p):a[m];s.dataset.at=g,s.textContent=y,s.classList.add("shown");let M=v??Math.max(3.2,1.6+y.length*.062);M!==1/0&&(await i.wait(M),_===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:m,again:v=()=>location.reload()}={}){f.hush(),e.rest?.(),await fp(i,{from:m});let g=or("div","together-end"),p=or("button","together-ask",{type:"button",textContent:a.truth}),_=or("button","together-again",{type:"button",textContent:a.again,hidden:!0}),y=or("dialog","together-truth"),M=or("button","together-back",{type:"button",textContent:a.back}),E=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});y.append(E,...a.truth_.map(x=>Object.assign(document.createElement("p"),{textContent:x})),M),y.setAttribute("aria-label",a.truth),g.append(p,_),document.body.append(g,y),requestAnimationFrame(()=>g.classList.add("shown"));let S=!0;p.onclick=()=>{S=!1,y.showModal(),E.focus({preventScroll:!0}),y.scrollTop=0},M.onclick=()=>y.close(),y.oncancel=x=>x.stopPropagation(),y.addEventListener("keydown",x=>x.key==="Escape"&&(x.preventDefault(),y.close())),y.onclose=()=>S=!0,_.onclick=v,await i.wait(6.5),await i.until(()=>S),f.isOver=!0,globalThis.ascent?.finished().catch(x=>console.warn(x.message)),_.hidden=!1}};for(let m of Object.values(t))m.truth_??=m.truth,delete m.truth;return globalThis.ascent?ascent.onLanguages(u):u(navigator.languages),f}function Bp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Op(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let m=Op(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Op(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+d,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ly=new Float64Array(1),qb=new Int32Array(Ly.buffer);var $r=(i,e,t)=>Math.sqrt(i*i+e*e+t*t),un=(i,e,t,n)=>(s,r,o)=>$r(s-i,r-e,o-t)-n,Mt=(i,e,t,n,s,r)=>(o,a,l)=>{let[c,h,d]=[(o-i)/n,(a-e)/s,(l-t)/r],u=$r(c,h,d);return(u-1)*u/($r(c/n,h/s,d/r)||1e-6)},dt=([i,e,t],[n,s,r],o,a=o)=>{let[l,c,h]=[n-i,s-e,r-t],d=l*l+c*c+h*h;return(u,f,m)=>{let v=Math.min(1,Math.max(0,((u-i)*l+(f-e)*c+(m-t)*h)/d));return $r(u-i-l*v,f-e-c*v,m-t-h*v)-o-(a-o)*v}},zp=(i,e,t,n,s,r,o=.02)=>(a,l,c)=>{let[h,d,u]=[Math.abs(a-i)-n+o,Math.abs(l-e)-s+o,Math.abs(c-t)-r+o];return $r(Math.max(h,0),Math.max(d,0),Math.max(u,0))+Math.min(Math.max(h,d,u),0)-o};function Qt(i,e,t,n){let s=[0,1,2].map(y=>Math.ceil((t[y]-e[y])/n)+1),r=(y,M,E)=>{let S=1e3;for(let[x,,T]of i){let P=x(y,M,E);if(!T)S=Math.min(S,P);else{let R=Math.max(T-Math.abs(S-P),0)/T;S=Math.min(S,P)-R*R*T*.25}}return S},[o,a,l]=s,c=new Float32Array(o*a*l);for(let y=0,M=0;y<l;y++)for(let E=0;E<a;E++)for(let S=0;S<o;S++,M++)c[M]=r(e[0]+S*n,e[1]+E*n,e[2]+y*n);let h=(y,M,E)=>E*o*a+M*o+y,d=new Int32Array(c.length).fill(-1),u=[],f=[];for(let y=0;y<l-1;y++)for(let M=0;M<a-1;M++)for(let E=0;E<o-1;E++){let S=0,x=[];for(let R=0;R<8;R++){let N=c[h(E+(R&1),M+(R>>1&1),y+(R>>2))];x.push(N),N<0&&S++}if(S===0||S===8)continue;let T=[0,0,0],P=0;for(let R=0;R<8;R++)for(let N of[1,2,4]){if(R&N)continue;let[F,D]=[x[R],x[R|N]];if(F<0==D<0)continue;let O=F/(F-D);T[0]+=(R&1)+(N===1?O:0),T[1]+=(R>>1&1)+(N===2?O:0),T[2]+=(R>>2)+(N===4?O:0),P++}d[h(E,M,y)]=u.length/3,u.push(e[0]+(E+T[0]/P)*n,e[1]+(M+T[1]/P)*n,e[2]+(y+T[2]/P)*n)}let m=(y,M,E,S,x)=>{y<0||M<0||E<0||S<0||(x?f.push(y,E,M,y,S,E):f.push(y,M,E,y,E,S))};for(let y=1;y<l-1;y++)for(let M=1;M<a-1;M++)for(let E=1;E<o-1;E++){let S=c[h(E,M,y)]<0;S!==c[h(E+1,M,y)]<0&&m(d[h(E,M-1,y-1)],d[h(E,M,y-1)],d[h(E,M,y)],d[h(E,M-1,y)],!S),S!==c[h(E,M+1,y)]<0&&m(d[h(E-1,M,y-1)],d[h(E-1,M,y)],d[h(E,M,y)],d[h(E,M,y-1)],!S),S!==c[h(E,M,y+1)]<0&&m(d[h(E-1,M-1,y)],d[h(E,M-1,y)],d[h(E,M,y)],d[h(E-1,M,y)],!S)}let v=new Float32Array(u.length),g=new Float32Array(u.length),p=n*.3;for(let y=0;y<u.length;y+=3){let[M,E,S]=[u[y],u[y+1],u[y+2]],x=r(M,E,S),T=[r(M+p,E,S)-r(M-p,E,S),r(M,E+p,S)-r(M,E-p,S),r(M,E,S+p)-r(M,E,S-p)],P=$r(...T)||1;for(let N=0;N<3;N++)v[y+N]=T[N]/P,u[y+N]-=T[N]/P*x;[M,E,S]=[u[y],u[y+1],u[y+2]];let R=1e3;for(let[N,F]of i){let D=N(M,E,S);D<=R+1e-4&&(R=D,g.set(typeof F=="function"?F(M,E,S):F,y))}}let _=new Tt;return _.setAttribute("position",new je(u,3)),_.setAttribute("normal",new Ft(v,3)),_.setAttribute("color",new Ft(g,3)),_.setIndex(f),_}function Mn(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(typeof e=="function"?e(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s)):e,s*3);return i.setAttribute("color",new Ft(n,3)),i}var ar=({gloss:i=.12,glows:e=0,side:t=kn}={})=>new $e({side:t,uniforms:{...Ie,gloss:{value:i},glows:{value:e}},vertexShader:"attribute vec3 color; varying vec3 at, n, c; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 at, n, c; uniform float gloss, glows; ${jt}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at);
  float lit = sunOn(at + m * .05), nl = dot(m, sunDir);
  vec3 light = sunCol * (lit * max(nl * .85 + .15, 0.)) + softLight(at, m);
  { vec3 v = lampAt - at; float l = length(v); light += vec3(1.,.66,.34) * lamp * .30 * (dot(m, v / l) * .5 + .5) / (1. + l * l * .012) * (1. - boxed); }
  float edge = pow(max(1. - max(dot(m, to), 0.), 0.), 3.);
  float grain = .94 + .12 * rand(floor(at.xy * 220.) + floor(at.z * 220.));
  vec3 o = c * light * grain + c * glows;
  o += skyAt(reflect(-to, m)) * edge * (.18 + gloss) + sunCol * lit * edge * max(-dot(to, sunDir) + .2, 0.) * .5;
  o += sunCol * lit * pow(max(dot(normalize(to + sunDir), m), 0.), 40.) * gloss * 1.6;
  gl_FragColor = vec4(haze(o, at), 1.);
}`});function Ts(i,{hasShadow:e=!0,isMirrored:t=!0}={}){return i.traverse(n=>{e&&n.layers.enable(Iu),t&&n.layers.enable(es)}),i}var At=(i,e)=>new pt(i,e),Jr=(...i)=>new An().add(...i),As=ar(),Wu=ar({gloss:.6}),[Es,Dy,Dn,jo,Uc,kp,ku,Fi]=[[.035,.06,.13],[.42,.095,.04],[.82,.8,.76],[.68,.36,.24],[.13,.13,.15],[.9,.55,.12],[.36,.2,.09],[.015,.015,.02]],mt=(()=>{let i=At(Qt([[Mt(0,.62,-.02,.25,.27,.22),Es],[Mt(0,.93,-.16,.25,.24,.17),Es,.16],[dt([.22,1,-.15],[.35,.72,0],.085,.075),Es,.06],[dt([.35,.72,0],[.26,.6,.24],.075,.06),Es,.05],[un(.24,.59,.29,.062),jo,.02],[dt([-.11,.5,.02],[-.15,.55,.46],.115,.09),Uc,.05],[dt([-.15,.55,.46],[-.17,.12,.64],.088,.065),Uc,.04],[dt([.11,.5,.02],[.14,.53,.44],.115,.09),Uc,.05],[dt([.14,.53,.44],[.24,.12,.7],.088,.065),Uc,.04],[Mt(-.18,.07,.72,.075,.07,.14),ku,.03],[Mt(.26,.07,.78,.075,.07,.14),ku,.03],[Mt(0,1.12,-.15,.125,.075,.12),Dy,.02],...[.62,.76,.9].map(d=>[un(.03,d,.205-Math.max(0,d-.62)*.75,.02),kp])],[-.5,-.05,-.45],[.5,1.3,1],.026),As),e=At(Qt([[Mt(0,.17,0,.135,.16,.14),jo],[un(0,.155,.15,.036),[.75,.3,.2],.03],[un(-.135,.17,0,.035),jo,.02],[un(.135,.17,0,.035),jo,.02],[Mt(0,.045,.06,.125,.15,.095),Dn,.03],[Mt(-.045,.108,.142,.05,.024,.026),Dn,.012],[Mt(.045,.108,.142,.05,.024,.026),Dn,.012],[Mt(-.13,.16,-.04,.03,.09,.07),Dn,.02],[Mt(.13,.16,-.04,.03,.09,.07),Dn,.02],[Mt(0,.14,-.1,.12,.12,.07),Dn,.02],[dt([-.082,.232,.115],[-.03,.238,.13],.013),Dn],[dt([.082,.232,.115],[.03,.238,.13],.013),Dn],[un(-.052,.195,.126,.014),Fi],[un(.052,.195,.126,.014),Fi]],[-.2,-.15,-.22],[.2,.38,.24],.0125),As),t=At(Qt([[Mt(0,.09,-.02,.2,.062,.2),Es],[Mt(0,.03,0,.158,.05,.162),Es,.03],[Mt(0,.012,.13,.13,.014,.1),Fi,.01],[un(0,.052,.165,.021),kp]],[-.24,-.05,-.26],[.24,.2,.28],.0135),As),n=At(Qt([[dt([0,0,0],[-.13,-.27,.15],.085,.072),Es],[dt([-.13,-.27,.15],[.03,-.17,.39],.072,.06),Es,.05],[un(.045,-.155,.43,.062),jo,.02]],[-.3,-.42,-.14],[.2,.14,.55],.021),As),s=Jr(At(Mn(new ps([[.001,0],[.052,0],[.058,.012],[.062,.115],[.056,.115],[.052,.085],[.001,.085]].map(([d,u])=>new ae(d,u)),28),(d,u)=>u>.105?[.05,.16,.42]:Math.hypot(d,0)<.0515&&u>.08&&u<.09?[.22,.07,.015]:[.85,.85,.8]),ar({gloss:.7,side:Pt})),At(Mn(new ms(.036,.009,8,20).translate(-.07,.06,0),[.85,.85,.8]),Wu)),r=(()=>{let d=new pn(.64,1,44,30),{position:u}=d.attributes,f=[[.42,.5],[.3,.33],[.06,.3],[-.16,.46],[-.3,.8],[-.42,1.2],[-.47,1.36]];for(let m=0;m<u.count;m++){let v=(u.getY(m)+.5)*(f.length-1.001),g=Math.floor(v),[p,_]=[f[g],f[g+1]],y=u.getX(m);u.setXYZ(m,y,Ye(p[1],_[1],v-g)-.035*Math.cos(y/.64*Math.PI),Ye(p[0],_[0],v-g))}return d.computeVertexNormals(),At(Mn(d,m=>Math.floor((m+.32)/.0915)%2?[.86,.82,.72]:[.62,.1,.055]),ar({side:Pt}))})(),o=(d,u,f=.024)=>{let[m,v]=[new C(...d),new C(...u)],g=Mn(new Jn(f*2,m.distanceTo(v),f*1.5),ku),p=At(g,As);return p.position.lerpVectors(m,v,.5),p.quaternion.setFromUnitVectors(new C(0,1,0),v.sub(m).normalize()),p},a=Jr(r,...[-.35,.35].flatMap(d=>[o([d,0,.56],[d,1.42,-.5]),o([d,.52,.45],[d,0,-.5]),o([d,.03,.55],[d,.03,-.5])]),o([-.36,1.38,-.48],[.36,1.38,-.48]),o([-.36,.5,.43],[.36,.5,.43]),o([-.36,.03,-.48],[.36,.03,-.48])),l=Jr(i,e,n,a);e.position.set(0,1.17,-.13),e.add(t),t.position.set(0,.275,-.005),t.rotation.x=-.12,n.position.set(-.22,1,-.13),n.add(s);let c=new C(.05,-.16,.48);s.position.copy(c),l.scale.setScalar(1.12),Ts(l),Dt.add(l);let h={at:[4,-1.6],turn:-.75,look:0,sip:0,up:0,lift:0,point:0,float:0,nod:0};return Object.assign(h,{all:l,head:e,cap:t,cup:s,step(d,u,f){let[m,v]=h.at,g=yn(m,v),p=f>g+.12;h.float=Lt(h.float,p?1:0,d,2.2);let _=Math.max(g,f-.16);h.y=Lt(h.y??g,_,d,3.2);let y=h.float;l.position.set(m+Math.sin(u*.37)*.25*y,h.y+Math.sin(u*1.5)*.05*y,v+Math.sin(u*.29+1)*.14*y),l.rotation.set(Math.sin(u*1.2)*.055*y,h.turn+Math.sin(u*.4)*.22*y,Math.sin(u*1.5+.8)*.06*y);let M=Math.sin(u*1.4)*.012;i.scale.set(1,1+M*.4,1+M),e.rotation.set(-h.up*.62+h.sip*.02+M+h.nod*.3,h.look,Math.sin(u*.5)*.03),n.rotation.set(-h.sip*.62-h.lift*1.25+h.point*.1,-h.point*.2,h.point*.9+h.sip*.18),s.rotation.set(h.sip*1+h.lift*1.25,0,-h.sip*.18-h.point*.9),s.position.copy(c),s.position.y+=(h.cupUp??0)+(h.cupUp?Math.sin(u*3)*.02:0),t.position.y=.275+(h.capUp??0),t.rotation.y=(h.capUp??0)*3.2,t.rotation.z=Math.sin((h.capUp??0)*5)*.4}})})(),Ny=Qt([[Mt(0,.27,0,.095,.095,.19),(i,e,t)=>e>.292-t*.12?t<-.15?Fi:[.36,.41,.48]:Dn],[dt([0,.29,-.14],[0,.31,-.31],.045,.02),(i,e,t)=>t<-.24?Fi:[.36,.41,.48],.05],[dt([0,.31,.12],[0,.42,.17],.06,.048),Dn,.06]],[-.13,.13,-.36],[.13,.5,.25],.0155),Uy=Qt([[Mt(0,.02,0,.056,.055,.066),Dn],[dt([0,.01,.055],[0,-.005,.135],.019,.009),[.95,.5,.05],.01],[un(-.045,.036,.03,.011),Fi],[un(.045,.036,.03,.011),Fi]],[-.08,-.06,-.09],[.08,.1,.16],.0075),Fy=Mn(new Ai(.008,.008,.2,6).translate(0,.1,0),[.9,.42,.06]),Oy=(()=>{let i=new pn(.62,.2,10,3).rotateX(-Math.PI/2).translate(.31,0,0),{position:e}=i.attributes;for(let t=0;t<e.count;t++){let n=e.getX(t),s=n/.62;e.setXYZ(t,n,Math.sin(s*2.6)*.07,e.getZ(t)*(1-s*s*.75)-s*s*.16+.02)}return i.computeVertexNormals(),Mn(i,t=>t>.5?Fi:[.5,.55,.62])})(),By=ar({side:Pt}),Oi=Array.from({length:4},(i,e)=>{let t=At(Uy,Wu);t.position.set(0,.43,.18);let n=[0,1].map(()=>At(Fy,As));n.forEach((a,l)=>a.position.set(l?.035:-.035,0,0));let s=[1,-1].map(a=>{let l=At(Oy,By);return l.position.set(a*.05,.33,.02),l.scale.set(a*.001,1,1),l}),r=Ts(Jr(At(Ny,As),t,...n,...s));r.scale.setScalar(1.25+e%3*.08),Dt.add(r);let o={all:r,home:[0,0],x:0,y:0,z:0,turn:e*1.7,look:0,wish:0,up:0,upWish:0,flight:0,isAway:!1,t:0,seed:e*1.37,next:1+e};return o.scare=()=>o.isAway?!1:(o.isAway=!0,o.t=0,!0),o.step=(a,l,c)=>{o.t+=a,o.flight=Lt(o.flight,o.isAway?1:0,a,o.isAway?3:1.6);let h=De(o.flight),[d,u]=o.home,f=Math.max(yn(d,u),c-.12),m=l*(.42+e%2*.07)+o.seed*2,v=5.5+e*.8,[g,p,_]=[Math.sin(m)*v,4.4+e*.5+Math.sin(l*.7+e)*.4,-7.5+Math.cos(m)*3.4];r.position.set(Ye(d,g,h),Ye(f,p,h),Ye(u,_,h)),(o.next-=a)<0&&(o.next=1.2+Math.random()*3,o.wish=(Math.random()-.5)*2.2),o.look=Lt(o.look,o.upWish?0:o.wish,a,14),o.up=Lt(o.up,o.upWish,a,12),t.rotation.set(-o.up*.95,o.look*(1-h),o.up*.35*(e%2?1:-1)),r.rotation.set(0,Ye(o.turn,m+Math.PI/2,h),h*.28);let y=Math.sin(l*(Et?5:11)+o.seed)*(o.t<2.2||Math.sin(l*.6+o.seed)>.2?.75:.12);s.forEach((M,E)=>{M.scale.x=(E?-1:1)*Math.max(.001,h)*1.15,M.rotation.z=(E?-1:1)*y*h});for(let M of n)M.scale.y=Math.max(.05,1-h)},o}),se=(()=>{let i=[.78,.13,.03],e=ar({gloss:.6,glows:.1}),t=e,n=At(Qt([[Mt(0,.09,0,.13,.062,.09),(h,d)=>d<.07?[.85,.42,.2]:i],[dt([-.045,.12,.06],[-.055,.185,.075],.011),i,.02],[dt([.045,.12,.06],[.055,.185,.075],.011),i,.02],[un(-.056,.2,.077,.027),Dn],[un(.056,.2,.077,.027),Dn],[un(-.056,.203,.095,.014),Fi],[un(.056,.203,.095,.014),Fi]],[-.17,0,-.13],[.17,.25,.14],.0105),e),s=Qt([[dt([0,0,0],[.09,.02,.06],.017),i],[Mt(.125,.045,.09,.043,.055,.036),i,.02],[dt([.115,.08,.1],[.095,.13,.105],.018,.006),i,.01],[dt([.145,.08,.1],[.155,.13,.105],.02,.006),i,.01]],[-.03,-.03,-.03],[.2,.15,.15],.0095),r=[1,-1].map(h=>{let d=At(s,e);return d.position.set(h*.1,.09,.04),d.scale.x=h,d}),o=Qt([[dt([0,0,0],[.09,.05,0],.012),i],[dt([.09,.05,0],[.15,-.075,0],.012,.005),i,.01]],[-.03,-.1,-.03],[.18,.08,.03],.01),a=[1,-1].flatMap(h=>[-.05,0,.05].map(d=>{let u=At(o,t);return u.position.set(h*.095,.08,d),u.scale.x=h,u}));for(let h of[...r,...a])h.material.side=Pt;let l=Ts(Jr(n,...r,...a));l.scale.setScalar(1.7),Dt.add(l);let c={all:l,x:2,z:1.4,y:0,isHeld:!1,go:void 0,speed:0,wave:0,turn:0,walked:0,rest:2};return Object.assign(c,{step(h,d){if(!c.isHeld){if(c.go){let[f,m]=[c.go[0]-c.x,c.go[1]-c.z],v=Math.hypot(f,m);c.speed=Lt(c.speed,v<.06?0:c.haste??.8,h,9);let g=Math.min(1,c.speed*h/(v||1));c.x+=f*g,c.z+=m*g,c.walked+=c.speed*h,v<.06&&(c.go=void 0),c.turn=Lt(c.turn,qe(Math.atan2(-m*Math.sign(f||1),Math.abs(f)),-.7,.7),h,8)}else c.speed=Lt(c.speed,0,h,9);c.y=yn(c.x,c.z)}let u=Math.min(1,c.speed);l.position.set(c.x,c.y+Math.abs(Math.sin(c.walked*24))*.02*u,c.z),l.rotation.set(0,c.turn,Math.sin(c.walked*24)*.07*u),a.forEach((f,m)=>f.rotation.z=Math.sin(c.walked*26+m*2.1)*.5*u*(m<3?1:-1)),r.forEach((f,m)=>f.rotation.z=(m?-1:1)*(Math.sin(d*1.6+m)*.08+c.wave*(.75+Math.sin(d*13+m*2)*.35)))}})})(),ct=(()=>{let i=(n,s,r)=>{let o=.75+.35*Math.sin(s*31+Math.sin(n*60)*2)*Math.sin(s*7);return[.4*o,.275*o,.17*o]},e=Ts(At(Qt([[dt([0,0,0],[.02,.5,.01],.022,.04),i],[dt([.02,.5,.01],[-.03,1.05,.02],.04,.046),i,.03],[dt([-.03,1.05,.02],[.03,1.5,0],.046,.036),i,.03],[dt([-.02,.98,.02],[.15,1.2,.05],.028,.015),i,.03]],[-.12,-.05,-.08],[.2,1.58,.12],.0155),As));Dt.add(e);let t={one:e,x:-.6,z:.8,lean:.42,bow:0,down:.05,y:0,vx:0,vz:0};return Object.assign(t,{step(n,s){t.y=Lt(t.y,t.down,n,20),e.position.set(t.x,yn(t.x,t.z)-t.y,t.z),t.vx=Lt(t.vx,0,n,5),t.vz=Lt(t.vz,0,n,5),e.rotation.set(.3+qe(t.vz*.05,-.3,.3),0,-t.lean-qe(t.vx*.06,-.35,.35)+Math.sin(s*.9)*.006,"XZY")}})})();function Hp(i){let e=[Qt([[Mt(0,0,0,1,.55,.75),Dn]],[-1.2,-.8,-1],[1.2,.8,1],.24)],t=Qt(Array.from({length:5},(a,l)=>[dt([0,0,0],[Math.sin(l*1.2566)*1,0,Math.cos(l*1.2566)*1],.3,.13),(c,h,d)=>Math.sin(Math.hypot(c,d)*24)>.3?[.9,.42,.16]:[.82,.24,.07],.25]),[-1.3,-.4,-1.3],[1.3,.4,1.3],.07),n=Qt([[Mt(0,0,0,1,.36,.85),(a,l,c)=>Math.sin(Math.atan2(a,c+.9)*26)>0?[.85,.66,.55]:[.8,.46,.38]],[zp(0,0,-.78,.35,.1,.16,.08),[.8,.5,.42],.1]],[-1.1,-.5,-1.1],[1.1,.5,1],.075),s=[],r=5,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<190;a++){let[l,c]=[bt.x+o()*ut.x,Ye(-4.4,6.4,o()**1.3)];if(!i(l,c))continue;let h=a%31===7?t:a%9===3?n:e[0],d=h===t?.13:h===n?.055+o()*.035:.018+o()**4*.07,u=h.clone();if(h===e[0]){let f=.25+o()*.5,m=o();Mn(u,[f,f*Ye(.8,.97,m),f*Ye(.62,.98,m)])}s.push(u.scale(d,d,d).rotateY(o()*6.3).translate(l,yn(l,c)+d*.16,c))}Dt.add(Ts(At(Bp(s),Wu)))}var Hu=(i,e=72)=>new ps(i.map(([t,n])=>new ae(t,n)),e),Qo={transparent:!0,depthWrite:!1,blending:_s,blendSrc:Ci,blendDst:ys,blendSrcAlpha:Ci,blendDstAlpha:ys},Ze=(()=>{let i={shine:{value:1},warm:{value:.3},blink:{value:1},belly:{value:.4}},e="varying vec3 at, n, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",t=new $e({side:Pt,uniforms:{...Ie,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float shine, belly; ${jt}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); float r = length(o.xz);
  vec3 light = sunCol * max(dot(m, sunDir), 0.) * sunOn(at + m * .08) + softLight(at, m) * .7;
  vec3 c = vec3(.006,.15,.155) * light + vec3(.0,.012,.013) * shine;
  float edge = pow(max(1. - max(dot(m, to), 0.), 0.), 2.6);
  c += (skyAt(reflect(-to, m)) * .4 + TEAL * .42 * shine) * edge;
  c += sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 90.) * 1.6 + sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 12.) * .10;
  c += TEAL * shine * .10 * smoothstep(1.3, 1.85, r) * smoothstep(.2, .5, o.y);
  if (o.y < .26) { float ring = exp(-pow((r - .98) * 26., 2.)) + .7 * exp(-pow((r - 1.34) * 22., 2.)); c += TEAL * ring * (.22 + belly * .75) * shine; c += mix(TEAL, vec3(.75,1.,.95), .30 * belly * smoothstep(.8, .2, r)) * smoothstep(.95, .75, r) * (.18 + belly * 1.25) * shine; }
  gl_FragColor = vec4(haze(c, at), 1.);
}`}),n=At(Hu([[.001,.03],[.86,.02],[.92,.05],[1.3,.13],[1.66,.27],[1.85,.41],[1.885,.46],[1.85,.505],[1.6,.6],[1.3,.69],[1.06,.745],[.98,.76],[.001,.76]]),t),s=(g,p)=>new $e({uniforms:{...Ie,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float warm, blink; ${jt} void main(){ gl_FragColor = vec4(vec3(${g}) * ${p}, 1.); }`}),r=At(new ms(1.875,.016,8,110).rotateX(Math.PI/2).translate(0,.485,0),s("1.,.62,.16","(.75 + .5 * warm)")),o=Array.from({length:10},(g,p)=>{let _=p/10*Math.PI*2,y=At(new Yi(.095,18,12),s("1.,.60,.18","(.4 + 1.5 * blink)"));return y.position.set(Math.sin(_)*1.63,.265,Math.cos(_)*1.63),y}),a=new $e({uniforms:{...Ie,...i},vertexShader:e,side:Pt,fragmentShader:`varying vec3 at, n, o; uniform float shine, warm; ${jt}
void main(){ vec3 m = normalize(n), to = normalize(eye - at); float e = pow(max(1. - abs(dot(m, to)), 0.), 2.); vec3 c = vec3(.01,.14,.14) * (sunCol * .3 + softLight(at, m)) + TEAL * (.02 + .30 * e) * shine + GOLD * warm * .12; gl_FragColor = vec4(c, 1.); }`}),l=[0,1,2,3].map(g=>{let p=At(new Ai(.035,.035,1.16,10).translate(0,1.34,0),a);return p.position.set(Math.sin(g*1.5708+.785)*.72,0,Math.cos(g*1.5708+.785)*.72),p}),c=At(Hu([[.001,2.28],[.4,2.2],[.74,1.99],[.8,1.93],[.74,1.9],[.001,1.9]],48),a),h=At(new pn(1,1),new $e({...Qo,uniforms:{...Ie,...i},vertexShader:"varying vec2 q; void main(){ q = position.xy * 2.; vec4 p = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * 2.7; p.z += .62; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 q; uniform float warm; ${jt}
void main(){ vec2 a = abs(q) * mix(2.5, 1.7, warm); float r = length(a); float s = pow(a.x * .8 + .002, .55) + pow(a.y * .62 + .002, .55); float star = smoothstep(.86, .60, s); float halo = exp(-r * 3.6) * .42 + exp(-r * 10.) * 1.1;
  vec3 c = vec3(1.,.93,.76) * star * (.7 + 2.4 * warm) + GOLD * halo * (.16 + .8 * warm); c *= smoothstep(1.0, .6, length(q)); gl_FragColor = vec4(c, star * .8); }`}));h.position.y=1.36;let d=Hu([[1,.75],[1,1],[1,1.3],[1,1.62],...Array.from({length:14},(g,p)=>[Math.cos((p+1)/14*1.5708)*1,1.62+Math.sin((p+1)/14*1.5708)*.95])],64),u=[rn,kn].map((g,p)=>{let _=At(d,new $e({...Qo,side:g,uniforms:{...Ie,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float shine, warm; ${jt}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); float f = 1. - max(dot(m, to), 0.);
  float edge = pow(f, 3.2), back = ${p?"1.":".45"};
  float cap = smoothstep(1.9, 2.15, o.y);
  vec3 c = TEAL * shine * (edge * .62 + .012 + cap * .07) * back + skyAt(reflect(-to, m)) * (.06 + edge * .8) * back;
  c += vec3(1.,.50,.10) * warm * (1. - cap) * (.16 + .26 * pow(f, 1.4)) * smoothstep(.7, 1.1, o.y); float amber = (1. - cap) * (1. - warm) * (1. - night); c = c * (1. - amber * .4) + vec3(.85,.33,.05) * amber * .42 * back;
  c += sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 160.) * 2.6 * back;
  ${p?"vec3 side_ = normalize(cross(vec3(0.,1.,0.), to)); vec2 g = vec2(dot(m, side_), m.y); float gleam = smoothstep(.10, .0, abs(length(g - vec2(-.12, .12)) - .62) ) * smoothstep(.0, .25, -g.x - .15) * smoothstep(.12,.4,g.y); c += vec3(.55,.95,.92) * gleam * (.30 * shine + .06 * length(sunCol));":""}
  gl_FragColor = vec4(haze(c, at), clamp(edge * .6 + cap * .55 + .16 + amber * .5, 0., .94) * back);
}`}));return _.renderOrder=p?6:3,_});h.renderOrder=5;let f=Ts(Jr(n,r,...o,...l,c,h,...u));h.layers.disable(1),f.visible=!1,Dt.add(f);let m={all:f,own:i,at:new C(12,9,-6),speed:new C,wish:new C(12,9,-6),pull:6,drag:2.6,tilt:new ae,wobble:1,spin:0,lampAt:new C},v=new C;return Object.assign(m,{step(g,p){v.copy(m.wish).sub(m.at).multiplyScalar(m.pull).addScaledVector(m.speed,-m.drag),m.speed.addScaledVector(v,g),m.at.addScaledVector(m.speed,g);let _=Et?.3:1;m.tilt.x=Lt(m.tilt.x,qe(v.z*.018+m.speed.z*.03,-.6,.6),g,6),m.tilt.y=Lt(m.tilt.y,qe(-v.x*.018-m.speed.x*.045,-.65,.65),g,6),m.spin+=g*.35*m.wobble,f.position.copy(m.at),f.position.y+=Math.sin(p*1.9)*.09*m.wobble*_,f.rotation.set(m.tilt.x+Math.sin(p*2.3)*.05*m.wobble*_+(m.bow??0),m.spin,m.tilt.y+Math.cos(p*1.7)*.06*m.wobble*_,"XZY"),f.updateMatrixWorld(),h.getWorldPosition(m.lampAt),o.forEach((y,M)=>y.scale.setScalar(.8+.3*Math.max(0,Math.sin(p*4-M*1.257))))}})})(),cr=5,Rs=[2,.6],lr=2.6,Gu=.46,mi=(()=>{let i=Object.assign(document.createElement("canvas"),{width:2048,height:512}),e=new yo(i);e.wrapS=hs,e.generateMipmaps=!1,e.minFilter=$t;let t={canvas:i,texture:e,aspect:{value:4},box:{x:0,z:0,w:4,h:1}};return t.copy=n=>{let s=n.flat(),[r,o]=[Math.min(...s.map(([v])=>v)),Math.max(...s.map(([v])=>v))],[a,l]=[Math.min(...s.map(([,v])=>v)),Math.max(...s.map(([,v])=>v))],c=Math.max(.5,(l-a)/1.4),h=Math.max(.5,o-r),d=.16,u=i.getContext("2d"),f=qe(h/c+.5,1.2,7.5),m=Math.min(512*(1-d*2)/c,512*(f-.4)/h);t.aspect.value=f,u.setTransform(1,0,0,1,0,0),u.fillStyle="#000",u.fillRect(0,0,2048,512),u.setTransform(2048/(512*f),0,0,1,0,0),u.lineCap=u.lineJoin="round";for(let[v,g,p]of[[62,.16,30],[40,.25,12],[25,1,0]]){u.strokeStyle=u.shadowColor=`rgb(255 255 255 / ${g})`,u.shadowBlur=p,u.lineWidth=v,u.beginPath();for(let _ of n)_.forEach(([y,M],E)=>{let[S,x]=[256*f+(y-(r+o)/2)*m,256+(M-(a+l)/2)/1.4*m];E?u.lineTo(S,x):(u.moveTo(S,x),u.lineTo(S+.1,x))});u.stroke()}e.needsUpdate=!0,t.box={x:(r+o)/2,z:(a+l)/2,w:h,h:c,scale:m,aspect:f}},t})(),Vu=`
const float TURNS = ${lr.toFixed(3)}, BAND = ${Gu.toFixed(3)};
uniform vec3 foot, head; uniform vec2 wide; uniform float aspect, scroll, wound;
float reach(float T){ return 6.28318 * (wide.x * T + (wide.y - wide.x) * T * T / (2. * TURNS)); }
float bandHigh(){ return (head.y - foot.y) / TURNS * BAND; }`,Xt=(()=>{let i={foot:{value:new C},head:{value:new C(0,5,0)},wide:{value:new ae(...Rs)},solid:{value:0},light:{value:0},wound:{value:0},scroll:{value:0},door:{value:0},flare:{value:0},words:{value:mi.texture},aspect:mi.aspect},e=new Ai(1,1,1,128,40,!0),t=[rn,kn].map((n,s)=>{let r=At(e,new $e({...Qo,side:n,uniforms:{...Ie,...i},vertexShader:`varying vec3 at, n; varying float v, a; ${Vu}
void main(){ v = uv.y; a = uv.x * 6.28318; float r = mix(wide.x, wide.y, v); vec3 out_ = vec3(sin(a), 0., cos(a)); at = mix(foot, head, v) + out_ * r; n = normalize(out_ + vec3(0., (wide.x - wide.y) / max(head.y - foot.y, .1), 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`varying vec3 at, n; varying float v, a; uniform sampler2D words; uniform float solid, light, door, flare; ${jt} ${Vu}
float arch(vec2 q, vec2 s){ q.y -= s.y - s.x; return max(q.y > 0. ? length(q) - s.x : abs(q.x) - s.x, -q.y - s.y + s.x); }
void main(){
  vec3 to = normalize(eye - at), m = normalize(n); float f = clamp(1. - abs(dot(m, to)), 0., 1.); float high = head.y - foot.y;
  float isBack = ${s?"0.":"1."};
  float streak = texture2D(noise, vec2(a * .16, v * .04 + time * .004)).r; streak = smoothstep(.35, .9, streak);
  // Before it is glass it is only light.
  vec3 soft = TEAL * (.07 + .30 * v * v + .22 * pow(f, 2.)) * (.7 + .6 * streak) * (.82 + .18 * sin(v * 60. - time * 9.));
  float edge = pow(f, 6.) * 1.5 + pow(f, 2.) * .16;
  float T0 = v * TURNS - a / 6.28318, q = fract(T0), T = v * TURNS - q;
  float in_ = step(q, BAND) * step(0., T);
  float lineUp = exp(-abs(q - BAND) * 46.) + exp(-abs(q - BAND) * 11.) * step(q, BAND) * .35, lineLow = exp(-min(q, 1. - q) * 70.) * .35;
  vec3 glassy = TEAL * (edge + .018 + streak * .035) + TEAL * in_ * (.03 + .10 * q / BAND) + mix(TEAL, vec3(.7,1.,.95), .22) * (lineUp * .85 + lineLow * .5) * step(0., v * TURNS - q + .5);
  // What was written lies on the band and climbs with it.
  float along = (reach(T) - scroll) / (bandHigh() * aspect);
  float ink = texture2D(words, vec2(along, q / BAND)).r * step(q, BAND) * smoothstep(wound * TURNS, wound * TURNS - .12, T) * smoothstep(-.02, .06, T) * smoothstep(1., .93, v);
  glassy += mix(vec3(1.,.78,.38), vec3(.92,1.,.90), .30) * ink * (1.7 + flare * 2.5) * (isBack > .5 ? .22 : 1.);
  glassy += TEAL * (exp(-max(v, 0.) * high * 16.) * 1.5 + exp(-max(1. - v, 0.) * high * 3.) * .35);
  float d = abs(mod(a - door + 3.14159, 6.28318) - 3.14159) * mix(wide.x, wide.y, v), hole = 0.;
  if (isBack < .5) {
    float d1 = arch(vec2(d, v * high), vec2(.25, .74)), d2 = arch(vec2(d, v * high - high * .80), vec2(.075, .30));
    float o = min(d1, d2); hole = smoothstep(.012, -.012, o);
    glassy = mix(glassy, vec3(.002,.03,.035), hole * .92) + mix(TEAL, vec3(.7,1.,.95), .4) * exp(-abs(o) * 40.) * 1.1;
  }
  float grown = smoothstep(1. - solid * 1.25, 1. - solid * 1.25 + .2, v);
  vec3 c = min(mix(soft, glassy * (1. - night * .12), grown) * light, vec3(16.));
  float cover = mix(.10 + .10 * f, .34 + .4 * pow(f, 3.) + hole * .5 + ink * .4, grown) * min(light, 1.);
  gl_FragColor = vec4(haze(c, at), cover * (isBack > .5 ? .5 : 1.));
}`}));return r.frustumCulled=!1,r.renderOrder=s?4:1,r.visible=!1,r.layers.enable(es),Dt.add(r),r});return Object.assign(i,{show:n=>t.forEach(s=>s.visible=n)})})(),Pn=(()=>{let i={power:{value:0},turn:{value:0}},e=30,t=new Ai(e*.235,.12,e,64,30,!0).rotateZ(-Math.PI/2).translate(e/2,0,0),n=new An;for(let s of[0,1]){let r=At(t,new $e({transparent:!0,depthWrite:!1,blending:Ri,premultipliedAlpha:!0,side:Pt,uniforms:{...Ie,...i},vertexShader:"varying vec3 at, n; varying float k; void main(){ k = position.x / 30.; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 at, n; varying float k; uniform float power; ${jt}
void main(){ vec3 to = normalize(eye - at); float thick = abs(dot(normalize(n), to)); float dust = .6 + .8 * texture2D(noise, at.xy * .03 + vec2(at.z * .02, time * .012)).r;
  float a = pow(smoothstep(.0, .95, thick), 1.7) * exp(-k * 7.5) * (1. - k) * .27; a *= dust * smoothstep(.0, .012, k); gl_FragColor = vec4(vec3(1.,.54,.13) * a * power * (1. + 2.2 * exp(-k * 14.)), 0.); }`}));r.rotation.y=s*Math.PI,r.renderOrder=7,r.frustumCulled=!1,n.add(r)}return Ts(n,{hasShadow:!1}),n.visible=!1,Dt.add(n),Object.assign(i,{all:n})})(),is=(()=>{let e=new Ft(new Float32Array(45e3),3),t=new Ft(new Float32Array(15e3*4),4),n=new Tt;n.setAttribute("position",e),n.setAttribute("to",t);let s={...Object.fromEntries(["foot","head","wide","aspect","scroll","wound"].map(o=>[o,Xt[o]])),t:{value:0},px:{value:800}},r=new qs(n,new $e({transparent:!0,depthWrite:!1,blending:Ri,premultipliedAlpha:!0,uniforms:{...Ie,...s},vertexShader:`attribute vec4 to; uniform float t, px, time; varying float k, s; ${Vu}
void main(){
  s = to.w; float late = to.z; k = clamp((t - late) / (2.6 + s * .9), 0., 1.); float e = k * k * (3. - 2. * k);
  float T = to.x, q = to.y; float v = (T + q) / TURNS; float a = T * 6.28318;
  vec2 o = position.xz - foot.xz; float r0 = length(o), a0 = atan(o.x, o.y);
  float turns = 6.28318 * (2. + floor(s * 2.)); float aim = a - a0 - floor((a - a0) / 6.28318) * 6.28318 + turns;
  float ang = a0 + aim * e * e; float r1 = mix(wide.x, wide.y, v) + .03; float r = mix(r0, r1 + .5 * sin(k * 3.14159) * (.4 + s), smoothstep(0., .85, k));
  float y = mix(position.y, mix(foot.y, head.y, v), pow(e, 1.25)) + sin(k * 3.14159) * .25 * s;
  vec3 p = vec3(foot.x + sin(ang) * r, y, foot.z + cos(ang) * r);
  vec4 q_ = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q_;
  gl_PointSize = clamp(px * (.013 + .017 * s) / -q_.z, 1., 9.) * step(.0001, k) * step(k, .9999);
}`,fragmentShader:"varying float k, s; void main(){ float r = length(gl_PointCoord - .5); float a = smoothstep(.5, .1, r); vec3 c = mix(vec3(1.,.62,.24), mix(vec3(.2,1.,.85), vec3(1.,.95,.75), s), smoothstep(.05, .55, k)); gl_FragColor = vec4(c * a * mix(.55, .8, smoothstep(.2, .8, k)) * smoothstep(0., .04, k), 0.); }"}));return r.frustumCulled=!1,r.visible=!1,r.renderOrder=8,r.layers.enable(es),Dt.add(r),{own:s,points:r,fill(o){let a=[],l=0;for(let y of o)for(let M=1;M<y.length;M++){let E=Math.hypot(y[M][0]-y[M-1][0],y[M][1]-y[M-1][1]);E>0&&a.push([y[M-1],y[M],l+=E])}if(!a.length)return;let{x:c,z:h,scale:d,aspect:u}=mi.box,f=cr/lr*Gu,[m,v]=Rs,g=y=>2*Math.PI*(m*y+(v-m)*y*y/(2*lr)),p=g(lr-.3),_=Math.max(1,Math.floor(p/(f*u)));for(let y=0;y<15e3;y++){let M=Math.random()*l,[E,S]=[0,a.length-1];for(;E<S;){let X=E+S>>1;a[X][2]<M?E=X+1:S=X}let[x,T]=a[E],P=Math.random(),[R,N]=[Ye(x[0],T[0],P)+(Math.random()-.5)*.12,Ye(x[1],T[1],P)+(Math.random()-.5)*.12];e.setXYZ(y,R,yn(R,N)+.02,N);let F=(256*u+(R-c)*d)/(512*u),D=1-(256+(N-h)/1.4*d)/512,O=(Math.floor(Math.random()*_)+F)*f*u,H=O/(2*Math.PI*m);for(let X=0;X<6;X++)H-=(g(H)-O)/(2*Math.PI*(m+(v-m)*H/lr));t.setXYZW(y,qe(H,0,lr-.2),qe(D,0,1)*Gu,H/lr*2.6+Math.random()*.9,Math.random())}e.needsUpdate=t.needsUpdate=!0}}})(),Fc=(()=>{let e=new Tt;e.setAttribute("position",new Ft(new Float32Array(14e3*3),3)),e.setAttribute("seed",new Ft(Float32Array.from({length:14e3*4},()=>Math.random()),4));let t={t:{value:-1},foot:Xt.foot,px:is.own.px},n=new qs(e,new $e({...Qo,uniforms:{...Ie,...t},vertexShader:`attribute vec4 seed; uniform float t, px; uniform vec3 foot; varying float k; varying vec3 at;
void main(){
  // Most of it comes from the side of the sea and flies past on both sides.
  float a = 3.14159 + (seed.x - .5) * (seed.x > .5 ? 1. : 1.) * 4.6; float late = abs(seed.x - .5) * 1.0 + seed.w * .5; float s = t - late; float life = 1.0 + seed.y * 1.0; k = s / life;
  vec3 dir = vec3(sin(a), 0., cos(a)); vec3 v = dir * (.6 + seed.z * 2.2) + vec3(0., 2.6 + 7.4 * seed.y * (1. - abs(seed.x - .5) * 1.1), 1.8 * seed.w);
  at = vec3(foot.x, foot.y + .35, foot.z) + dir * 2.02 + v * s + vec3(0., -5.2, 0.) * s * s;
  vec4 p = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * p; gl_PointSize = s > 0. && k < 1. ? clamp(px * (.018 + .055 * seed.w * seed.w * seed.w * seed.w) * (1. + k * .7) / -p.z, 1., 60.) : 0.;
}`,fragmentShader:`varying float k; varying vec3 at; ${jt} void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .2, r) * (1. - k) * .8; vec3 c = (softLight(at, vec3(0.,1.,0.)) * 1.2 + sunCol * .32 + TEAL * pool.w * .5) * .9; gl_FragColor = vec4(c * a, a); }`}));return n.frustumCulled=!1,n.visible=!1,n.renderOrder=8,Dt.add(n),{own:t,points:n}})(),en=(()=>{let t=[[[-11,1.5,1.08],[-27,4,.86],[-33,11,.72],[-63,1.5,1.05],[-94,1,1.12],[-101,9,.8],[-112,3,.95],[-171,2,1.1],[-184,15,.85],[-262,3,1.05],[-288,9,.9],[-405,3,1.1]],[[-16,2,.98],[-46,1.5,.85],[-55,1,1.12],[-62,10,.75],[-101,3,1],[-146,1.5,.92],[-153,12,.8],[-206,1,1.12],[-219,5,.9],[-318,4,1.1],[-338,13,.85],[-352,3,.95]]].flatMap((d,u)=>d.map(([f,m,v],g)=>{let p=u?-1:1,_=p*(Dc(f,p)+m);return{side:p,i:g,x:_,y:yn(_,f)-.1,z:f,size:v}})),n=new Ys;n.setAttribute("position",new je([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("where",new $n(new Float32Array(t.flatMap(({x:d,y:u,z:f,size:m})=>[d,u,f,m])),4)),n.setAttribute("late",new $n(new Float32Array(t.map(({i:d})=>d)),1)),n.instanceCount=t.length;let s={called:{value:-1},sent:{value:-10}},r=At(n,new $e({...Qo,depthTest:!0,uniforms:{...Ie,...s},vertexShader:`attribute vec4 where; attribute float late; varying vec2 q; varying float on, hit; varying vec3 at; uniform float called, sent;
void main(){ q = vec2(position.x * 9., position.y * 9.6 - .3); vec4 p = viewMatrix * vec4(where.xyz, 1.); vec4 u = viewMatrix * vec4(0., 1., 0., 0.); float far = max(1., -p.z / 150.); p.xy += (vec2(q.x, 0.) + u.xy * q.y) * where.w * far; at = where.xyz; on = clamp((called - late) * 1.3, 0., 1.); hit = exp(-pow((sent - late) * 1.1, 2.)); gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 q; varying float on, hit; varying vec3 at; ${jt}
void main(){
  if (on <= 0.) discard; vec3 c = vec3(0.); float cover = 0.; float px = length(vec2(dFdx(q.x), dFdy(q.y))) + .01; float ax = abs(q.x);
  float down = 5. * (1. - smoothstep(.0, .75, on)); // it lets its light down
  if (q.y > down && q.y < 5.) { float w = mix(2., .6, q.y / 5.); float e = ax - w; float in_ = smoothstep(px, -px, e);
    float s = fract(q.y / 5. * 2.3 - asin(clamp(q.x / w, -1., 1.)) / 6.283 + .3); c += TEAL * in_ * (.10 + .30 * smoothstep(0., .5, s) * step(s, .5) + .9 * exp(-abs(s - .5) * 20.)); c += TEAL * (exp(-abs(e) / (px + .04)) * 1.2 + exp(-abs(e) * 1.6) * .10); cover += in_ * .35; }
  c += TEAL * exp(-abs(q.y) * 6.) * smoothstep(3., 1., ax) * smoothstep(.6, .8, on) * .9;
  float disc = length(vec2(q.x / 1.9, (q.y - 5.4) / .34)) - 1.; float d_ = smoothstep(px, -px, disc * .4); c = mix(c, vec3(.004,.07,.075) + TEAL * .12, d_); c += vec3(1.,.6,.2) * exp(-abs(disc) * 9.) * step(5.4, q.y) * step(ax, 2.) * .55 + TEAL * exp(-abs(disc) * 7.) * .35; cover = max(cover, d_);
  float lamps_ = min(min(length(q - vec2(0., 5.36)), length(vec2(ax - 1.05, q.y - 5.32))), 9.); c += vec3(1.,.7,.3) * smoothstep(.10 + px, .02, lamps_) * 1.6;
  vec2 h = vec2(ax, max(q.y - 6.75, 0.)); float dome = max(length(h) - 1., 5.6 - q.y); c += TEAL * exp(-abs(dome) / (px + .05)) * .7 * step(5.5, q.y); c += TEAL * smoothstep(px, -px, dome) * .05;
  float lit = smoothstep(.7, 1., on) * (1. + hit * 2.2);
  vec2 s_ = vec2(q.x, q.y - 6.45); float r = length(s_); float star = smoothstep(.9, .5, pow(abs(s_.x) * 1.1 + .001, .55) + pow(abs(s_.y) * .8 + .001, .55));
  c += (vec3(1.,.95,.8) * star * 3. + GOLD * (exp(-r * 1.7) * 1.3 + .12 / (r * r + .12))) * lit;
  float fan = smoothstep(.30, .26, abs(s_.y) / (ax + .05)) * smoothstep(8.6, 1.2, ax) * smoothstep(.6, 1.2, ax); c += GOLD * fan * .20 * lit;
  c *= smoothstep(9., 6.5, ax) * smoothstep(9.3, 8., q.y);
  float near_ = exp(-pow(length(at - eye) / 620., 1.6)); gl_FragColor = vec4(c * near_ * (1. - boxed), cover * near_ * (1. - boxed) * smoothstep(0., .2, on)); if (length(gl_FragColor) < .004) discard;
}`}));r.frustumCulled=!1,r.visible=!1,r.renderOrder=2,r.layers.enable(es),Dt.add(r);let o=[];for(let d=0;d<260;d++){let u=-6-330*Math.random()**2.2,f=2+Math.random()**1.7*16,m=d%2?1:-1;o.push(m*(Dc(u,m)+f),.9+f*.16+Math.random()*.8,u)}let a=new qs(new Tt().setAttribute("position",new je(o,3)),new $e({transparent:!0,depthWrite:!1,blending:Ri,premultipliedAlpha:!0,uniforms:{...Ie,px:is.own.px},vertexShader:"varying float k; uniform float px; void main(){ vec4 p = viewMatrix * vec4(position, 1.); k = fract(position.x * 7.31 + position.y * 3.7); gl_Position = projectionMatrix * p; gl_PointSize = clamp(px * .55 / -p.z, 2.5, 26.); }",fragmentShader:`varying float k; ${jt} void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.52,.18) * (smoothstep(.34, .2, r) * .9 + exp(-r * 5.) * .35) * (.4 + .6 * k) * smoothstep(.55, .95, night) * (1. - boxed) * smoothstep(1., .8, r), 0.); }`}));a.frustumCulled=!1,a.layers.enable(es),a.visible=!1,Dt.add(a);let l={t:{value:-1},bright:{value:0}},c=[1,-1].map(d=>({side:d,line:[],mesh:void 0}));function h(d){for(let u of c){let f=[d,...t.filter(({side:M})=>M===u.side).map(({x:M,y:E,z:S,size:x})=>new C(M,E+6.45*x,S))],[m,v,g]=[[],[],[]],p=0,_;for(let M=0;M<f.length-1;M++)for(let E=0;E<=24;E++){let S=E/24,x=new C().lerpVectors(f[M],f[M+1],S),T=f[M].distanceTo(f[M+1]);x.y+=Math.sin(S*Math.PI)*T*.085,_&&(p+=x.distanceTo(_)),_=x;let P=.55+p*.008;for(let N of[0,1])m.push(x.x,x.y+(N-.5)*P*2,x.z),v.push(M+S,N,p,P*2);let R=m.length/3;R>=4&&g.push(R-4,R-3,R-2,R-2,R-3,R-1)}let y=new Tt;y.setAttribute("position",new je(m,3)),y.setAttribute("path",new je(v,4)),y.setIndex(g),u.mesh?.geometry.dispose(),u.mesh??=At(y,new $e({transparent:!0,depthWrite:!1,blending:Ri,premultipliedAlpha:!0,side:Pt,uniforms:{...Ie,...l,words:{value:mi.texture},aspect:mi.aspect,way:{value:u.side}},vertexShader:"attribute vec4 path; varying vec4 w; void main(){ w = path; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 w; uniform sampler2D words; uniform float t, bright, aspect, way, time, boxed;
void main(){ float front = t - w.x; if (front < 0.) discard; float u = (w.z * way - time * way * 1.6) / (w.w * aspect); float ink = texture2D(words, vec2(u, w.y)).r;
  float thread = exp(-abs(w.y - .5) * 34.) * .35; float head = exp(-front * 2.6); float a = (ink * (.75 + 2.4 * head) + thread * (.4 + 2. * head)) * smoothstep(0., .06, front) * smoothstep(.02, .3, w.x);
  gl_FragColor = vec4(mix(vec3(1.,.70,.30), vec3(.55,1.,.88), smoothstep(0., 9., w.x) * .6) * a * bright * (1. - boxed), 0.); }`})),u.mesh.geometry=y,u.mesh.frustumCulled=!1,u.mesh.renderOrder=9,u.mesh.parent||Dt.add(u.mesh),u.mesh.visible=!1,u.mesh.layers.enable(es)}}return{own:s,strip:l,places:t,lay:h,show(d){r.visible=d,a.visible=d;for(let u of c)u.mesh&&(u.mesh.visible=d)}}})();var Gp={a:[1.12,[[.85,.9],[.5,1.04],[.12,.75],[.08,.3],[.4,0],[.74,.25],[.87,.85],[.84,.25],[1.02,.02]]],b:[1.02,[[.12,1.75],[.1,.9],[.1,.1],[.14,.62],[.48,1],[.86,.65],[.75,.15],[.4,-.02],[.12,.16]]],c:[.98,[[.85,.82],[.5,1.04],[.1,.7],[.12,.25],[.5,-.02],[.92,.2]]],d:[1.12,[[.84,.82],[.5,1.02],[.1,.65],[.12,.2],[.45,0],[.82,.35],[.9,1.75],[.88,.4],[1.04,0]]],e:[1,[[.12,.5],[.5,.56],[.86,.74],[.55,1.04],[.15,.75],[.1,.3],[.45,-.02],[.92,.2]]],h:[1.05,[[.12,1.75],[.1,.8],[.1,0],[.14,.6],[.48,1],[.8,.76],[.82,.3],[.96,0]]],i:[.46,[[.12,1],[.12,.3],[.28,0]],[[.13,1.5],[.17,1.53]]],l:[.46,[[.12,1.75],[.1,.4],[.3,0]]],m:[1.5,[[.1,1],[.1,0],[.14,.62],[.4,1],[.64,.7],[.66,0],[.7,.62],[.96,1],[1.2,.7],[1.22,.3],[1.36,0]]],n:[1.05,[[.1,1],[.1,0],[.14,.6],[.48,1],[.8,.76],[.82,.3],[.96,0]]],o:[1.02,[[.55,1.03],[.14,.78],[.12,.22],[.5,-.02],[.88,.3],[.82,.82],[.52,1.04]]],\u00F6:[1.02,[[.55,1.03],[.14,.78],[.12,.22],[.5,-.02],[.88,.3],[.82,.82],[.52,1.04]],[[.3,1.42],[.33,1.45]],[[.68,1.44],[.71,1.47]]],r:[.82,[[.1,1],[.1,0],[.13,.55],[.36,.94],[.74,.98]]],s:[.92,[[.78,.88],[.42,1.04],[.14,.78],[.46,.52],[.8,.26],[.46,-.03],[.08,.14]]],t:[.84,[[.38,1.55],[.35,.4],[.48,.02],[.76,.1]],[[.05,1.05],[.72,1.1]]],u:[1.08,[[.1,1],[.1,.3],[.4,-.02],[.76,.3],[.82,1],[.82,.3],[.98,0]]],w:[1.32,[[.06,1],[.22,.2],[.34,.02],[.58,.78],[.8,.02],[.94,.25],[1.16,1.04]]],I:[.52,[[.2,1.72],[.17,.8],[.2,0]]],B:[1.18,[[.14,1.7],[.12,0]],[[.12,1.68],[.6,1.72],[.86,1.35],[.55,.95],[.2,.9],[.7,.88],[1,.45],[.6,.02],[.1,.02]]],T:[1.06,[[.02,1.7],[1.06,1.66]],[[.54,1.68],[.5,0]]],\u00E1:[1.12,[[.85,.9],[.5,1.04],[.12,.75],[.08,.3],[.4,0],[.74,.25],[.87,.85],[.84,.25],[1.02,.02]],[[.42,1.38],[.72,1.7]]],"+":[1,[[.08,.6],[.88,.62]],[[.48,1.02],[.46,.18]]]," ":[.55]};function Vp(i,e){if(i.length<3){let[[n,s],[r,o]]=i,a=Math.max(1,Math.ceil(Math.hypot(r-n,o-s)/e));return Array.from({length:a+1},(l,c)=>[n+(r-n)*c/a,s+(o-s)*c/a])}let t=[i[0]];for(let n=0;n<i.length-1;n++){let[s,r,o,a]=[i[Math.max(0,n-1)],i[n],i[n+1],i[Math.min(i.length-1,n+2)]],l=Math.max(1,Math.ceil(Math.hypot(o[0]-r[0],o[1]-r[1])/e));for(let c=1;c<=l;c++){let h=c/l;t.push([0,1].map(d=>.5*(2*r[d]+(o[d]-s[d])*h+(2*s[d]-5*r[d]+4*o[d]-a[d])*h*h+(3*r[d]-s[d]-3*o[d]+a[d])*h**3)))}}return t}var ea=i=>[...i].reduce((e,t)=>e+Gp[t][0],0);function Oc(i,e,t,n,{deep:s=1.4,tilt:r=0}={}){let[o,a]=[Math.cos(r),Math.sin(r)],l=[],c=-ea(i)/2;return[...i].forEach((h,d)=>{let[u,...f]=Gp[h],m=Math.sin(d*2.3+i.length)*.07;for(let v of f)l.push(Vp(v,.09).map(([g,p])=>{let[_,y]=[(c+g+p*.08)*n,-(p-.6+m)*n*s];return[e+_*o-y*a,t+_*a+y*o]}));c+=u}),l}var Nn=(i,e,t,n,s=1.4)=>Vp(i,.06).map(([r,o])=>[e+r*n,t-o*n*s]),Bc={heart:(i,e,t)=>[Nn([[0,-.75],[-.62,-.05],[-.72,.45],[-.35,.68],[0,.3],[.38,.7],[.75,.42],[.6,-.08],[.02,-.78]],i,e,t)],dino:(i,e,t)=>[Nn([[-1.5,.15],[-1,.12],[-.62,.42],[-.1,.62],[.42,.45],[.62,.7],[.72,1.35],[.95,1.62],[1.32,1.52],[1.36,1.3],[1.02,1.22],[.98,.7],[.78,.1],[.6,-.12]],i,e,t),Nn([[-1.5,.15],[-.95,-.12],[-.66,-.2]],i,e,t),Nn([[-.66,-.15],[-.68,-.72],[-.4,-.74],[-.36,-.26],[.18,-.28],[.2,-.74],[.48,-.72],[.56,-.16]],i,e,t),Nn([[1.12,1.42],[1.14,1.44]],i,e,t),Nn([[-.5,.62],[-.4,.84],[-.26,.66]],i,e,t),Nn([[-.12,.74],[0,.94],[.12,.7]],i,e,t)],game:(i,e,t)=>[...[-.34,.34].flatMap(n=>[Nn([[n,-1],[n+.03,.98]],i,e,t),Nn([[-1,n],[1.02,n+.04]],i,e,t)]),...[[-.68,.68],[.02,.02],[.7,.66]].flatMap(([n,s])=>[Nn([[n-.2,s-.2],[n+.2,s+.2]],i,e,t),Nn([[n-.2,s+.2],[n+.2,s-.18]],i,e,t)]),...[[-.68,-.7],[0,.7]].map(([n,s])=>Nn([[n,s+.21],[n-.21,s],[n,s-.21],[n+.21,s],[n,s+.21]],i,e,t))],sun:(i,e,t)=>[Nn([[0,.5],[-.5,0],[0,-.5],[.5,0],[0,.52]],i,e,t),...Array.from({length:8},(n,s)=>[Math.sin(s*Math.PI/4),Math.cos(s*Math.PI/4)]).map(([n,s])=>Nn([[n*.72,s*.72],[n*1.02,s*1.02]],i,e,t))]};var Wp={en:{title:"Written in Sand",first_:"I was here",again_:"still here",bread_:"Tom\xE1s + bread",write:"Go on, write something.",pull:"Now pull the sea towards you.",gone:"It was a nice beach.",yours:"It just wasn't yours.",anew:"Write it again.",hold:"Now pull. As hard as you like.",still:"Still there.",beacon:"This is Beacon.",house:"A lighthouse for your words.",shelf:"It lives on a shelf at home.",keyWrite:"Write in the sand",keyTide:"Pull the sea",keyUfo:"Send the light along the coast",keyCat:"Stroke the cat",truth:["Beacon is a real relay, a small keeper of words, on your own computer at home. Its sign really is a UFO with the beam of a lighthouse.","The sand and the sea were computed while you played: the furrows, their rims, and every bit of water that ran into them.","The tide is real too: the pull of the Moon, and at most coasts two high waters in a little more than a day. Here it is only much faster.","One honest limit: a relay at home can be reached at home, until you open it to others yourself. And a computer can break. Whoever loves their words keeps them in more than one place."]},de:{title:"In Sand geschrieben",first_:"ich war hier",again_:"noch da",bread_:"Tom\xE1s + Brot",write:"Schreib was in den Sand.",pull:"Und jetzt zieh das Meer zu dir.",gone:"War ein sch\xF6ner Strand.",yours:"Nur halt nicht deiner.",anew:"Schreib es nochmal.",hold:"Jetzt zieh. So fest du willst.",still:"Noch da.",beacon:"Das ist Beacon.",house:"Ein Leuchtturm f\xFCr deine Worte.",shelf:"Er steht bei dir daheim im Regal.",keyWrite:"In den Sand schreiben",keyTide:"Das Meer ziehen",keyUfo:"Das Licht die K\xFCste entlang schicken",keyCat:"Die Katze streicheln",truth:["Beacon ist ein echtes Relay, ein kleiner H\xFCter f\xFCr Worte, auf deinem eigenen Rechner zu Hause. Sein Zeichen ist wirklich ein UFO mit dem Strahl eines Leuchtturms.","Sand und Meer wurden gerechnet, w\xE4hrend du gespielt hast: die Rillen, ihre R\xE4nder und das Wasser, das in sie hineinl\xE4uft.","Auch die Gezeiten sind echt: Der Mond zieht, und an den meisten K\xFCsten kommt in gut einem Tag zweimal Hochwasser. Hier geht es nur viel schneller.","Und ehrlich: Ein Relay zu Hause ist zu Hause erreichbar, bis du es selbst f\xFCr andere \xF6ffnest. Und ein Rechner kann kaputtgehen. Wem seine Worte lieb sind, der bewahrt sie an mehr als einem Ort auf."]}};var zy=Ve.bed({frequency:420,loud:0,q:.3,breath:.17,wet:.2}),ky=Ve.bed({frequency:3200,loud:0,q:.4,type:"highpass",breath:.13,wet:.1}),Hy=Ve.bed({frequency:2400,loud:0,q:.8,type:"bandpass",wet:.12}),Gy=Ve.bed({frequency:300,loud:0,q:1.6,type:"bandpass",breath:.07,wet:.3});function hr(i,{loud:e=.1,type:t="sine",pan:n=0,shake:s=0,late:r=0,wet:o=.4}={}){let a=Ve.inside;if(!a||a.audio.state!=="running")return;let{audio:l,dry:c,hall:h,gain:d}=a,u=l.currentTime+r,f=i.at(-1)[0],m=new OscillatorNode(l,{type:t,frequency:i[0][1]}),v=d(0),g=new StereoPannerNode(l,{pan:qe(n,-1,1)});m.connect(v).connect(g),g.connect(c),g.connect(d(o,h)),m.frequency.setValueAtTime(i[0][1],u);for(let[p,_]of i.slice(1))m.frequency.exponentialRampToValueAtTime(_,u+p);if(v.gain.setValueAtTime(1e-4,u),v.gain.exponentialRampToValueAtTime(e,u+Math.min(.05,f*.2)),v.gain.setValueAtTime(e,u+f*.6),v.gain.exponentialRampToValueAtTime(1e-4,u+f+.05),s){let p=new OscillatorNode(l,{frequency:6});p.connect(d(s,m.detune)),p.start(u),p.stop(u+f+.1)}m.start(u),m.stop(u+f+.1)}var Kr;function Vy(i){let e=Ve.inside;if(!e||e.audio.state!=="running")return;let{audio:t,dry:n,hall:s,gain:r}=e;if(!Kr){let l=r(0),c=new StereoPannerNode(t,{pan:0});l.connect(c),c.connect(n),c.connect(r(.5,s));let h=[["sine",1,.6],["sine",1.5,.25],["triangle",.5,.35]].map(([u,f,m])=>{let v=new OscillatorNode(t,{type:u,frequency:100});return v.connect(r(m,l)),v.start(),{tone:v,times:f}}),d=new OscillatorNode(t,{frequency:6.5});for(let{tone:u}of h)d.connect(r(26,u.detune));d.start(),Kr={level:l,side:c,tones:h}}let o=Math.min(14,i.speed.length()),a=di(50)*2**((o*1.15+i.speed.y*.5)/12);for(let{tone:l,times:c}of Kr.tones)l.frequency.setTargetAtTime(a*c,t.currentTime,.06);Kr.level.gain.setTargetAtTime((i.hum??0)*(.05+Math.min(.07,o*.012)),t.currentTime,.12),Kr.side.pan.setTargetAtTime(qe(i.at.x*.1,-.9,.9),t.currentTime,.1)}var gt={glide:hr,quiet:1,step(i,{speed:e,x:t,level:n,rush:s,ufo:r,night:o}){let a=gt.quiet,l=qe(n*1.6,0,1);zy.set({loud:(.1+l*.13+Math.min(.25,s*.4))*a,frequency:380+l*500+s*900},.2),ky.set({loud:(.011+Math.min(.05,s*.09))*a*(1-o*.4),frequency:3e3},.25),Hy.set({loud:Math.min(.17,e*.022),frequency:1700+Math.min(2600,e*330),pan:qe(t*.14,-.8,.8)},.03),Gy.set({loud:.02*a},.5),(r.hum||Kr)&&Vy(r)},dip:()=>Ve.air({from:1500,to:420,seconds:.11,loud:.14,q:.8}),wave:(i=.3,e=0)=>Ve.air({from:300,to:1300,seconds:1.6,attack:.6,loud:i,pan:e,q:.5}),crash(){Ve.air({from:1600,to:240,seconds:3.6,attack:.25,loud:Et?.3:.6,q:.3,type:"lowpass"}),Ve.air({from:5e3,to:1800,seconds:2.6,attack:.4,loud:.12,q:.4,type:"highpass"})},gull(i=0){for(let e=0;e<3;e++)hr([[0,1150],[.07,1750],[.26,1050]],{type:"triangle",loud:.03,pan:i,late:e*.29+Math.random()*.04,shake:30})},scuttle:(i=0)=>{for(let e=0;e<9;e++)Ve.note("wood",88+e%3*2,{loud:.045,late:e*.045,pan:i,wet:.15})},whoops:()=>hr([[0,1100],[.75,210]],{loud:.12,shake:20}),oh:()=>hr([[0,300],[.12,520],[.4,330]],{loud:.09,type:"triangle"}),hm:()=>hr([[0,240],[.18,230],[.32,420]],{loud:.09,type:"triangle"}),yes:()=>{hr([[0,420],[.1,640]],{loud:.09,type:"triangle"}),hr([[0,640],[.14,960]],{loud:.09,type:"triangle",late:.14})},purr(i=.15,e=4){let t=Ve.inside;if(!t||t.audio.state!=="running")return;let{audio:n,dry:s,noise:r,gain:o}=t,a=n.currentTime,l=o(0,s);l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(i*3,a+.5),l.gain.setValueAtTime(i*3,a+e-.8),l.gain.linearRampToValueAtTime(1e-4,a+e);let c=o(.4,l),h=new AudioBufferSourceNode(n,{buffer:r,loop:!0});h.connect(new BiquadFilterNode(n,{type:"lowpass",frequency:210,Q:1.2})).connect(c);let d=new OscillatorNode(n,{type:"sawtooth",frequency:25});d.connect(o(.4,c.gain));let u=new OscillatorNode(n,{frequency:.42});u.connect(o(4,d.frequency));for(let f of[h,d,u])f.start(a),f.stop(a+e+.1)},slurp:(i=0)=>Ve.air({from:900,to:2600,seconds:.32,loud:.09,q:5,pan:i,attack:.1})};var ta=new C;function ei(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ta.copy(e),ta[n]=0,ta.normalize();let c=.5*o/(o+a),h=1-ta.angleTo(i)/l;return Math.sign(ta[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ss=class i extends Jn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,h=new C(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,v=new C,g=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[_+0]=ei(v,c,"z","y",r,n),f[_+1]=1-ei(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-ei(v,c,"z","y",r,n),f[_+1]=1-ei(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-ei(v,c,"x","z",r,e),f[_+1]=ei(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-ei(v,c,"x","z",r,e),f[_+1]=1-ei(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-ei(v,c,"x","y",r,e),f[_+1]=1-ei(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=ei(v,c,"x","y",r,e),f[_+1]=1-ei(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Is=-7,kc=-66,Wy=.95,gi={on:{value:0},screen:{value:0},eyes:{value:0},bare:{value:1},look:{value:new ae(0,-.3)}},Hc=`
uniform float on;
vec3 roomLight(vec3 p, vec3 n){
  vec3 v = lampAt - p; float d = length(v); v /= d;
  vec3 c = GOLD * 1.5 * (max(dot(n, v), 0.) * .85 + .15) / (1. + d * d * .0045);
  vec3 g = vec3(pool.x, 2.8, pool.y) - p; float e = length(g); g /= e;
  c += TEAL * .85 * (max(dot(n, g), 0.) * .85 + .15) / (1. + e * e * .0055);
  c += vec3(.070,.115,.19) * pow(max(dot(n, normalize(vec3(-.62,.55,-.35))), 0.), .8) * 1.3;
  c += vec3(.95,.42,.16) * .22 * max(dot(n, normalize(vec3(.75,.35,.55))), 0.);
  c += vec3(.012,.017,.026);
  return c * on;
}
/** How much of the light a place under and beside the box gets. */
float beside(vec3 p){ vec2 q = max(abs(p.xz - vec2(0., -1.)) - vec2(12.6, 8.6), 0.); return mix(.10, 1., smoothstep(0., 9., length(q))); }`,qy="attribute vec3 color; varying vec3 at, n, c, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }",Ps=(i,e={})=>new $e({uniforms:{...Ie,...qt,...gi},vertexShader:qy,fragmentShader:`varying vec3 at, n, c, o; ${jt} ${Hc} uniform float level; ${i}`,...e}),Qr=new An,Bi=(i,e,t=0,n=0,s=0,r=[1,1,1])=>{let o=new pt(i.attributes.color?i:Mn(i,r),e);return o.position.set(t,n,s),Qr.add(o),o},Cs=Ps("void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l * (.92 + .12 * texture2D(noise, at.xy * .07 + at.z * .05).r) + l * e * .10, 1.); }",{side:Pt}),Xy=Ps(`
vec3 grain(vec2 p){ float w = texture2D(noise, p * vec2(.0035,.055)).r; float r = sin((p.y * 1.1 + w * 9. + texture2D(noise, p * vec2(.0011, .012)).a * 16.)); float f = texture2D(noise, p * vec2(.012, .5)).g; return mix(vec3(.150,.070,.028), vec3(.29,.155,.068), .5 + .38 * r) * (.80 + .3 * f) * (.8 + .4 * w); }
void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec2 p = abs(m.y) > .5 ? at.xz : at.xy; vec3 b = grain(p); vec3 l = roomLight(at, m) * (abs(m.y) > .5 ? beside(at) : .55);
  vec3 r = reflect(-to, m); float e = .04 + .5 * pow(max(1. - max(dot(m, to), 0.), 0.), 4.);
  // The small light lies in the varnish.
  vec3 v = normalize(lampAt - at), g = normalize(vec3(pool.x, 3.5, pool.y) - at);
  vec3 s = GOLD * pow(max(dot(r, v), 0.), 26.) * 1.4 + TEAL * pow(max(dot(r, g), 0.), 14.) * .55; gl_FragColor = vec4(b * l * 1.9 + s * e * on * step(.5, m.y) * 1.6, 1.); }`);Bi(new ss(420,7,92,3,.8),Xy,0,Is-3.5,-20);var Yy=Ps(`void main(){ vec3 m = vec3(0.,0.,1.); vec3 l = roomLight(at, m); float w = texture2D(noise, at.xy * .012).r * .5 + texture2D(noise, at.xy * .05).a * .3; gl_FragColor = vec4(vec3(.30,.27,.25) * l * (.75 + .5 * w) * mix(.35, 1., smoothstep(${Is.toFixed(1)}, 12., at.y)), 1.); }`);Bi(new pn(700,320),Yy,0,70,kc);Bi(new pn(74,84),Ps(`
float disc(vec2 p, float r, float b){ return smoothstep(r + b, r - b, length(p)); }
void main(){ vec2 p = o.xy; vec3 c = mix(vec3(.040,.080,.120), vec3(.006,.014,.034), smoothstep(-24., 40., p.y));
  c += vec3(.35,.45,.55) * (disc(p - vec2(-17., 25.), 3.0, 1.0) * .9 + exp(-length(p - vec2(-17., 25.)) * .11) * .16);
  for (int i = 0; i < 26; i++) { float f = float(i); vec2 s = vec2(rand(vec2(f, 3.)) - .5, rand(vec2(f, 9.))) * vec2(74., 50.) + vec2(0., 2.); c += vec3(.5,.6,.7) * disc(p - s, .12, .22) * .5; }
  float h1 = -7. + 7. * sin(p.x * .055 + 1.) + 3. * sin(p.x * .13); c = mix(c, vec3(.010,.022,.034), smoothstep(.6, -.6, p.y - h1));
  float h2 = -20. + 5. * sin(p.x * .07 + 3.6) + 1.5 * sin(p.x * .21); c = mix(c, vec3(.004,.010,.016), smoothstep(.7, -.7, p.y - h2));
  for (int i = 0; i < 44; i++) { float f = float(i); vec2 s = vec2((rand(vec2(f, 1.)) - .5) * 72., 0.); bool near_ = rand(vec2(f, 5.)) > .45; s.y = near_ ? -20. + 5. * sin(s.x * .07 + 3.6) + 1.5 * sin(s.x * .21) - 2. - rand(vec2(f, 7.)) * 15. : -7. + 7. * sin(s.x * .055 + 1.) + 3. * sin(s.x * .13) - 1.5 - rand(vec2(f, 7.)) * 9.;
    float size = near_ ? .62 : .36; float k = rand(vec2(f, 11.)); vec3 w = vec3(1.,.56,.20) * (.55 + .5 * k);
    c += w * disc(p - s, size, size * .55) * .85 + w * exp(-length(p - s) * 1.3) * .10;
    if (k > .60) { vec2 q = p - s - vec2(0., size * 2.); float beat = .6 + .4 * sin(time * 1.3 + f * 1.9); c += TEAL * exp(-length(q * vec2(1.5, .8)) * 1.6) * .75 * beat + GOLD * exp(-abs(q.y - .9) * 3.4) * exp(-abs(q.x) * .55) * .65 * beat; } }
  gl_FragColor = vec4(c * on, 1.); }`),-48,42,kc+.6);for(let[i,e,t,n]of[[82,4,0,44],[82,4,0,-44],[4,92,-39,0],[4,92,39,0],[2,84,0,0],[76,2,0,8]])Bi(new ss(i,e,4,2,.5),Cs,-48+t,42+n,kc+2,[.4,.37,.33]);Bi(new ss(92,2.6,9,2,.5),Cs,-48,-4,kc+4.5,[.4,.37,.33]);{let i=[[.3,.075,.045],[.07,.13,.17],[.4,.29,.14],[.1,.17,.1],[.36,.32,.26],[.22,.06,.09],[.06,.08,.15],[.42,.19,.06]],e=-84;for(let t=0;t<11;t++){let[n,s,r]=[4+t*7%5*.9,33+t*5%7*2.1,24+t*3%4],o=t===10?.22:0,a=i[t%i.length],l=Bi(Mn(new ss(n,s,r,2,.45),(c,h)=>Math.abs(Math.abs(h)-s*.36)<.5||Math.abs(h-s*.3)<.25?[.62,.42,.16]:a),Cs,e+n/2+(o?4.6:0),Is+s/2-(o?.25:0),-34+t*11%5*.7);l.rotation.z=o,e+=n+.25}}{let i=new An,e=Mn(new ps([[.001,0],[.052,0],[.058,.012],[.062,.115],[.0595,.1175],[.056,.115],[.053,.09],[.001,.09]].map(([n,s])=>new ae(n,s)),64),(n,s)=>s>.107?[.05,.16,.42]:Math.hypot(n)<.0535&&s>.085&&s<.095?[.2,.07,.02]:[.72,.71,.66]),t=Ps("void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); vec3 r = reflect(-to, m), v = normalize(lampAt - at); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l + (GOLD * pow(max(dot(r, v), 0.), 60.) * 1.6 + l * e * .3) * on, 1.); }",{side:Pt});i.add(new pt(e,t),new pt(Mn(new ms(.036,.0075,14,40).translate(-.07,.06,0),[.72,.71,.66]),t)),i.scale.setScalar(118),i.position.set(-31,Is,0),i.rotation.y=.35,Qr.add(i)}var jr=new An;{let i=new To().load("beacon.webp");i.anisotropy=8;let[e,t]=[9.6,20.8],n=new pt(new pn(e,t),new $e({uniforms:{...Ie,...gi,picture:{value:i}},vertexShader:"varying vec2 u; varying vec3 at, n; void main(){ u = uv; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 u; varying vec3 at, n; uniform sampler2D picture; uniform float screen; ${jt} ${Hc}
void main(){ vec2 q = abs(u - .5) * vec2(${e.toFixed(1)}, ${t.toFixed(1)}) - vec2(${(e/2-1).toFixed(2)}, ${(t/2-1).toFixed(2)}); if (length(max(q, 0.)) > 1.) discard;
  vec3 c = pow(texture2D(picture, u).rgb, vec3(2.0)) * 1.9 + vec3(.010,.009,.012); vec3 l = roomLight(at, normalize(n)); gl_FragColor = vec4(c * screen + l * .03, 1.); }`}));n.position.z=.56,jr.add(new pt(Mn(new ss(e+.7,t+.7,1.05,4,.5),[.05,.055,.06]),Cs),n),jr.position.set(33.5,Is+10.5,-16.5),jr.rotation.set(-.27,-.47,0,"YXZ"),Qr.add(jr)}Bi(new ss(ut.x+1.1,5.4,ut.z+1.1,5,1),Ps(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 3.); vec3 b = vec3(.030,.036,.042);
  float slot = smoothstep(.10, .05, abs(mod(o.x, .62) - .31)) * step(abs(o.y + .5), .85) * step(5.4, o.x) * step(o.x, 10.2) * step(.9, m.z); b *= 1. - .85 * slot;
  vec3 x = b * l * 1.6 + l * e * .14 + TEAL * .05 * smoothstep(1.4, 2.7, o.y) * on; vec2 q = o.xy - vec2(-9.6, -.5); x += step(.9, m.z) * TEAL * (smoothstep(.24, .15, length(q)) * 1.7 + exp(-length(q) * 2.6) * .22) * on; gl_FragColor = vec4(x, 1.); }`),0,Is+2.7+.15,bt.z+ut.z/2);for(let[i,e]of[[-10,-7.4],[10,-7.4],[-10,5.4],[10,5.4]])Bi(new Ai(.7,.7,.5,16),Cs,i,Is+.2,e,[.02,.02,.02]);var qu=Is+5.5,Zy="float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); } float bedAt(vec2 p){ return max(-2.5, .052 * (p.y - coastAt(p.x))) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }",$y=Ps(`${Zy}
void main(){ vec2 p = at.xz; float b = bedAt(p), w = level + .03 * sin(p.x * .9 + time * .9) * step(b, level); float top = max(b, w); if (at.y > top) discard;
  vec2 q = vec2(p.x + p.y * 1.3, at.y); vec3 c_; vec3 glow_ = TEAL * .55 / (1. + dot(p - pool.xy, p - pool.xy) * .03) + GOLD * lamp * .10;
  if (at.y < b) { float s = at.y + (texture2D(noise, q * vec2(.021, .05)).r - .5) * 1.6; float layer = smoothstep(.35, .65, texture2D(noise, vec2(.37, s * .16)).r); float g = texture2D(noise, q * .9).g, g2 = texture2D(noise, q * .33 + .2).g; c_ = mix(vec3(.20,.115,.052), vec3(.50,.34,.18), layer) * (.45 + .6 * g + .35 * g2); c_ *= mix(1., .55, smoothstep(-.9, -.1, at.y - b + .0) * 0. + smoothstep(level + .5, level - .3, at.y)); c_ *= (roomLight(at, normalize(n)) * 1.9 + glow_ * on * .5 * smoothstep(-1.5, .2, at.y)); }
  else { float d = w - at.y; c_ = (vec3(.01,.10,.10) * .6 + glow_ * .55 * exp(-d * .8)) * on; c_ += vec3(.5,.9,.85) * .28 * smoothstep(.05, .0, d) * on; }
  gl_FragColor = vec4(c_, 1.); }`);for(let[i,e,t,n]of[[ut.x,0,bt.z+ut.z,0],[ut.z,bt.x+ut.x,bt.z+ut.z/2,Math.PI/2],[ut.z,bt.x,bt.z+ut.z/2,-Math.PI/2],[ut.x,0,bt.z,Math.PI]])Bi(new pn(i,4.4),$y,e,qu+2.2,t).rotation.y=n;{let i=Wy-qu,e=Ps(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); float f = pow(max(1. - abs(dot(m, to)), 0.), 4.); float rim = smoothstep(${(i/2-.12).toFixed(2)}, ${(i/2-.03).toFixed(2)}, o.y); vec3 l = roomLight(at, vec3(0.,1.,0.));
    float sheen = smoothstep(.45, .55, fract((o.x * .5 + o.y * 1.1) * .042 + .12)) * smoothstep(.75, .65, fract((o.x * .5 + o.y * 1.1) * .042 + .12)); vec3 c_ = l * (.012 + f * .5 + rim * .7 + sheen * .05) + TEAL * rim * .22 * on; gl_FragColor = vec4(c_, .03 + rim * .3 * on); }`,{side:Pt,transparent:!0,depthWrite:!1,blending:_s,blendSrc:Ci,blendDst:ys});for(let[t,n,s,r]of[[ut.x+.3,0,bt.z+ut.z+.15,0],[ut.z+.3,bt.x+ut.x+.15,bt.z+ut.z/2,Math.PI/2],[ut.z+.3,bt.x-.15,bt.z+ut.z/2,Math.PI/2],[ut.x+.3,0,bt.z-.15,0]]){let o=Bi(new Jn(t,i,.16),e,n,qu+i/2,s);o.rotation.y=r,o.renderOrder=12}}var[na,zc,ur,qp]=[[.62,.27,.085],[.34,.115,.03],[.8,.7,.58],[.62,.25,.2]],ia=(i,e,t)=>i.map((n,s)=>Ye(n,e[s],qe(t))),Yp=Et?18:22,Jy=(i,e)=>new $e({uniforms:{...Ie,...gi,hair:{value:i},breath:{value:0}},vertexShader:`attribute vec3 color; varying vec3 at, n, c, o; varying float h; uniform float hair, breath;
void main(){ h = float(gl_InstanceID) / ${(Yp-1).toFixed(1)}; vec3 m = normal; vec3 p = position * (1. + vec3(.2, 1., .6) * breath); vec3 comb = normalize(vec3(p.x * .02, -.55, -.75)); comb -= m * dot(comb, m); vec3 q = p + (m + comb * h * .85) * hair * h;
  vec4 w = modelMatrix * vec4(q, 1.); at = w.xyz; o = position; n = mat3(modelMatrix) * normalize(m + comb * h * .35); c = color; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 at, n, c, o; varying float h; ${jt} ${Hc}
float r3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main(){ vec3 q = o * ${e.toFixed(2)}; vec3 i = floor(q); vec3 f = fract(q) - .5; float r = r3(i); float tall = .35 + .65 * r;
  if (h > .02 && (h > tall || length(f) > .72 * (1. - h / tall) + .14)) discard;
  vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 2.5);
  vec3 v = lampAt - at; float back = pow(max(1. - max(dot(m, to), 0.), 0.), 2.) * max(dot(normalize(v), -to) * .5 + .5, 0.);
  vec3 x = c * (.68 + .55 * r3(i + 5.)) * l * mix(.28, 1.25, h) * 1.35; x += c * (roomLight(at, normalize(v)) * back * .55 + l * e * .55) * h;
  gl_FragColor = vec4(x, 1.); }`}),sa=(i,e,t)=>{let n=Jy(e,t),s=new vo(i,n,Yp);return s.frustumCulled=!1,s.breath=n.uniforms.breath,s},Zp=new C(10,9.4,-19),ht;function Xp(){if(ht)return;let i=(g,p,_)=>De((Math.sin(Math.abs(g)*1.55+Math.sin(p*.6)*.8)-.15)*1.6)*De((p-1.5)/3)*De((6.4-Math.abs(g))/2),e=(g,p,_)=>ia(ia(na,zc,i(g,p,_)*.85+De((Math.sin(p*1.9+Math.abs(g)*.7)-.45)*2)*De((Math.abs(g)-5.2)/1.5)*.7),ur,De((-1-p+_*.12)/1.7)*.92),t=sa(Qt([[Mt(0,0,0,8.3,7,7.2),e],[Mt(-4.1,-2.7,3,4.5,3.7,3.8),e,2],[Mt(4.1,-2.7,3,4.5,3.7,3.8),e,2],[Mt(0,-1,5.4,2.5,2.6,3),e,2],[un(-1.6,-3.1,6.7,2.15),ur,.8],[un(1.6,-3.1,6.7,2.15),ur,.8],[Mt(0,-5,5.2,2.6,1.7,2.2),ur,.8]],[-10.5,-9,-9.5],[10.5,9,11],.46),.85,8.5),n=Qt([[dt([0,0,0],[.9,6.2,-.4],3.1,.45),(g,p,_)=>_>.7&&p>.4?qp:p>4.9?zc:na]],[-3.8,-3.6,-3.8],[4.4,7.4,3.8],.42);for(let g=0;g<n.attributes.position.count;g++)n.attributes.position.setZ(g,n.attributes.position.getZ(g)*.5-(n.attributes.position.getZ(g)>0?.75:0));let s=[-1,1].map(g=>{let p=sa(n,.4,9);return p.position.set(g*5,5,-.6),p.scale.x=g,p.rotation.set(-.1,g*.22,-g*.2),p.material.side=Pt,p}),r=(g,p,_)=>ia(ia(na,zc,De((Math.sin(g*.52+Math.sin(p*.24+_*.1)*1.3)-.1)*1.6)*.8),ur,De((-9-p)/4)*.7),o=sa(Qt([[dt([3,-4,-11],[30,-1.5,-22],10.5,13.8),r],[Mt(41,-4,-19,14,11.6,12.5),r,6],[dt([-4,-7,-9],[-3,-7,-3],5.4,4.4),r,4]],[-15,-17.5,-38],[58,15,5],1.02),1.4,4.6),a=(g,p,_)=>ia(na,ur,(_-3.4)/1.6),l=[-1,1].map(g=>{let p=sa(Qt([[dt([0,0,-6],[0,0,6.6],2.9,2.5),a],...[-1.5,0,1.5].map(_=>[Mt(_,-.35,8.3-Math.abs(_)*.35,1.05,1.35,1.5),ur,.5])],[-4,-3.8,-10],[4,3.8,11],.4),.42,9);return p.position.set(g*8.6,-6.2,0),p.rotation.y=-g*.1,p}),c=[-1,1].map(g=>{let p=new fs(new C(-2.2,.5,-.5),new C(0,-1.9,.9),new C(2.2,.5,-.5)),_=new pt(Mn(new Or(p,24,.2,6),[.09,.03,.012]),Cs);return _.position.set(g*3.75,.45,7.5),_.rotation.set(-.05,g*.42,g*.12),_}),h=sa(Qt([[dt([0,0,0],[3,-1,12],2.9,2.8),r],[dt([3,-1,12],[-4,-1.6,23],2.8,2.6),r,2],[dt([-4,-1.6,23],[-17,-1.8,26],2.6,1.7),g=>g<-11?zc:na,2]],[-22,-6,-5],[8,5,31],.75),1.5,3.6);h.position.set(50,-11.3,-20);let d=new pt(Qt([[Mt(0,0,0,.92,.62,.5),qp],[dt([0,-.3,.1],[0,-1.3,.1],.13),[.2,.07,.05]]],[-1.2,-1.7,-.8],[1.2,.9,.8],.13),Cs);d.position.set(0,-1.35,9.15);let u=[];for(let g of[-1,1])for(let p=0;p<5;p++){let _=new fs(new C(g*2.4,-2.7-p*.28,7.8),new C(g*8,-1.2-p*.9,8.4),new C(g*(13-p*.4),-2.6-p*1.5,6.4));u.push(new pt(Mn(new Or(_,14,.045,4),[1.6,1.5,1.4]),Cs))}let f=[-1,1].map(g=>{let p=new pt(Mn(new Yi(2.45,48,32),[1,1,1]),new $e({uniforms:{...Ie,...gi,side:{value:g}},vertexShader:"varying vec3 o, at, n; void main(){ o = position; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 o, at, n; uniform float eyes, bare, side; uniform vec2 look; ${jt} ${Hc}
void main(){ if (o.z < 0. || bare > .5 && eyes < .015) discard; vec2 p = vec2(o.x * side, o.y) / 2.45; p.y -= p.x * .22; float up = .90 * (1. - p.x * p.x * 1.08) * eyes, low = -.78 * (1. - p.x * p.x * 1.08) * mix(1., .9, eyes);
  float cutUp = mix(low + .02, up, eyes); float in_ = smoothstep(-.015, .03, cutUp - p.y) * smoothstep(-.015, .03, p.y - low);
  if (bare > .5 && in_ < .02) discard; vec2 q = (vec2(o.x, o.y) / 2.45 - look * vec2(.34, .30)); float r = length(q);
  vec3 iris = mix(vec3(.62,.80,.10), vec3(.05,.42,.20), smoothstep(.15, .85, r)); float ray = texture2D(noise, vec2(atan(q.y, q.x) * .64, r * .10)).r; iris *= .5 + .95 * ray; iris *= smoothstep(.98, .72, r);
  float slit = smoothstep(.05, .0, abs(q.x) - .23 * sqrt(max(0., 1. - q.y * q.y * 1.55))) * step(abs(q.y), .81); vec3 e = mix(iris * 1.05, vec3(.002), slit);
  e += TEAL * pow(max(1. - r, 0.), 2.) * .10; 
  // In each eye stands the small tower.
  vec2 g = q - vec2(-.24, .16); e += GOLD * exp(-length(g * vec2(1., 1.)) * 17.) * 3.2 + vec3(1.,.95,.8) * smoothstep(.06, .03, length(g)) * 2.4; vec2 t = g + vec2(0., .20); e += TEAL * smoothstep(.02, .0, abs(t.x) - .035 - max(-t.y, 0.) * .3) * smoothstep(.17, .13, abs(t.y)) * .9;
  vec3 lid = vec3(.42,.17,.055) * roomLight(at, normalize(n)) * .9; float line_ = smoothstep(.12, .0, abs(p.y - cutUp)); lid *= 1. - .8 * line_ ; vec3 x = mix(lid, e * max(on, bare), in_); x *= mix(1., smoothstep(-.02, .22, cutUp - p.y), in_ * .75);
  gl_FragColor = vec4(x, 1.); }`}));return p.position.set(g*3.75,.75,4.95),p.rotation.set(-.12,g*.3,0),p}),m=new An().add(t,...s,d,...u,...f,...c),v=new An().add(m,o,h,...l);v.position.copy(Zp),Dt.add(v),ht={whole:v,skull:m,head:t,ears:s,body:o,tail:h,eyes:f,shut:c,coat:[t,...s,d,...u,o,h,...l,...c],twitch:0,next:3,pet:0,tilt:0,sway:0},v.visible=!1}Qr.visible=!1;Dt.add(Qr);var mn={own:gi,AT:Zp,showEyes(i){Xp(),ht.whole.visible=i;for(let e of ht.coat)e.visible=!1;gi.bare.value=1},show(i){Xp(),Qr.visible=i,ht.whole.visible=i;for(let e of ht.coat)e.visible=i;gi.bare.value=i?0:1},stroke(i){ht.pet=1,ht.side=i},get isStroked(){return ht?.pet>.05},step(i,e){if(!ht?.whole.visible)return;let t=Math.sin(e*1.15);ht.body.breath.value=t*.011,ht.pet=Math.max(0,ht.pet-i*.35),ht.tilt=Lt(ht.tilt,ht.pet>.3?qe(ht.side??0,-1,1):0,i,3),ht.skull.position.y=t*.09+ht.pet*.35*Math.sin(e*5)*.4,ht.skull.rotation.set(.1+(1-gi.eyes.value)*.05,-.12+ht.tilt*.1,.05-ht.tilt*.13),(ht.next-=i)<0&&(ht.twitch=1,ht.next=3+Math.random()*4,ht.which=Math.random()<.5?0:1),ht.twitch=Math.max(0,ht.twitch-i*2.4),ht.ears.forEach((s,r)=>s.rotation.z=-(r?1:-1)*(.2+ht.pet*.3)+(r===ht.which?Math.sin(ht.twitch*16)*.2*ht.twitch:0));let n=gi.eyes.value;ht.eyes.forEach(s=>s.position.z=gi.bare.value?4.95:4.95-2.6*(1-De(n*3))),ht.shut.forEach(s=>(s.visible=!gi.bare.value&&n<.2,s.scale.setScalar(1))),ht.tail.rotation.y=Math.sin(e*.8)*.05+Math.max(0,Math.sin(e*.37))**6*.28}};var Ky={low:{wide:{eye:[1.2,1.5,3.4],at:[-1.2,.75,-6],fov:44},tall:{eye:[.4,1.7,4.6],at:[-.7,1,-6],fov:60}},play:{wide:{eye:[0,6.3,7.3],at:[0,0,-1.5],fov:46},tall:{eye:[0,7.6,7.2],at:[0,0,-.9],fov:62}},sky:{wide:{eye:[.4,3.1,14.2],at:[.4,3,-2],fov:42},tall:{eye:[.6,3.6,16.6],at:[.6,3.5,-2],fov:58}},tea:{wide:{eye:[2.2,2,7.4],at:[3.1,2.85,-2],fov:42},tall:{eye:[.9,2.3,9.2],at:[1.5,2.9,-2],fov:50}},tower:{wide:{eye:[-1.6,2.5,13.4],at:[.7,3.75,-2],fov:44},tall:{eye:[-.6,2.9,15.6],at:[.4,3.9,-2],fov:60}},flood:{wide:{eye:[0,5.6,13.8],at:[.3,2.5,-2],fov:44},tall:{eye:[0,7.2,16],at:[.3,2.9,-2],fov:58}},eyes:{wide:{eye:[6.4,1.6,12.5],at:[7.4,7.6,-12],fov:54},tall:{eye:[7.6,1.9,15],at:[8.6,7.8,-12],fov:66}},room:{wide:{eye:[-9,18,63],at:[5,3.4,-8],fov:40},tall:{eye:[-3,24,84],at:[3.5,4,-8],fov:50}},coast:{wide:{eye:[0,11.5,27],at:[0,6.6,-30],fov:48},tall:{eye:[0,11,27],at:[0,5.6,-30],fov:64}}},Gt={eye:new C,at:new C,fov:46,name:"low"},Xc=i=>{let e=Ky[i][Q.isTall?"tall":"wide"];return{eye:new C(...e.eye),at:new C(...e.at),fov:Q.W/Q.H>1.9&&!["tower","flood","tea"].includes(i)?e.fov*.86:e.fov*(Q.W/Q.H>1.9?1.06:1)}},Ln;function la(i){Object.assign(Gt,Xc(i),{name:i}),Ln=void 0}function zi(i,e,t=ji){Ln={from:{eye:Gt.eye.clone(),at:Gt.at.clone(),fov:Gt.fov},name:i,seconds:Et?.01:e,t:0,ease:t},Gt.name=i,Et&&Q.during(.8,n=>Yo.dark.value=Math.max(0,1-n))}var Ue={isDown:!1,kind:"",x:0,z:0,atX:0,atZ:0,speed:0,since:0,u:.5,v:.5},Fe={lines:[],long:0,idle:0,times:0,isGone:!1,under:0,byHand:!1},Kt={canWrite:!1,canPull:!1,most:.58,back:0},Me={wish:0,now:0,front:0,isHeld:!1},$p=new Eo;function oa(i,e){lt.updateProjectionMatrix(),lt.updateMatrixWorld(),$p.setFromCamera(new ae(i/Q.W*2-1,1-e/Q.H*2),lt);let{origin:t,direction:n}=$p.ray,[s,r]=[t.x,-30],o=.2;if(n.y<-.01)for(let a=0;a<4;a++){let l=(o-t.y)/n.y;[s,r]=[t.x+n.x*l,t.z+n.z*l],o=Math.max(yn(s,r),Me.front)}return{x:s,z:r}}function ca(i,e,t){let n=new C(i,e,t).project(lt);return{x:(n.x*.5+.5)*Q.W,y:(.5-n.y*.5)*Q.H}}var jp=.052,eo=i=>Lc(0)+i/jp,Yu=i=>(i-Lc(0))*jp,Ls=!0,Xu=0,Gc=9;function Zu(i,e){let t=i-ct.x,n=e-ct.z,s=Math.hypot(t,n);if(Ls){[ct.x,ct.z]=[i,e],Fe.lines.push([[i,e]]),Qn(i,e,i+.001,e,{radius:.075,depth:.055,rim:.03}),gt.dip(),Ls=!1;return}s<.012||(Qn(ct.x,ct.z,i,e,{radius:.07+Math.min(.012,s*.03),depth:.058,rim:.062}),ct.vx+=t*6,ct.vz+=n*6,[ct.x,ct.z]=[i,e],Fe.lines.at(-1).push([i,e]),Fe.long+=s,Fe.idle=0,Ue.speed=Math.max(Ue.speed,s*28),Xu+=s,Xu>.46&&(Xu=0,Gc=qe(Gc+(Math.abs(n)>Math.abs(t)*.6?n<0?1:-1:t>0&&Math.random()<.6?1:-1),6,17),Ve.note("grain",Tu[Gc],{loud:.17,pan:i*.14,wet:.7}),Math.random()<.35&&Ve.note("glass",Tu[Gc]+12,{loud:.035,pan:i*.14,late:.07,wet:.9})))}var dn={lines:[],at:0,wait:0,isOn:!1};function Yc(i,e=1){Object.assign(dn,{lines:i.map(t=>[...t]),at:0,wait:.25,isOn:!0,slow:e}),Ls=!0}function jy(i){if(!dn.isOn)return;if((dn.wait-=i)>0){let t=dn.lines[0]?.[0];t&&Ls&&(ct.down=-.16,ct.x=Lt(ct.x,t[0],i,16),ct.z=Lt(ct.z,t[1],i,16));return}ct.down=.05;let e=i*3.3*dn.slow;for(;e>0&&dn.lines.length;){let[t]=dn.lines,n=t.shift();if(!n){dn.lines.shift(),Ls=!0,dn.wait=.2;break}e-=Ls?0:Math.hypot(n[0]-ct.x,n[1]-ct.z),Zu(n[0],n[1])}dn.lines.length||(dn.isOn=!1)}var Qp=({z:i})=>i<eo(Math.max(Me.front,Me.now))+.35;jn.addEventListener("pointerdown",i=>{if(Ue.isDown)return;jn.setPointerCapture(i.pointerId);let e=oa(i.clientX,i.clientY);if(Object.assign(Ue,{isDown:!0,id:i.pointerId,x:e.x,z:e.z,atX:e.x,atZ:e.z,since:0,moved:0,startLevel:Me.now}),fe.touch?.(i.clientX,i.clientY,e))return void(Ue.kind="thing");Kt.canPull&&Qp(e)?(Ue.kind="sea",Me.isHeld=!0,jn.classList.add("held"),gt.wave(.25,e.x*.12)):Kt.canWrite?(Fe.byHand||(Fe.lines=[],Fe.long=0),dn.isOn=!1,Ue.kind="sand",Fe.byHand=!0,ct.down=.05,Ls=!0,Zu(e.x,e.z)):Ue.kind=""});jn.addEventListener("pointermove",i=>{if(!Ue.isDown){if(i.pointerType==="mouse"){let t=oa(i.clientX,i.clientY);jn.classList.toggle("sea",Kt.canPull&&Qp(t)),Ue.over=t}return}if(i.pointerId!==Ue.id)return;let e=i.getCoalescedEvents?.()??[];for(let t of e.length?e:[i]){let n=oa(t.clientX,t.clientY);Ue.moved+=Math.hypot(n.x-Ue.x,n.z-Ue.z),Ue.dx=n.x-Ue.x,Ue.dz=n.z-Ue.z,[Ue.x,Ue.z]=[n.x,n.z],Ue.kind==="sand"&&Kt.canWrite&&Zu(n.x,n.z)}});for(let i of["pointerup","pointercancel"])jn.addEventListener(i,e=>{e.pointerId===Ue.id&&(Ue.kind==="sea"&&(Me.isHeld=!1),Ue.isDown=!1,Ue.kind="",Ls=!0,jn.classList.remove("held"))});var[Zc,aa,$c]=["write","tide","touch"].map(i=>document.querySelector(`#key-${i}`));Zc.onclick=()=>{!Kt.canWrite||dn.isOn||(Fe.byHand=!0,Yc(to(Fe.times?"again_":"first_")))};aa.addEventListener("keydown",i=>{let e={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[i.key];!e||!Kt.canPull||(i.preventDefault(),Me.byKey=qe((Me.byKey??0)+e*.12,-.2,Kt.most),Me.keyIdle=0,aa.setAttribute("aria-valuenow",String(Math.round(qe(Me.byKey,0,1)/Kt.most*100))))});$c.onclick=()=>fe.touch?.(Q.W/2,Q.H/2,{x:0,z:0},!0);var fe={name:"open",hour:0,touch:void 0},Q=ap({step(i,e){Ie.time.value=e,Ue.speed=Lt(Ue.speed,0,i,9),Fe.idle+=i,jy(i),Qy(i),Ip(i,Jp());let t=Me.front+.02;mt.step(i,e,t);let n=0;for(let s of Oi){let[r,o]=s.home;!s.isAway&&fe.name!=="turn"&&(t>yn(r,o)+.16||Ue.isDown&&Math.hypot(Ue.x-r,Ue.z-o)<.8)&&s.scare()&&gt.gull(r*.12),s.isAway&&s.t>7&&t<yn(r,o)+.02&&!fe.keepsGulls&&(s.isAway=!1),s.step(i,e,t),n+=s.flight}if(e1(i,e),ct.step(i,e),Ze.step(i,e),gt.step(i,{speed:Ue.speed,x:ct.x,level:Me.front,rush:Me.rush,ufo:Ze,night:Ie.night.value,flying:n}),fe.step?.(i,e),mn.step(i,e),Ln){Ln.t+=i;let s=Ln.ease(qe(Ln.t/Ln.seconds)),r=Xc(Ln.name);Gt.eye.lerpVectors(Ln.from.eye,r.eye,s),Gt.at.lerpVectors(Ln.from.at,r.at,s),Gt.fov=Ye(Ln.from.fov,r.fov,s),Ln.t>=Ln.seconds&&(Ln=void 0)}},draw(i){let e=Et?0:Q.time;lt.position.copy(Gt.eye).add({x:Math.sin(e*.21)*.05,y:Math.sin(e*.27)*.035,z:0}),lt.fov=Gt.fov,lt.up.set(0,1,0),lt.lookAt(Gt.at),xp(fe.hour),Dp(Gt.eye.z>40?4:qt.tower.value.w>0?2:Gt.eye.z>7||Jp()?4:2),Xo.y=Math.max(Me.front,0)+.02,Yo.warm.value=0;let[t,,n]=mt.all.position.toArray();rr.under.value[0].set(t,n+.05,.85,.55*(1-mt.float)),rr.under.value[1].set(se.x,se.z,.24,se.isHeld?0:.65),Oi.forEach((s,r)=>rr.under.value[2+r].set(s.home[0],s.home[1],.22,.6*(1-Math.min(1,s.flight*3)))),rr.under.value[6].set(ct.x,ct.z,.1,.4),is.own.px.value=Q.H*Q.ratio/Math.tan(Gt.fov*Math.PI/360)/2,en.strip.follow&&en.strip.follow(),fe.draw?.(i),fe.shake&&!Et&&lt.position.add({x:(Math.random()-.5)*fe.shake,y:(Math.random()-.5)*fe.shake,z:0}),yp(i,fe.atScene)},resize(i){_p(i),rr.screen.value.set(1/(i.W*i.ratio),1/(i.H*i.ratio)),Ln||la(Gt.name),(!Wc||Wc!==(Q.isTall?"tall":"wide"))&&t1()}});function Qy(i){Me.byKey!==void 0&&(Me.keyIdle+=i,Me.keyIdle>2.5&&(Me.byKey=void 0));let e=Me.wish;Me.isHeld&&Ue.kind==="sea"?(e=qe(Yu(Ue.z+(Ue.z-Ue.atZ)*.35+.6),-.26,Kt.most),qt.push.value.set(Ue.x,Ue.z,(Ue.dx??0)*90,(Ue.dz??0)*90),Ue.dx=Ue.dz=0):qt.push.value.set(0,0,0,0),Me.byKey!==void 0&&(e=Me.byKey);let t=Me.now,n=Me.isHeld||Me.byKey!==void 0;Me.now=Lt(Me.now,e,i,n?5:Me.pace??1.5);let s=Me.front;if(Me.front=Lt(Me.front,Me.now,i,Me.now>Me.front?1.7:1.5),Me.rush=Lt(Me.rush??0,(Math.abs(Me.front-s)+Math.abs(Me.now-t)*.3)/Math.max(i,.001),i,5),qt.level.value=Me.now,qt.soaked.value=Math.max(Me.front-.02,qt.soaked.value-i*.004,0),qt.front.value=Me.now>.04?eo(Me.now)-.5:-20,Fe.lines.length&&!fe.keeps){let r=Math.max(...Fe.lines.flat().map(([,o])=>o));Fe.under=eo(Me.front)>r-.1?Fe.under+i:0,Fe.under>1.1&&(Fe.isGone=!0,Fe.lines=[],Fe.long=0,Fe.under=0,Fe.times++)}}var Jp=()=>Q.ratio<Math.min(devicePixelRatio||1,2)*.8,Kp=0;function ra(i,e){let{x:t,z:n}=fe.line,s=Math.sign(se.x)||1;return e<=n&&se.z<=n?[i,e]:Math.abs(se.x)>=t?Math.abs(i)>=t&&i*s>0?[i,e]:se.z>n?[se.x,n-.2]:[s*(t+.4),e]:[s*(t+.4),Math.min(se.z,n)]}function em(){let[i,e,t,n]=[1/0,-1/0,1/0,-1/0];for(let s of[Fe.lines,dn.lines])for(let r of s)for(let[o,a]of r)i=Math.min(i,o-.5),e=Math.max(e,o+.5),t=Math.min(t,a-.35),n=Math.max(n,a+.4);return n>t?{left:i,right:e,top:t,low:n}:void 0}function Vc(i,e){let t=em();if(!t)return ra(i,e);if(tm(t)){let n=[[se.x,t.low+.05],[t.right+.05,se.z],[t.left-.05,se.z],[se.x,t.top-.05]],s=([r,o])=>Math.hypot(r-se.x,o-se.z)+(Math.abs(r)>fe.wide+.6||o>fe.line.z?9:0);return n.sort((r,o)=>s(r)-s(o))[0]}return se.z>=t.low?ra(i,Math.max(e,t.low)):se.x>=t.right?ra(Math.max(i,t.right),e):se.x<=t.left?ra(Math.min(i,t.left),e):e<=t.top?ra(i,e):[se.x>(t.left+t.right)/2?t.right+.05:t.left-.05,Math.min(se.z,t.top)]}var tm=i=>se.x>i.left&&se.x<i.right&&se.z>i.top&&se.z<i.low;function e1(i,e){if(!se.isHeld){let t=Ue.isDown?Ue:dn.isOn?ct:void 0,n=eo(Me.front)+.5;fe.wide??=3;let s=fe.name==="write"||fe.name==="pull"?em():void 0;if(s&&tm(s))se.go=Vc(),se.haste=3;else if(t&&Math.hypot(t.x-se.x,t.z-se.z)<1&&!se.isBusy){let r=Math.sign(se.x-t.x)||1,o=se.x+r*2.1;Math.abs(o)>fe.wide&&(o=se.x-r*3),se.go=Vc(qe(o,-fe.wide,fe.wide),qe(se.z+(Math.random()-.5)*1.6,-1.5,fe.line.z)),se.haste=3,se.isBusy=1,gt.scuttle(se.x*.14)}else n>se.z&&se.z<5?(se.go=Vc(se.x+.4*Math.sign(se.x),Math.min(5.6,n+1)),se.haste=2.6):!se.go&&(se.rest-=i)<0&&(se.rest=3+Math.random()*4,se.haste=.55,se.go=Vc(qe(se.x+(Math.random()-.5)*3,-fe.wide,fe.wide),qe(se.z+(Math.random()-.5)*.9,-1.6,fe.line.z)));if(se.isBusy=Math.max(0,(se.isBusy??0)-i*1.6),se.walked-Kp>.13){Kp=se.walked;for(let r of[-.17,.17])Qn(se.x+r,se.z-.05,se.x+r+.02,se.z+.05,{radius:.022,depth:.014,rim:.002})}}se.wave=Lt(se.wave,se.waves?1:0,i,6),se.step(i,e)}var Wc;function t1(){let i=!Wc;Wc=Q.isTall?"tall":"wide";let e={eye:Gt.eye.clone(),at:Gt.at.clone(),fov:Gt.fov};Object.assign(Gt,Xc("play")),lt.position.copy(Gt.eye),lt.fov=Gt.fov,lt.aspect=Q.W/Q.H,lt.lookAt(Gt.at);let t=(d,u)=>oa(Q.W*d,Q.H*u),n=Q.isTall;fe.wide=Math.abs(t(n?.88:.8,.6).x),fe.line={x:Math.abs(t(n?.97:.71,.86).x),z:t(.5,.79).z};let s=n?t(.8,.4):t(.845,.435);if(mt.at=[s.x,s.z],mt.turn=n?-.55:-.7,(n?[[.16,.335],[.3,.325],[.43,.345],[.56,.33]]:[[.24,.33],[.33,.315],[.375,.345],[.62,.32]]).forEach(([d,u],f)=>{let{x:m,z:v}=t(d,u);Oi[f].home=[m,v],Oi[f].turn=[.6,-.4,2.2,-1.1][f]}),!i){Object.assign(Gt,e);return}let r=t(n?.5:.7,n?.74:.66);Object.assign(se,{x:r.x,z:r.z});let o=t(n?.3:.4,.55);Object.assign(ct,{x:o.x,z:o.z});let a={radius:.05,depth:.036,rim:.034},l=(d,u)=>{for(let f of d)for(let m=1;m<f.length;m++)Qn(...f[m-1],...f[m],u)};{let d=n?t(.27,.455):t(.165,.5),u=n?.19:.25;fe.other={x:d.x,z:d.z,size:u,how:a};let f=n?t(.13,.415):t(.12,.425);l(Bc.heart(f.x,f.z,n?.26:.34),a);let m=n?t(.27,.79):t(.16,.85);l(Bc.dino(m.x,m.z,n?.34:.52),{...a,radius:.045});let v=n?t(.8,.775):t(.86,.81);l(Bc.game(v.x,v.z,n?.34:.52),{...a,radius:.04})}let c=(d,u,f,m,v)=>{let[g,p]=[u.x-d.x,u.z-d.z],_=Math.hypot(g,p),[y,M]=[g/_,p/_];for(let E=0,S=0;E<_;E+=f,S++){let x=S%2?1:-1,T=Math.sin(E*.7+m)*.25,[P,R]=[d.x+y*E-M*(x*.12+T),d.z+M*E+y*(x*.12+T)];Qn(P-y*.075,R-M*.075,P-y*.06,R-M*.06,{radius:.043,depth:.028,rim:.008,rough:.4}),Qn(P+y*.03,R+M*.03,P+y*.055+M*x*.012,R+M*.055-y*x*.012,{radius:.05,depth:v?.036:.026,rim:.01,rough:.4});for(let N=0;N<5;N++){let F=(N-1.6)*.021*x,D=.128-Math.abs(N-1)*.008;Qn(P+y*D-M*F,R+M*D+y*F,P+y*(D+.004)-M*F,R+M*(D+.004)+y*F,{radius:N===0?.016:.0115,depth:.02,rim:0,rough:0})}}};c(t(n?.62:.3,1.02),t(n?.72:.44,.24),.46,1,!1),c(t(n?.66:.52,.25),t(n?.95:.7,1.04),.68,2.4,!0);for(let d=0;d<26;d++){let{x:u,z:f}=t(.12+d*.022+Math.sin(d)*.012,.36+Math.sin(d*.9)*.018);for(let m of[-.55,0,.55])Qn(u,f,u+Math.sin(m+1.2)*.075,f-Math.cos(m+1.2)*.075,{radius:.012,depth:.012,rim:.002,rough:0})}let h=t(.5,.62);Hp((d,u)=>Math.hypot((d-h.x)/(n?1.8:3.4),(u-h.z)/1.7)>1&&Math.hypot(d-s.x,u-s.z)>.9),fe.middle=h,Object.assign(Gt,e)}var gn=Fp(Q,Ve,Wp),to=i=>$u(gn.of(i));function $u(i){let{x:e,z:t}=fe.middle,n=Math.abs(qc(.5,.62).x-qc(Q.isTall?.95:.8,.62).x)*2;return Oc(i,e,t,Math.min(.62,n/(ea(i)+.6)),{deep:Q.isTall?1.3:1.45})}function qc(i,e){let t=[lt.position.clone(),lt.quaternion.clone(),lt.fov],n=Xc("play");lt.position.copy(n.eye),lt.fov=n.fov,lt.lookAt(n.at);let s=oa(Q.W*i,Q.H*e);return lt.position.copy(t[0]),lt.quaternion.copy(t[1]),lt.fov=t[2],s}var st=Q.wait;function n1(){let{x:i,z:e,size:t,how:n}=fe.other,s=gn.of("bread_");for(let r of Oc(s,i,e+t*.4,Math.min(t,2.6/ea(s)),{deep:1.35,tilt:-.05}))for(let o=1;o<r.length;o++)Qn(...r[o-1],...r[o],n)}function i1(){jn.setAttribute("aria-label",gn.of("title")),Zc.textContent=gn.of("keyWrite"),aa.textContent=gn.of("keyTide"),$c.textContent=gn.of(fe.name==="coast"?"keyUfo":"keyCat");for(let[i,e]of[[Zc,Kt.canWrite],[aa,Kt.canPull],[$c,fe.touch]])i.setAttribute("aria-disabled",String(!e))}async function s1(){fe.name="open",la("low"),fe.hour=.12,gt.quiet=1,await dp(Q,{to:()=>{let i=ca(-3.6,0,-5.4);return{x:qe(i.x,30,Q.W-30),y:i.y,size:60}},bend:.3}),Ve.mood("open",{loud:.28,open:620}),zi("play",4.6),Q.during(6,i=>fe.hour=Ye(.12,0,De(i))),await st(2.4)}async function Jc(i){fe.name="write",Kt.canWrite=!0,Kt.canPull=!i,Fe.isGone=!1,Fe.byHand=!1,gn.say(i?"anew":"write",{seconds:5}),await Q.until(()=>Fe.byHand||Fe.isGone||Ue.kind==="sea"||Q.idle>(i?4:5.5),14),!Fe.byHand&&!Fe.isGone&&Yc(to(i?"again_":"first_"),i?1.25:1),await Q.until(()=>Fe.isGone||Ue.kind==="sea"||!dn.isOn&&!Ue.isDown&&Fe.long>1.2&&Fe.idle>(Fe.byHand?3.2:1.6)||Fe.byHand&&!Ue.isDown&&Q.idle>7,i?90:240),i&&Fe.long<.6&&(Yc(to("again_"),1.25),await Q.until(()=>!dn.isOn,14),await st(1))}async function nm(){fe.name="pull",Kt.canPull=!0,Ve.mood("warm",{loud:.3,open:700}),!Fe.isGone&&Ue.kind!=="sea"&&gn.say("pull",{seconds:6}),!await Q.until(()=>Fe.isGone||!Fe.lines.length,Fe.byHand?12:6.5)&&!Me.isHeld&&await im(.52,3.4),Fe.isGone||await Q.until(()=>Fe.isGone||!Fe.lines.length,9),!Fe.isGone&&Fe.lines.length&&await im(.56,4.5),gt.wave(.3),await Q.until(()=>!Me.isHeld,14),Me.wish=0,Ve.mood("alone",{loud:.2,open:420,seconds:.8}),await Q.until(()=>Me.front<.14,5),await st(.7),await gn.say("gone",{seconds:2.7}),await gn.say("yours",{seconds:3})}async function im(i,e){Me.pace=1.6,gt.wave(.4),Me.wish=i,await st(e),Me.wish=0}var Ct=new C;async function Ju(){fe.name="turn",Kt.canWrite=!1,Kt.canPull=!1,Fe.byHand=!1,dn.isOn=!1,Fe.lines.length||(Fe.lines=to("again_")),fe.keeps=!0;let i=Fe.lines.filter(n=>n.length>0);mi.copy(i);let e=Q.isTall;Ct.set(qe(mi.box.x,e?-.9:-1.6,e?-.3:1.2),0,qe(mi.box.z,-.6,1.3)),Ct.y=yn(Ct.x,Ct.z)-.02,Ve.hush(.8),Me.pace=1,Me.wish=-.3,qt.crest.value=.02,gt.quiet=.25,Q.during(9,n=>fe.hour=Ye(0,.42,De(n))),zi("sky",5.2),await st(1.6),Q.during(21.6,n=>{qt.bore.value.set(Ye(-125,-3,n**.85),2.1*De(n*1.9)*(1-De((n-.96)/.04)),.55)}),await st(1.6),Oi.forEach((n,s)=>ju(s*.11,()=>n.upWish=1)),gt.oh(),await st(.9),mt.look=0,Ze.all.visible=!0,Ze.hum=1,Ze.own.warm.value=.25,Ze.at.set(13,10,-5),Ze.speed.set(-13,-3.4,2),Ze.wish.set(Ct.x+1,6.4,Ct.z-.5),Ze.pull=3.2,Ze.drag=.7,gt.whoops(),await st(1.5),Oi.forEach(n=>(n.scare(),0)),gt.gull(-.3),fe.keepsGulls=!0,await st(1.6),Ze.drag=2.4,Ze.pull=5;let t=mt.all.position;Ze.wish.set(t.x-.1,t.y+3.55,t.z+.1),zi("tea",2.6),await st(1.9),Qu(1,.42,()=>t),gt.hm(),await Q.during(1.5,n=>{mt.cupUp=_c(n)*.55,mt.capUp=Qs(qe(n*1.3-.3))*.6,mt.up=De(n*2)}),await st(.75),await Q.during(.45,n=>mt.lift=De(n)),Ve.note("glass",86,{loud:.12}),await Q.during(.5,n=>{mt.lift=1-De(n),mt.cupUp=.55*(1-De(n*1.6))}),await Q.during(.35,n=>(mt.sip=De(n),mt.up=1-n)),gt.slurp(.4),await st(.6),await Q.during(.4,n=>(mt.sip=1-De(n),mt.look=-.75*De(n),mt.point=De(n))),await st(.35),gt.oh(),await Q.during(.7,n=>Ze.bow=Math.sin(n*Math.PI)*.42),Ze.bow=0,await a1(.3),Q.during(.5,n=>mt.capUp=.6*(1-Qs(n))).then(()=>(mt.capUp=0,mt.cupUp=0,Ve.note("wood",57,{loud:.16}))),gt.yes(),Ze.wish.set(Ct.x,Ct.y+cr,Ct.z),Ze.pull=9,Ze.drag=4.4,zi("tower",5),await st(1),Q.during(.5,n=>mt.point=1-De(n)),await l1(i)}async function r1(){let[i,e,t,n]=[se.x,se.z,ct.x,ct.z];se.isHeld=!0,se.go=void 0,gt.scuttle(0),Q.during(2.2,s=>{ct.x=Ye(t,Ct.x,De(s))+Math.sin(s*9)*.4*Math.sin(s*3.14),ct.z=Ye(n,Ct.z,De(s))+Math.cos(s*9)*.4*Math.sin(s*3.14),ct.down=-s*s*(cr+.4),ct.lean=.42+s*5,ct.one.scale.setScalar(1-De(s*1.6-.6))}).then(()=>ct.one.visible=!1),await Q.during(3,s=>{let r=s*7+.5,o=Math.sin(s*Math.PI)*1.1,a=De(s),l=Kc();se.x=Ye(i,l.x,a)+Math.sin(r)*o*(1-s),se.z=Ye(e,l.z,a)+Math.cos(r)*o*(1-s),se.y=Ye(yn(i,e),l.y,s*s*(3-2*s)),se.speed=1,se.walked+=.03}),se.speed=0,se.isUp=!0,se.waves=!0,ju(2.4,()=>se.waves=!1)}var o1=new C;function Kc(){return o1.set(Math.sin(fe.brim??.62)*1.42,.66,Math.cos(fe.brim??.62)*1.42).applyEuler(new Ti(Ze.all.rotation.x,0,Ze.all.rotation.z)).add(Ze.all.position)}function ju(i,e){Q.wait(i).then(e)}var Vt;function Qu(i,e,t){Vt={power:i,size:e,at:t,k:0},Xt.show(!0),Xt.solid.value=0,Ze.own.belly.value=1,Ve.note("whistle",81,{loud:.05,long:1.4})}async function a1(i){let e=Vt;await Q.during(i,t=>(e.k=1-t,e.isLeaving=!0)),Vt===e&&(Vt=void 0,Xt.show(!1))}fe.step=i=>{if(Vt){Vt.isLeaving||(Vt.k=Math.min(1,Vt.k+i*3.5));let e=Vt.at();Xt.head.value.copy(Ze.all.position).add({x:0,y:.02,z:0}),Vt.isTower&&Xt.head.value.lerp(new C(Ct.x,Ct.y+cr,Ct.z),Vt.isTower),Xt.foot.value.set(e.x,yn(e.x,e.z)-.02,e.z),Xt.wide.value.set(Ye(.86*Vt.size+.3,Rs[0],Vt.isTower??0)*Qs(Vt.k),Ye(.6*Math.min(1,Vt.size+.3),Rs[1],Vt.isTower??0)),Xt.light.value=Vt.k*Vt.power,Ie.pool.value.set(e.x,e.z,Xt.wide.value.x,Vt.k*.55*Vt.power)}else Ie.pool.value.w=Lt(Ie.pool.value.w,0,i,8);Ie.lampAt.value.copy(Ze.lampAt),se.isUp&&Object.assign(se,{x:Kc().x,y:Kc().y,z:Kc().z}),Pn.all.visible&&(Pn.all.position.copy(Ze.lampAt),Pn.all.rotation.y=Pn.turn.value,Ie.beams.value.set(Pn.turn.value+Math.PI/2,Pn.power.value)),Xt.scroll.value-=i*(fe.climb??0)};async function l1(i){is.fill(i),Xt.door.value=.1,Xt.wound.value=0,Xt.scroll.value=0,Qu(1,1.6,()=>Ct),Vt.isTower=0,Ve.mood("hope",{loud:.35,open:900}),Q.during(1.4,t=>Vt.isTower=De(t)),qt.tower.value.set(Ct.x,Ct.z,Rs[0],1),Q.during(8,t=>fe.hour=Ye(.42,.78,De(t))),await st(.5),is.points.visible=!0,Q.during(6.4,(t,n)=>is.own.t.value=n).then(()=>is.points.visible=!1),Q.during(1.6,t=>{for(let n=0;n<26;n++){let s=i[Math.floor(Math.random()*i.length)],[r,o]=s[Math.floor(Math.random()*s.length)];Qn(r,o,r+.01,o,{radius:.03,depth:1e-4,rim:.02})}}),r1(),await st(.7);let e=Ve.theme("whistle",{beat:.55,loud:.3,pan:.35});mt.nod=0,Q.during(5,t=>Xt.wound.value=t*1.05).then(()=>fe.climb=.12),Q.during(4.2,t=>Xt.solid.value=De(t)),await st(Math.min(4.6,e??4.6)),gt.quiet=1,gt.crash(),Me.pace=5,Me.wish=1,qt.crest.value=.16,qt.wild.value=1,await st(.85),Fc.points.visible=!0,Q.during(3.6,(t,n)=>Fc.own.t.value=n).then(()=>Fc.points.visible=!1),Ve.thump({note:33,loud:.8}),Ve.mood("dark",{loud:.4,open:500,seconds:.3}),Q.during(1.3,t=>fe.shake=(1-t)*.06),await st(1),Me.wish=.62,Q.during(3,t=>qt.wild.value=1-t),await st(2.6),Me.pace=.8,Me.wish=.3,qt.crest.value=.05,Ve.hush(.9),gt.quiet=.3,await st(.9),await Q.during(.35,t=>mt.sip=De(t)),gt.slurp(.4),await st(.45),await Q.during(.4,t=>mt.sip=1-De(t)),await st(1.7),await rm()}async function rm(){fe.name="light",Ve.thump({note:38,loud:.95,seconds:2.4}),Ve.mood("home",{loud:.62,open:1500,seconds:.25}),[62,69,74,78,81,86].forEach((i,e)=>Ve.note("bell",i,{loud:.17,late:e*.045,pan:(e%2?1:-1)*.3})),Ve.air({from:400,to:5e3,seconds:1.4,loud:.2,q:.4}),Pn.all.visible=!0,gt.quiet=.8,Ze.wobble=.35,Q.during(Et?1.6:.5,i=>{Ze.own.warm.value=Ye(.25,1,Qs(i)),Ie.lamp.value=Qs(i),Pn.power.value=_c(i,1.2),Xt.flare.value=Math.sin(i*Math.PI),fe.hour=Ye(.78,1,i)}),Q.during(26,(i,e)=>Pn.turn.value=Et?0:Math.sin(e*.32)*.34),Q.during(1.2,i=>mt.look=-.75*(1-i)),await st(3.6),await c1()}async function c1(){fe.name="hold",se.waves=!0,zi("flood",3.2),await st(1.2),Kt.canPull=!0,Kt.most=.98,gn.say("hold",{seconds:6,at:Q.isTall?"high":void 0});let i=0;Q.idle=Math.min(Q.idle,2);let e=await Q.until(()=>(Me.front>.5&&(Me.isHeld||Me.byKey!==void 0)&&(i+=1/60),i>1.4),8);!e&&!Me.isHeld&&(gt.wave(.4),Me.pace=1.7,Me.wish=.9),e||await Q.until(()=>Me.front>.68,5),Ve.mood("lift",{loud:.5,open:1200}),await st(e?.6:2.4),se.waves=!1,gn.say("still",{seconds:3.2,at:Q.isTall?"high":void 0}),await Q.until(()=>!Me.isHeld&&Q.idle>3.4,30),Me.pace=.8,Me.wish=.34,await st(.4),await om()}async function om(){fe.name="coast",Kt.canPull=!1,en.lay(Ze.lampAt.clone()),en.show(!0),en.own.called.value=-1,en.strip.t.value=-1,en.strip.bright.value=0,en.strip.follow=void 0,zi("coast",7),Ve.mood("home",{loud:.5,open:1100}),await st(2.2),fe.sent=-10,fe.touch=()=>(Q.time-(fe.lastSent??-9)<.5||(fe.lastSent=Q.time,fe.sent=-.5,Ve.note("bell",74,{loud:.2}),[62,69,71,66].forEach((n,s)=>Ve.note("glass",n+12,{loud:.07,late:.12+s*.13}))),!0);let i=-1,e=Q.time,t=fe.step;fe.step=(n,s)=>{t(n,s),fe.sent+=n*8,en.own.sent.value=fe.sent;let r=s-e,o=r*1.35+Math.max(0,r-3)**1.6*.8;for(en.own.called.value=Math.min(16,o),en.strip.t.value=Math.max(0,en.own.called.value-.4),en.strip.bright.value=De(r/1.5)*(fe.threads??1);i<Math.min(12,Math.floor(o-.75));){i++;let a=[62,69,71,66,67,69,64,62][i%8]+(i<8?12:24);for(let l of[-1,1])Ve.note(i<8?"bell":"glass",a,{loud:.15/(1+i*.13),pan:l*Math.min(.9,.3+i*.05),late:l>0?.06:0,wet:.9})}},await st(5.4),await gn.say("beacon",{seconds:3.6,at:"high"}),await gn.say("house",{seconds:3.4,at:"high"}),await Q.until(()=>Q.idle>1.5,12),await am()}async function am(){fe.name="eyes",fe.touch=void 0,Ve.hush(1.2),gt.quiet=.2,mn.showEyes(!0),mn.own.eyes.value=0,zi("eyes",4.6),Oi.forEach(i=>i.isAway=!0),Q.during(3,i=>(fe.threads=1-.9*De(i),Pn.power.value=Ye(1,.22,De(i)))),await st(3.9),gt.purr(.1,5),mt.up=0,await Q.during(Et?2:1.5,i=>mn.own.eyes.value=Qs(i)*.62),Q.during(.8,i=>mt.up=De(i)*.9),await st(.9),await Q.during(.22,i=>mn.own.eyes.value=.62*(1-i)),await Q.during(.4,i=>mn.own.eyes.value=_c(i)*.98),Ze.wobble=1.2,gt.oh(),await st(1.5),await Q.during(.4,i=>(mt.up=.9*(1-De(i)),mt.sip=De(i))),gt.slurp(.3),await st(.5),Q.during(.5,i=>mt.sip=1-De(i)),Me.wish=.02,await Q.during(1.6,i=>Ie.boxed.value=De(i)),Ie.boxed.value=1,en.show(!1),Oi.forEach(i=>i.all.visible=!1),Np.visible=!1,Zo.visible=!1,Ie.shadowed=!1,mn.show(!0),jr.visible=!Q.isTall,mn.own.eyes.value=.74,fe.name="room",Ve.mood("warm",{loud:.5,open:800,seconds:3}),gt.quiet=.12,Ze.wobble=.35,Q.during(3.2,i=>mn.own.on.value=De(i)),Q.during(6,i=>Pn.power.value=Ye(.22,.8,i)),zi("room",7.5),fe.touch=(i,e)=>{let t=ca(mn.AT.x,mn.AT.y,mn.AT.z+6);return Math.hypot(i-t.x,e-t.y)/Math.min(Q.W,Q.H)>.42&&i!==Q.W/2?!1:(mn.stroke((i-t.x)/(Q.W*.06)),gt.purr(.22,2.6),!0)},jn.classList.add("sea"),Ve.theme("glass",{beat:.8,loud:.12,late:2.2}),await st(4.4),Q.during(5,i=>mn.own.eyes.value=.74*(1-De(i))),gn.say("shelf",{seconds:4.4}),ju(1.6,()=>(Q.during(.7,i=>mn.own.screen.value=De(i)),Ve.note("glass",93,{loud:.07,pan:.5,wet:.8}))),gt.purr(.13,6),await st(6.8),await Q.until(()=>Q.idle>3&&!mn.isStroked,25),await st(1.2),fe.touch=void 0,await gn.end({from:()=>({...ca(...Ze.lampAt.toArray()),size:34})})}async function lm(i="open"){Q.start();let e;Q.during(1/0,()=>{let n=[document.documentElement.lang,fe.name,Kt.canWrite,Kt.canPull,!fe.touch].join();n!==e&&(i1(),e=n)}),n1(),qt.crest.value=.09,await{async open(){await s1(),await Jc(!1),await nm(),await Jc(!0),await Ju()},async keys(){no("play"),await Jc(!1),await nm()},async word(){no("play"),await Jc(!0),await Ju()},async turn(){no("play"),await Ju()},async light(){no("tower"),await Ku(),await rm()},async coast(){no("flood"),await Ku(),sm(),await om()},async room(){no("coast"),await Ku(),sm(),en.lay(Ze.lampAt.clone()),en.show(!0),en.own.called.value=16,en.strip.t.value=16,en.strip.bright.value=1,await am()}}[i]()}function no(i){document.querySelector("#together-night").style.opacity=0,document.querySelector("#together-star").style.visibility="hidden",fe.hour=0,la(i)}async function Ku(){let i=to("again_");Fe.lines=[],fe.keeps=!0,mi.copy(i),Ct.set(Q.isTall?-.7:0,0,.7),Ct.y=yn(Ct.x,Ct.z)-.02,Ze.all.visible=!0,Ze.hum=1,Ze.at.set(Ct.x,Ct.y+cr,Ct.z),Ze.wish.copy(Ze.at),Ze.step(.016,0),Xt.solid.value=1,Xt.wound.value=1.05,fe.climb=.12,se.isHeld=se.isUp=!0,ct.one.visible=!1,Qu(1,1.6,()=>Ct),Vt.isTower=Vt.k=1,Xt.solid.value=1,qt.tower.value.set(Ct.x,Ct.z,Rs[0],1),fe.hour=.78,Me.wish=.3,await st(1.5)}function sm(){Pn.all.visible=!0,Ze.wobble=.35,Ze.own.warm.value=Ie.lamp.value=Pn.power.value=1,fe.hour=1}globalThis.film=Object.assign(Q,{act:fe,tide:Me,hand:Ue,written:Fe,crab:se,laid:$u,words:gn,view:lt,pointAt:ca,groundOf:qc,levelAt:Yu,edgeOf:eo,story:lm,flyTo:zi,jumpTo:la,sea:qt,ufo:Ze});var cm;globalThis.ascent?.onSpot(i=>cm??=["keys","word","turn","light","coast","room"].includes(i)?i:void 0);setTimeout(()=>{lm(cm)},globalThis.ascent?60:0);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
