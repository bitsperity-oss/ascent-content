await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Gp=Object.defineProperty;var Wp=(i,e)=>{for(var t in e)Gp(i,t,{get:e[t],enumerable:!0})};var Sd=0,lh=1,wd=2;var ho=1,Ed=2,_r=3,Ii=0,wn=1,wt=2,ks=0,yr=1,Ki=2,ch=3,hh=4,ji=5;var Hs=100,Td=101,Ad=102,Rd=103,Cd=104,Id=200,Pi=201,Pd=202,Ld=203,uh=204,ms=205,Dd=206,Nd=207,Ud=208,Fd=209,Od=210,Bd=211,zd=212,kd=213,Hd=214,Ea=0,Ta=1,Aa=2,ur=3,Ra=4,Ca=5,Ia=6,Pa=7,dh=0,Vd=1,Gd=2,Li=0,fh=1,ph=2,mh=3,gh=4,xh=5,vh=6,_h=7;var yh=300,Qi=301,gs=302,uo=303,fo=304,Yi=1e3,Si=1001,La=1002,It=1003,ol=1004;var Mh=1005;var Yt=1006,Wd=1007;var Gn=1008;var Wn=1009,bh=1010,Sh=1011,Mr=1012,al=1013,In=1014,En=1015,$t=1016,ll=1017,cl=1018,Vs=1020,wh=35902,Eh=35899,Th=1021,Ah=1022,Xn=1023,Ei=1026,Di=1027,hl=1028,ul=1029,xs=1030,dl=1031;var fl=1033,po=33776,mo=33777,go=33778,xo=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,_l=37492,yl=37496,Ml=37488,bl=37489,vo=37490,Sl=37491,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Hl=36283,Vl=36284,_o=36285,Gl=36286;var Xr=2300,Da=2301,Sa=2302,th=2303,nh=2400,ih=2401,sh=2402;var Xd=3200;var Rh=0,qd=1,es="",Hn="srgb",Os="srgb-linear",qr="linear",mt="srgb";var wa=7680;var Yd=519,Zd=512,$d=513,Jd=514,Ch=515,Kd=516,jd=517,Ih=518,Ph=519,Qd=35044;var Lh="300 es",ni=2e3,Yr=2001;function Xp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qp.Float16Array=Float16Array);function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Zr("canvas");return i.style.display="block",i}var Gu={},dr=null;function Dh(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function tf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=tf(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=tf(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in Gu||(Gu[e]=!0,Ue(...i))}function nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf={[Ea]:Ea,[Aa]:Ia,[Ra]:Ra,[ur]:Ca,[Ta]:Ta,[Ia]:Aa,[Pa]:Pa,[Ca]:ur},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Na=180/Math.PI;function yo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Zp(i,e){return(i%e+e)%e}function Cc(i,e,t){return(1-t)*i+t*e}function Wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let x=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);x=Math.sin(x*_)/M,a=Math.sin(a*_)/M,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+v*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new L,Wu=new tn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],x=s[6],_=s[1],M=s[4],y=s[7],w=s[2],b=s[5],g=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*p+a*M+l*b,r[6]=o*x+a*y+l*g,r[1]=c*v+h*_+u*w,r[4]=c*p+h*M+u*b,r[7]=c*x+h*y+u*g,r[2]=d*v+f*_+m*w,r[5]=d*p+f*M+m*b,r[8]=d*x+f*y+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new He,Xu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var nt=Kp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=Zr("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=yo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Qp=0,Dc=new L,Sn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=Yt,o=Gn,a=Xn,l=Wn,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=yo(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=yh;Sn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(x+1)/2,b=(h+d)/4,g=(u+v)/4,S=(m+p)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=g/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,v,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(n,zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(n,zn)),ls.normalize(),Yo.crossVectors(zn,ls),s[0]=ls.x,s[4]=Yo.x,s[8]=zn.x,s[1]=ls.y,s[5]=Yo.y,s[9]=zn.y,s[2]=ls.z,s[6]=Yo.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],x=n[14],_=n[3],M=n[7],y=n[11],w=n[15],b=s[0],g=s[4],S=s[8],P=s[12],R=s[1],F=s[5],k=s[9],N=s[13],G=s[2],O=s[6],V=s[10],B=s[14],I=s[3],U=s[7],C=s[11],q=s[15];return r[0]=o*b+a*R+l*G+c*I,r[4]=o*g+a*F+l*O+c*U,r[8]=o*S+a*k+l*V+c*C,r[12]=o*P+a*N+l*B+c*q,r[1]=h*b+u*R+d*G+f*I,r[5]=h*g+u*F+d*O+f*U,r[9]=h*S+u*k+d*V+f*C,r[13]=h*P+u*N+d*B+f*q,r[2]=m*b+v*R+p*G+x*I,r[6]=m*g+v*F+p*O+x*U,r[10]=m*S+v*k+p*V+x*C,r[14]=m*P+v*N+p*B+x*q,r[3]=_*b+M*R+y*G+w*I,r[7]=_*g+M*F+y*O+w*U,r[11]=_*S+M*k+y*V+w*C,r[15]=_*P+M*N+y*B+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],x=e[15],_=l*f-c*d,M=a*f-c*u,y=a*d-l*u,w=o*f-c*h,b=o*d-l*h,g=o*u-a*h;return t*(v*_-p*M+x*y)-n*(m*_-p*w+x*b)+s*(m*M-v*w+x*g)-r*(m*y-v*b+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],x=e[15],_=t*a-n*o,M=t*l-s*o,y=t*c-r*o,w=n*l-s*a,b=n*c-r*a,g=s*c-r*l,S=h*v-u*m,P=h*p-d*m,R=h*x-f*m,F=u*p-d*v,k=u*x-f*v,N=d*x-f*p,G=_*N-M*k+y*F+w*R-b*P+g*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/G;return e[0]=(a*N-l*k+c*F)*O,e[1]=(s*k-n*N-r*F)*O,e[2]=(v*g-p*b+x*w)*O,e[3]=(d*b-u*g-f*w)*O,e[4]=(l*R-o*N-c*P)*O,e[5]=(t*N-s*R+r*P)*O,e[6]=(p*y-m*g-x*M)*O,e[7]=(h*g-d*y+f*M)*O,e[8]=(o*k-a*R+c*S)*O,e[9]=(n*R-t*k-r*S)*O,e[10]=(m*b-v*y+x*_)*O,e[11]=(u*y-h*b-f*_)*O,e[12]=(a*P-o*F-l*S)*O,e[13]=(t*F-n*P+s*S)*O,e[14]=(v*M-m*w-p*_)*O,e[15]=(h*w-u*M+d*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,p=o*u,x=a*u,_=l*c,M=l*h,y=l*u,w=n.x,b=n.y,g=n.z;return s[0]=(1-(v+x))*w,s[1]=(f+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+x))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+M)*g,s[9]=(p-_)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ni)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Yr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ni)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Yr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new L,di=new Ne,em=new L(0,0,0),tm=new L(1,1,1),ls=new L,Yo=new L,zn=new L,Yu=new Ne,Zu=new tn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nm=0,$u=new L,js=new tn,Hi=new Ne,Zo=new L,Br=new L,im=new L,sm=new tn,Ju=new L(1,0,0),Ku=new L(0,1,0),ju=new L(0,0,1),Qu={type:"added"},rm={type:"removed"},Qs={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,ii=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new An,n=new tn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new He}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Br,Zo,this.up):Hi.lookAt(Zo,Br,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Hi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};ii.DEFAULT_UP=new L(0,1,0);var qt=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),x=this._getHandJoint(c,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Zp(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Oc(o,r,e+1/3),this.g=Oc(o,r,e),this.b=Oc(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return nt.workingToColorSpace(gn.copy(this),e),Math.round($e(gn.r*255,0,255))*65536+Math.round($e(gn.g*255,0,255))*256+Math.round($e(gn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Hn){nt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Ls),fi.s===0&&(fi.h=Ls.h),Ls.s===0&&(Ls.h=fi.h);let n=Cc(fi.h,Ls.h,t),s=Cc(fi.s,Ls.s,t),r=Cc(fi.l,Ls.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ge;Ge.NAMES=rf;var Bs=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new L,Vi=new L,Bc=new L,Gi=new L,er=new L,tr=new L,ed=new L,zc=new L,kc=new L,Hc=new L,Vc=new St,Gc=new St,Wc=new St,Kr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),Vi.subVectors(n,t),Bc.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Vi),l=pi.dot(Bc),c=Vi.dot(Vi),h=Vi.dot(Bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),Vi.subVectors(e,t),pi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),tr.subVectors(r,n),zc.subVectors(e,n);let l=er.dot(zc),c=tr.dot(zc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,s);let h=er.dot(kc),u=tr.dot(kc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(er,o);Hc.subVectors(e,r);let f=er.dot(Hc),m=tr.dot(Hc);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(tr,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return ed.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(ed,a);let x=1/(p+v+d);return o=v*x,a=d*x,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),Jo.subVectors(this.max,zr),nr.subVectors(e.a,zr),ir.subVectors(e.b,zr),sr.subVectors(e.c,zr),!Xc(am,nr,ir,sr,Jo)))return!1;cs.subVectors(ir,nr),hs.subVectors(sr,ir),Ds.subVectors(nr,sr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ds.z,Ds.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ds.z,0,-Ds.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ds.y,Ds.x,0];return Xc(t,nr,ir,sr,Jo)?(Ko.crossVectors(cs,hs),t=[Ko.x,Ko.y,Ko.z],Xc(t,nr,ir,sr,Jo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new L,new L,new L,new L,new L,new L,new L,new L],mi=new L,$o=new Ai,nr=new L,ir=new L,sr=new L,cs=new L,hs=new L,Ds=new L,zr=new L,Jo=new L,Ko=new L,Ns=new L,am=[1,0,0,0,1,0,0,0,1];function Xc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new L,jo=new Te,lm=0,ke=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e!==void 0?Nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$p(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jp(e,this.array)}};var jr=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qr=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},cm=new Ai,kr=new L,qc=new L,Ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(qc)),this.expandByPoint(kr.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hm=0,ti=new Ne,Yc=new ii,rr=new L,kn=new Ai,Hr=new Ai,Mi=new L,Qo=new L,ea=new L,Qe=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xp(e)?Qr:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qo.addVectors(this.boundingBox.min,kn.min),ea.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qo.addVectors(kn.min,Hr.min),ea.addVectors(kn.max,Hr.max),kn.expandByPoint(Qo),kn.expandByPoint(ea)):(kn.expandByPoint(Hr.min),kn.expandByPoint(Hr.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(e,c),Mi.add(rr)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let h=new L,u=new L,d=new L,f=new Te,m=new Te,v=new Te,p=new L,x=new L;function _(P,R,F){c[P]=c[R]=c[F]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(k),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(k),a[P].add(p),a[R].add(p),a[F].add(p),l[P].add(x),l[R].add(x),l[F].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){let F=M[P],k=F.start,N=F.count;for(let G=k,O=Math.min(e.count,k+N);G<O;G+=3)_(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new L,w=new L,b=new L,g=new L;function S(P){b.fromBufferAttribute(s,P),g.copy(b);let R=a[P];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),w.crossVectors(g,R);let k=w.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,k)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new ke(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new L,um=new L,dm=new He,gi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dm.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fm=0,Zi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=yr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=ms,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new L,$c=new L,ta=new L,na=new L,mr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$c.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=na.dot(this.direction),l=-na.dot(ta),c=na.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(ta,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,x=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),g,S,P,R,F,k,N,G,O,V,B,I;if(y>=w&&y>=b?(P=l,k=u,O=m,I=x,l>=0?(g=c,S=h,R=d,F=f,N=v,G=p,V=_,B=M):(g=h,S=c,R=f,F=d,N=p,G=v,V=M,B=_)):w>=b?(P=c,k=d,O=v,I=_,c>=0?(g=h,S=l,R=f,F=u,N=p,G=m,V=M,B=x):(g=l,S=h,R=u,F=f,N=m,G=p,V=x,B=M)):(P=h,k=f,O=p,I=M,h>=0?(g=l,S=c,R=u,F=d,N=m,G=v,V=x,B=_):(g=c,S=l,R=d,F=u,N=v,G=m,V=_,B=x)),P===0)return null;let U=g/P,C=S/P,q=1/P,J=R-U*k,ge=F-C*k,Z=N-U*O,te=G-C*O,pe=V-U*I,Me=B-C*I,re=pe*te-Me*Z,Pe=J*Me-ge*pe,xt=Z*ge-te*J;if(s){if(re<0||Pe<0||xt<0)return null}else if((re<0||Pe<0||xt<0)&&(re>0||Pe>0||xt>0))return null;let Ae=re+Pe+xt;if(Ae===0)return null;let je=q*(re*k+Pe*O+xt*I);return(Ae>0?je<0:je>0)?null:this.at(je/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gr=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},td=new Ne,Us=new mr,ia=new Ri,nd=new L,sa=new L,ra=new L,oa=new L,id=new L,sd=new L,rd=new L,aa=new Te,la=new Te,ca=new Te,Jc=new St,ha=new St,od=new L,ua=new L,it=class extends ii{constructor(e=new Qe,t=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ha.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Jc.fromBufferAttribute(o[c],t),a?ha.addScaledVector(Jc,u):ha.addScaledVector(Jc.sub(n),u))}n.add(ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(ia.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ia,nd)===null||Us.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),Us.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=o[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let b=a.getX(y),g=a.getX(y+1),S=a.getX(y+2);s=da(this,x,e,n,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=da(this,o,e,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let p=d[m],x=o[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=M;y<w;y+=3){let b=y,g=y+1,S=y+2;s=da(this,x,e,n,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,x=v;p<x;p+=3){let _=p,M=p+1,y=p+2;s=da(this,o,e,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function pm(i,e,t,n,s,r,o,a){let l;if(e.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ii,a),l===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,sa),i.getVertexAttribute("position",l,ra),i.getVertexAttribute("position",c,oa);let h=pm(i,e,t,n,sa,ra,oa,od);if(h){let u=new L;Kr.getBarycoord(od,sa,ra,oa,u),s&&(i.getVertexAttribute("uv",a,aa),i.getVertexAttribute("uv",l,la),i.getVertexAttribute("uv",c,ca),h.uv=new Te().addScaledVector(aa,u.x).addScaledVector(la,u.y).addScaledVector(ca,u.z)),r&&(i.getVertexAttribute("uv1",a,aa),i.getVertexAttribute("uv1",l,la),i.getVertexAttribute("uv1",c,ca),h.uv1=new Te().addScaledVector(aa,u.x).addScaledVector(la,u.y).addScaledVector(ca,u.z)),o&&(i.getVertexAttribute("normal",a,id),i.getVertexAttribute("normal",l,sd),i.getVertexAttribute("normal",c,rd),h.normal=new L().addScaledVector(id,u.x).addScaledVector(sd,u.y).addScaledVector(rd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Kr.getNormal(sa,ra,oa,d.normal),h.face=d,h.barycoord=u}return h}var $i=class extends Sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=It,h=It,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new Ne,ad=new Ne,fa=[],ld=new Ai,mm=new Ne,Vr=new it,Gr=new Ri,Ji=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),ld.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Gr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),ad.multiplyMatrices(n,or),Vr.matrixWorld=ad,Vr.raycast(e,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,hl,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new Ri,gm=new Te(.5,.5),pa=new L,zs=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],x=r[11],_=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,x-m,w-_).normalize(),s[1].setComponents(c+o,f+h,x+m,w+_).normalize(),s[2].setComponents(c+a,f+u,x+v,w+M).normalize(),s[3].setComponents(c-a,f-u,x-v,w-M).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,x-p,w-y).normalize();else if(s[4].setComponents(c-l,f-d,x-p,w-y).normalize(),t===ni)s[5].setComponents(c+l,f+d,x+p,w+y).normalize();else if(t===Yr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=gm.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cd=new Ne,Ba=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var za=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new L,Ha=new L,hd=new Ne,Wr=new mr,ma=new Ri,Kc=new L,ud=new L,Va=class extends ii{constructor(e=new Qe,t=new za){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),Ha.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(Ha);e.setAttribute("lineDistance",new Tt(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;hd.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(hd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){let x=h.getX(v),_=h.getX(v+1),M=ga(this,e,Wr,l,x,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(f),x=ga(this,e,Wr,l,v,p,m-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){let x=ga(this,e,Wr,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=ga(this,e,Wr,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ga(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),Ha.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,Ha,Kc,ud)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kc);if(!(c<e.near||c>e.far))return{distance:c,point:ud.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dd=new L,fd=new L,eo=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dd.fromBufferAttribute(t,s),fd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dd.distanceTo(fd);e.setAttribute("lineDistance",new Tt(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pd=new Ne,rh=new mr,xa=new Ri,va=new L,Ci=class extends ii{constructor(e=new Qe,t=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;pd.copy(s).invert(),rh.copy(e.ray).applyMatrix4(pd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let p=c.getX(m);va.fromBufferAttribute(u,p),md(va,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)va.fromBufferAttribute(u,m),md(va,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function md(i,e,t,n,s,r,o){let a=rh.distanceSqToPoint(i);if(a<t){let l=new L;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends Sn{constructor(e=[],t=Qi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends Sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Sn{constructor(e,t,n=In,s,r,o,a=It,l=It,c,h=Ei,u=1){if(h!==Ei&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},io=class extends si{constructor(e,t=In,n=Qi,s,r,o=It,a=It,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},so=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function m(v,p,x,_,M,y,w,b,g,S,P){let R=y/g,F=w/S,k=y/2,N=w/2,G=b/2,O=g+1,V=S+1,B=0,I=0,U=new L;for(let C=0;C<V;C++){let q=C*F-N;for(let J=0;J<O;J++){let ge=J*R-k;U[v]=ge*_,U[p]=q*M,U[x]=G,c.push(U.x,U.y,U.z),U[v]=0,U[p]=0,U[x]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(J/g),u.push(1-C/S),B+=1}}for(let C=0;C<S;C++)for(let q=0;q<g;q++){let J=d+q+O*C,ge=d+q+O*(C+1),Z=d+(q+1)+O*(C+1),te=d+(q+1)+O*C;l.push(J,ge,te),l.push(ge,Z,te),I+=6}a.addGroup(f,I,P),f+=I,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zt=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=n/2,x=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function _(){let y=new L,w=new L,b=0,g=(t-e)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,F=R*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,G=N*l+a,O=Math.sin(G),V=Math.cos(G);w.x=F*O,w.y=-R*n+p,w.z=F*V,u.push(w.x,w.y,w.z),y.set(O,g,V).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-R),P.push(m++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=v[P][S],F=v[P+1][S],k=v[P+1][S+1],N=v[P][S+1];(e>0||P!==0)&&(h.push(R,F,N),b+=3),(t>0||P!==r-1)&&(h.push(F,k,N),b+=3)}c.addGroup(x,b,0),x+=b}function M(y){let w=m,b=new Te,g=new L,S=0,P=y===!0?e:t,R=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let F=m;for(let k=0;k<=s;k++){let G=k/s*l+a,O=Math.cos(G),V=Math.sin(G);g.x=P*V,g.y=p*R,g.z=P*O,u.push(g.x,g.y,g.z),d.push(0,R,0),b.x=O*.5+.5,b.y=V*.5*R+.5,f.push(b.x,b.y),m++}for(let k=0;k<s;k++){let N=w+k,G=F+k;y===!0?h.push(G,G+1,N):h.push(G+1,G,N),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wa=class i extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,y=new L,w=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],w),l(M,y,w,_)}function l(_,M,y,w){let b=w+1,g=[];for(let S=0;S<=b;S++){g[S]=[];let P=_.clone().lerp(y,S/b),R=M.clone().lerp(y,S/b),F=b-S;for(let k=0;k<=F;k++)k===0&&S===b?g[S][k]=P:g[S][k]=P.clone().lerp(R,k/F)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let R=Math.floor(P/2);P%2===0?(d(g[S][R+1]),d(g[S+1][R]),d(g[S][R])):(d(g[S][R+1]),d(g[S+1][R+1]),d(g[S+1][R]))}}function c(_){let M=new L;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,w=x(_)/Math.PI+.5;o.push(y,1-w)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],w=o[_+4],b=Math.max(M,y,w),g=Math.min(M,y,w);b>.9&&g<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let _=new L,M=new L,y=new L,w=new L,b=new Te,g=new Te,S=new Te;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(_).add(M).add(y).divideScalar(3);let F=p(w);v(b,R+0,_,F),v(g,R+2,M,F),v(S,R+4,y,F)}}function v(_,M,y,w){w<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Xa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ne;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Uh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var gd=new L,xd=new L,jc=new Uh,Qc=new Uh,eh=new Uh,ro=class extends Xa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xd.subVectors(s[0],s[1]).add(s[0]),c=xd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),jc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),eh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var oo=class i extends Wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xr=class i extends Qe{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,d=new Te,f=new L,m=new L,v=new L,p=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-p,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){let M=n+_*h*s,y=Math.sin(M),w=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,o.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let g=l[3*b+0]*y,S=l[3*b+1],P=l[3*b+0]*w;c.push(g,S,P)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let y=M+_*e.length,w=y,b=y+e.length,g=y+e.length+1,S=y+1;r.push(w,b,S),r.push(g,S,b)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Cn=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],p=[];for(let x=0;x<h;x++){let _=x*d-o;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let M=_+c*x,y=_+c*(x+1),w=_+1+c*(x+1),b=_+1+c*x;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(v,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Mo={clone:Gs,merge:xn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ya=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=e,a=2*t-n;break;case sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,l=2*n-t;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,x=-d*p+2*d*v-d*m,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*v+.5*m,y=f*p-f*v;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+_*o[c+w]+M*o[l+w]+y*o[u+w];return r}},Ja=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ka=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],x=f*d+m*2,_=u[x],M=u[x+1],y=e*d+m*2,w=h[y],b=h[y+1],g=Mm(n,t,_,w,s);r[m]=of(g,v,M,b,p)}return r}};function of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ym(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=of(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ym(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Be("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Da;var fs=class extends Vn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="color";var el=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Vn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Xr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new il,sl=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=new L,Ma=new tn,bi=new L,lo=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,Ma,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ya,Ma,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new L,Md=new Te,bd=new Te,bn=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Md,bd),t.subVectors(bd,Md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xi=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var co=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lr=-90,cr=1,vr=class extends ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new bn(lr,cr,e,t);r.layers=this.layers,this.add(r);let o=new bn(lr,cr,e,t);o.layers=this.layers,this.add(o);let a=new bn(lr,cr,e,t);a.layers=this.layers,this.add(a);let l=new bn(lr,cr,e,t);l.layers=this.layers,this.add(l);let c=new bn(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",bm=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Sm="[^"+Oh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Em=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Rm=new RegExp("^"+wm+Em+Tm+Am+"$"),Cm=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],oh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(t.objectIndex)||ba.includes(s)||ba.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=oh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var ah=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zh(i,e,t,n){let s=Im(n);switch(t){case Th:return i*e;case hl:return i*e/s.components*s.byteLength;case ul:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case Ah:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case _l:case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case vo:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(i){switch(i){case Wn:case bh:return{byteLength:1,components:1};case Mr:case Sh:case $t:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case In:case al:case En:return{byteLength:4,components:1};case wh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ANISOTROPY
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:e0,color_vertex:t0,common:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:w0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:S0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:I0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:D0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:z0,map_pars_fragment:k0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:$0,normal_fragment_begin:J0,normal_fragment_maps:K0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:kg,distance_frag:Hg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:$g,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},wo=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ks});r.uniforms.tEquirect.value=t;let o=new it(s,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Yt),new vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new it(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,e,t){return new wo(i,{minFilter:Gn,generateMipmaps:e,type:$t,colorSpace:Os,depthBuffer:t})}function Sr(i,e,t){return new gt({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:wn,blending:ks,depthTest:!1,depthWrite:!1})}function lf(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dx=256,hf=256,fx=512,Vh=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wl(6/r),16),dx),a=Math.min(2*o,hf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=Yt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=px());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wl(s),hf),fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function px(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ui={basic:{uniforms:xn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:xn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:xn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:xn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:xn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:xn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:xn([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:xn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:xn([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:xn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:xn([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:xn([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:xn([_e.lights,_e.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ui.physical={uniforms:xn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Xl={r:0,b:0,g:0},mx=new Ne,If=new He;If.set(-1,0,0,0,1,0,0,0,1);function gx(i,e,t,n,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Qi||g===gs||g===uo||g===fo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){let b=w.background,g=f.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(w,g));let S=w.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Vh(i)),g.renderTarget=m.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(w){let b=!1,g=v(w);g===null?M(o,a):g&&g.isColor&&(M(g,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,b){let g=v(b);g&&g.isCubeTexture?(c===void 0&&(c=new it(new nn(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Gs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=nt.getTransfer(g.colorSpace)!==mt,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new it(new Cn(2,2),new gt({name:"BackgroundMaterial",uniforms:Gs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nt.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Xl,Fh(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:x,addToRenderList:_,dispose:y}}function xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,k,N,G,O){let V=!1,B=u(F,G,N,k);r!==B&&(r=B,c(r.object)),V=f(F,G,N,O),V&&m(F,G,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(F,k,N,G),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,k,N,G){let O=G.wireframe===!0,V=n[k.id];V===void 0&&(V={},n[k.id]=V);let B=F.isInstancedMesh===!0?F.id:0,I=V[B];I===void 0&&(I={},V[B]=I);let U=I[N.id];U===void 0&&(U={},I[N.id]=U);let C=U[O];return C===void 0&&(C=d(l()),U[O]=C),C}function d(F){let k=[],N=[],G=[];for(let O=0;O<t;O++)k[O]=0,N[O]=0,G[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:G,object:F,attributes:{},index:null}}function f(F,k,N,G){let O=r.attributes,V=k.attributes,B=0,I=N.getAttributes();for(let U in I)if(I[U].location>=0){let q=O[U],J=V[U];if(J===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function m(F,k,N,G){let O={},V=k.attributes,B=0,I=N.getAttributes();for(let U in I)if(I[U].location>=0){let q=V[U];q===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(q=F.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),O[U]=J,B++}r.attributes=O,r.attributesNum=B,r.index=G}function v(){let F=r.newAttributes;for(let k=0,N=F.length;k<N;k++)F[k]=0}function p(F){x(F,0)}function x(F,k){let N=r.newAttributes,G=r.enabledAttributes,O=r.attributeDivisors;N[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),O[F]!==k&&(i.vertexAttribDivisor(F,k),O[F]=k)}function _(){let F=r.newAttributes,k=r.enabledAttributes;for(let N=0,G=k.length;N<G;N++)k[N]!==F[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function M(F,k,N,G,O,V,B){B===!0?i.vertexAttribIPointer(F,k,N,O,V):i.vertexAttribPointer(F,k,N,G,O,V)}function y(F,k,N,G){v();let O=G.attributes,V=N.getAttributes(),B=k.defaultAttributeValues;for(let I in V){let U=V[I];if(U.location>=0){let C=O[I];if(C===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(C=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(C=F.instanceColor)),C!==void 0){let q=C.normalized,J=C.itemSize,ge=e.get(C);if(ge===void 0)continue;let Z=ge.buffer,te=ge.type,pe=ge.bytesPerElement,Me=te===i.INT||te===i.UNSIGNED_INT||C.gpuType===al;if(C.isInterleavedBufferAttribute){let re=C.data,Pe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,xt=C.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ae=0;Ae<U.locationSize;Ae++)x(U.location+Ae,re.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<U.locationSize;Ae++)p(U.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ae=0;Ae<U.locationSize;Ae++)M(U.location+Ae,J/U.locationSize,te,q,Pe*pe,(xt+J/U.locationSize*Ae)*pe,Me)}else{if(C.isInstancedBufferAttribute){for(let re=0;re<U.locationSize;re++)x(U.location+re,C.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let re=0;re<U.locationSize;re++)p(U.location+re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let re=0;re<U.locationSize;re++)M(U.location+re,J/U.locationSize,te,q,J*pe,J/U.locationSize*re*pe,Me)}}else if(B!==void 0){let q=B[I];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(U.location,q);break;case 3:i.vertexAttrib3fv(U.location,q);break;case 4:i.vertexAttrib4fv(U.location,q);break;default:i.vertexAttrib1fv(U.location,q)}}}}_()}function w(){P();for(let F in n){let k=n[F];for(let N in k){let G=k[N];for(let O in G){let V=G[O];for(let B in V)h(V[B].object),delete V[B];delete G[O]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let N in k){let G=k[N];for(let O in G){let V=G[O];for(let B in V)h(V[B].object),delete V[B];delete G[O]}}delete n[F.id]}function g(F){for(let k in n){let N=n[k];for(let G in N){let O=N[G];if(O[F.id]===void 0)continue;let V=O[F.id];for(let B in V)h(V[B].object),delete V[B];delete O[F.id]}}}function S(F){for(let k in n){let N=n[k],G=F.isInstancedMesh===!0?F.id:0,O=N[G];if(O!==void 0){for(let V in O){let B=O[V];for(let I in B)h(B[I].object),delete B[I];delete O[V]}delete N[G],Object.keys(N).length===0&&delete n[k]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Wn&&g!==En&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function yx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,M=_*4,y=x.clippingState||null;l.value=y,y=h(m,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];x.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let x=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<x)&&(p=new Float32Array(x));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var uf=256,Mx=3,bx=20,Pf=256,Lf=16,Sx=3,wx=new L,Ex=new Ge,$l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=wx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ex));let p=new vr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,Wl(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===gs?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),n=Math.log2(e)-Mx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function Ax(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function Rx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function Cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===uo||f===fo)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new wo(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===uo||f===fo,v=f===Qi||f===gs;if(m||v){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new $l(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new $l(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===uo?d.mapping=Qi:f===fo&&(d.mapping=gs),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,M=p.count>=65535?Qr:jr,y=new M(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let g=v.array;x=v.version;for(let S=0,P=0;S<_;S+=3){let R=g[S+0],F=g[S+1],k=g[S+2];w[P++]=R,w[P++]=F,w[P++]=F,w[P++]=k,w[P++]=k,w[P++]=R}}else{x=p.version;for(let g=0,S=0;g<_;g+=3){let P=g+0,R=g+1,F=g+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=F,w[S++]=F,w[S++]=P}}y.version=x;let b=r.get(m);b&&e.remove(b),r.set(m,y)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Lx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nx(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),g=new $r(b,y,w,u);g.type=En,g.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let F=p[R],k=x[R],N=_[R],G=y*w*4*R;for(let O=0;O<F.count;O++){let V=O*S;f===!0&&(s.fromBufferAttribute(F,O),b[G+V+0]=s.x,b[G+V+1]=s.y,b[G+V+2]=s.z,b[G+V+3]=0),m===!0&&(s.fromBufferAttribute(k,O),b[G+V+4]=s.x,b[G+V+5]=s.y,b[G+V+6]=s.z,b[G+V+7]=0),v===!0&&(s.fromBufferAttribute(N,O),b[G+V+8]=s.x,b[G+V+9]=s.y,b[G+V+10]=s.z,b[G+V+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Te(y,w)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ux(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Fx={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Ox(i,e,t,n,s,r){let o=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qe;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new it(h,u),f=new xi(-1,1,1,-1,0,1),m=null,v=null,p=!1,x,_=null,M=[],y=!1,w=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(b,g)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let g=o.width,S=o.height;M.length>0&&a===null&&(a=new Bt(g,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(g,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new si(g,S),r===!0&&(c.format=Di,c.type=Vs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){let F=M[R];F.setSize&&F.setSize(g,S),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,g){if(p||b.toneMapping===Li&&M.length===0)return!1;if(_=g,g!==null){let S=g.width,P=g.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return y===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=x,p=!0;let g=performance.now(),S=(g-w)/1e3;w=g;let P=o,R=a;for(let F=0;F<M.length;F++){let k=M[F];k.enabled!==!1&&(k.render(b,R,P,S),k.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},nt.getTransfer(m)===mt&&(u.defines.SRGB_TRANSFER="");let F=Fx[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(_),b.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Df=new Sn,Nf=new si(1,1),Uf=new io(1),Ff=new $r,Of=new Oa,Bf=new to,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Kt(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Kt(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Kt(t,n)}}function Xx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function jl(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(Nf):r=Df,t.setTexture2D(e||r,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Of,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Uf):r=Bf,t.setTextureCube(e||r,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ff,s)}function iv(i){switch(i){case 5126:return Bx;case 35664:return zx;case 35665:return kx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,e){i.uniform1fv(this.addr,e)}function rv(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function ov(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function av(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function lv(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cv(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hv(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function fv(i,e){i.uniform3iv(this.addr,e)}function pv(i,e){i.uniform4iv(this.addr,e)}function mv(i,e){i.uniform1uiv(this.addr,e)}function gv(i,e){i.uniform2uiv(this.addr,e)}function xv(i,e){i.uniform3uiv(this.addr,e)}function vv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(Nf):o=Df;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Of,r[o])}function Mv(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(Uf):o=Bf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function bv(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ff,r[o])}function Sv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},Xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function xf(i,e){i.seq.push(e),i.map[e.id]=e}function wv(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),o=kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xf(t,c===void 0?new Gh(a,i,e):new Wh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xh(a),xf(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);wv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ev=37297,Tv=0;function Av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _f=new He;function Rv(i){nt._getMatrix(_f,nt.workingColorSpace,i);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(e),a)}else return r}function Cv(i,e){let t=Rv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[fh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};function Pv(i,e){let t=Iv[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new L;function Lv(){nt.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function So(i){return i!==""}function Mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(Fv,Ov)}function Ov(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qh(t)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(Bv,zv)}function zv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var kv={[ho]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[gs]:"ENVMAP_MODE_REFRACTION"};function Gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Hv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gv(t),u=Xv(t),d=Dv(t),f=Nv(r),m=s.createProgram(),v,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(So).join(`
`),p.length>0&&(p+=`
`)):(v=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Li?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=qh(o),o=Mf(o,t),o=bf(o,t),a=qh(a),a=Mf(a,t),a=bf(a,t),o=Sf(o),a=Sf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+v+o,M=x+p+a,y=vf(s,s.VERTEX_SHADER,_),w=vf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",G=F.trim(),O=k.trim(),V=N.trim(),B=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let U=yf(s,y,"vertex"),C=yf(s,w,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+U+`
`+C)}else G!==""?Ue("WebGLProgram: Program Info Log:",G):(O===""||V==="")&&(I=!1);I&&(R.diagnostics={runnable:B,programLog:G,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:p}})}s.deleteShader(y),s.deleteShader(w),g=new br(s,m),S=Uv(s,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Ev)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var Yv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};function Zv(i){return i===xs||i===vo||i===_o}function $v(i,e,t,n,s,r){let o=new Jr,a=new Yh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,P,R,F,k){let N=R.fog,G=F.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||O,V),I=d[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&Ue("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let C=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,q=C!==void 0?C.length:0,J=0;G.morphAttributes.position!==void 0&&(J=1),G.morphAttributes.normal!==void 0&&(J=2),G.morphAttributes.color!==void 0&&(J=3);let ge,Z,te,pe;if(I){let ve=Ui[I];ge=ve.vertexShader,Z=ve.fragmentShader}else{ge=g.vertexShader,Z=g.fragmentShader;let ve=a.getVertexShaderStage(g),Ye=a.getFragmentShaderStage(g);a.update(g,ve,Ye),te=ve.id,pe=Ye.id}let Me=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,xt=F.isBatchedMesh===!0,Ae=!!g.map,je=!!g.matcap,_t=!!B,et=_t&&B.isPMREMTexture===!0,cn=!!g.aoMap,Ft=!!g.lightMap,Kn=!!g.bumpMap&&g.wireframe===!1,Pt=!!g.normalMap,ci=!!g.displacementMap,hn=!!g.emissiveMap,Bn=!!g.metalnessMap,jn=!!g.roughnessMap,Qn=g.anisotropy>0,H=g.clearcoat>0,ei=g.diffuseRoughness>0,Lt=g.dispersion>0,Dt=g.retroreflectivity>0,he=g.iridescence>0,Wt=g.sheen>0,Fe=g.transmission>0,Ve=Qn&&!!g.anisotropyMap,A=H&&!!g.clearcoatMap,E=H&&!!g.clearcoatNormalMap,W=H&&!!g.clearcoatRoughnessMap,ne=ei&&!!g.diffuseRoughnessMap,ee=he&&!!g.iridescenceMap,ae=he&&!!g.iridescenceThicknessMap,ue=Wt&&!!g.sheenColorMap,j=Wt&&!!g.sheenRoughnessMap,Q=!!g.specularMap,le=!!g.specularColorMap,Se=!!g.specularIntensityMap,D=Fe&&!!g.transmissionMap,K=Fe&&!!g.thicknessMap,ie=!!g.gradientMap,oe=!!g.alphaMap,me=g.alphaTest>0,xe=!!g.alphaHash,Oe=!!g.extensions,se=Li;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(se=i.toneMapping);let Xe=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ce={shaderID:I,shaderType:g.type,shaderName:g.name,vertexShader:ge,fragmentShader:Z,defines:g.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:xt,batchingColor:xt&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:je,envMap:_t,envMapMode:_t&&B.mapping,envMapPMREM:et,envMapMaxLod:et?Xe.length-1:null,envMapSize:et?Xe[0].width:null,aoMap:cn,lightMap:Ft,bumpMap:Kn,normalMap:Pt,displacementMap:ci,emissiveMap:hn,normalMapObjectSpace:Pt&&g.normalMapType===qd,normalMapTangentSpace:Pt&&g.normalMapType===Rh,packedNormalMap:Pt&&g.normalMapType===Rh&&Zv(g.normalMap.format),metalnessMap:Bn,roughnessMap:jn,anisotropy:Qn,anisotropyMap:Ve,clearcoat:H,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:ei,diffuseRoughnessMap:ne,dispersion:Lt,retroreflection:Dt,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:Wt,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:Q,specularColorMap:le,specularIntensityMap:Se,transmission:Fe,transmissionMap:D,thicknessMap:K,gradientMap:ie,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:xe,combine:g.combine,mapUv:Ae&&f(g.map.channel),aoMapUv:cn&&f(g.aoMap.channel),lightMapUv:Ft&&f(g.lightMap.channel),bumpMapUv:Kn&&f(g.bumpMap.channel),normalMapUv:Pt&&f(g.normalMap.channel),displacementMapUv:ci&&f(g.displacementMap.channel),emissiveMapUv:hn&&f(g.emissiveMap.channel),metalnessMapUv:Bn&&f(g.metalnessMap.channel),roughnessMapUv:jn&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:le&&f(g.specularColorMap.channel),specularIntensityMapUv:Se&&f(g.specularIntensityMap.channel),transmissionMapUv:D&&f(g.transmissionMap.channel),thicknessMapUv:K&&f(g.thicknessMap.channel),alphaMapUv:oe&&f(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pt||Qn),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ae||oe),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Pt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:hn&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===wt,flipSided:g.side===wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)S.push(P),S.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(p(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let S=d[g.type],P;if(S){let R=Ui[S];P=Mo.clone(R.uniforms)}else P=g.uniforms;return P}function M(g,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new qv(i,S,g,s),c.push(P),h.set(S,P)),P}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function Jv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,v,p,x){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:x},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=x),e++,_}function l(d,f,m,v,p,x,_){_.reversedDepth===!0&&(p=-p);let M=a(d,f,m,v,p,x);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,f,m,v,p,x){let _=a(d,f,m,v,p,x);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Kv),n.length>1&&n.sort(f||Ef),s.length>1&&s.sort(f||Ef)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ge};break;case"SpotLight":t={position:new L,direction:new L,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){let e=new Qv,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Ne,o=new Ne;function a(c){let h=0,u=0,d=0,f=0,m=0,v=0,p=0,x=0,_=0,M=0,y=0,w=0,b=0,g=0,S=0,P=0;c.sort(n_);for(let F=0,k=c.length;F<k;F++){let N=c[F],G=N.color,O=N.intensity,V=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xs?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=G.r*O,u+=G.g*O,d+=G.b*O;else if(N.isSunLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,C=t.get(N);C.shadowIntensity=U.intensity,C.shadowBias=U.bias,C.shadowNormalBias=U.normalBias,C.shadowRadius=U.radius,C.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[m]=C,n.sunShadowMap[m]=B;let q=U.getViewportCount();for(let J=0;J<q;J++)n.sunShadowMatrix[v+J]=U.getMatrix(J),n.sunShadowCascade[v+J]=U._cascadeData[J];v+=q,m++}n.sun[f]=I,f++}else if(N.isDirectionalLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,C=t.get(N);C.shadowIntensity=U.intensity,C.shadowBias=U.bias,C.shadowNormalBias=U.normalBias,C.shadowRadius=U.radius,C.shadowMapSize=U.mapSize,n.directionalShadow[p]=C,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=I,p++}else if(N.isSpotLight){let I=e.get(N);I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(G).multiplyScalar(O),I.distance=V,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,n.spot[_]=I;let U=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,U.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[_]=U.matrix,N.castShadow){let C=t.get(N);C.shadowIntensity=U.intensity,C.shadowBias=U.bias,C.shadowNormalBias=U.normalBias,C.shadowRadius=U.radius,C.shadowMapSize=U.mapSize,n.spotShadow[_]=C,n.spotShadowMap[_]=B,g++}_++}else if(N.isRectAreaLight){let I=e.get(N);I.color.copy(G).multiplyScalar(O),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=I,M++}else if(N.isPointLight){let I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){let U=N.shadow,C=t.get(N);C.shadowIntensity=U.intensity,C.shadowBias=U.bias,C.shadowNormalBias=U.normalBias,C.shadowRadius=U.radius,C.shadowMapSize=U.mapSize,C.shadowCameraNear=U.camera.near,C.shadowCameraFar=U.camera.far,n.pointShadow[x]=C,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=N.shadow.matrix,b++}n.point[x]=I,x++}else if(N.isHemisphereLight){let I=e.get(N);I.skyColor.copy(N.color).multiplyScalar(O),I.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[y]=I,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=x,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=p,R.pointLength=x,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=g,R.numSpotMaps=S,n.version=t_++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,p=0,x=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function Af(i){let e=new i_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Af(i),e.set(s,[a])):r>=o.length?(a=new Af(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,a_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],l_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Rf=new Ne,bo=new L,Hh=new L;function c_(i,e,t){let n=new zs,s=new Te,r=new Te,o=new St,a=new Ya,l=new Za,c={},h=t.maxTextureSize,u={[Ii]:wn,[wn]:Ii,[wt]:wt},d=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new it(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let x=this.type;this.render=function(b,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Ed&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ks),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=x!==this.type;N&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(O=>O.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,O=b.length;G<O;G++){let V=b[G],B=V.shadow;if(B===void 0){Ue("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let I=B.getFrameExtents();s.multiply(I),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,B.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=U,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_r){if(V.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bt(s.x,s.y,{format:xs,type:$t,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new si(s.x,s.y,En),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It}else V.isPointLight?(B.map=new wo(s.x),B.map.depthTexture=new io(s.x,In)):(B.map=new Bt(s.x,s.y),B.map.depthTexture=new si(s.x,s.y,In)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Ei,this.type===ho?(B.map.depthTexture.compareFunction=U?Ih:Ch,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=It,B.map.depthTexture.magFilter=It);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let C=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let J=0;J<C;J++){let ge=B.getCamera(J);if(V.isPointLight){let Z=B.camera,te=B.matrix,pe=V.distance||Z.far;pe!==Z.far&&(Z.far=pe,Z.updateProjectionMatrix()),bo.setFromMatrixPosition(V.matrixWorld),Z.position.copy(bo),Hh.copy(Z.position),Hh.add(a_[J]),Z.up.copy(l_[J]),Z.lookAt(Hh),Z.updateMatrixWorld(),te.makeTranslation(-bo.x,-bo.y,-bo.z),Rf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Rf,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,J),i.clear();else{J===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(J);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(o)}n=B.getFrustum(J),y(g,S,ge,V,q,this.type)}B.isPointLightShadow!==!0&&this.type===_r&&_(B,S),B.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,F)};function _(b,g){let S=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bt(s.x,s.y,{format:xs,type:$t}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,S,f,v,null)}function M(b,g,S,P){let R=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=R.uuid,N=g.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let O=G[N];O===void 0&&(O=R.clone(),G[N]=O,g.addEventListener("dispose",w)),R=O}if(R.visible=g.visible,R.wireframe=g.wireframe,P===_r?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=S}return R}function y(b,g,S,P,R,F){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===_r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let G=e.update(b),O=b.material;if(Array.isArray(O)){let V=G.groups;for(let B=0,I=V.length;B<I;B++){let U=V[B],C=O[U.materialIndex];if(C&&C.visible){let q=M(b,C,P,F);b.onBeforeShadow(i,b,g,S,G,q,U),i.renderBufferDirect(S,null,G,q,b,U),b.onAfterShadow(i,b,g,S,G,q,U)}}}else if(O.visible){let V=M(b,O,P,F);b.onBeforeShadow(i,b,g,S,G,V,null),i.renderBufferDirect(S,null,G,V,b,null),b.onAfterShadow(i,b,g,S,G,V,null)}}let N=b.children;for(let G=0,O=N.length;G<O;G++)y(N[G],g,S,P,R,F)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function h_(i,e){function t(){let D=!1,K=new St,ie=null,oe=new St(0,0,0,0);return{setMask:function(me){ie!==me&&!D&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){D=me},setClear:function(me,xe,Oe,se,Xe){Xe===!0&&(me*=se,xe*=se,Oe*=se),K.set(me,xe,Oe,se),oe.equals(K)===!1&&(i.clearColor(me,xe,Oe,se),oe.copy(K))},reset:function(){D=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,ie=null,oe=null,me=null;return{setReversed:function(xe){if(K!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=xe;let se=me;me=null,this.setClear(se)}},getReversed:function(){return K},setTest:function(xe){xe?re(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!D&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if(K&&(xe=sf[xe]),oe!==xe){switch(xe){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=xe}},setLocked:function(xe){D=xe},setClear:function(xe){me!==xe&&(me=xe,K&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,ie=null,oe=null,me=null,K=!1}}}function s(){let D=!1,K=null,ie=null,oe=null,me=null,xe=null,Oe=null,se=null,Xe=null;return{setTest:function(Ce){D||(Ce?re(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Ce){K!==Ce&&!D&&(i.stencilMask(Ce),K=Ce)},setFunc:function(Ce,ve,Ye){(ie!==Ce||oe!==ve||me!==Ye)&&(i.stencilFunc(Ce,ve,Ye),ie=Ce,oe=ve,me=Ye)},setOp:function(Ce,ve,Ye){(xe!==Ce||Oe!==ve||se!==Ye)&&(i.stencilOp(Ce,ve,Ye),xe=Ce,Oe=ve,se=Ye)},setLocked:function(Ce){D=Ce},setClear:function(Ce){Xe!==Ce&&(i.clearStencil(Ce),Xe=Ce)},reset:function(){D=!1,K=null,ie=null,oe=null,me=null,xe=null,Oe=null,se=null,Xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,x=null,_=null,M=null,y=null,w=null,b=null,g=null,S=new Ge(0,0,0),P=0,R=!1,F=null,k=null,N=null,G=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,I=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=I>=1):U.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=I>=2);let C=null,q={},J=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Z=new St().fromArray(J),te=new St().fromArray(ge);function pe(D,K,ie,oe){let me=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ie;Oe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(K+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return xe}let Me={};Me[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(ur),Pt(!1),ci(lh),re(i.CULL_FACE),Ft(ks);function re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Pe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function xt(D,K){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[D]===K?!1:(i.bindFramebuffer(D,K),d[D]=K,!0)}function Ae(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function je(D,K){let ie=m,oe=!1;if(D){ie=f.get(K),ie===void 0&&(ie=[],f.set(K,ie));let me=D.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Oe=me.length;xe<Oe;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=me.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function _t(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let et={[Hs]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};et[Rd]=i.MIN,et[Cd]=i.MAX;let cn={[Id]:i.ZERO,[Pi]:i.ONE,[Pd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[ms]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(D,K,ie,oe,me,xe,Oe,se,Xe,Ce){if(D===ks){p===!0&&(Pe(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),D!==ji){if(D!==x||Ce!==R){if((_!==Hs||w!==Hs)&&(i.blendEquation(i.FUNC_ADD),_=Hs,w=Hs),Ce)switch(D){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}M=null,y=null,b=null,g=null,S.set(0,0,0),P=0,x=D,R=Ce}return}me=me||K,xe=xe||ie,Oe=Oe||oe,(K!==_||me!==w)&&(i.blendEquationSeparate(et[K],et[me]),_=K,w=me),(ie!==M||oe!==y||xe!==b||Oe!==g)&&(i.blendFuncSeparate(cn[ie],cn[oe],cn[xe],cn[Oe]),M=ie,y=oe,b=xe,g=Oe),(se.equals(S)===!1||Xe!==P)&&(i.blendColor(se.r,se.g,se.b,Xe),S.copy(se),P=Xe),x=D,R=!1}function Kn(D,K){D.side===wt?Pe(i.CULL_FACE):re(i.CULL_FACE);let ie=D.side===wn;K&&(ie=!ie),Pt(ie),D.blending===yr&&D.transparent===!1?Ft(ks):Ft(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let oe=D.stencilWrite;a.setTest(oe),oe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Bn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function ci(D){D!==Sd?(re(i.CULL_FACE),D!==k&&(D===lh?i.cullFace(i.BACK):D===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),k=D}function hn(D){D!==N&&(B&&i.lineWidth(D),N=D)}function Bn(D,K,ie){D?(re(i.POLYGON_OFFSET_FILL),(G!==K||O!==ie)&&(G=K,O=ie,o.getReversed()&&(K=-K,ie=-ie),i.polygonOffset(K,ie))):Pe(i.POLYGON_OFFSET_FILL)}function jn(D){D?re(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Qn(D){D===void 0&&(D=i.TEXTURE0+V-1),C!==D&&(i.activeTexture(D),C=D)}function H(D,K,ie){ie===void 0&&(C===null?ie=i.TEXTURE0+V-1:ie=C);let oe=q[ie];oe===void 0&&(oe={type:void 0,texture:void 0},q[ie]=oe),(oe.type!==D||oe.texture!==K)&&(C!==ie&&(i.activeTexture(ie),C=ie),i.bindTexture(D,K||Me[D]),oe.type=D,oe.texture=K)}function ei(){let D=q[C];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function he(){try{i.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function W(){try{i.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function ne(){try{i.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function ee(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ae(D,K){u[D]!==K&&(i.pixelStorei(D,K),u[D]=K)}function ue(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function j(D){te.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function Q(D,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let oe=ie.get(D);oe===void 0&&(oe=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,oe,oe),ie.set(D,oe))}function le(D,K,ie){let me=c.get(K).get(D);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},C=null,q={},d={},l={},f=new WeakMap,m=[],v=null,p=!1,x=null,_=null,M=null,y=null,w=null,b=null,g=null,S=new Ge(0,0,0),P=0,R=!1,F=null,k=null,N=null,G=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Pe,bindFramebuffer:xt,getBoundFramebuffer:Ae,drawBuffers:je,useProgram:_t,setBlending:Ft,setMaterial:Kn,setFlipSided:Pt,setCullFace:ci,setLineWidth:hn,setPolygonOffset:Bn,setScissorTest:jn,activeTexture:Qn,bindTexture:H,unbindTexture:ei,compressedTexImage2D:Lt,compressedTexImage3D:Dt,texImage2D:W,texImage3D:ne,pixelStorei:ae,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:le,texStorage2D:A,texStorage3D:E,texSubImage2D:he,texSubImage3D:Wt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ve,scissor:ue,viewport:j,reset:Se}}function u_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,E){return p?new OffscreenCanvas(A,E):Zr("canvas")}function _(A,E,W){let ne=1,ee=Ve(A);if((ee.width>W||ee.height>W)&&(ne=W/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(ne*ee.width),ue=Math.floor(ne*ee.height);d===void 0&&(d=x(ae,ue));let j=E?x(ae,ue):d;return j.width=ae,j.height=ue,j.getContext("2d").drawImage(A,0,0,ae,ue),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+ue+")."),j}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function M(A){return A.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,E,W,ne,ee,ae=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),W===i.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),W===i.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),W===i.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ae?qr:nt.getTransfer(ee);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),W===i.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(A,E){let W;return A?E===null||E===In||E===Vs?W=i.DEPTH24_STENCIL8:E===En?W=i.DEPTH32F_STENCIL8:E===Mr&&(W=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===In||E===Vs?W=i.DEPTH_COMPONENT24:E===En?W=i.DEPTH_COMPONENT32F:E===Mr&&(W=i.DEPTH_COMPONENT16),W}function S(A,E){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==It&&A.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function P(A){let E=new WeakRef(A);n.get(A).__ref=E,m.add(E),v.register(A,E,E)}function R(A){let E=n.get(A).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function F(A){N(A.target)}function k(A){G(A.target)}function N(A){A.removeEventListener("dispose",F),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function G(A){A.removeEventListener("dispose",k),R(A),I(A)}function O(){for(let A of m){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):N(E))}m.clear(),u.clear()}function V(A){let E=n.get(A);if(E.__webglInit===void 0)return;let W=A.source,ne=f.get(W);if(ne){let ee=ne[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(A),Object.keys(ne).length===0&&f.delete(W)}n.remove(A)}function B(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let W=A.source,ne=f.get(W);delete ne[E.__cacheKey],o.memory.textures--}function I(A){let E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&N(W),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ae=0;ae<E.__webglFramebuffer[ee].length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ee][ae]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=A.textures;for(let ee=0,ae=ne.length;ee<ae;ee++){let ue=n.get(ne[ee]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(ne[ee])}n.remove(A)}let U=0;function C(){U=0}function q(){return U}function J(A){U=A}function ge(){let A=U;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function Z(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function te(A,E){let W=n.get(A);if(A.isVideoTexture&&Wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let ne=A.image;if(ne===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(W,A,E);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function pe(A,E){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ft(W,A,E);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Me(A,E){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Ft(W,A,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function re(A,E){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Kn(W,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Pe={[Yi]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},xt={[It]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Wd]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Zd]:i.NEVER,[Ph]:i.ALWAYS,[$d]:i.LESS,[Ch]:i.LEQUAL,[Jd]:i.EQUAL,[Ih]:i.GEQUAL,[Kd]:i.GREATER,[jd]:i.NOTEQUAL};function je(A,E){let W=E.magFilter,ne=E.minFilter;if(E.type===En&&E.format!==Ei&&E.format!==Di&&e.has("OES_texture_float_linear")===!1&&((W!==It||ne!==It&&ne!==ol)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=It,ne=ne!==It&&ne!==Yt&&E.mipmaps.length>0?ol:It),i.texParameteri(A,i.TEXTURE_WRAP_S,Pe[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pe[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pe[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[W]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[ne]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===It||E.minFilter!==Mh&&E.minFilter!==Gn||E.type===En&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function _t(A,E){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",F),P(E));let ne=E.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let ae=Z(E);if(ae!==A.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ee[ae].usedTimes++;let ue=ee[A.__cacheKey];ue!==void 0&&(ee[A.__cacheKey].usedTimes--,ue.usedTimes===0&&B(E)),A.__cacheKey=ae,A.__webglTexture=ee[ae].texture}return W}function et(A,E,W){return Math.floor(Math.floor(A/W)/E)}function cn(A,E,W,ne){let ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ne,E.data);else{ae.sort((Se,D)=>Se.start-D.start);let ue=0;for(let Se=1;Se<ae.length;Se++){let D=ae[ue],K=ae[Se],ie=D.start+D.count,oe=et(K.start,E.width,4),me=et(D.start,E.width,4);K.start<=ie+1&&oe===me&&et(K.start+K.count-1,E.width,4)===oe?D.count=Math.max(D.count,K.start+K.count-D.start):(++ue,ae[ue]=K)}ae.length=ue+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Se=0,D=ae.length;Se<D;Se++){let K=ae[Se],ie=Math.floor(K.start/4),oe=Math.ceil(K.count/4),me=ie%E.width,xe=Math.floor(ie/E.width),Oe=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,me,xe,Oe,se,W,ne,E.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function Ft(A,E,W){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);let ee=_t(A,E),ae=E.source;t.bindTexture(ne,A.__webglTexture,i.TEXTURE0+W);let ue=n.get(ae);if(ae.version!==ue.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let se=nt.getPrimaries(nt.workingColorSpace),Xe=E.colorSpace===es?null:nt.getPrimaries(E.colorSpace),Ce=E.colorSpace===es||se===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,s.maxTextureSize);Q=Fe(E,Q);let le=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),D=b(E.internalFormat,le,Se,E.normalized,E.colorSpace,E.isVideoTexture);je(ne,E);let K,ie=E.mipmaps,oe=E.isVideoTexture!==!0,me=ue.__version===void 0||ee===!0,xe=ae.dataReady,Oe=S(E,Q);if(E.isDepthTexture)D=g(E.format===Di,E.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,le,Se,null));else if(E.isDataTexture)if(ie.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,D,ie[0].width,ie[0].height);for(let se=0,Xe=ie.length;se<Xe;se++)K=ie[se],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,le,Se,K.data):t.texImage2D(i.TEXTURE_2D,se,D,K.width,K.height,0,le,Se,K.data);E.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,Oe,D,Q.width,Q.height),xe&&cn(E,Q,le,Se)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,le,Se,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,D,ie[0].width,ie[0].height,Q.depth);for(let se=0,Xe=ie.length;se<Xe;se++)if(K=ie[se],E.format!==Xn)if(le!==null)if(oe){if(xe)if(E.layerUpdates.size>0){let Ce=zh(K.width,K.height,E.format,E.type);for(let ve of E.layerUpdates){let Ye=K.data.subarray(ve*Ce/K.data.BYTES_PER_ELEMENT,(ve+1)*Ce/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,K.width,K.height,1,le,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,le,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,D,K.width,K.height,Q.depth,0,K.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Q.depth,le,Se,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,D,K.width,K.height,Q.depth,0,le,Se,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,Oe,D,ie[0].width,ie[0].height);for(let se=0,Xe=ie.length;se<Xe;se++)K=ie[se],E.format!==Xn?le!==null?oe?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,le,K.data):t.compressedTexImage2D(i.TEXTURE_2D,se,D,K.width,K.height,0,K.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,le,Se,K.data):t.texImage2D(i.TEXTURE_2D,se,D,K.width,K.height,0,le,Se,K.data)}else if(E.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,D,Q.width,Q.height,Q.depth),xe)if(E.layerUpdates.size>0){let se=zh(Q.width,Q.height,E.format,E.type);for(let Xe of E.layerUpdates){let Ce=Q.data.subarray(Xe*se/Q.data.BYTES_PER_ELEMENT,(Xe+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,Q.width,Q.height,1,le,Se,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,Se,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,le,Se,Q.data);else if(E.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,Oe,D,Q.width,Q.height,Q.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,Se,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,le,Se,Q.data);else if(E.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,Oe,D,Q.width,Q.height);else{let se=Q.width,Xe=Q.height;for(let Ce=0;Ce<Oe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,D,se,Xe,0,le,Se,null),se>>=1,Xe>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),u.add(E),se.onpaint=Ye=>{let Vt=Ye.changedElements;for(let hi of u)Vt.includes(hi.image)&&(hi.needsUpdate=!0)},se.requestPaint();return}let Xe;try{Xe=se.getElementImageDefaultSize(Q)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;se.requestPaint();return}let Ce=Math.ceil(Xe.width),ve=Math.ceil(Xe.height);if(Ce===0||ve===0)return;(me||A.__width!==Ce||A.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ce,A.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ce,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&me){let se=Ve(ie[0]);t.texStorage2D(i.TEXTURE_2D,Oe,D,se.width,se.height)}for(let se=0,Xe=ie.length;se<Xe;se++)K=ie[se],oe?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,Se,K):t.texImage2D(i.TEXTURE_2D,se,D,le,Se,K);E.generateMipmaps=!1}else if(oe){if(me){let se=Ve(Q);t.texStorage2D(i.TEXTURE_2D,Oe,D,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Se,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,le,Se,Q);M(E)&&E.mipmapsAutoUpdate===!0&&y(ne),ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Kn(A,E,W){if(E.image.length!==6)return;let ne=_t(A,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let ae=n.get(ee);if(ee.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let ue=nt.getPrimaries(nt.workingColorSpace),j=E.colorSpace===es?null:nt.getPrimaries(E.colorSpace),Q=E.colorSpace===es||ue===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let le=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,D=[];for(let ve=0;ve<6;ve++)!le&&!Se?D[ve]=_(E.image[ve],!0,s.maxCubemapSize):D[ve]=Se?E.image[ve].image:E.image[ve],D[ve]=Fe(E,D[ve]);let K=D[0],ie=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),me=b(E.internalFormat,ie,oe,E.normalized,E.colorSpace),xe=E.isVideoTexture!==!0,Oe=ae.__version===void 0||ne===!0,se=ee.dataReady,Xe=S(E,K);je(i.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(me=g(E.format===Di,E.type),Oe)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,K.width,K.height,0,ie,oe,null)}else if(le){xe&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,me,K.width,K.height);for(let ve=0;ve<6;ve++){Ce=D[ve].mipmaps;for(let Ye=0;Ye<Ce.length;Ye++){let Vt=Ce[Ye];E.format!==Xn?ie!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye,0,0,Vt.width,Vt.height,ie,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye,me,Vt.width,Vt.height,0,Vt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye,0,0,Vt.width,Vt.height,ie,oe,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye,me,Vt.width,Vt.height,0,ie,oe,Vt.data)}}}else{if(Ce=E.mipmaps,xe&&Oe){Ce.length>0&&Xe++;let ve=Ve(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Se){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,D[ve].width,D[ve].height,ie,oe,D[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,D[ve].width,D[ve].height,0,ie,oe,D[ve].data);for(let Ye=0;Ye<Ce.length;Ye++){let hi=Ce[Ye].image[ve].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye+1,0,0,hi.width,hi.height,ie,oe,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye+1,me,hi.width,hi.height,0,ie,oe,hi.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,oe,D[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,ie,oe,D[ve]);for(let Ye=0;Ye<Ce.length;Ye++){let Vt=Ce[Ye];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye+1,0,0,ie,oe,Vt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ye+1,me,ie,oe,Vt.image[ve])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ae.__version=ee.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Pt(A,E,W,ne,ee,ae){let ue=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=b(W.internalFormat,ue,j,W.normalized,W.colorSpace),le=n.get(E),Se=n.get(W);if(Se.__renderTarget=E,!le.__hasExternalTextures){let D=Math.max(1,E.width>>ae),K=Math.max(1,E.height>>ae);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Q,D,K,E.depth,0,ue,j,null):t.texImage2D(ee,ae,Q,D,K,0,ue,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,Se.__webglTexture,0,Dt(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,Se.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ci(A,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let ne=E.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,ae=g(E.stencilBuffer,ee),ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(E),ae,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(E),ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,A)}else{let ne=E.textures;for(let ee=0;ee<ne.length;ee++){let ae=ne[ee],ue=r.convert(ae.format,ae.colorSpace),j=r.convert(ae.type),Q=b(ae.internalFormat,ue,j,ae.normalized,ae.colorSpace);he(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(E),Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(A,E,W){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let ae=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||ae.width!==E.width||ae.height!==E.height)&&(ae.width=E.width,ae.height=E.height,E.depthTexture.needsUpdate=!0),ne?re(E.depthTexture,0):te(E.depthTexture,0);let ue=ee.__webglTexture,j=Dt(E),Q=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,le=E.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ei)he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else if(E.depthTexture.format===Di)he(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,ue,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bn(A){let E=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let ne=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ne}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)hn(E.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?hn(E.__webglFramebuffer[0],A,0):hn(E.__webglFramebuffer,A,0);else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),ci(E.__webglDepthbuffer[ne],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ci(E.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(A,E,W){let ne=n.get(A);E!==void 0&&Pt(ne.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Bn(A)}function Qn(A){let E=A.texture,W=n.get(A),ne=n.get(E);A.addEventListener("dispose",k),P(A);let ee=A.textures,ae=A.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,o.memory.textures++),ae){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ue)for(let j=0,Q=ee.length;j<Q;j++){let le=n.get(ee[j]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&he(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let le=r.convert(Q.format,Q.colorSpace),Se=r.convert(Q.type),D=b(Q.internalFormat,le,Se,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=Dt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ci(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),je(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Pt(W.__webglFramebuffer[j][Q],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Pt(W.__webglFramebuffer[j],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,Q=ee.length;j<Q;j++){let le=ee[j],Se=n.get(le),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Se.__webglTexture),je(D,le),Pt(W.__webglFramebuffer,A,le,i.COLOR_ATTACHMENT0+j,D,0),M(le)&&y(D)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ne.__webglTexture),je(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Pt(W.__webglFramebuffer[Q],A,E,i.COLOR_ATTACHMENT0,j,Q);else Pt(W.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,j,0);M(E)?y(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Bn(A)}function H(A){let E=A.textures;for(let W=0,ne=E.length;W<ne;W++){let ee=E[W];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let ae=w(A),ue=n.get(ee).__webglTexture;t.bindTexture(ae,ue),y(ae),t.unbindTexture()}}}let ei=[];function Lt(A){if(A.samples>0){if(he(A)===!1){let E=A.textures,W=A.width,ne=A.height,ee=i.COLOR_BUFFER_BIT,ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(A),j=E.length>1;if(j)for(let le=0;le<E.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<E.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let Se=n.get(E[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,ee,i.NEAREST),l===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ei.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let le=0;le<E.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let Se=n.get(E[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Dt(A){return Math.min(s.maxSamples,A.samples)}function he(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(A){let E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function Fe(A,E){let W=A.colorSpace,ne=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Os&&W!==es&&(nt.getTransfer(W)===mt?(ne!==Xn||ee!==Wn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",W)),E}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=C,this.getTextureUnits=q,this.setTextureUnits=J,this.setTexture2D=te,this.setTexture2DArray=pe,this.setTexture3D=Me,this.setTextureCube=re,this.rebindTextures=jn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Bn,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=he,this.dispose=O}function d_(i,e){function t(n,s=es){let r,o=nt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Xn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===_l||n===yl||n===Ml||n===bl||n===vo||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===_l)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Vl||n===_o||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new $h,x={},_=t.getContextAttributes(),M=null,y=null,w=[],b=[],g=new Te,S=null,P=null,R=new bn;R.viewport=new St;let F=new bn;F.viewport=new St;let k=[R,F],N=new rl,G=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=w[Z];return te===void 0&&(te=new pr,w[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=w[Z];return te===void 0&&(te=new pr,w[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=w[Z];return te===void 0&&(te=new pr,w[Z]=te),te.getHandSpace()};function V(Z){let te=b.indexOf(Z.inputSource);if(te===-1)return;let pe=w[te];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,c||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",I);for(let Z=0;Z<w.length;Z++){let te=b[Z];te!==null&&(b[Z]=null,w[Z].disconnect(te))}G=null,O=null,p.reset();for(let Z in x)delete x[Z];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Me=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?Di:Ei,Me=_.stencil?Vs:In);let Pe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Bt(d.textureWidth,d.textureHeight,{format:Xn,type:Wn,depthTexture:new si(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bt(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(Z){for(let te=0;te<Z.removed.length;te++){let pe=Z.removed[te],Me=b.indexOf(pe);Me>=0&&(b[Me]=null,w[Me].disconnect(pe))}for(let te=0;te<Z.added.length;te++){let pe=Z.added[te],Me=b.indexOf(pe);if(Me===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=b.length){b.push(pe),Me=Pe;break}else if(b[Pe]===null){b[Pe]=pe,Me=Pe;break}if(Me===-1)break}let re=w[Me];re&&re.connect(pe)}}function U(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,pe=Z.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),N.near=F.near=R.near=te,N.far=F.far=R.far=pe,(G!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,O=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Me=Z.parent,re=N.cameras;U(N,Me);for(let Pe=0;Pe<re.length;Pe++)U(re[Pe],Me);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),C(Z,N,Me)};function C(Z,te,pe){pe===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return x[Z]};let q=null;function J(Z,te){if(h=te.getViewerPose(c||o),m=te,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Me=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let Ae=0;Ae<pe.length;Ae++){let je=pe[Ae],_t=null;if(f!==null)_t=f.getViewport(je);else{let cn=u.getViewSubImage(d,je);_t=cn.viewport,Ae===0&&(e.setRenderTargetTextures(y,cn.colorTexture,cn.depthStencilTexture),e.setRenderTarget(y))}let et=k[Ae];et===void 0&&(et=new bn,et.layers.enable(Ae),et.viewport=new St,k[Ae]=et),et.matrix.fromArray(je.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(je.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(_t.x,_t.y,_t.width,_t.height),Ae===0&&(N.matrix.copy(et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(et)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ae=u.getDepthInformation(pe[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<pe.length;Ae++){let je=pe[Ae].camera;if(je){let _t=x[je];_t||(_t=new so,x[je]=_t);let et=u.getCameraImage(je);_t.sourceTexture=et}}}}for(let pe=0;pe<w.length;pe++){let Me=b[pe],re=w[pe];Me!==null&&re!==void 0&&re.update(Me,te,c||o)}q&&q(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let ge=new Cf;ge.setAnimationLoop(J),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},m_=new Ne,zf=new He;zf.set(-1,0,0,0,1,0,0,0,1);function g_(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,Fh(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,_,M,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,y)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,_,M):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===wn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===wn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let _=e.get(x),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zf),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,_,M){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*_,p.scale.value=M*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,_){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let _=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(_,w);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,g=y.length;b<g;b++){let S=y[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],b,P,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,w){if(d(_,M,y,w)===!0){let b=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let P=0;P<g.length;P++){let R=g[P],F=v(R,!0);u(R,_.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,w){let b=_.value,g=M+"_"+y;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let S=w[g],P=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(P=!0);return P}return f(b,w,g)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let w=M[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,w=16;for(let g=0,S=M.length;g<S;g++){let P=Array.isArray(M[g])?M[g]:[M[g]];for(let R=0,F=P.length;R<F;R++){let k=P[R],N=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(M[g])||Array.isArray(k.value),O=y;for(let B=0,I=N.length;B<I;B++){let U=N[B],C=v(U,G),q=y%w,J=q%C.boundary,ge=q+J;y+=J,ge!==0&&w-ge<C.storage&&(y+=w-ge),B===0&&(O=y),y+=C.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((y-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function __(){return Ni===null&&(Ni=new $i(v_,16,16,xs,$t),Ni.name="DFG_LUT",Ni.minFilter=Yt,Ni.magFilter=Yt,Ni.wrapS=Si,Ni.wrapT=Si,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Jl=class{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=f,p=new Set([fl,dl,ul]),x=new Set([Wn,In,Mr,Vs,ll,cl]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,g=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,k=null,N=null,G=null,O=null;this._outputColorSpace=Hn;let V=0,B=0,I=null,U=-1,C=null,q=new St,J=new St,ge=null,Z=new Ge(0),te=0,pe=t.width,Me=t.height,re=1,Pe=null,xt=null,Ae=new St(0,0,pe,Me),je=new St(0,0,pe,Me),_t=!1,et=new zs,cn=new Ba,Ft=!1,Kn=!1,Pt=new Ne,ci=new L,hn=new St,Bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function Qn(){return I===null?re:1}let H=n;function ei(T,z){return t.getContext(T,z)}let Lt,Dt,he,Wt,Fe,Ve,A,E,W,ne,ee,ae,ue,j,Q,le,Se,D,K,ie,oe,me,xe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),H===null){let z="webgl2";if(H=ei(z,T),H===null)throw ei(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be("WebGLRenderer: "+T.message),T}function Oe(){Lt=new Ix(H),Lt.init(),oe=new d_(H,Lt),Dt=new _x(H,Lt,e,oe),he=new h_(H,Lt),Dt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),N=H.createFramebuffer(),G=H.createFramebuffer(),O=H.createFramebuffer(),Wt=new Dx(H),Fe=new Jv,Ve=new u_(H,Lt,he,Fe,Dt,oe,Wt),A=new Cx(R),E=new Lm(H),me=new xx(H,E),W=new Px(H,E,Wt,me),ne=new Ux(H,W,E,me,Wt),D=new Nx(H,Dt,Ve),Q=new yx(Fe),ee=new $v(R,A,Lt,Dt,me,Q),ae=new g_(R,Fe),ue=new jv,j=new s_(Lt),Se=new gx(R,A,he,ne,m,l),le=new c_(R,ne,Dt),xe=new x_(H,Wt,Dt,he),K=new vx(H,Lt,Wt),ie=new Lx(H,Lt,Wt),Wt.programs=ee.programs,R.capabilities=Dt,R.extensions=Lt,R.properties=Fe,R.renderLists=ue,R.shadowMap=le,R.state=he,R.info=Wt}v!==Wn&&(P=new Ox(v,t.width,t.height,a,s,r));let se=new Jh(R,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T===void 0||T===re||(re=T,this.setSize(pe,Me,!1))},this.getSize=function(T){return T.set(pe,Me)},this.setSize=function(T,z,$=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=T,Me=z,t.width=Math.floor(T*re),t.height=Math.floor(z*re),$===!0&&(t.style.width=T+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(pe*re,Me*re).floor()},this.setDrawingBufferSize=function(T,z,$){pe=T,Me=z,re=$,t.width=Math.floor(T*$),t.height=Math.floor(z*$),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(v===Wn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(q)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,z,$,X){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,z,$,X),he.viewport(q.copy(Ae).multiplyScalar(Qn()).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,z,$,X){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,z,$,X),he.scissor(J.copy(je).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){he.setScissorTest(_t=T)},this.setOpaqueSort=function(T){Pe=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,$=!0){let X=0;if(T){let Y=!1;if(I!==null){let de=I.texture.format;Y=p.has(de)}if(Y){let de=I.texture.type,we=x.has(de),fe=Se.getClearColor(),ye=Se.getClearAlpha(),De=fe.r,ze=fe.g,tt=fe.b;we?(_[0]=De,_[1]=ze,_[2]=tt,_[3]=ye,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=De,M[1]=ze,M[2]=tt,M[3]=ye,H.clearBufferiv(H.COLOR,0,M))}else X|=H.COLOR_BUFFER_BIT}z&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P!==null&&P.dispose(),Se.dispose(),ue.dispose(),j.dispose(),Ve.dispose(),Fe.dispose(),A.dispose(),ne.dispose(),W.dispose(),me.dispose(),xe.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",Du),se.removeEventListener("sessionend",Nu),Cs.stop()};function Xe(T){T.preventDefault(),Dh("WebGLRenderer: Context Lost."),F=!0}function Ce(){Dh("WebGLRenderer: Context Restored."),F=!1;let T=Wt.autoReset,z=le.enabled,$=le.autoUpdate,X=le.needsUpdate,Y=le.type;Oe(),Wt.autoReset=T,le.enabled=z,le.autoUpdate=$,le.needsUpdate=X,le.type=Y}function ve(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){let z=T.target;z.removeEventListener("dispose",Ye),Vt(z)}function Vt(T){hi(T),Fe.remove(T)}function hi(T){let z=Fe.get(T).programs;z!==void 0&&(z.forEach(function($){ee.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,$,X,Y,de){z===null&&(z=Bn);let we=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,fe=kp(T,z,$,X,Y);he.setMaterial(X,we);let ye=$.index,De=1;if(X.wireframe===!0){if(ye=W.getWireframeAttribute($),ye===void 0)return;De=2}let ze=$.drawRange,tt=$.attributes.position,Re=ze.start*De,Je=(ze.start+ze.count)*De;de!==null&&(Re=Math.max(Re,de.start*De),Je=Math.min(Je,(de.start+de.count)*De)),ye!==null?(Re=Math.max(Re,0),Je=Math.min(Je,ye.count)):tt!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,tt.count));let Ot=Je-Re;if(Ot<0||Ot===1/0)return;me.setup(Y,X,fe,$,ye);let Et,bt=K;if(ye!==null&&(Et=E.get(ye),bt=ie,bt.setIndex(Et)),Y.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*Qn()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(Y.isLine){let fn=X.linewidth;fn===void 0&&(fn=1),he.setLineWidth(fn*Qn()),Y.isLineSegments?bt.setMode(H.LINES):Y.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else Y.isPoints?bt.setMode(H.POINTS):Y.isSprite&&bt.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let fn=Y._multiDrawStarts,Ee=Y._multiDrawCounts,Mn=Y._multiDrawCount,ft=ye?E.get(ye).bytesPerElement:1,Is=Fe.get(X).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)Is.setValue(H,"_gl_DrawID",pn),bt.render(fn[pn]/ft,Ee[pn])}else if(Y.isInstancedMesh)bt.renderInstances(Re,Ot,Y.count);else if($.isInstancedBufferGeometry){let fn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,fn);bt.renderInstances(Re,Ot,Ee)}else bt.render(Re,Ot)};function Lu(T,z,$,X){k!==null&&T.isNodeMaterial&&k.setObject(X,T),Ft===!0&&Q.setState(T,$,!1),T.transparent===!0&&T.side===wt&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,Or(T,z,X),T.side=Ii,T.needsUpdate=!0,Or(T,z,X),T.side=wt):Or(T,z,X)}this.compile=function(T,z,$=null){$===null&&($=T),k!==null&&k.renderStart(T,z,$),b=j.get($),b.init(z),S.push(b),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Kn=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,Kn),Ft===!0&&Q.setGlobalState(this.clippingPlanes,z),k!==null&&le.render(b.state.shadowsArray,$,z);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let de=Y.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){let fe=de[we];Lu(fe,$,z,Y),X.add(fe)}else Lu(de,$,z,Y),X.add(de)}),b=S.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(T,z,$=null){let X=this.compile(T,z,$);return new Promise(Y=>{function de(){if(X.forEach(function(we){let ye=Fe.get(we).currentProgram;(ye===void 0||ye.isReady())&&X.delete(we)}),X.size===0){Y(T);return}setTimeout(de,10)}Lt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Tc=null;function Bp(T){Tc&&Tc(T)}function Du(){Cs.stop()}function Nu(){Cs.start()}let Cs=new Cf;Cs.setAnimationLoop(Bp),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){Tc=T,se.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},se.addEventListener("sessionstart",Du),se.addEventListener("sessionend",Nu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(T,z);let $=se.enabled===!0&&se.isPresenting===!0,X=P!==null&&(I===null||$)&&P.begin(R,I);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,z,I),b=j.get(T,S.length),b.init(z),b.state.textureUnits=Ve.getTextureUnits(),S.push(b),Pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?cn.setFromArrayCamera(z):et.setFromProjectionMatrix(Pt,ni,z.reversedDepth),Kn=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,Kn),w=ue.get(T,g.length),w.init(),g.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&Ac(we,z,-1/0,R.sortObjects)}Ac(T,z,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Pe,xt),jn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,jn&&Se.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Q.beginShadows();let Y=b.state.shadowsArray;if(le.render(Y,T,z),Ft===!0&&Q.endShadows(),(X&&P.hasRenderPass())===!1){let we=w.opaque,fe=w.transmissive;if(b.setupLights(),z.isArrayCamera){let ye=z.cameras;if(fe.length>0)for(let De=0,ze=ye.length;De<ze;De++){let tt=ye[De];Fu(we,fe,T,tt)}jn&&Se.render(T);for(let De=0,ze=ye.length;De<ze;De++){let tt=ye[De];Uu(w,T,tt,tt.viewport)}}else fe.length>0&&Fu(we,fe,T,z),jn&&Se.render(T),Uu(w,T,z)}I!==null&&B===0&&(Ve.updateMultisampleRenderTarget(I),Ve.updateRenderTargetMipmap(I)),X&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,z),me.resetDefaultState(),U=-1,C=null,S.pop(),S.length>0?(b=S[S.length-1],Ve.setTextureUnits(b.state.textureUnits),Ft===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,k!==null&&k.renderEnd()};function Ac(T,z,$,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let we=z.isArrayCamera?cn:et;if(!T.frustumCulled||T.intersectsFrustum(we)){X&&hn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let fe=ne.update(T),ye=T.material;ye.visible&&w.push(T,fe,ye,$,hn.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let we=z.isArrayCamera?cn:et;if(!T.frustumCulled||T.intersectsFrustum(we)){let fe=ne.update(T),ye=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),hn.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),hn.copy(fe.boundingSphere.center)),hn.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(ye)){let De=fe.groups;for(let ze=0,tt=De.length;ze<tt;ze++){let Re=De[ze],Je=ye[Re.materialIndex];Je&&Je.visible&&w.push(T,fe,Je,$,hn.z,Re,z)}}else ye.visible&&w.push(T,fe,ye,$,hn.z,null,z)}}}let de=T.children;for(let we=0,fe=de.length;we<fe;we++)Ac(de[we],z,$,X)}function Uu(T,z,$,X){let{opaque:Y,transmissive:de,transparent:we}=T;b.setupLightsView($),Ft===!0&&Q.setGlobalState(R.clippingPlanes,$),X&&he.viewport(q.copy(X)),Y.length>0&&Xo(Y,z,$),de.length>0&&Xo(de,z,$),we.length>0&&Xo(we,z,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Fu(T,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Re=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Bt(1,1,{generateMipmaps:!0,type:Re?$t:Wn,minFilter:Gn,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let de=b.state.transmissionRenderTarget[X.id],we=X.viewport||q;de.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ye=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(Z),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),jn&&Se.render($);let ze=R.toneMapping;R.toneMapping=Li;let tt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ft===!0&&Q.setGlobalState(R.clippingPlanes,X),Xo(T,$,X),Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,Ot=z.length;Je<Ot;Je++){let Et=z[Je],{object:bt,geometry:fn,material:Ee,group:Mn}=Et;if(Ee.side===wt&&bt.layers.test(X.layers)){let ft=Ee.side;Ee.side=wn,Ee.needsUpdate=!0,Ou(bt,$,X,fn,Ee,Mn),Ee.side=ft,Ee.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de))}R.setRenderTarget(fe,ye,De),R.setClearColor(Z,te),tt!==void 0&&(X.viewport=tt),R.toneMapping=ze}function Xo(T,z,$){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,de=T.length;Y<de;Y++){let we=T[Y],{object:fe,geometry:ye,group:De}=we,ze=we.material;ze.allowOverride===!0&&X!==null&&(ze=X),fe.layers.test($.layers)&&Ou(fe,z,$,ye,ze,De)}}function Ou(T,z,$,X,Y,de){k!==null&&Y.isNodeMaterial&&k.setObject(T,Y),T.onBeforeRender(R,z,$,X,Y,de),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,z,$,X,T,de),Y.transparent===!0&&Y.side===wt&&Y.forceSinglePass===!1?(Y.side=wn,Y.needsUpdate=!0,R.renderBufferDirect($,z,X,Y,T,de),Y.side=Ii,Y.needsUpdate=!0,R.renderBufferDirect($,z,X,Y,T,de),Y.side=wt):R.renderBufferDirect($,z,X,Y,T,de),T.onAfterRender(R,z,$,X,Y,de)}function Bu(T){let z=0;for(let $ of T)$.texture!==null&&z++;return z}function Or(T,z,$){z.isScene!==!0&&(z=Bn);let X=Fe.get(T),Y=b.state.lights,de=b.state.shadowsArray,we=Y.state.version,fe=ee.getParameters(T,Y.state,de,z,$,b.state.lightProbeGridArray),ye=ee.getProgramCacheKey(fe),De=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=A.get(T.envMap||X.environment,ze),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",Ye),De=new Map,X.programs=De,X.programVariants=new Map);let tt=De.get(ye);if(tt!==void 0){if(X.currentProgram===tt&&X.lightsStateVersion===we)return ku(T,fe),tt}else fe.uniforms=ee.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,fe),T.onBeforeCompile(fe,R),tt=ee.acquireProgram(fe,ye),De.set(ye,tt),X.uniforms=fe.uniforms;let Re=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=Q.uniform),ku(T,fe),X.needsLights=Vp(T),X.lightsStateVersion=we,X.needsLights&&(Re.ambientLightColor.value=Y.state.ambient,Re.sunLights.value=Y.state.sun,Re.sunLightShadows.value=Y.state.sunShadow,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.sunShadowMatrix.value=Y.state.sunShadowMatrix,Re.sunShadowCascade.value=Y.state.sunShadowCascade,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Bu(b.state.lightProbeGridArray),X.currentProgram=tt,X.uniformsList=null,tt}function zp(T,z,$,X,Y){let de=Fe.get(T),we=de.currentProgram.id+","+X+","+Y,fe=de.programVariants.get(we);return fe===void 0?(fe=Or(T,z,$),de.programVariants.set(we,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=X,de.toneMapping=Y),fe}function zu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function ku(T,z){let $=Fe.get(T);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function kp(T,z,$,X,Y){z.isScene!==!0&&(z=Bn),Ve.resetTextureUnits();let de=z.fog,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,fe=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:nt.workingColorSpace,ye=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,De=A.get(X.envMap||we,ye),ze=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,tt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!$.morphAttributes.position,Je=!!$.morphAttributes.normal,Ot=!!$.morphAttributes.color,Et=Li;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=R.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fn=bt!==void 0?bt.length:0,Ee=Fe.get(X),Mn=b.state.lights;if(Ft===!0&&(Kn===!0||T!==C)){let Rt=T===C&&X.id===U;Q.setState(X,T,Rt)}let ft=!1,Is=!1;X.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Mn.state.version||Y.isBatchedMesh&&Ee.batching===!1||!Y.isBatchedMesh&&Ee.batching===!0||Y.isBatchedMesh&&Ee.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ee.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ee.instancing===!1||!Y.isInstancedMesh&&Ee.instancing===!0||Y.isSkinnedMesh&&Ee.skinning===!1||!Y.isSkinnedMesh&&Ee.skinning===!0||Y.isInstancedMesh&&Ee.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ee.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ee.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ee.instancingMorph===!1&&Y.morphTexture!==null||Ee.envMap!==De||X.fog===!0&&Ee.fog!==de||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==tt||Ee.morphTargets!==Re||Ee.morphNormals!==Je||Ee.morphColors!==Ot||Ee.morphTargetsCount!==fn||Ee.numLightProbeGrids!==Bu(b.state.lightProbeGridArray)?ft=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==Et)&&(Is=!0):(ft=!0,Ee.__version=X.version);let pn=Ee.currentProgram;(ft===!0||Is===!0)&&(pn=Is===!0?zp(X,z,Y,fe,Et):Or(X,z,Y),k&&X.isNodeMaterial&&k.onUpdateProgram(X,pn,Ee));let qo=!1,as=!1,Ps=!1,lt=pn.getUniforms(),en=Ee.uniforms;if(he.useProgram(pn.program)&&(qo=!0,as=!0,Ps=!0),X.id!==U&&(U=X.id,as=!0),qo||C!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(H,"projectionMatrix",T.projectionMatrix),lt.setValue(H,"viewMatrix",T.matrixWorldInverse);let Xt=lt.map.cameraPosition;Xt!==void 0&&Xt.setValue(H,ci.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&lt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,as=!0,Ps=!0)}if(Ee.needsLights&&(Mn.state.sunShadowMap.length>0&&lt.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,Ve),Mn.state.directionalShadowMap.length>0&&lt.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,Ve),Mn.state.spotShadowMap.length>0&&lt.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,Ve),Mn.state.pointShadowMap.length>0&&lt.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,Ve)),Y.isSkinnedMesh){lt.setOptional(H,Y,"bindMatrix"),lt.setOptional(H,Y,"bindMatrixInverse");let Rt=Y.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),lt.setValue(H,"boneTexture",Rt.boneTexture,Ve))}Y.isBatchedMesh&&(lt.setOptional(H,Y,"batchingTexture"),lt.setValue(H,"batchingTexture",Y._matricesTexture,Ve),lt.setOptional(H,Y,"batchingIdTexture"),lt.setValue(H,"batchingIdTexture",Y._indirectTexture,Ve),lt.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(H,"batchingColorTexture",Y._colorsTexture,Ve));let ui=$.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&D.update(Y,$,pn),(as||Ee.receiveShadow!==Y.receiveShadow)&&(Ee.receiveShadow=Y.receiveShadow,lt.setValue(H,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=__()),as){if(lt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Hp(en,Ps),de&&X.fog===!0&&ae.refreshFogUniforms(en,de),ae.refreshMaterialUniforms(en,X,re,Me,b.state.transmissionRenderTarget[T.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Rt=y,Xt=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(Rt.textures[Xt]=yi.texture,Rt.min[Xt]=yi.boundingBox.min,Rt.max[Xt]=yi.boundingBox.max,Rt.resolution[Xt]=yi.resolution,Rt.intensity[Xt]=yi.intensity,Xt++);for(let yi in Rt)Rt[yi].length=Xt;en.probesSH.value=Rt.textures,en.probesMin.value=Rt.min,en.probesMax.value=Rt.max,en.probesResolution.value=Rt.resolution,en.probesIntensity.value=Rt.intensity}br.upload(H,zu(Ee),en,Ve)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(br.upload(H,zu(Ee),en,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(H,"center",Y.center),lt.setValue(H,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(H,"normalMatrix",Y.normalMatrix),lt.setValue(H,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Rt=X.uniformsGroups;for(let Xt=0,yi=Rt.length;Xt<yi;Xt++){let Vu=Rt[Xt];xe.update(Vu,pn),xe.bind(Vu,pn)}}return pn}function Hp(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Vp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,z,$){let X=Fe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=z,Fe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let $=Fe.get(T);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,$=0){I=T,V=z,B=$;let X=null,Y=!1,de=!1;if(T){let fe=Fe.get(T);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),q.copy(T.viewport),J.copy(T.scissor),ge=T.scissorTest,he.viewport(q),he.scissor(J),he.setScissorTest(ge),U=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(fe.__hasExternalTextures)Ve.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&Fe.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(de=!0);let De=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[z])?X=De[z][$]:X=De[z],Y=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?X=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?X=De[$]:X=De,q.copy(T.viewport),J.copy(T.scissor),ge=T.scissorTest}else q.copy(Ae).multiplyScalar(re).round(),J.copy(je).multiplyScalar(re).round(),ge=_t;if($!==0&&(X=N),he.bindFramebuffer(H.FRAMEBUFFER,X)&&he.drawBuffers(T,X),he.viewport(q),he.scissor(J),he.setScissorTest(ge),Y){let fe=Fe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,$)}else if(de){let fe=z;for(let ye=0;ye<T.textures.length;ye++){let De=Fe.get(T.textures[ye]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ye,De.__webglTexture,$,fe)}}else if(T!==null&&$!==0){let fe=Fe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,$)}U=-1};function Hu(T){let z=Fe.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Dt.textureFormatReadable(T.format),z.__typeReadable=Dt.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,$,X,Y,de,we,fe=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(ye=ye[we]),Array.isArray(ye)&&(ye=ye[0]),ye){let De=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,ye);try{let ze=T.textures[fe],tt=ze.format,Re=ze.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);let Je=Hu(ze);if(Je.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&$>=0&&$<=T.height-Y&&H.readPixels(z,$,X,Y,oe.convert(tt),oe.convert(Re),de)}finally{he.bindFramebuffer(H.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,z,$,X,Y,de,we,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(ye=ye[we]),Array.isArray(ye)&&(ye=ye[0]),ye)if(z>=0&&z<=T.width-X&&$>=0&&$<=T.height-Y){let De=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,ye);let ze=T.textures[fe],tt=ze.format,Re=ze.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);let Je=Hu(ze);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(z,$,X,Y,oe.convert(tt),oe.convert(Re),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(H.READ_FRAMEBUFFER,De);let Et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nf(H,Et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ot),H.deleteSync(Et),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(T.image.width*X),de=Math.floor(T.image.height*X),we=z!==null?z.x:0,fe=z!==null?z.y:0;Ve.setTexture2D(T,0),he.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,we,fe,Y,de),he.unbindTexture()},this.copyTextureToTexture=function(T,z,$=null,X=null,Y=0,de=0){let we,fe,ye,De,ze,tt,Re,Je,Ot,Et=T.isCompressedTexture?T.mipmaps[de]:T.image;if($!==null)we=$.max.x-$.min.x,fe=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,ze=$.min.y,tt=$.isBox3?$.min.z:0;else{let lt=Math.pow(2,-Y);we=Math.floor(T.width*lt),fe=Math.floor(T.height*lt),T.isDataArrayTexture?ye=Et.depth:T.isData3DTexture?ye=Math.floor(Et.depth*lt):ye=1,De=0,ze=0,tt=0}X!==null?(Re=X.x,Je=X.y,Ot=X.z):(Re=0,Je=0,Ot=0);let bt=oe.convert(z.format),fn=oe.convert(z.type),Ee;z.isData3DTexture?(Ve.setTexture3D(z,0),Ee=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ve.setTexture2DArray(z,0),Ee=H.TEXTURE_2D_ARRAY):(Ve.setTexture2D(z,0),Ee=H.TEXTURE_2D),he.activeTexture(H.TEXTURE0),he.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),he.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),he.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Mn=he.getParameter(H.UNPACK_ROW_LENGTH),ft=he.getParameter(H.UNPACK_IMAGE_HEIGHT),Is=he.getParameter(H.UNPACK_SKIP_PIXELS),pn=he.getParameter(H.UNPACK_SKIP_ROWS),qo=he.getParameter(H.UNPACK_SKIP_IMAGES);he.pixelStorei(H.UNPACK_ROW_LENGTH,Et.width),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et.height),he.pixelStorei(H.UNPACK_SKIP_PIXELS,De),he.pixelStorei(H.UNPACK_SKIP_ROWS,ze),he.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);let as=T.isDataArrayTexture||T.isData3DTexture,Ps=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let lt=Fe.get(T),en=Fe.get(z),ui=Fe.get(lt.__renderTarget),Rt=Fe.get(en.__renderTarget);he.bindFramebuffer(H.READ_FRAMEBUFFER,ui.__webglFramebuffer),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Xt=0;Xt<ye;Xt++)as&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,Y,tt+Xt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(z).__webglTexture,de,Ot+Xt)),H.blitFramebuffer(De,ze,De+we,ze+fe,Re,Je,Re+we,Je+fe,H.DEPTH_BUFFER_BIT,H.NEAREST);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Fe.has(T)){let lt=Fe.get(T),en=Fe.get(z);he.bindFramebuffer(H.READ_FRAMEBUFFER,G),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let ui=0;ui<ye;ui++)as?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,lt.__webglTexture,Y,tt+ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,lt.__webglTexture,Y),Ps?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,de,Ot+ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,de),Y!==0?H.blitFramebuffer(De,ze,De+we,ze+fe,Re,Je,Re+we,Je+fe,H.COLOR_BUFFER_BIT,H.NEAREST):Ps?H.copyTexSubImage3D(Ee,de,Re,Je,Ot+ui,De,ze,we,fe):H.copyTexSubImage2D(Ee,de,Re,Je,De,ze,we,fe);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ps?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Ee,de,Re,Je,Ot,we,fe,ye,bt,fn,Et.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ee,de,Re,Je,Ot,Et.width,Et.height,ye,bt,Et.data):H.texSubImage3D(Ee,de,Re,Je,Ot,we,fe,ye,bt,fn,Et):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Re,Je,we,fe,bt,fn,Et.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Re,Je,Et.width,Et.height,bt,Et.data):H.texSubImage2D(H.TEXTURE_2D,de,Re,Je,we,fe,bt,fn,Et);he.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ft),he.pixelStorei(H.UNPACK_SKIP_PIXELS,Is),he.pixelStorei(H.UNPACK_SKIP_ROWS,pn),he.pixelStorei(H.UNPACK_SKIP_IMAGES,qo),de===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ee),he.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){V=0,B=0,I=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var yt=matchMedia("(prefers-reduced-motion: reduce)").matches,sn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mt=(i,e,t)=>i+(e-i)*t,zt=i=>(i=sn(i))*i*(3-2*i),rn=i=>(i=sn(i))*i*i*(i*(i*6-15)+10);var jh=(i,e=1.5)=>1+(e+1)*(sn(i)-1)**3+e*(sn(i)-1)**2,vn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Kh=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function y_(){Kh>=3||(location.replace(`#gently-${Kh+1}`),location.reload())}function kf({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Kh),o=[],a=!1,l,c=[],h=0,u,d={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){d.idle=0},during(_,M=()=>{}){return new Promise(y=>o.push({t:0,seconds:_,fn:M,done:y}))},wait:_=>d.during(_),until(_,M=1/0){return new Promise(y=>o.push({t:0,seconds:M,test:_,done:y}))},async run(_,M=1/30){for(let y=0;y<_;y+=M){v(M);for(let w=0;w<4;w++)await null}e(M)},sharpen(_=2){a=!0,r=_,f()},async start(_){f(),addEventListener("resize",f),addEventListener("webglcontextlost",y_,{capture:!0});for(let M of["pointerdown","pointermove","keydown","wheel"])addEventListener(M,y=>(M!=="pointermove"||y.buttons||y.pointerType==="mouse")&&d.touched(),{capture:!0,passive:!0});_&&await m(_),requestAnimationFrame(x)}};function f(){d.W=innerWidth,d.H=innerHeight,d.isTall=innerWidth<innerHeight*.95,d.ratio=r,t({W:d.W,H:d.H,ratio:r})}async function m(_){let{render:M,debug:y}=_;y.checkShaderErrors=!1,_.render=(b,g)=>_.compile(b,g);try{e(0)}finally{_.render=M,_.setRenderTarget(null)}let w=performance.now()+6e3;for(;performance.now()<w&&!_.info.programs.every(b=>b.isReady());)await new Promise(b=>setTimeout(b,30))}function v(_){d.time+=_,d.idle+=_;let M=o;o=[];for(let y of M){if(y.t+=_,y.test){let w=!!y.test();w||y.t>=y.seconds?y.done(w):o.push(y);continue}y.fn(y.seconds>0?sn(y.t/y.seconds):1,y.t),y.t>=y.seconds?y.done():o.push(y)}i(_,d.time)}function p(_){if(a||_>.4||(h+=_,c.push(_)<30&&(c.length<9||h<.8)))return;let M=c.sort((y,w)=>y-w)[c.length>>1];c=[],h=0,u&&M>u.usual*.9?(u.isAgain||r<=s?(r=u.ratio,a=!0):(u.isAgain=!0,r=Math.max(s,r*.65)),f()):M>.026&&r>s?(u={ratio:r,usual:M},r=Math.max(s,r*sn(Math.sqrt(.018/M),.5,.85)),f()):u=void 0}function x(_){let M=l===void 0?0:(_-l)/1e3;l=_,M>0&&p(M);let y=Math.ceil(Math.min(.4,M)/.05)||1;for(let w=0;w<y;w++)v(Math.min(.4,M)/y);e(Math.min(.05,M)),requestAnimationFrame(x)}return d}var Hf=[62,69,71,66],M_=[67,69,64,62];var b_={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ts=i=>440*2**((i-69)/12),S_=1.8,[eu,w_]=[1.15,.72],be,To,Gf,ec,Ro,Co,Ws,Ao=!1,Wf=[],oi={chord:"alone",loud:0,open:500},Qh=new Map,At=(i,e)=>{let t=new GainNode(be,{gain:i});return e&&t.connect(e),t};function E_(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(be,{curve:e});return t.connect(i),At(.5,t)}function T_(){be=new AudioContext({latencyHint:"interactive"}),To=At(Ao?0:1,E_(be.destination));let i=new DynamicsCompressorNode(be,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(To),Gf=At(S_,i),ec=At(eu,To);let e=new DynamicsCompressorNode(be,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(ec),Ro=At(1,e);let t=Math.floor(be.sampleRate*4.6),n=be.createBuffer(2,t,be.sampleRate);Ws=be.createBuffer(1,be.sampleRate*3,be.sampleRate);let s=Ws.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let l=n.getChannelData(a),c=0;for(let h=0;h<t;h++){let u=h/be.sampleRate;u<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-u*1.5)),l[h]=c*Math.exp(-u*1.35)*(1-h/t))}}let r=new ConvolverNode(be,{buffer:n});Co=At(1,r),r.connect(At(.9,e));for(let a=0;a<7;a++){let l=At(0,Ro);l.connect(At(.6,Co));let c=new BiquadFilterNode(be,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let h=[-6,5].map((u,d)=>{let f=new OscillatorNode(be,{type:d?"triangle":"sawtooth",frequency:110,detune:u});return f.connect(At(d?.9:.42,c)),f.start(),f});Wf.push({loud:l,filter:c,tones:h})}let o=new AudioBufferSourceNode(be,{buffer:Ws,loop:!0});o.connect(new BiquadFilterNode(be,{type:"lowpass",frequency:650,Q:.2})).connect(At(.14,To)),o.start(),Ql(.05)}function Ql(i){if(!be)return;let e=Array.isArray(oi.chord)?oi.chord:b_[oi.chord];Wf.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:oi.loud*.055/(1+n*.28),be.currentTime,i),t.filter.frequency.setTargetAtTime(oi.open,be.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(ts(s),be.currentTime,.35)})}function A_(i,e){let t=`${i}:${e}`;if(Qh.has(t))return Qh.get(t);let n=be.sampleRate,s=Math.round(n/ts(i)),r=be.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return Qh.set(t,r),r}var Vf={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},R_={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},C_={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Eo(i,e,t,n){let s=At(e),r=new StereoPannerNode(be,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Ro),r.connect(At(n,Co)),s}var Ie={wake(){be||T_(),be.state!=="running"&&!document.hidden&&be.resume()},get isAwake(){return!!be&&be.state==="running"},get inside(){return be?{audio:be,out:Gf,dry:Ro,hall:Co,noise:Ws,gain:At}:void 0},toggle(){return Ao=!Ao,To?.gain.setTargetAtTime(Ao?0:1,be.currentTime,.08),!Ao},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){oi={chord:i,loud:e,open:t},Ql(n)},duck(i=0){if(!ec)return;let{gain:e}=ec;e.cancelAndHoldAtTime?.(be.currentTime)??e.cancelScheduledValues(be.currentTime),i>0&&e.setTargetAtTime(eu*w_,be.currentTime,.3),e.setTargetAtTime(eu,be.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){oi={...oi,loud:oi.loud*.45},Ql(i)},rest(){oi={...oi,loud:oi.loud*.35},Ql(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!be||be.state!=="running")return;let l=be.currentTime+s;if(i in Vf){let{partials:c,attack:h}=Vf[i],u=Eo(l,t,n,o);for(let[d,f,m]of c){let v=ts(e)*d;if(v>15e3)continue;let p=new OscillatorNode(be,{frequency:v}),x=At(0,u),_=m*Math.min(1.4,(440/ts(e))**.35);x.gain.setValueAtTime(0,l),x.gain.linearRampToValueAtTime(f,l+h),x.gain.exponentialRampToValueAtTime(1e-4,l+h+_),p.connect(x),p.start(l),p.stop(l+h+_+.05)}}else if(i==="pluck"||i==="paper"){let c=Eo(l,t*1.5,n,o),h=new AudioBufferSourceNode(be,{buffer:A_(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:u,attack:d,shake:f,air:m}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:R_[i],v=Eo(l,t*(c?1.4:1),n,o),p=At(0);p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(1,l+d),p.gain.setValueAtTime(1,l+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let x=new BiquadFilterNode(be,{type:"lowpass",frequency:u,Q:.4});if(c)for(let[M,y,w]of C_[a])x.connect(new BiquadFilterNode(be,{type:"bandpass",frequency:M,Q:w})).connect(At(y,p));else x.connect(p);p.connect(v);let _=l+r+1.4;for(let[M,y,w]of h){let b=new OscillatorNode(be,{type:M,frequency:ts(e)*y});if(b.connect(At(w,x)),f){let g=new OscillatorNode(be,{frequency:f}),S=At(0,b.detune);S.gain.setValueAtTime(0,l),S.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),g.connect(S),g.start(l),g.stop(_)}b.start(l),b.stop(_)}if(m){let M=new AudioBufferSourceNode(be,{buffer:Ws,loop:!0});M.connect(new BiquadFilterNode(be,{type:"bandpass",frequency:ts(e)*2,Q:4})).connect(At(m,p)),M.start(l),M.stop(_)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...Hf,...M_]:Hf,c=l.map((h,u)=>u*e+(u>=4?e*.5:0));return l.forEach((h,u)=>Ie.note(i,h+s,{loud:t,pan:o,wet:a,late:r+c[u],long:u%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!be||be.state!=="running")return;let h=be.currentTime+r,u=At(0,Eo(h,1,s,c));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+a),u.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let d=new BiquadFilterNode(be,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(e,h+a+t);let f=new AudioBufferSourceNode(be,{buffer:Ws,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!be||be.state!=="running")return;let s=be.currentTime+n,r=At(0,Eo(s,yt?e*.5:e,0,.3)),o=new OscillatorNode(be,{frequency:ts(i)*2.4});o.frequency.setValueAtTime(ts(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(ts(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!be)return;let h=new StereoPannerNode(be,{pan:o});h.connect(Ro),h.connect(At(r,Co));let u=At(0,h),d=new BiquadFilterNode(be,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(be,{buffer:Ws,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let m=new OscillatorNode(be,{frequency:s}),v=At(1,h);u.disconnect(),u.connect(v),m.connect(At(.45,v.gain)),m.start()}l={level:u,filter:d,side:h}};return{set(h,u=.15){a={...a,...h},c(),l&&(l.level.gain.setTargetAtTime(a.loud,be.currentTime,u),l.filter.frequency.setTargetAtTime(a.frequency,be.currentTime,u),l.side.pan.setTargetAtTime(a.pan,be.currentTime,u))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Ie.wake(),{capture:!0});Ie.wake();document.addEventListener("visibilitychange",()=>be&&void(document.hidden?be.suspend():be.resume()));var Er=Object.assign(document.createElement("div"),{id:"together-night"}),tc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Er,tc);var Fi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),tu=document.querySelector("#together-wait");function Xf(){let i=tu;tu=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ns={...Fi(),light:0,turn:0};function is(i){ns={...ns,...i},tc.style.transform=`translate(${ns.x}px, ${ns.y}px) rotate(${ns.turn}rad) scale(${Math.max(1e-4,ns.size/86)})`,tc.style.opacity=ns.light,tc.style.visibility=ns.light>.003?"visible":"hidden",tu&&ns.light>.97&&Xf()}is({});var qf=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Mt(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Mt(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function Yf(i,{to:e=Fi,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>is({...Fi(),light:a,turn:0,size:Fi().size*Mt(.86,1,rn(a))})),await i.during(t,a=>is({...Fi(),light:1,size:Fi().size*(1+Math.sin(a*Math.PI)*(yt?0:.05))})),await i.during(yt?.9:n,a=>{let l=rn(a);is({...qf(Fi(),o(),yt?a<.5?0:1:l,s),light:yt?Math.abs(a*2-1):1,turn:yt?0:l*Math.PI*.5}),Er.style.opacity=1-rn(sn((a-.25)/.75))}),Er.style.opacity=0,r||await i.during(.5,a=>is({...o(),light:1-a}))}async function Zf(i,{from:e=Fi,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>is({...s,light:rn(r),turn:0})),await i.during(yt?1:t,r=>{let o=rn(r);is({...qf(s,Fi(),yt?r<.5?0:1:o,n),light:yt?Math.abs(r*2-1):1,turn:yt?0:o*Math.PI*.5}),Er.style.opacity=rn(sn(r/.8))}),is({...Fi(),light:1,turn:0}),Er.style.opacity=1}function $f(){Xf(),Er.style.opacity=0,is({light:0})}function Jf(i,e,t,n){let s=new Map,r,o=0,a=(u,d)=>{let f=`voice/${u}/${d}.mp3`;return s.has(f)||s.set(f,(async()=>{let m=await fetch(f);if(!m.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await m.arrayBuffer())})().catch(m=>console.warn(m.message))),s.get(f)},l=()=>{r?.stop(),r=void 0};async function c(u){let d=++o;l();let f=await a(t.language,u);if(d!==o||!f||!e.isAwake)return;let{audio:m,out:v,gain:p}=e.inside;r=new AudioBufferSourceNode(m,{buffer:f}),r.connect(p(.55,v)),r.start(),e.duck(f.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...u)=>u.forEach(d=>{a(t.language,d)}),async tell(u,{at:d,rest:f=.25,fill:m,isShown:v=!0}={}){let p=n[t.language]?.[u];if(!p)throw new Error(`Nobody has spoken the line ${u}`);c(u),await(v?t.say(u,{seconds:p+f,at:d,fill:m}):i.wait(p+f))},steps(u,d){h.hidden=!1,h.replaceChildren(...u.map((f,m)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(f)});return m+1===d?v.setAttribute("aria-current","step"):m+1<d&&(v.className="done"),v})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,l(),e.duck()}}}var Kf={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Xs=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function jf(i,e,t,n=()=>{}){let s=Xs("p","together-line");s.setAttribute("aria-live","polite");let r=Xs("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Kf.en,...t.en},l,c=0,h=!0,u=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},d=setInterval(()=>{!e.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,e.isAwake&&clearInterval(d)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),h=e.toggle(),u()};function f(v){let[p]=v.map(x=>x.slice(0,2).toLowerCase()).filter(x=>t[x]);o=p??"en",a={...Kf[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](m.fill):a[l]),u(),n(o,a)}let m={fill:{},get language(){return o},of:v=>a[v],async say(v,{seconds:p,at:x="low",fill:_={}}={}){let M=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),M!==c))return;if(!(v in a))throw new Error(`No line is called ${v}`);l=v,m.fill=_;let y=typeof a[v]=="function"?a[v](_):a[v];s.dataset.at=x,s.textContent=y,s.classList.add("shown");let w=p??Math.max(3.2,1.6+y.length*.062);w!==1/0&&(await i.wait(w),M===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:v,again:p=()=>location.reload()}={}){m.hush(),e.rest?.(),await Zf(i,{from:v});let x=Xs("div","together-end"),_=Xs("button","together-ask",{type:"button",textContent:a.truth}),M=Xs("button","together-again",{type:"button",textContent:a.again,hidden:!0}),y=Xs("dialog","together-truth"),w=Xs("button","together-back",{type:"button",textContent:a.back}),b=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});y.append(b,...a.truth_.map(S=>Object.assign(document.createElement("p"),{textContent:S})),w),y.setAttribute("aria-label",a.truth),x.append(_,M),document.body.append(x,y),requestAnimationFrame(()=>x.classList.add("shown"));let g=!0;_.onclick=()=>{g=!1,y.showModal(),b.focus({preventScroll:!0}),y.scrollTop=0},w.onclick=()=>y.close(),y.oncancel=S=>S.stopPropagation(),y.addEventListener("keydown",S=>S.key==="Escape"&&(S.preventDefault(),y.close())),y.onclose=()=>g=!0,M.onclick=p,await i.wait(6.5),await i.until(()=>g),m.isOver=!0,globalThis.ascent?.finished().catch(S=>console.warn(S.message)),M.hidden=!1}};for(let v of Object.values(t))v.truth_??=v.truth,delete v.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),m}var nu=5,Oi=i=>nu=i,pt=()=>(nu=nu*16807%2147483647)/2147483647,Le=(i,e)=>i+(e-i)*pt(),I_=Float32Array.from({length:4096},pt),Qf=(i,e,t)=>I_[(i&15)<<8|(e&15)<<4|t&15];function on(i,e,t){let[n,s,r]=[Math.floor(i),Math.floor(e),Math.floor(t)],[o,a,l]=[i-n,e-s,t-r];o*=o*(3-2*o),a*=a*(3-2*a),l*=l*(3-2*l);let c=(u,d)=>Qf(n,u,d)*(1-o)+Qf(n+1,u,d)*o;return((c(s,r)*(1-a)+c(s+1,r)*a)*(1-l)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*l)*2-1}var nc=(i,e,t,n=4)=>{let s=0;for(let r=0,o=.55;r<n;r++,o*=.5)s+=o*on(i*2**r+r*7.3,e*2**r+r*3.1,t*2**r+r*5.7);return s},Nt=(i,e,t)=>{let n=Math.max(t-Math.abs(i-e),0)/t;return Math.min(i,e)-n*n*t*.25},iu=(i,e,t,n)=>Math.hypot(i,e,t)-n;function _n(i,e,t,n,s,r,o,a,l,c,h){let[u,d,f,m,v,p]=[i-n,e-s,t-r,o-n,a-s,l-r],x=Math.min(1,Math.max(0,(u*m+d*v+f*p)/(m*m+v*v+p*p)));return Math.hypot(u-m*x,d-v*x,f-p*x)-(c+(h-c)*x)}var an=(i,e,t,n,s,r)=>{let o=Math.hypot(i/n,e/s,t/r),a=Math.hypot(i/(n*n),e/(s*s),t/(r*r));return a<1e-6?-Math.min(n,s,r):o*(o-1)/a};function jt(i,[e,t,n],[s,r,o],a,l=()=>[1,1,1]){let[c,h,u]=[s-e,r-t,o-n].map(w=>Math.ceil(w/a)+1),d=new Float32Array(c*h*u);for(let w=0,b=0;w<u;w++)for(let g=0;g<h;g++)for(let S=0;S<c;S++)d[b++]=i(e+S*a,t+g*a,n+w*a);let f=new Int32Array(d.length).fill(-1),m=[],v=[],p=[1,c,c*h];for(let w=0;w<u-1;w++)for(let b=0;b<h-1;b++)for(let g=0;g<c-1;g++){let S=g+b*c+w*c*h,[P,R,F,k]=[0,0,0,0];for(let N=0;N<3;N++)for(let G=0;G<4;G++){let[O,V]=[G&1,G>>1],B=S+O*p[(N+1)%3]+V*p[(N+2)%3],[I,U]=[d[B],d[B+p[N]]];if(I<0==U<0)continue;let C=I/(I-U),q=[0,0,0];q[N]=C,q[(N+1)%3]=O,q[(N+2)%3]=V,P+=q[0],R+=q[1],F+=q[2],k++}k&&(f[S]=m.length/3,m.push(e+(g+P/k)*a,t+(b+R/k)*a,n+(w+F/k)*a))}for(let w=1;w<u-1;w++)for(let b=1;b<h-1;b++)for(let g=1;g<c-1;g++){let S=g+b*c+w*c*h;for(let P=0;P<3;P++){let[R,F]=[d[S],d[S+p[P]]];if(R<0==F<0)continue;let[k,N]=[p[(P+1)%3],p[(P+2)%3]],[G,O,V,B]=[f[S],f[S-k],f[S-k-N],f[S-N]];R<0?v.push(G,O,V,G,V,B):v.push(G,V,O,G,B,V)}}let x=new Qe,_=new Float32Array(m.length),M=new Float32Array(m.length),y=a*.6;for(let w=0;w<m.length;w+=3){let[b,g,S]=[m[w],m[w+1],m[w+2]],P=[i(b+y,g,S)-i(b-y,g,S),i(b,g+y,S)-i(b,g-y,S),i(b,g,S+y)-i(b,g,S-y)],R=Math.hypot(...P)||1;_.set(P.map(F=>F/R),w),M.set(l(b,g,S),w)}return x.setAttribute("position",new ke(new Float32Array(m),3)),x.setAttribute("normal",new ke(_,3)),x.setAttribute("color",new ke(M,3)),x.setIndex(v),x}function un(i,e={}){let t=i.map(({geometry:l,matrix:c,color:h,set:u={}})=>{let d=l.clone();return c&&d.applyMatrix4(c),{g:d,color:h,set:u}}),n=t.reduce((l,{g:c})=>l+c.getAttribute("position").count,0),s={position:new Float32Array(n*3),normal:new Float32Array(n*3),color:new Float32Array(n*3)};for(let[l,c]of Object.entries(e))s[l]=new Float32Array(n*c);let r=[],o=0;for(let{g:l,color:c,set:h}of t){let u=l.getAttribute("position").count;s.position.set(l.getAttribute("position").array,o*3),s.normal.set(l.getAttribute("normal").array,o*3);let d=l.getAttribute("color");for(let f=0;f<u;f++)s.color.set(c??[d.array[f*3],d.array[f*3+1],d.array[f*3+2]],(o+f)*3);for(let[f,m]of Object.entries(e)){let v=l.getAttribute(f);for(let p=0;p<u*m;p++)s[f][o*m+p]=v?v.array[p]:[h[f]??0].flat()[p%m]??0}for(let f=0;f<(l.index?l.index.count:u);f++)r.push(o+(l.index?l.index.array[f]:f));o+=u}let a=new Qe;for(let[l,c]of Object.entries(s))a.setAttribute(l,new ke(c,e[l]??3));return a.setIndex(r),a}var vt=(i,e,t,{turn:n=0,tilt:s=0,roll:r=0,size:o=1}={})=>new Ne().compose(new L(i,e,t),new tn().setFromEuler(new An(s,n,r,"YXZ")),Array.isArray(o)?new L(...o):new L(o,o,o));function vs(i,e,t,n={}){let s=i.clone();for(let[o,{size:a,data:l}]of Object.entries(n))s.setAttribute(o,new Rn(new Float32Array(l),a));let r=new Ji(s,e,t.length);return t.forEach((o,a)=>r.setMatrixAt(a,o)),r.frustumCulled=!1,r}var hc={};Wp(hc,{GLSL:()=>lc,LONG:()=>lu,bloom:()=>Bi,camera:()=>dn,canvas:()=>rp,draw:()=>vu,isSmall:()=>st,lens:()=>fu,matter:()=>ut,onPage:()=>gu,pictureOf:()=>V_,renderer:()=>kt,resize:()=>pu,scene:()=>Tn,seaAt:()=>mu,setSun:()=>k_,shadeAround:()=>H_,unshaded:()=>cc,useSky:()=>xu,water:()=>qs,wet:()=>No,world:()=>Ke});var ic=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},P_=new xi(-1,1,1,-1,0,1),su=class extends Qe{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}},L_=new su,sc=class{constructor(e){this._mesh=new it(L_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var rc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Tr=class i extends ic{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,o,{type:$t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,o,{type:$t,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Bt(r,o,{type:$t,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=ep;this.highPassUniforms=Mo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Te(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mo.clone(rc.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:rc.vertexShader,fragmentShader:rc.fragmentShader,premultipliedAlpha:!0,blending:Ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new gr,this._fsQuad=new sc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Tr.BlurDirectionX=new Te(1,0);Tr.BlurDirectionY=new Te(0,1);var vi=16,Io=34,D_=9.81,tp=(()=>{let i=41;return()=>(i=i*16807%2147483647)/2147483647})(),ru=Array.from({length:Io},(i,e)=>{let t=1.4+(e/Io)**1.4*25,n=.5+(tp()-.5)*4.4,[s,r]=[Math.round(Math.cos(n)*t),Math.round(Math.sin(n)*t)],o=2*Math.PI*Math.hypot(s,r||(s?0:1))/vi;return{m:s,n:s||r?r:1,speed:Math.sqrt(D_*o),high:.036/o**1.05,phase:tp()*6.283}}),N_="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",np=(i,e)=>new Bt(i,i,{type:$t,wrapS:Yi,wrapT:Yi,minFilter:Gn,magFilter:Yt,generateMipmaps:!0,depthBuffer:!1,anisotropy:8,...e});function ip(i,e){let t=np(256),n=np(e?512:640),s=new it(new Cn(2,2));s.frustumCulled=!1;let r=new xi(-1,1,1,-1,0,1),o=new gt({depthTest:!1,depthWrite:!1,uniforms:{time:{value:0},wave:{value:ru.map(({m:f,n:m,speed:v,phase:p})=>new St(f,m,v,p))},high:{value:ru.map(({high:f})=>f)}},vertexShader:N_,fragmentShader:`varying vec2 uv_; uniform float time; uniform vec4 wave[${Io}]; uniform float high[${Io}];
void main(){
  vec3 s = vec3(0.);
  for (int i = 0; i < ${Io}; i++) {
    float a = 6.2831853 * dot(wave[i].xy, uv_) - wave[i].z * time + wave[i].w;
    vec2 k = wave[i].xy * ${(6.2831853/vi).toFixed(6)};
    s += high[i] * vec3(sin(a), cos(a) * k);
  }
  gl_FragColor = vec4(s, 1.);
}`}),a=e?140:180,l=new co,c=new Cn(1.4,1.4,a,a);l.index=c.index,l.setAttribute("position",c.getAttribute("position")),l.instanceCount=3,l.setAttribute("bend",new Rn(new Float32Array([1/1.318,1/1.333,1/1.35]),1)),l.setAttribute("tint",new Rn(new Float32Array([1,0,0,0,1,0,0,0,1]),3));let h=new gt({depthTest:!1,depthWrite:!1,side:wt,blending:ji,blendSrc:Pi,blendDst:Pi,uniforms:{surface:{value:t.texture},sun:{value:new L(0,1,0)},deep:{value:2.6},chop:{value:1}},vertexShader:`attribute float bend; attribute vec3 tint; uniform sampler2D surface; uniform vec3 sun; uniform float deep, chop; varying vec2 was; varying vec3 tint_;
void main(){
  vec2 u = position.xy + .5;
  vec2 slope = textureLod(surface, u, 0.).gb * chop;
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-sun, n, bend), flat_ = refract(-sun, vec3(0., 1., 0.), 1. / 1.333);
  vec2 to = u + (r.xz / -r.y - flat_.xz / -flat_.y) * deep / ${vi.toFixed(1)};
  was = u; tint_ = tint;
  gl_Position = vec4(to * 2. - 1., 0., 1.);
}`,fragmentShader:`varying vec2 was; varying vec3 tint_;
void main(){
  vec2 a = dFdx(was), b = dFdy(was);
  float bright = abs(a.x * b.y - a.y * b.x) * ${(n.width*n.width).toFixed(1)};
  gl_FragColor = vec4(tint_ * min(bright, 6.), 1.);
}`}),u=new it(l,h);u.frustumCulled=!1;let d=(f,m)=>{i.setRenderTarget(m),i.clear(),i.render(f,r)};return{surface:t.texture,light:n.texture,rays:h.uniforms,update(f){o.uniforms.time.value=f,s.material=o,d(s,t),d(u,n)},at(f,m,v){let p=0;for(let{m:x,n:_,speed:M,high:y,phase:w}of ru)p+=y*Math.sin(6.2831853*(x*f+_*m)/vi-M*v+w);return p}}}var rp=document.querySelector("#sea"),kt=new Jl({canvas:rp,powerPreference:"high-performance",antialias:!1});kt.outputColorSpace=Os;kt.autoClear=!1;kt.setClearColor(0,0);var st=Math.min(screen.width,screen.height)<600,Tn=new Bs,dn=new bn(50,1,.12,900),qs=ip(kt,st),U_=(()=>{let e=new Uint8Array(262144),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let o=new Float32Array(65536);for(let c=8,h=1;c<=128;c*=2,h*=.52){let u=Float32Array.from({length:c*c},n);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let[m,v]=[f/256*c,d/256*c],[p,x]=[Math.floor(m),Math.floor(v)],[_,M]=[m-p,v-x].map(w=>w*w*(3-2*w)),y=(w,b)=>u[b%c*c+w%c];o[d*256+f]+=h*((y(p,x)*(1-_)+y(p+1,x)*_)*(1-M)+(y(p,x+1)*(1-_)+y(p+1,x+1)*_)*M)}}let[a,l]=o.reduce(([c,h],u)=>[Math.min(c,u),Math.max(h,u)],[9,-9]);o.forEach((c,h)=>e[h*4+r]=255*(c-a)/(l-a))}let s=new $i(e,256,256);return s.wrapS=s.wrapT=Yi,s.magFilter=Yt,s.minFilter=Gn,s.generateMipmaps=!0,s.needsUpdate=!0,s})(),Po=st?1024:1536,ac=new Bt(Po,Po,{depthTexture:new si(Po,Po,In)});ac.depthTexture.minFilter=ac.depthTexture.magFilter=It;var Ke={time:{value:0},waves:{value:0},noise:{value:U_},surface:{value:qs.surface},light:{value:qs.light},sea:{value:0},swell:{value:0},chop:{value:1},still:{value:0},sun:{value:new L(0,1,0)},sunUnder:{value:new L(0,1,0)},sunIs:{value:new L(1,.93,.8)},storm:{value:0},take:{value:new L(.11,.03,.021)},give:{value:new L(4e-4,.0052,.0082)},shafts:{value:1},stoneAt:{value:new L(0,-99,0)},stoneTo:{value:new L(0,0,1)},stoneIs:{value:new L(1.4,.3,.17)},ringAt:{value:new L},ring:{value:new Te(0,0)},eye:{value:dn.position},isShade:{value:0},shadeTo:{value:new Ne},shadeMap:{value:null},shadeOn:{value:0}},Pn=i=>i.toFixed(4),lu=[[.92,.39,41,.42,.3],[.99,-.12,27,.27,1.9],[.7,.71,18.5,.19,4.1],[.86,-.5,12.3,.12,2.6]].map(([i,e,t,n,s])=>({x:i,z:e,k:6.2832/t,speed:Math.sqrt(9.81*6.2832/t),high:n,phase:s})),lc=`
uniform float time, waves, still, sea, swell, chop, storm, shafts, isShade, shadeOn;
uniform sampler2D noise, surface, light, shadeMap;
uniform vec3 sun, sunUnder, sunIs, take, give, stoneAt, stoneTo, stoneIs, ringAt, eye;
uniform vec2 ring;
uniform mat4 shadeTo;
float n2(vec2 p){ return texture2D(noise, p).r; }
vec3 sides = vec3(.3333); // how much a surface looks along each axis
float n3(vec3 p){
  return texture2D(noise, p.xy).r * sides.z + texture2D(noise, p.yz + .37).g * sides.x + texture2D(noise, p.zx + .71).b * sides.y;
}
bool isStone = false;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// Height of the sea over its zero, and its slope.
vec3 waveAt(vec2 p, float lod){
  vec3 s = textureLod(surface, p / ${Pn(vi)}, lod).rgb;
  vec2 q = vec2(p.x * .8 - p.y * .6, p.x * .6 + p.y * .8) * .37;
  vec3 b = textureLod(surface, q / ${Pn(vi)} + .31, lod).rgb;
  s += vec3(b.x, vec2(b.y * .8 + b.z * .6, -b.y * .6 + b.z * .8)) * .55;
  s *= chop * mix(1., smoothstep(1., 18., length(p - eye.xz)), still);
  if (swell > .001) {
    ${lu.map(({x:i,z:e,k:t,speed:n,high:s,phase:r})=>`{ float a = ${Pn(t)} * dot(p, vec2(${Pn(i)}, ${Pn(e)})) - ${Pn(n)} * waves + ${Pn(r)}; float c = max(.5 + .5 * sin(a), 0.); s += swell * ${Pn(s)} * vec3(2.6 * pow(c, 1.7) - 1.1, 2.6 * .85 * pow(c, .7) * cos(a) * ${Pn(t)} * vec2(${Pn(i)}, ${Pn(e)})); }`).join(`
    `)}
  }
  return s;
}

vec3 cloudy(vec3 d, vec3 c, vec3 up){
  if (d.y < .015) return c;
  vec2 p = d.xz / (d.y + .16) * .085 + vec2(time * .0009, 0.) + vec2(.12, .4);
  float a = n2(p) * .62 + n2(p * 2.9 + .3) * .26 + n2(p * 8.1 - .2) * .12;
  vec2 to = sun.xz * .012;
  float b = n2(p + to) * .62 + n2((p + to) * 2.9 + .3) * .26 + n2((p + to) * 8.1 - .2) * .12;
  float is = smoothstep(mix(.53, .30, storm), mix(.72, .62, storm), a);
  float lit = clamp(.62 + (a - b) * 7., 0., 1.25);
  vec3 cloud = mix(up * .85 + .16, vec3(1.05, 1.0, .94) * (.45 + .75 * lit), .8);
  cloud = mix(cloud, mix(vec3(.03,.045,.055), vec3(.16,.19,.20), lit * (1.3 - a)), storm);
  return mix(c, cloud, is * smoothstep(.015, .13, d.y));
}
vec3 skyAt(vec3 d){
  float y = max(d.y, 0.), a = max(dot(d, sun), 0.);
  vec3 up = vec3(.07, .27, .66), low = vec3(.52, .78, .92);
  vec3 c = mix(low, up, pow(smoothstep(-.04, .85, y), .55));
  c += vec3(1., .82, .55) * (pow(a, 6.) * .16 + pow(a, 60.) * .35);
  c = mix(c, mix(vec3(.10, .135, .15), vec3(.025, .035, .045), smoothstep(0., .5, y)), storm);
  c += storm * vec3(.62, .60, .50) * exp(-(y - .035) * (y - .035) * 256.) * (.25 + .75 * pow(max(dot(normalize(d.xz), vec2(.35, -.94)), 0.), 3.));
  c = cloudy(d, c, up);
  return c + vec3(1., .9, .72) * smoothstep(.99955, .99985, a) * 60. * (1. - storm);
}

// Whether the stone stands between a point and the sun: a thick round wall with a hole in it.
float pastStone(vec3 p, vec3 to){
  float along = dot(to, stoneTo);
  float lean = max(abs(along), .02);
  vec3 v = stoneAt - p;
  float t = dot(v, stoneTo) / (along < 0. ? -lean : lean);
  if (t < -stoneIs.z / lean) return 1.;
  vec3 q = p + to * max(t, 0.) - stoneAt;
  float r = length(q - stoneTo * dot(q, stoneTo));
  float blur = .012 + max(t, 0.) * .022;
  float hole = max(stoneIs.y - stoneIs.z * .55 * sqrt(max(1. - along * along, 0.)) / lean, .03);
  return 1. - (1. - smoothstep(stoneIs.x - blur, stoneIs.x + blur, r)) * smoothstep(hole - blur, hole + blur, r);
}
float pastThings(vec3 p, float bias){
  if (shadeOn < .5) return 1.;
  vec4 q = shadeTo * vec4(p, 1.); q.xyz = q.xyz * .5 + .5;
  if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. || q.z > 1.) return 1.;
  float s = 0., turn = hash(gl_FragCoord.xy) * 6.28;
  for (int i = 0; i < 5; i++) {
    float a = turn + float(i) * 2.4;
    s += step(q.z - bias, texture2D(shadeMap, q.xy + vec2(cos(a), sin(a)) * sqrt((float(i) + .5) / 5.) * ${Pn(2.2/Po)}).r);
  }
  return s / 5.;
}
// Sunlight that has come through the waves to a point under water.
vec3 netAt(vec3 p, float lod){
  float d = max(sea - p.y, 0.);
  vec2 q = (p.xz + sunUnder.xz / sunUnder.y * d) / ${Pn(vi)};
  vec3 c = textureLod(light, q, lod + d * .05).rgb;
  return mix(vec3(1.), c, smoothstep(0., .9, d));
}
vec3 left(float metres){ return exp(-take * metres); }
vec3 sunAt(vec3 p){
  if (p.y > sea) return sunIs * 1.25 * (1. - storm * .93) * pastThings(p, .0011);
  float d = sea - p.y;
  return sunIs * 1.6 * (1. - storm * .9) * left(d / sunUnder.y * .7) * mix(vec3(.75), netAt(p, 0.), .92 * (1. - storm)) * (isStone ? 1. : pastStone(p, sunUnder)) * pastThings(p, .0013);
}
vec3 around(vec3 p, vec3 n){
  float up = n.y * .5 + .5;
  if (p.y > sea) return mix(vec3(.17, .15, .10), vec3(.17, .26, .38), up) * mix(1., .20, storm);
  float d = sea - p.y;
  return mix(vec3(.20, .30, .28), vec3(.18, .40, .47), up) * left(d * 1.1) * mix(1., .3, storm);
}
/** The light on something at p that looks to n. soft: lets light through, like a leaf or a coral. shine: 0 to 1. */
vec3 lit(vec3 p, vec3 n, vec3 c, float soft, float shine, float self){
  vec3 to = p.y > sea ? sun : sunUnder;
  float face = dot(n, to);
  vec3 s = sunAt(p + n * .02);
  vec3 out_ = c * (around(p, n) + s * (max(face, 0.) + soft * (.25 + .45 * max(-face, 0.))) * self);
  vec3 v = normalize(eye - p), h = normalize(v + to);
  out_ += s * shine * pow(max(dot(n, h), 0.), 40.) * .9 * self + around(p, n) * shine * pow(1. - max(dot(n, v), 0.), 4.) * .7;
  float r = length(p - ringAt);
  out_ += c * vec3(1., .85, .5) * ring.y * exp(-(r - ring.x) * (r - ring.x) * 2.56) * 2.2;
  return out_;
}`;function ut({uniforms:i={},head:e="",vertex:t="",late:n="",fragment:s="",side:r=Ii,defines:o={}}){return new gt({uniforms:{...Ke,...i},vertexColors:!0,side:r,defines:o,vertexShader:`${lc.replace(/hash\(gl_FragCoord.xy\)/g,"0.")}
varying vec3 at, nor, tone, loc, own; ${e.replaceAll("varying_","varying")}
void main(){
  vec3 p = position, n = normal, tint = color;
  #ifdef USE_INSTANCING
  mat4 m = modelMatrix * instanceMatrix;
  #else
  mat4 m = modelMatrix;
  #endif
  loc = p; own = n;
  ${t}
  vec3 to = (m * vec4(p, 1.)).xyz, wn = normalize(mat3(m) * n);
  ${n}
  at = to; nor = wn; tone = tint;
  gl_Position = isShade > .5 ? shadeTo * vec4(to, 1.) : projectionMatrix * viewMatrix * vec4(to, 1.);
}`,fragmentShader:`${lc}
varying vec3 at, nor, tone, loc, own; ${e.replace(/^\s*attribute .*$/gm,"").replaceAll("varying_","varying")}
void main(){
  vec3 c = tone, n = normalize(nor) * (gl_FrontFacing ? 1. : -1.), glow = vec3(0.);
  float soft = 0., shine = 0., self = 1.; sides = pow(abs(own) + .02, vec3(5.)); sides /= sides.x + sides.y + sides.z;
  ${s}
  if (isShade > .5) { gl_FragColor = vec4(1.); return; }
  gl_FragColor = vec4(lit(at, normalize(n), c, soft, shine, self) + glow, 1.);
}`})}var au=new it(new Cn(2,2));au.frustumCulled=!1;var F_=new xi(-1,1,1,-1,0,1),O_="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",cu=i=>new Bt(4,4,{type:$t,...i}),Rr=cu({samples:4,depthTexture:new si(4,4,In)}),Do=cu({depthBuffer:!1}),hu=(i,e)=>new gt({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:O_,fragmentShader:e}),uu=cu({depthBuffer:!1}),du={...Ke,beams:{value:uu.texture},cell:{value:new Te},picture:{value:Rr.texture},depth:{value:Rr.depthTexture},back:{value:new Ne},toEye:{value:new Ne},near:{value:.12},foamOn:{value:1}},op=`varying vec2 uv_;
uniform sampler2D picture, depth, beams; uniform mat4 back, toEye; uniform float near, foamOn; uniform vec2 cell;
${lc}
#define STEPS ${st?16:26}
vec3 placeOf(vec2 uv, float z){ vec4 a = back * vec4(vec3(uv, z) * 2. - 1., 1.); return a.xyz / a.w; }
float phase(float a){ return .22 + 1.5 * pow(max(a, 0.), 5.) + 3.2 * pow(max(a, 0.), 28.); }

// The light that water sends to the eye between two points, with the shafts in it.
vec3 along(vec3 from, vec3 ray, float far, float j){
  vec3 sum = vec3(0.);
  far = min(far, 60.);
  float p_ = phase(dot(ray, sunUnder)) * shafts, before = 0.;
  for (int i = 0; i < STEPS; i++) {
    float k = (float(i) + j) / float(STEPS), t = far * k * (.35 + .65 * k);
    float next = (float(i) + 1.) / float(STEPS); next = far * next * (.35 + .65 * next);
    float dt = next - before; before = next;
    vec3 p = from + ray * t;
    float d = max(sea - p.y, 0.);
    float net = textureLod(light, (p.xz + sunUnder.xz / sunUnder.y * d) / ${Pn(vi)}, 2.6).g;
    net = net * net * .8 + .12;
    vec3 s = sunIs * net * p_ * pastStone(p, sunUnder) * left(d / sunUnder.y * .8) * (1. - storm * .85);
    sum += left(t) * (give * left(d * 1.25) * mix(1., .35, storm) + s * vec3(.0050, .0072, .0066)) * dt;
  }
  return sum;
}
vec3 shaft(float path){
  vec4 sum = vec4(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec4 b = texture2D(beams, uv_ + vec2(x, y) * cell * 1.2);
    float w = 1. / (.02 + abs(b.a - path) / path);
    sum += vec4(b.rgb, 1.) * w;
  }
  return sum.rgb / sum.a;
}
vec3 deepBelow(vec3 dir){ return give / take * (.30 + .3 * max(dir.y + .4, 0.)) * mix(1., .3, storm); }

// Where a ray meets the moving surface. Gives back a distance, or -1.
float meets(vec3 from, vec3 ray, float far){
  float high = .16 * chop + swell * 1.5 + .02; if (swell > .05) far = min(far, 420.);
  float a = (sea + high - from.y) / ray.y, b = (sea - high - from.y) / ray.y;
  float t0 = max(min(a, b), 0.), t1 = min(max(a, b), far);
  if (abs(ray.y) < 1e-4) { t0 = 0.; t1 = far; }
  if (t1 <= t0) return -1.;
  if (swell < .05 && abs(ray.y) > .22) {
    if ((from.y - sea - waveAt(from.xz, 0.).x) * ray.y >= 0.) return -1.;
    float t = clamp((sea - from.y) / ray.y, t0, t1);
    for (int i = 0; i < 3; i++) t = clamp(t + (sea + waveAt((from + ray * t).xz, 0.).x - from.y - ray.y * t) / ray.y * .85, 0., t1);
    return t < t1 - 1e-3 || far > 700. ? t : -1.;
  }
  float lod = 0.;
  vec3 p = from + ray * t0; float h0 = p.y - sea - waveAt(p.xz, lod).x, t = t0;
  int n = swell > .05 ? 34 : 10;
  for (int i = 1; i <= n; i++) {
    float k = float(i) / float(n), t2 = mix(t0, t1, swell > .05 ? k * k * .6 + k * .4 : k);
    p = from + ray * t2; float h = p.y - sea - waveAt(p.xz, lod).x;
    if (h * h0 <= 0. && i > 0) {
      float ta = t, tb = t2, ha = h0;
      for (int m = 0; m < 4; m++) { float tm = mix(ta, tb, .5); p = from + ray * tm; float hm = p.y - sea - waveAt(p.xz, lod).x; if (hm * ha <= 0.) tb = tm; else { ta = tm; ha = hm; } }
      return mix(ta, tb, .5);
    }
    h0 = h; t = t2;
  }
  return -1.;
}
vec3 solid(vec2 uv, out vec3 where){
  float z = texture2D(depth, uv).r; where = placeOf(uv, z);
  if (z >= 1.) return vec3(-1.);
  return texture2D(picture, uv).rgb;
}
vec2 onScreen(vec3 p){ vec4 q = toEye * vec4(p, 1.); return q.w > 0. ? q.xy / q.w * .5 + .5 : vec2(-1.); }
`,No=hu(du,`${op}
void main(){
  float z = texture2D(depth, uv_).r;
  vec3 there = placeOf(uv_, z), first = placeOf(uv_, 0.);
  vec3 ray = normalize(first - eye), thing = texture2D(picture, uv_).rgb;
  bool isOpen = z >= 1.;
  float far = isOpen ? 800. : length(there - eye);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + fract(time * 13.) * .618);
  // The window of the camera is itself a little sheet that the sea washes over.
  float over = first.y - sea - waveAt(first.xz, 1.).x - still * (.0046 * sin(waves * .9 + uv_.x * 2.6) + .0016 * sin(waves * 2.3 - uv_.x * 9.));
  bool isUnder = over < 0.;
  vec3 c;
  float start = length(first - eye), hit = meets(first, ray, far - start); if (hit >= 0.) hit += start;
  if (isUnder) {
    bool isOut = hit > 0. && ray.y > 0.;
    float path = isOut ? hit : min(far, 90.);
    if (!isOut) c = thing;
    else {
      vec3 p = eye + ray * hit;
      vec3 w = waveAt(p.xz, min(log2(1. + hit * .06), 4.)); vec3 n = -normalize(vec3(-w.y, 1., -w.z));
      float face = max(-dot(ray, n), 0.);
      vec3 out_ = refract(ray, n, 1.333);
      float bounce = 1.;
      if (dot(out_, out_) > .5) { bounce = .02 + .98 * pow(1. - max(dot(out_, -n), 0.), 5.); }
      vec3 down = reflect(ray, n); down.y = -abs(down.y);
      float floor_ = min((p.y - sea + 6.) / max(-down.y, .06), 40.);
      vec3 mirror = deepBelow(down) + vec3(.35, .42, .36) * sunIs * left(floor_ + 6.) * .8;
      c = mirror;
      if (bounce < 1.) {
        vec3 up = skyAt(normalize(out_));
        vec2 uv = onScreen(p + normalize(out_) * 14.); vec3 w2;
        if (swell < .05 && uv.x > .0 && uv.x < 1. && uv.y > 0. && uv.y < 1.) { vec3 s = solid(uv, w2); if (s.x >= 0. && w2.y > sea + .1) up = s; }
        c = mix(min(up, vec3(24.)), mirror, bounce);
      }
    }
    if (isOut && isOpen) c += thing;
    c = c * left(path) + shaft(path);
  } else {
    if (hit < 0. || ray.y > 0. && !isOpen && hit < 0.) {
      c = isOpen ? skyAt(ray) + thing : thing;
      if (!isOpen) c = mix(c, mix(vec3(.55, .76, .88), vec3(.11, .14, .155), storm), 1. - exp(-pow(far / mix(420., 110., storm), 1.6)));
      else if (ray.y < 0.) c = skyAt(vec3(ray.x, .0, ray.z));
    } else {
      vec3 p = eye + ray * hit;
      float lod = min(log2(1. + hit * .05), 6.);
      vec3 w = waveAt(p.xz, lod);
      vec3 n = normalize(vec3(-w.y, 1., -w.z));
      vec3 fine = textureLod(surface, p.xz / 3.1 + time * .02, lod).rgb; n = normalize(n + vec3(-fine.y, 0., -fine.z) * .35 * chop);
      float face = max(-dot(ray, n), 0.02);
      float bounce = .02 + .98 * pow(1. - face, 5.);
      // What stands on the shore stands in the water too.
      vec3 up = reflect(ray, n); up.y = abs(up.y);
      vec3 mirror = skyAt(up); mirror = min(mirror, vec3(9.));
      float step_ = .5 + hit * .05;
      for (int i = 0; i < ${st?7:12}; i++) {
        vec3 q = p + up * step_ * (1. + float(i) * .35) * (float(i) + j);
        vec2 uv = onScreen(q); if (uv.x < 0. || uv.x > 1. || uv.y > 1. || uv.y < 0.) break;
        vec3 w2; vec3 s = solid(uv, w2);
        if (s.x >= 0. && length(w2 - eye) < length(q - eye) && length(w2 - q) < 9. && w2.y > sea + .05) { mirror = swell > .05 ? mix(mirror, s, .45) : s; break; }
      }
      // And through it: the floor, moved by the waves.
      vec2 uv = uv_ + n.xz * vec2(.05, .08) * clamp(4. / hit, 0., 1.);
      vec3 w2; vec3 s = solid(uv, w2);
      if (s.x < 0. || w2.y > p.y || length(w2 - eye) < hit) { s = solid(uv_, w2); if (s.x < 0.) { w2 = p + refract(ray, n, .75) * 60.; s = vec3(0.); } }
      float path = min(length(w2 - p), 60.);
      vec3 gives = mix(give / take * .85, vec3(.010, .034, .040), storm) * (1. - left(path));
      vec3 through = s * left(path) + gives;
      c = mix(through, mirror, bounce);
      // Foam where the wave breaks, and where the sea runs out on the sand.
      float shallow = p.y - w2.y;
      float lace = n2(p.xz * .21 + time * .01) * .6 + n2(p.xz * .63 - time * .017) * .4;
      float edge = foamOn * smoothstep(.55, .02, shallow + .22 * sin(time * .9 + p.x * .35 + lace * 5.)) * step(0., shallow);
      float crest = smoothstep(.95, 1.5, w.x / max(swell, .5)) * storm * .75 + smoothstep(.62, 1.3, length(w.yz)) * storm * .8;
      float foam = clamp(max(edge * 1.1, crest) * smoothstep(.36, .62, lace + edge * .12 + crest * .1), 0., 1.);
      c = mix(c, (sunIs * 1.05 * max(dot(n, sun) + .25, 0.) * (1. - storm * .8) + vec3(.30, .38, .42) * mix(1., .6, storm)), foam * .9);
      vec3 h = normalize(sun - ray);
      c += sunIs * pow(max(dot(n, h), 0.), 700.) * 26. * (1. - storm) * step(0., dot(n, sun));
      c = mix(c, mix(vec3(.55, .76, .88), vec3(.11, .14, .155), storm), 1. - exp(-pow(hit / mix(420., 110., storm), 1.6)));
    }
  }
  // The line where the glass goes under.
  float brim = over / max(fwidth(over), 1e-5);
  if (abs(sea - eye.y) < 1.) {
    float band = exp(-(brim + 2.5) * (brim + 2.5) / 12.25);
    c = mix(c, mix(give / take * .25, vec3(.75, .92, .95), smoothstep(-4., 1., brim)), band * .7);
  }
  gl_FragColor = vec4(max(c, 0.), 1.);
}`),B_=hu(du,`${op}
void main(){
  float z = texture2D(depth, uv_).r;
  vec3 there = placeOf(uv_, z), first = placeOf(uv_, 0.), ray = normalize(first - eye);
  float far = z >= 1. ? 800. : length(there - eye);
  if (first.y - sea - waveAt(first.xz, 1.).x > .03) { gl_FragColor = vec4(0.); return; }
  float start = length(first - eye), hit = ray.y > -.02 ? meets(first, ray, far - start) : -1.; if (hit >= 0.) hit += start;
  float path = hit > 0. && ray.y > 0. ? hit : min(far, 90.);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + fract(time * 13.) * .618);
  gl_FragColor = vec4(along(eye, ray, path, j), path);
}`),Bi=new Tr(new Te(256,256),.34,.7,1),fu={picture:{value:Do.texture},time:Ke.time,dark:{value:0},white:{value:0},light:{value:1},shape:{value:1},warm:{value:0}},z_=hu(fu,`varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, white, shape, light, warm;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.3), 1.), d * vec2(min(shape, 1.3), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .003).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .003).b);
  c *= light * (1. - smoothstep(.12, .9, r) * .5);
  c = mix(c, c * vec3(1.1, 1., .86), warm);
  c = film(c * .62); c = mix(c, c * c * (3. - 2. * c), .0);
  c = pow(c, vec3(1. / 2.2));
  float grey = dot(c, vec3(.3, .59, .11));
  c = mix(vec3(grey), c, 1.12); c = mix(c, c * c * (3. - 2. * c), .35);
  c = mix(c, vec3(.94, .97, .96), white) * (1. - dark);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02, 1.);
}`);function k_(i,e){let[t,n]=[i,e].map(r=>r*Math.PI/180);Ke.sun.value.set(Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n));let s=Math.acos(Math.cos(t)/1.333);Ke.sunUnder.value.set(Math.cos(s)*Math.sin(n),Math.sin(s),Math.cos(s)*Math.cos(n)),qs.rays.sun.value.copy(Ke.sun.value)}var ai=new xi(-30,30,30,-30,1,160);function H_(i,e,t,n){ai.left=ai.bottom=-n,ai.right=ai.top=n,ai.far=n*5,ai.position.set(i,e,t).addScaledVector(Ke.sun.value,n*2.4),ai.lookAt(i,e,t),ai.updateMatrixWorld(),ai.updateProjectionMatrix(),Ke.shadeTo.value.multiplyMatrices(ai.projectionMatrix,ai.matrixWorldInverse)}function pu({W:i,H:e,ratio:t}){kt.setPixelRatio(t),kt.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Rr.setSize(n,s),Do.setSize(n,s),Bi.setSize(n>>2,s>>2),uu.setSize(n>>1,s>>1),du.cell.value.set(2/n,2/s),dn.aspect=i/e,fu.shape.value=i/e}var oc=(i,e)=>{au.material=i,kt.setRenderTarget(e),kt.render(au,F_)},Ar=new L;function mu(i,e){let t=Ke.time.value*(yt?.6:1),n=(qs.at(i,e,t)+.55*qs.at((i*.8-e*.6)*.37+.31*vi,(i*.6+e*.8)*.37+.31*vi,t))*Ke.chop.value;if(Ke.swell.value>.001)for(let s of lu)n+=Ke.swell.value*s.high*(2.6*(.5+.5*Math.sin(s.k*(i*s.x+e*s.z)-s.speed*t+s.phase))**1.7-1.1);return Ke.sea.value+n}function gu(i,e,t){Ar.set(i,e,t);let n=Ar.distanceTo(dn.position);return Ar.project(dn),{x:(Ar.x*.5+.5)*innerWidth,y:(.5-Ar.y*.5)*innerHeight,metre:innerHeight/(2*Math.tan(dn.fov*Math.PI/360)*n),isBehind:Ar.z>1}}var Lo,cc=[],xu=i=>Lo=i,ou=0,sp=new Ne;function vu(i){if(Ke.waves.value=Ke.time.value*(yt?.6:1),ou++,(ou%2||i>.03)&&qs.update(Ke.waves.value),dn.updateProjectionMatrix(),dn.updateMatrixWorld(),Ke.shadeOn.value>.5&&(ou%3===0||!sp.equals(Ke.shadeTo.value))){sp.copy(Ke.shadeTo.value),Ke.shadeMap.value=null,Ke.isShade.value=1,kt.setRenderTarget(ac),kt.clear();let t=cc.filter(n=>n.visible);for(let n of t)n.visible=!1;kt.render(Tn,ai);for(let n of t)n.visible=!0;Ke.isShade.value=0,Ke.shadeMap.value=ac.depthTexture}let e=No.uniforms;e.toEye.value.multiplyMatrices(dn.projectionMatrix,dn.matrixWorldInverse),e.back.value.copy(e.toEye.value).invert(),Lo?(Lo.before(),oc(Lo.material,Do),kt.render(Lo.over,dn)):(kt.setRenderTarget(Rr),kt.clear(),kt.render(Tn,dn),oc(B_,uu),oc(No,Do)),Bi.render(kt,null,Do,i,!1),oc(z_,null)}var V_={raw:Rr.texture,depth:Rr.depthTexture};var _s=1.3,uc=.05,[G_,ap,W_,X_,q_]=[0,1,2,3,4],Cr=i=>.17*(1-Math.exp(-i*8))*(1-.72*i);function Uo(i,e,t,n,s){let[r,o,a]=[[],[],[]];for(let c=0;c<=i;c++)for(let h=0;h<=e;h++){if(r.push(...t(c/i,h/e)),o.push(...n(c/i,h/e)),c===i||h===e)continue;let u=c*(e+1)+h;a.push(...s?[u,u+1,u+e+2,u,u+e+2,u+e+1]:[u,u+e+2,u+1,u,u+e+1,u+e+2])}let l=new Qe;return l.setAttribute("position",new ke(new Float32Array(r),3)),l.setAttribute("color",new ke(new Float32Array(o),3)),l.setIndex(a),l.computeVertexNormals(),l}function Y_(i){let e=i?28:9,t=[],n=r=>(r-.5)*_s,s=r=>(o,a)=>[o,a,r/10];for(let r of[-1,1]){t.push({geometry:Uo(e,i?6:2,(h,u)=>[r*h,n(u),Cr(h)],(h,u)=>[r>0?h:1-h,u,W_/10],r<0)});let o=-.1;t.push({geometry:Uo(1,1,(h,u)=>[r,n(u),o+h*(Cr(1)-o)],s(ap),r>0)});for(let h of[0,1])t.push({geometry:Uo(e,1,(u,d)=>[r*u,n(h),o+d*(Cr(u)-o)],(u,d)=>[d,u,ap/10],r>0==h>0)});let a=new nn(1.03,_s+.09,.035,i?2:1,1,1);a.translate(r*.555,0,-.12);let[l,c]=[a.getAttribute("position"),[]];for(let h=0;h<l.count;h++)c.push(Math.abs(l.getX(h))/1.07,l.getY(h)/(_s+.09)+.5,G_/10);a.setAttribute("color",new ke(new Float32Array(c),3)),t.push({geometry:a})}return t.push({geometry:Uo(i?12:4,1,(r,o)=>[(r*2-1)*.06,(o-.5)*(_s+.09),-.128],s(q_),!0)}),t.push({geometry:Uo(e,i?6:2,(r,o)=>[r,n(o),Cr(r)],s(X_))}),un(t)}function _u({cells:i,columns:e,w:t,h:n,paint:s}){let r=Math.ceil(i/e),o=Object.assign(document.createElement("canvas"),{width:t*e,height:n*r}),a=o.getContext("2d"),l=new no(o);return l.anisotropy=Math.min(8,kt.capabilities.getMaxAnisotropy()),l.minFilter=Gn,{texture:l,grid:new Te(e,r),draw(){for(let c=0;c<i;c++)a.save(),a.translate(c%e*t,Math.floor(c/e)*n),a.beginPath(),a.rect(0,0,t,n),a.clip(),s(a,c,t,n),a.restore();l.needsUpdate=!0}}}function yu(i,e,t,n,s="#f4ead2"){i.fillStyle=s,i.fillRect(0,0,e,t);let r=7,o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<260;l++)i.fillStyle=`rgb(120 90 40 / ${.02+.035*o()})`,i.fillRect(o()*e,o()*t,1+o()*e*.03,1+o()*1.5);let a=i.createLinearGradient(n?e:0,0,n?e*.72:e*.28,0);a.addColorStop(0,"rgb(96 62 26 / .42)"),a.addColorStop(.35,"rgb(96 62 26 / .12)"),a.addColorStop(1,"rgb(96 62 26 / 0)"),i.fillStyle=a,i.fillRect(0,0,e,t)}function dc(i,e,{fine:t=!1,leather:n="vec3(.34, .13, .06)",ornament:s="vec3(0.)",glowing:r=1}={}){let o=Y_(t),a=(m,v)=>{let p=new Rn(new Float32Array(Array.from({length:i},()=>v).flat()),4);return o.setAttribute(m,p),p},l={cells:a("cells",[0,1,1,0]),mood:a("mood",[0,0,1,0])},c={pages:{value:e.texture},grid:{value:e.grid},written:{value:2}},h=new Ji(o,ut({side:wt,uniforms:c,head:`
attribute vec4 cells, mood;
uniform sampler2D pages; uniform vec2 grid; uniform float written;
varying_ vec4 cells_, mood_;`,vertex:`// cells: left page, right page before, right page now, how far the leaf has turned. mood: glow, how grey, how far open, how far the news has been struck out
cells_ = cells; mood_ = mood; float kind = floor(color.b * 10. + .5), open = mood.z;
if (kind < 3.5) p.z = mix(p.z > -.005 ? ${uc.toFixed(3)} : p.z, p.z, open);
if (kind > 2.5 && kind < 3.5) {
  float a0 = cells.w * 3.14159, u = p.x, a = a0 - sin(a0) * .85 * (u - .15), a1 = a0 - sin(a0) * .4 * (u - .15), s = p.z * mix(1., abs(cos(a0)), .9) + .006;
  p.x = u * cos(a1); p.z = u * sin(a1) + s; n = normalize(vec3(-sin(a) + n.x * cos(a), 0., cos(a) + abs(n.x) * sin(a) * .2));
} else if (kind > 3.5) {
  float s = p.x / .06, r = .178, t = -s * 1.5708; vec3 shut = vec3(-r * .45 * cos(t), p.y, ${uc.toFixed(3)} + r * sin(t));
  p = mix(shut, p, smoothstep(.0, 1., open)); n = normalize(mix(vec3(-cos(t), 0., sin(t)), vec3(0., 0., -1.), open));
} else if (p.x < 0.) { // the left half turns around the spine
  float t = (1. - open) * 3.14159; float c0 = cos(t), s0 = sin(t); vec2 q = vec2(p.x, p.z - ${uc.toFixed(3)});
  p.x = q.x * c0 + q.y * s0; p.z = q.y * c0 - q.x * s0 + ${uc.toFixed(3)}; n = vec3(n.x * c0 + n.z * s0, n.y, -n.x * s0 + n.z * c0);
}`,fragment:`float kind = floor(tone.b * 10. + .5); vec2 uv = tone.rg; shine = 0.;
if (kind < .5 || kind > 3.5) { c = ${n} * (.75 + .5 * n2(uv * vec2(.9, 1.2)) ) * (.85 + .3 * n2(uv * 6.)); shine = .10; float rim = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
  ${t?`c = mix(c, vec3(.95, .62, .20), kind < .5 ? smoothstep(.006, .003, abs(rim - .05)) : 0.);
  if (kind < .5 && loc.x < 0.) { vec2 q = abs((uv - .5) * vec2(1., 1.3)); float star = pow(q.x, .5) + pow(q.y, .5); c = mix(c, ${s}, smoothstep(.46, .44, star)); }`:""} }
else if (kind < 1.5) { c = vec3(.80, .70, .50) * (.72 + .4 * fract(sin(floor(uv.x * ${t?"44":"9"}.) * 91.7) * 43.7)); }
else {
  float cell = loc.x < 0. ? cells_.x : uv.x < written ? cells_.z : cells_.y;
  if (kind > 2.5) { cell = written < 1.5 && uv.x < written ? cells_.z : cells_.y; if (!gl_FrontFacing) { cell = cells_.x; uv.x = 1. - uv.x; }  }
  c = pow(texture2D(pages, vec2((mod(cell, grid.x) + uv.x) / grid.x, 1. - (floor(cell / grid.x) + 1. - uv.y) / grid.y)).rgb, vec3(2.2)) * .74; soft = .3;
  c = mix(c, vec3(dot(c, vec3(.4, .4, .2))) * .45, mood_.y); glow = c * mood_.x * ${r.toFixed(2)};
  if (mood_.w > 0.) { vec2 q = vec2(loc.x, loc.y / ${(_s/2).toFixed(3)}); float d = min(abs(q.x - q.y), abs(q.x + q.y)); c = mix(c, vec3(.55, .02, .02), smoothstep(.075, .055, d) * step(abs(q.y), min(.86, mood_.w))); }
}`}),i);h.frustumCulled=!1;let u=new Ne,[d,f]=[new tn,new L];return{mesh:h,uniforms:c,set(m,v,p,x,{cells:_=[0,1,1,0],glow:M=0,grey:y=0,open:w=1,struck:b=0}){h.setMatrixAt(m,u.compose(v,d.setFromEuler(p),f.setScalar(Math.max(1e-4,x)))),l.cells.setXYZW(m,..._),l.mood.setXYZW(m,M,y,w,b),h.instanceMatrix.needsUpdate=l.cells.needsUpdate=l.mood.needsUpdate=!0}}}var hp="#1c2440",lp=(i,e=600)=>`${e} ${i}px Fraunces, Georgia, serif`;function _i(i,e,t,n,s,{wide:r=1/0,align:o="center",ink:a=hp,weight:l}={}){i.font=lp(s,l);let c=i.measureText(e).width;return c>r&&(i.font=lp(s*r/c,l)),i.textAlign=o,i.textBaseline="middle",i.fillStyle=a,i.fillText(e,t,n),Math.min(c,r)}function cp(i,e,t,n,s,r){i.beginPath();for(let o=0;o<=n;o+=s*.12){let a=o/s+r*7.3,l=Math.sin(a*1.1+r)>.86;i[o===0||l?"moveTo":"lineTo"](e+o,t-s*(.2*Math.sin(a*5.2)+.13*Math.sin(a*9.7+r)+(Math.sin(a*1.9+r)>.8?.3:0)))}i.lineWidth=s*.09,i.lineCap=i.lineJoin="round",i.strokeStyle="rgb(28 36 64 / .42)",i.stroke()}function fc(i,e,t,n,s,r="rgb(120 84 40 / .35)"){i.fillStyle=r,i.fillRect(e,t,n,s)}function Mu(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.roundRect(e-n/2,t-s/2,n,s,s*.22),i.fill()}function up(i,e,t,n){i.beginPath();for(let r=0;r<=40;r++){let o=r/40*6.2832,a=n*(1+.035*Math.sin(o*3+1)+.02*Math.sin(o*7));i[r?"lineTo":"moveTo"](e+Math.cos(o)*a,t+Math.sin(o)*a)}i.moveTo(e+n*.27,t),i.arc(e,t,n*.27,0,6.2832,!0);let s=i.createRadialGradient(e-n*.3,t-n*.4,0,e,t,n*1.1);s.addColorStop(0,"#d8c8a4"),s.addColorStop(1,"#9a8765"),i.fillStyle=s,i.fill("evenodd"),i.lineWidth=n*.07,i.strokeStyle="#4c3d28",i.stroke()}var dp={ida:"#7fd3cc",amara:"#ffb930",me:"#b3121d"},Ln={stone:0,ida:1,checked:2,amara:3,me:4,empty:5};function fp(i){let e=st?320:400;return _u({cells:6,columns:3,w:e,h:Math.round(e*1.3),paint(t,n,s,r){yu(t,s,r,n===0);let o=s*(n===0?.47:.53),a=(c,h,u,d)=>(Mu(t,o,h,s*.84,r*.27,dp[c]),_i(t,i(c),o,h+u*.03,u,{wide:s*.76,ink:d,weight:700})),l=(c,h)=>{let u=_i(t,i(c),o,h,s*.2,{wide:s*.6,ink:"rgb(28 36 64 / .55)"});fc(t,o-u/2-s*.04,h-s*.012,u+s*.08,s*.024,"#8a2a22")};n===Ln.stone?(up(t,o,r*.36,s*.33),_i(t,i("stone"),o,r*.79,s*.235,{wide:s*.84,weight:700})):n!==Ln.empty&&(_i(t,i("belongs"),o,r*.17,s*.2,{wide:s*.84,weight:700}),(n===Ln.ida||n===Ln.checked)&&a("ida",r*.5,s*.36),n===Ln.amara&&(l("ida",r*.36),a("amara",r*.63,s*.34)),n===Ln.me&&(l("amara",r*.36),a("me",r*.63,s*.36,"#fff4ea")),n===Ln.checked&&(t.beginPath(),t.moveTo(o-s*.16,r*.82),t.lineTo(o-s*.04,r*.9),t.lineTo(o+s*.2,r*.73),t.lineWidth=s*.075,t.lineCap=t.lineJoin="round",t.strokeStyle="#17803f",t.stroke()))}})}var Ht={accounts:0,before:1,after:2,oldLeft:3,old:4,forged:5},zi={after:.585,forged:.66};function pp(i){let e=st?680:1e3;return _u({cells:6,columns:3,w:e,h:Math.round(e*1.3),paint(t,n,s,r){yu(t,s,r,n===Ht.accounts||n===Ht.oldLeft,n>=Ht.oldLeft?"#ead9b4":void 0);let[o,a]=n===Ht.accounts||n===Ht.oldLeft?[.08,.86]:[.14,.92],l=(c,h)=>{fc(t,s*o,r*(c+.026),s*(a-o),s*.002),cp(t,s*o,r*c,s*(.2+.14*Math.abs(Math.sin(h*2.7))),s*.05,h),cp(t,s*(a-.2),r*c,s*.18,s*.045,h+20)};if(n===Ht.accounts){_i(t,i("accounts"),s*.47,r*.1,s*.095,{weight:500}),fc(t,s*o,r*.15,s*(a-o),s*.005);for(let c=0;c<11;c++)l(.21+c*.066,c)}else if(n<=Ht.after){for(let[h,u]of[[.1,12],[.17,13],[.24,14],[.75,15],[.82,16],[.89,17]])l(h,u);let c=(h,u,d,f,m)=>{m&&Mu(t,s*.53,r*h,s*.86,r*.125,"#ffd06a"),_i(t,u,s*.145,r*h,f,{align:"left",wide:s*.3,weight:700}),_i(t,d,s*.915,r*h,f,{align:"right",wide:s*.5,weight:700})};c(.42,i("you"),i("before"),s*.13,!0),fc(t,s*o,r*(zi.after+.05),s*(a-o),s*.003),n===Ht.after&&c(zi.after,i("spent"),i("after"),s*.105)}else if(n===Ht.oldLeft){_i(t,i("old"),s*.47,r*.12,s*.085,{weight:500,wide:s*.8}),up(t,s*.47,r*.42,s*.3);for(let c=0;c<4;c++)l(.72+c*.066,c+30)}else{_i(t,i("stone"),s*.53,r*.2,s*.15,{weight:700}),_i(t,i("belongs"),s*.53,r*.37,s*.13,{weight:600});let c=n===Ht.old?"ida":"me";Mu(t,s*.53,r*zi.forged,s*.8,r*.22,dp[c]),_i(t,i(c),s*.53,r*(zi.forged+.01),s*.25,{wide:s*.7,weight:700,ink:c==="me"?"#fff4ea":hp})}}})}var Z_=`float v = n3(loc * .35), w = n3(loc * 1.3 + v), fine = n3(loc * 5.);
c = mix(vec3(.80, .77, .71), vec3(.95, .93, .88), w); c = mix(c, vec3(.55, .54, .53), smoothstep(.035, .0, abs(v + w * .35 - .68)) * .5); c *= .93 + .1 * fine; shine = .35;`;function $_(){let i=st?.026:.019,e=(c,h,u,d,f,m)=>d.slice(1).reduce((v,p,x)=>Math.min(v,_n(c,h,u,...d[x],...p,Mt(f,m,x/(d.length-1)),Mt(f,m,(x+1)/(d.length-1)))),9),t=(c,h,u)=>{let d=Nt(an(c-.4,h+.1,u-.17,.17,.14,.085),_n(c,h,u,.42,-.12,.17,.72,-.24,.2,.09,.078),.08);return d=Nt(d,e(c,h,u,[[.31,-.01,.23],[.17,.05,.25],[.075,.012,.135]],.05,.034),.022),d=Nt(d,e(c,h,u,[[.31,.03,.17],[.16,.085,.17],[.085,.035,.075]],.05,.034),.014),d=Nt(d,e(c,h,u,[[.36,.05,.12],[.21,.1,.09],[.19,.03,.045]],.048,.036),.014),d=Nt(d,e(c,h,u,[[.42,.04,.09],[.29,.08,.05],[.28,.01,.04]],.044,.034),.014),Nt(d,e(c,h,u,[[.37,-.17,.19],[.21,-.12,.23],[.095,-.035,.155]],.056,.036),.03)},[n,s,r,o,a]=[[0,0,0],[.1,0,0],[.2,0,0],[.3,0,0],[.4,0,0]],l=(c,h,u,d,f,m=28)=>{let[v,p]=[new L(...c),new L(...h)],x=new Zt(d,u,v.distanceTo(p),m,6),_=new Ne().makeRotationFromQuaternion(new tn().setFromUnitVectors(new L(0,1,0),p.clone().sub(v).normalize())).setPosition(v.lerp(p,.5));return{geometry:x,matrix:_,color:f}};return un([{geometry:jt(t,[0,-.36,-.03],[.84,.2,.36],i,()=>n)},l([.66,-.216,.193],[.8,-.272,.205],.112,.118,s),l([.74,-.248,.2],[3.4,-1.05,.62],.135,.27,r),l([0,0,0],[.045,-.006,.075],.004,.018,a,14),l([.045,-.006,.075],[.34,-.05,.58],.021,.028,o,18),l([.145,-.021,.247],[.153,-.022,.26],.027,.027,a,18)])}function mp(i){let e=new qt,t=new qt,n=pp(i),s=dc(1,n,{fine:!0,leather:"vec3(.05, .13, .20)",ornament:"vec3(1.9, 1.25, .40)"}),r=new it(un([{geometry:new nn(2.62,1.78,.12),matrix:vt(0,0,-.21),color:[0,0,0]},{geometry:new nn(2.62,.07,.24),matrix:vt(0,-.89,-.13),color:[0,0,0]}]),ut({fragment:"float g = n2(vec2(loc.x * .22, loc.y * 2.1)), f = n2(vec2(loc.x * 1.1, loc.y * 11.)); c = mix(vec3(.15, .055, .025), vec3(.36, .16, .07), g * .7 + f * .4); shine = .5;"})),o=new it($_(),ut({fragment:`float t = tone.r * 10.;
if (t < .5) { c = vec3(.62, .36, .25) * (.9 + .16 * n3(loc * 3.)); soft = .2; shine = .25; }
else if (t < 1.5) { c = vec3(.92, .92, .90); soft = .1; }
else if (t < 2.5) { c = vec3(.030, .042, .085) * (.8 + .5 * n3(loc * 14.)); }
else if (t < 3.5) { c = vec3(.02, .02, .025); shine = 1.; }
else { c = vec3(.95, .62, .22); shine = 1.; }`}));t.add(s.mesh,r,o);let a=(()=>{let _=new Zt(.46,.55,9,st?80:140,1),M=_.getAttribute("position");for(let y=0;y<M.count;y++){let w=Math.atan2(M.getX(y),M.getZ(y)),b=1-.09*Math.abs(Math.sin(w*10));M.setX(y,M.getX(y)*b),M.setZ(y,M.getZ(y)*b)}return _.computeVertexNormals(),_})(),l=new xr([[0,.5],[.58,.5],[.66,.42],[.62,.32],[.6,.28],[.72,.2],[.74,.08],[.74,0],[.9,0],[.9,-.35]].map(([_,M])=>new Te(_,M)).reverse(),48),c=[];for(let[_,M]of[[-3.7,-3.2],[3.7,-3.2],[-7.6,-3.2],[7.6,-3.2]])c.push({geometry:a,matrix:vt(_,3.3,M)},{geometry:l,matrix:vt(_,-1.6,M)});c.push({geometry:new nn(24,.5,6.2),matrix:vt(0,-2.15,-1.2)},{geometry:new nn(24,.16,1.9),matrix:vt(0,-.78,.35)},{geometry:new nn(23.6,1.2,1.5),matrix:vt(0,-1.4,.3)});for(let _ of c)_.color=[1,1,1];let h=new it(un(c),ut({side:wt,fragment:Z_})),u=new it(un([{geometry:new xr([[0,.03],[.2,.032],[.3,.06],[.36,.12],[.39,.125],[.385,.1],[.31,.02],[.2,0],[0,0]].map(([_,M])=>new Te(_,M)).reverse(),56),color:[1,1,1]}]),ut({side:wt,fragment:"c = vec3(.80, .52, .20) * (.85 + .2 * n3(loc * 2.)); shine = 1.; c *= .8 + .2 * sin(length(loc.xz) * 160.);"}));u.position.set(-2.05,-.69,.75);let d=new it(jt((_,M,y)=>an(_,M,y,1.75,.8,1.2)+.12*Math.sin(_*2.3+1)*Math.sin(y*2.9)+.06*Math.sin(_*5.1)*Math.sin(M*6.3+y*4.7),[-2.1,-1.1,-1.5],[2.1,1.1,1.5],.11,()=>[1,1,1]),ut({fragment:"float w = n3(loc * 1.1), f = n3(loc * 4.); c = mix(vec3(.20, .19, .17), vec3(.52, .48, .42), w) * (.6 + .6 * f); n = normalize(n + (vec3(f, w, n3(loc * 4. + .4)) - .5) * .8);"}));d.position.set(0,-.98,-.2),e.add(t,h,u,d),Tn.add(e);let f={open:0,leaf:0,written:0,hand:0,tip:[.2,.5],left:Ht.accounts,before:Ht.before,after:Ht.after,glow:0,lift:0},m=new L,v=new L,p=new An,x=(_,M,y)=>t.localToWorld(m.set(_,M,y));return{group:e,state:f,pages:n,dish:u,lay({x:_,y:M,z:y,tilt:w,turn:b=0,isBank:g}){e.position.set(_,M,y),e.rotation.y=b,t.rotation.x=w,h.visible=u.visible=g,d.visible=!g,r.visible=g,e.updateMatrixWorld(!0)},at(_,M,y=.1){let w=x(_,(.5-M)*_s,y);return gu(w.x,w.y,w.z)},from:(_,M,y)=>x(_,M,y).clone(),update(_){if(!e.visible)return;let{open:M,leaf:y,written:w,hand:b,tip:g,left:S,before:P,after:R,glow:F,lift:k}=f;v.set(-.5*(1-M),0,0),s.set(0,v,p,1,{cells:[S,P,R,y],open:M,glow:F}),s.uniforms.written.value=w;let[N,G]=g,O=b>.98&&k<.05?1:0;o.visible=b>.01,o.position.set(N+(1-b)*2.9+.004*O*Math.sin(_*23),(.5-G)*_s-(1-b)*.9+.018*O*Math.sin(_*19),Cr(Math.max(0,N))+.012+.16*k+(1-b)*.5),o.rotation.z=.05*O*Math.sin(_*9.5)}}}var ln=23553,ss=8,Ys=950,ys=13,Dn=72,Nn=(()=>{let i=99;return()=>(i=i*16807%2147483647)/2147483647})(),pc=[new Ge(.1,.52,.5),new Ge(1,.45,.04)],qn={x:7.5,z:-4.5};function J_(){let i=new Float32Array(Dn*Dn*4),e=[];for(let t=0;t<Dn;t++)for(let n=0;n<Dn;n++){let[s,r]=[(n-Dn/2+.5)*ys,(t-Dn/2+.5)*ys],[o,a]=[s+(Nn()-.5)*ys*.62,r+(Nn()-.5)*ys*.62],l=Math.hypot(o,a),c=.55+Nn()**2.6*2.7;(Nn()<.34||l<11)&&(c=0),Math.floor(qn.x/ys+Dn/2)===n&&Math.floor(qn.z/ys+Dn/2)===t&&([o,a,c]=[qn.x,qn.z,2.1]),i.set([o,a,c,Nn()],(t*Dn+n)*4),c>0&&l<Dn/2*ys&&e.push({x:o,z:a,r:c})}return{cells:i,list:e}}function gp(){let{cells:i,list:e}=J_(),t=new $i(i,Dn,Dn,Xn,En);t.needsUpdate=!0;let n=e.reduce((M,{r:y})=>M+y**1.5,0),s=new Float32Array(ln*3),r=[];for(let M of e)for(let y=Math.round(M.r**1.5/n*ln*1.02)+1;y>0&&r.length<ln;y--)r.push(M);for(;r.length<ln;)r.push(e[Math.floor(Nn()*e.length)]);r.forEach(({x:M,z:y,r:w},b)=>{let[g,S]=[Nn()*6.283,Math.sqrt(Nn())*w*.74];s.set([M+Math.cos(g)*S,.1+Nn()*.1,y+Math.sin(g)*S],b*3)});let o=0;for(let M=0,y=1/0;M<ln;M++){let w=Math.hypot(s[M*3]-qn.x,s[M*3+2]-qn.z-.7);w<y&&([y,o]=[w,M])}let a=new Uint16Array(ln*ss);for(let M=0;M<ln;M++)for(let y=0;y<ss;y++)a[M*ss+y]=y<5?Math.min(ln-1,Math.max(0,M+Math.round((Nn()-.5)*60))):Math.floor(Nn()*ln);let l=Array.from({length:ln},()=>[]);for(let M=0;M<ln;M++)for(let y=0;y<ss;y++)l[a[M*ss+y]].push(M);function c(M,y){let w=new Float32Array(ln).fill(1/0),b=new Uint8Array(ln);if(y){for(let P=0;P<ln;P++)w[P]=P===o?-9:.25+Math.hypot(s[P*3]-qn.x,s[P*3+2]-qn.z)/80+Nn()*.5;return{when:w,steps:0,last:5}}w[M]=0;let g=[[M]],S=0;for(let P=0;P<g.length;P++)for(let R of g[P]??[])if(Math.floor(w[R]*50)===P){S=w[R];for(let F of[...a.subarray(R*ss,R*ss+ss),...l[R]]){let k=Math.hypot(s[R*3]-s[F*3],s[R*3+2]-s[F*3+2]),N=w[R]+.09+Nn()*.07+k*42e-5;N>=w[F]||(w[F]=N,b[F]=b[R]+1,(g[Math.floor(N*50)]??=[]).push(F))}}return{when:w,steps:b.reduce((P,R)=>Math.max(P,R),0),last:S}}let h=new Qe;h.setAttribute("position",new ke(s,3));let u=new ke(new Float32Array(ln),1);h.setAttribute("heard",u);let d={value:0},f={value:[pc[0].clone(),pc[0].clone()]},m={...Ke,now:d,tones:f,pixel:{value:800},shown:{value:1},before:{value:0}},v=new Ci(h,new gt({uniforms:m,transparent:!0,depthTest:!1,depthWrite:!1,blending:ji,blendSrc:Pi,blendDst:ms,vertexShader:`attribute float heard; uniform float now, pixel, shown, time, before; uniform vec3 eye, tones[2]; varying vec3 tint; varying float big, flash, fade;
void main(){
  vec3 p = position; float r2 = dot(p.xz, p.xz); p.y += sqrt(${(Ys*Ys).toFixed(1)} - r2) - ${Ys.toFixed(1)} + .32;
  float since = now - heard; float is = step(0., since); tint = mix(tones[0], tones[1], is); flash = is * exp(-since * 2.4);
  vec4 v = viewMatrix * vec4(p, 1.); float far = -v.z;
  vec3 c = vec3(0., -${Ys.toFixed(1)}, 0.); float over = dot(normalize(p - c), eye - c) - ${Ys.toFixed(1)};
  fade = shown * step(0., over) * exp(-far * .0016) * max(before, smoothstep(0., .25, since));
  gl_Position = projectionMatrix * v;
  float s = pixel * .23 / far; big = smoothstep(8., 15., s);
  gl_PointSize = max(s, pixel * .0085) * (1. + flash * .9); if (fade <= 0.) gl_Position = vec4(2.);
}`,fragmentShader:`varying vec3 tint; varying float big, flash, fade;
float oval(vec2 p, vec2 r){ return length(p / r) - 1.; }
void main(){
  vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); float r = length(p); if (r > 1.) discard;
  // Near by it is a small open book, far away a light
  float u = abs(p.x) / .92, sheet = 1. - step(1., u); float bow = .14 * sin(min(u, 1.) * 3.14159); float in_ = sheet * smoothstep(.62, .56, abs(p.y - bow + .04));
  vec3 c = vec3(.98, .92, .78) * (.62 + .5 * smoothstep(.0, .35, u)); c = mix(c, tint * 1.25, step(.0, p.x) * step(abs(p.y - bow + .16), .22) * step(.16, u) * step(u, .86));
  c = mix(c, vec3(.25, .22, .3), step(p.x, 0.) * step(.1, u) * step(u, .8) * step(.5, fract((p.y - bow) * 4.5)) * .55);
  vec4 near = vec4(c * (.72 + flash * .8), 1.) * in_; near += vec4(1., .75, .4, 0.) * exp(-r * r * 4.) * (1. - in_) * .3;
  float dot_ = exp(-r * r * 5.); vec4 far = vec4((mix(vec3(1., .72, .38), tint * 1.5 + .15, .55)) * dot_ * (2.4 + flash * 5.), dot_ * .55);
  gl_FragColor = mix(far, near, big) * fade;
}`}));v.frustumCulled=!1;let p=new Bs;p.add(v);let x=new gt({depthTest:!1,depthWrite:!1,uniforms:{...Ke,map:{value:t},back:{value:new Ne},stone:{value:1},cover:{value:1},hour:{value:1},now:d},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 uv_; uniform sampler2D noise, map, surface, light; uniform mat4 back; uniform vec3 eye, sun; uniform float time, stone, cover, now, hour;
float n2(vec2 p){ return texture2D(noise, p).r; }
const float R = ${Ys.toFixed(1)}; const vec3 C = vec3(0., -${Ys.toFixed(1)}, 0.);
float ball(vec3 o, vec3 d, float r){ vec3 v = o - C; float b = dot(v, d), q = b * b - dot(v, v) + r * r; return q < 0. ? -1. : -b - sqrt(q); }
vec3 airOf(vec3 d){
  float y = d.y, a = max(dot(d, sun), 0.);
  vec3 c = mix(vec3(.98, .72, .46), vec3(.30, .52, .78), smoothstep(-.12, .20, y)); c = mix(c, vec3(.05, .16, .42), smoothstep(.12, .75, y));
  vec3 late = mix(vec3(.98, .34, .20), vec3(.30, .16, .40), smoothstep(-.06, .10, y)); late = mix(late, vec3(.020, .045, .14), smoothstep(.06, .42, y));
  c = mix(late * mix(.35, 1., pow(max(dot(normalize(d.xz), normalize(sun.xz)), 0.), 1.5)), c, hour);
  return c * .9 + vec3(1., .62, .28) * (pow(a, 5.) * .35 + pow(a, 40.) * .8) + vec3(1., .85, .6) * smoothstep(.9994, .9998, a) * 30.;
}
void main(){
  vec4 e = back * vec4(uv_ * 2. - 1., 1., 1.); vec3 ray = normalize(e.xyz / e.w - eye);
  float t = ball(eye, ray, R); vec3 air = airOf(ray), c = air;
  float limb = 1.;
  if (t > 0.) {
    vec3 p = eye + ray * t, up = normalize(p - C); vec2 q = p.xz;
    float lod = log2(1. + t * .05);
    // the open sea
    float wide = n2(q * .004) * .6 + n2(q * .017 + .3) * .4;
    vec3 s = textureLod(surface, q * .23, lod).rgb + textureLod(surface, q.yx * .071, max(lod - 1.7, 0.)).rgb * 2.; float close_ = smoothstep(60., 6., t); s += (textureLod(surface, q * .9 + .3, lod).rgb * .8 + textureLod(surface, q.yx * 2.7 + time * .01, lod).rgb * .5) * close_; vec3 n = normalize(up + vec3(-s.y, 0., -s.z) * .34 / (1. + t * .008));
    vec3 water = mix(vec3(.004, .060, .150), vec3(.008, .125, .215), wide);
    float shoal = 0.; vec3 land = vec3(0.); float isLand = 0., foam = 0.;
    vec2 cell = floor(q / ${ys.toFixed(1)} + ${(Dn/2).toFixed(1)});
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec4 k = texelFetch(map, ivec2(clamp(cell + vec2(i, j), 0., ${(Dn-1).toFixed(1)})), 0);
      if (k.z <= 0.) continue;
      vec2 v = q - k.xy; float a = atan(v.y, v.x), l = length(v) / k.z;
      vec2 u = normalize(v) * .11 + k.w * 7.;
      float coast = l + (n2(u) - .5) * .75 + (n2(q * .19 + k.w) - .5) * .28 + (n2(q * .8) - .5) * .08;
      shoal = max(shoal, smoothstep(2.15, 1.0, coast) * (.75 + .5 * n2(q * .33 + k.w)));
      foam = max(foam, smoothstep(.09, .0, abs(coast - 1.86 + (n2(q * .5) - .5) * .25)) * smoothstep(.35, .7, n2(q * .9 + time * .004)));
      float in_ = smoothstep(1.02, .985, coast);
      if (in_ > 0.) {
        vec2 g = vec2(n2(q * .9 + .02) - n2(q * .9 - .02), n2(q * .9 + vec2(-.02, .02)) - n2(q * .9 + vec2(.02, -.02))) * 5.;
        float high = smoothstep(.9, .0, coast); vec3 m = normalize(up + vec3(g.x, 0., g.y) * high * 1.3 + vec3(v.x, 0., v.y) / k.z * .55 * high);
        vec3 col = mix(vec3(.93, .82, .60), mix(vec3(.10, .24, .055), vec3(.33, .43, .10), n2(q * 1.7)), smoothstep(.93, .80, coast + (n2(q * 2.3) - .5) * .2));
        land = col * (vec3(.22, .27, .36) + vec3(1.35, 1.02, .66) * max(dot(m, sun), 0.) * 1.35); isLand = max(isLand, in_);
      }
    }
    water = mix(water, vec3(.02, .52, .52), clamp(shoal, 0., 1.) * .85); water = mix(water, vec3(.50, .80, .68), smoothstep(.72, 1.12, shoal) * .55);
    // The stone, on the floor of all this
    { vec2 v = q + ray.xz / ray.y * 1.6 + s.yz * .16; float r = length(v) * (1. + .05 * (n2(normalize(v) * .1) - .5) + .02 * s.x); float soft = .22;
      float ring = smoothstep(4.7 + soft, 4.7 - soft, r) * smoothstep(1.05 - soft, 1.05 + soft, r);
      float net = pow(n2(q * .45 + time * .012) * n2(q * .37 - time * .01) * 2.4, 2.);
      vec3 pale = mix(vec3(.30, .72, .70), vec3(.86, .95, .80), .30 + .5 * n2(v * .16)) * (.72 + .7 * net) * (.62 + .42 * textureLod(light, v * .085, lod * .6).g) * (.8 + .4 * n2(v * .55));
      water = mix(water, vec3(.012, .30, .38), exp(-pow(max(r - 4.6, 0.) * .55, 2.)) * .8 * stone);
      pale *= mix(1.9, 1., hour); water = mix(water, pale, ring * .86 * stone); water = mix(water, vec3(.004, .10, .20), smoothstep(1.05, .7, r) * .7 * stone); }
    vec3 back_ = reflect(ray, n); back_.y = abs(back_.y); float bounce = .02 + .98 * pow(1. - max(dot(-ray, n), 0.), 5.);
    c = mix(water * 1.15, min(airOf(back_), vec3(6.)), min(bounce, .75)); c += vec3(1., .72, .42) * pow(max(dot(n, normalize(sun - ray)), 0.), 260.) * mix(3.2, 1.3, close_);
    c = mix(c, vec3(1., .96, .88) * 1.05, foam * .75); c = mix(c, land, isLand);
    c *= mix(vec3(.20, .24, .36), vec3(1.), hour);
    limb = max(dot(-ray, up), 0.); c = mix(c, mix(vec3(.30, .13, .19), vec3(.82, .72, .62), hour), (1. - exp(-t * .0021)) * .82); c += vec3(1., .66, .36) * pow(max(dot(ray, sun), 0.), 6.) * .20;
  } else {
    float edge = length(cross(ray, eye - C)) - R; c = mix(air, mix(vec3(1., .46, .30), vec3(1., .86, .70), hour), .55 * exp(-max(edge, 0.) * .10));
  }
  // Clouds in five thin sheets, one over the other, so that they have a height
  float clear = 1.; vec3 sum = vec3(0.);
  for (int i = 0; i < 6; i++) {
    float h = 5.4 - float(i) * .45; float tc = ball(eye, ray, R + h); if (tc < 0. || (t > 0. && tc > t)) continue;
    vec2 q = (eye + ray * tc).xz; float k = float(i) / 5.;
    vec2 w = q + vec2(time * .12, 0.); float a = n2(w * .0062) * .62 + n2(w * .021 + .3) * .27 + n2(w * .075) * .13;
    vec2 to = sun.xz * 1.3; float b = n2((w + to) * .0062) * .62 + n2((w + to) * .021 + .3) * .27 + n2((w + to) * .075) * .13;
    float open_ = smoothstep(5., 26., length(q)) * .20; // it is clear over the stone
    float is = smoothstep(.60 + (1. - k) * .10 + .20 - open_, .76 + (1. - k) * .10 + .20 - open_, a) * cover * smoothstep(1.5, 9., tc);
    vec3 light = mix(vec3(.50, .50, .62), vec3(1.25, 1.02, .80), clamp(.55 + (a - b) * 6. + (1. - k) * .3, 0., 1.)); light = mix(light, vec3(.95, .78, .64), 1. - exp(-tc * .002)); light *= mix(vec3(.42, .24, .36), vec3(1.), hour);
    sum += clear * is * .62 * light; clear *= 1. - is * .62;
  }
  c = c * clear + sum;
  gl_FragColor = vec4(max(c, 0.), 1.);
}`}),_=0;return{links:ss,houses:m,look:x.uniforms,at:M=>[s[M*3],s[M*3+1],s[M*3+2]],alone(){return u.array.fill(1e9),u.array[o]=-9,u.needsUpdate=!0,m.before.value=0,[s[o*3],s[o*3+1],s[o*3+2]]},tell(M=!1){let{when:y,steps:w,last:b}=c(Math.floor(Nn()*ln),M);return M||(m.before.value=1),u.array.set(y.map(g=>g+d.value)),u.needsUpdate=!0,M||(f.value[1].copy(pc[_=1-_]),f.value[0].copy(pc[1-_])),{steps:w,last:b,reached:y.reduce((g,S)=>g+(S<1/0),0)}},show(M){xu(M?{material:x,over:p,before:()=>x.uniforms.back.value.multiplyMatrices(dn.projectionMatrix,dn.matrixWorldInverse).invert()}:void 0)},isSmall:st}}function vp(i){let e=i.map(r=>({place:r,owner:void 0,hears:void 0,seen:0,tells:[]})),t=0,n=[];for(let r of e)r.near=new Set(e.filter(o=>o!==r).sort((o,a)=>xp(r,o)-xp(r,a)).slice(0,6));for(let r of e)for(let o of r.near)o.near.add(r);for(let r of e)r.near=[...r.near].filter(({place:o})=>!(o.isCast&&r.place.isCast)).concat(e[r.place.next]??[]).reverse();let s={books:e,pace:{look:.5,tell:.3},write(r){for(let o of e)Object.assign(o,{owner:r,hears:void 0,tells:[],seen:t})},give(r,o){t++;let a=e[r];return a.seen=t,a.owner=o,n.push({book:a,isRight:!0,isFirst:!0}),{from:r,to:o,news:t}},lie(r){t++;let o=e[r],a=o.owner;return o.seen=t,o.owner=-1,n.push({book:o,isRight:!0,isLie:!0,was:a}),{from:r,to:-1,news:t}},tell(r,o,a=0){let l=e[r];return l.seen>=o.news?!1:(l.seen=o.news,l.hears={note:o,wait:a,look:void 0},!0)},share:r=>e.filter(o=>o.owner===r).length/e.length,isBusy:()=>e.some(({hears:r,tells:o})=>r||o.length),step(r){let o=n;n=[];for(let a of e){let{hears:l}=a;if(l&&(l.wait-=r)<=0){if(l.look===void 0)l.look=s.pace.look*(a.place.isCast?1.5:1),o.push({book:a,isLooking:!0,isRight:a.owner===l.note.from});else if((l.look-=r)<=0){let c=a.owner===l.note.from;o.push({book:a,isRight:c,isDone:!0}),c&&(a.owner=l.note.to,a.tells=a.near.map(h=>e.indexOf(h)).filter(h=>e[h].seen<l.note.news).map((h,u)=>({i:h,note:l.note,wait:s.pace.tell*(u+.4)}))),a.hears=void 0}}for(let c of a.tells)(c.wait-=r)<=0&&s.tell(c.i,c.note)&&o.push({book:a,isTelling:c.i});a.tells=a.tells.filter(({wait:c})=>c>0)}return o}};return s}var xp=({place:i},{place:e})=>Math.hypot(i.x-e.x,i.z-e.z);var Fo=Ie.bed({frequency:240,loud:0,q:.4,breath:.11,wet:.1}),Oo=Ie.bed({frequency:900,loud:0,q:.5,breath:.16,wet:.2,pan:-.2}),Bo=Ie.bed({frequency:420,loud:0,q:1.6,type:"bandpass",breath:.23,wet:.35,pan:.2}),zo=Ie.bed({frequency:5200,loud:0,q:.4,type:"bandpass",wet:.1}),ko=[50,54,57,62,64,66,69,71,74,76,78,81,83,86,88,90],Ir=0,dt={under(i=.5){Fo.set({loud:.34*i,frequency:260},.6),Oo.set({loud:0},.4),Bo.set({loud:0},.5),zo.set({loud:0},.3)},shore(i=.5){Fo.set({loud:.1*i,frequency:420},.6),Oo.set({loud:.11*i,frequency:1100},.6),Bo.set({loud:.03*i,frequency:700},.6),zo.set({loud:0},.3)},sea(i){Fo.set({loud:.12+.5*i,frequency:200+160*i},.5),Oo.set({loud:.1+.22*i,frequency:1200+900*i},.5),Bo.set({loud:.03+.42*i,frequency:460+380*i},.5),zo.set({loud:.1*i},.5)},high(){Fo.set({loud:.1,frequency:160},1.5),Oo.set({loud:0},1),Bo.set({loud:.07,frequency:520},1.5),zo.set({loud:0},.3)},silence(i=.2){for(let e of[Fo,Oo,Bo,zo])e.set({loud:.03},i);Ie.hush(i)},stone(i=.5,e=38){Ie.note("gong",e,{loud:i,wet:.9}),Ie.note("bowl",e+24,{loud:i*.25,wet:1,late:.05})},snap(){Ie.air({from:7e3,to:300,seconds:.3,loud:.8,attack:.001,wet:.6}),Ie.note("pluck",26,{loud:1,wet:.6}),Ie.thump({note:31,loud:1,seconds:1.8})},splash(i=.6){Ie.air({from:500,to:2600,seconds:1.1,loud:i*.7,attack:.03,wet:.5,type:"lowpass"}),Ie.air({from:3800,to:900,seconds:1.7,loud:i*.3,late:.12,wet:.5})},bubble(){let i=260+Math.random()*500;Ie.air({from:i,to:i*2.4,seconds:.09,loud:.09,q:9,pan:Math.random()*1.2-.6,wet:.4})},land(){Ie.thump({note:26,loud:1,seconds:2.6}),Ie.note("gong",26,{loud:.6,wet:1}),Ie.air({from:260,to:90,seconds:2.4,loud:.5,type:"lowpass",wet:.6})},start:()=>Ir=0,book(i){let e=ko[Math.min(ko.length-1,Ir)];Ir=Ir>=ko.length-1?ko.length-5:Ir+1,Ie.note("pluck",e,{loud:.17,pan:i,wet:.45}),Ir%3===0&&Ie.note("wood",e,{loud:.14,pan:i,wet:.3})},look:i=>Ie.air({from:2600,to:3600,seconds:.12,loud:.035,pan:i,wet:.2}),no(i){Ie.note("wood",45,{loud:.24,pan:i,wet:.2}),Ie.note("wood",42,{loud:.2,pan:i,late:.16,wet:.2})},lie(){Ie.note("horn",37,{loud:.12,long:1.4,wet:.7}),Ie.note("deep",49,{loud:.09})},leaf(i=.2,e=0){Ie.air({from:1400,to:4200,seconds:.34,loud:i,pan:e,attack:.12,wet:.15}),Ie.air({from:900,to:500,seconds:.1,loud:i*.8,pan:e,late:.3,attack:.004,wet:.1})},pen(i){for(let e=0;e<i;e+=.13+Math.random()*.08)Ie.air({from:3600+Math.random()*1600,to:2800,seconds:.1,loud:.045,late:e,attack:.02,q:2,wet:.05})},shut(){Ie.air({from:500,to:160,seconds:.3,loud:.4,attack:.004,type:"lowpass",wet:.3}),Ie.note("wood",38,{loud:.4,wet:.3})},basket:i=>Ie.note("wood",62+Math.floor(Math.random()*5)*2,{loud:.05,pan:i,wet:.2}),agreed(i=.2){[38,50,57,62,66,69].forEach((e,t)=>Ie.note(t<1?"deep":"bowl",e,{loud:i*(t<1?1.6:.6),late:t*.045,wet:.9}))},round(i){let e=[[50,57,62,66],[43,55,59,62],[45,57,61,64],[47,54,59,62]][i%4];Ie.note("deep",e[0]-0,{loud:.3,wet:.8}),e.forEach((t,n)=>Ie.note("bowl",t+12,{loud:.085,late:n*.05,wet:1}));for(let t=0;t<16;t++)Ie.note("glass",ko[6+t%10]+(t%3===0?12:0),{loud:.022,late:.1+Math.sqrt(t/16)*.95+Math.random()*.05,pan:Math.random()*1.6-.8,wet:1})},theme(){yt||Ie.thump({note:26,loud:1,seconds:3});for(let i of[0,12])Ie.theme("gong",{beat:.86,loud:i?.2:.46,up:i-12,wet:1});Ie.theme("bowl",{beat:.86,loud:.09,up:12,wet:1}),[38,45,50,57].forEach((i,e)=>Ie.note("voice",i+12,{loud:.055,long:7.5,late:.2+e*.12,mouth:"oo",pan:e*.4-.6,wet:1}))}};var Ms=(i,e,t)=>zt((t-i)/(e-i));function Qt(i,e){let t=-e+1.6*on(i*.07,2,3)+i*i*.009,n=Math.max(0,Math.hypot(i*.8,(e-5)*.5)-9),s=-4+.13*on(i*.16,1,e*.16)+.08*on(i*.5,4,e*.5);s+=(Math.min(1.1,n*.08)*(.6+.4*on(i*.11,8,e*.11))-Math.max(0,e-14)*.05)*Ms(9,4,t),s+=Ms(5,14,t)*4.5+Ms(12,20,t)*.9;let r=Math.max(0,t-17);return s+=r*r/(r+6)*.8*(1-.35*Ms(24,60,r))+Ms(20,120,r)*(46+34*on(i*.014,6,e*.014)-Math.abs(i)*.05),s+=Ms(18,24,t)*.35*on(i*.3,5,e*.3),s}function K_(){let[i,e]=st?[150,190]:[230,300],t=new Cn(1,1,i,e),n=t.getAttribute("position"),s=()=>{for(let o=0;o<n.count;o++){let[a,l]=[o%(i+1)/e*(e/i)*2-1,Math.floor(o/(i+1))/e],c=a*24+a**3*Math.abs(a)*200,h=44-l*92-l**5*190;n.setXYZ(o,c,Qt(c,h),h)}t.computeVertexNormals(),n.needsUpdate=!0,t.getAttribute("normal").needsUpdate=!0};t.index.array.reverse(),s(),t.setAttribute("color",new ke(new Float32Array(n.count*3).fill(1),3));let r=new it(t,ut({fragment:`
float a = n2(at.xz * .013), b = n2(at.xz * .061 + .4), d = n2(at.xz * .45), e = n2(at.xz * 2.7), y = at.y;
vec3 sand = vec3(.80, .73, .60) * (.86 + .16 * b + .10 * d) * (.90 + .16 * e);
// Ripples that the swell has drawn
float rip = sin(dot(at.xz, vec2(.35, .94)) * 15. + b * 14. + d * 5.);
float under = smoothstep(.2, -1.2, y);
n = normalize(n + vec3(.35, 0., .94) * cos(dot(at.xz, vec2(.35, .94)) * 15. + b * 14. + d * 5.) * .22 * under * smoothstep(26., 4., length(at.xz - eye.xz)) + vec3(d - .5, 0., e - .5) * .25);
sand *= 1. - .10 * under * (.5 - .5 * rip);
float grass = smoothstep(.56, .68, b * .7 + a * .4 + d * .12) * smoothstep(-1.5, -3., y) * smoothstep(3., 8., length(at.xz));
sand = mix(sand, vec3(.10, .22, .12) * (.6 + e), grass * .75);
float wet = smoothstep(.75, .1, y) * smoothstep(-.3, .0, y); shine = wet * .5; sand *= 1. - wet * .46; sand *= mix(1., .82, smoothstep(-1.2, .0, y));
float green = smoothstep(1.1, 2.2, y + (d - .5) * 1.6 + (b - .5) * 2.);
vec3 land = mix(vec3(.24, .33, .09), vec3(.42, .44, .14), smoothstep(.3, .8, b * .6 + e * .4)) * (.7 + .5 * d);
land = mix(land, vec3(.62, .47, .30) * (.8 + .3 * d), smoothstep(.60, .72, n2(at.xz * .035 + .7) + (e - .5) * .1) * smoothstep(15., 9., y));
vec3 wood = mix(vec3(.05, .15, .05), vec3(.20, .34, .08), smoothstep(.25, .8, d * .6 + e * .5)) * (.55 + .7 * b);
land = mix(land, wood, smoothstep(12., 18., y + b * 5.));
c = mix(sand, land, green);
if (y > 11.) n = normalize(n + vec3(d - .5, .2, n2(at.xz * .45 + .3) - .5) * 1.5 * smoothstep(12., 18., y));
soft = green * .25;`}));return r.frustumCulled=!1,r.lay=s,r.renderOrder=5,r}var bu={R:1.5,hole:.29,half:.2};function j_(i=0){let[e,t]=st?[150,44]:[260,72],{R:n,hole:s,half:r}=bu,[o,a,l]=[[],[],[]];for(let h=0;h<e;h++){let u=h/e*Math.PI*2,d=n*(1+.05*on(Math.cos(u)*1.6,Math.sin(u)*1.6,3)+.02*on(Math.cos(u)*5,Math.sin(u)*5,9)+i*.12*on(Math.cos(u)*3,Math.sin(u)*3,21)),f=s*(1+.08*on(Math.cos(u)*2,Math.sin(u)*2,30));for(let m=0;m<t;m++){let v=m/t*Math.PI*2,p=k=>Math.sign(k)*Math.abs(k)**.42,x=.5+.5*p(Math.cos(v)),_=f+(d-f)*x,M=r*(1.12-.42*x)*p(Math.sin(v)),[y,w,b]=[Math.cos(u)*_,Math.sin(u)*_,M],g=.05*nc(y*2.1,w*2.1,b*2.1+5,5)+i*.16*nc(y*1.5+9,w*1.5,b*3,3),[S,P]=[Math.cos(v),Math.sin(v)];y+=Math.cos(u)*S*g,w+=Math.sin(u)*S*g,b+=P*g,o.push(y,w,b),a.push(1,1,1);let[R,F]=[(h+1)%e*t,(m+1)%t];l.push(h*t+m,R+m,R+F,h*t+m,R+F,h*t+F)}}let c=new Qe;return c.setAttribute("position",new ke(new Float32Array(o),3)),c.setAttribute("color",new ke(new Float32Array(a),3)),c.setIndex(l),c.computeVertexNormals(),c}var Q_=`isStone = true;
float big = n3(loc * .19 + .2), mid = n3(loc * .62), fine = n3(loc * 2.3), pit = n3(loc * 3.7 + mid * .6 + .5);
c = mix(vec3(.80, .70, .54), vec3(.93, .87, .74), smoothstep(.30, .70, big + (fine - .5) * .3));
float vein = abs(fract(loc.y * 1.1 + loc.x * .55 + big * 2.6 + mid * .5) - .5); // the layers in which it once grew
c = mix(c, vec3(.66, .48, .32), smoothstep(.10, .0, vein) * .5);
c *= .80 + .26 * smoothstep(.18, .46, pit); c *= .84 + .32 * fine;
n = normalize(n + (vec3(n3(loc * 1.7 + .31), n3(loc * 1.7 + .77), n3(loc * 1.7 + .13)) - .5) * .85 + (vec3(n3(loc * 6. + .3), n3(loc * 6. + .7), n3(loc * 6. + .1)) - .5) * .5);
float rad = length(loc.xy);
self *= .55 + .45 * smoothstep(.22, .42, rad);
`,mc={value:1};function ey(){let i=new it(j_(),ut({uniforms:{age:mc,tell:{value:0}},head:"uniform float age, tell;",fragment:`${Q_}
float moss = smoothstep(.58, .72, big * .55 + mid * .5 + n.y * .10) * age;
c = mix(c, vec3(.32, .38, .20) * (.7 + .6 * fine), moss * .5);
c = mix(c, vec3(.74, .33, .42) * (.8 + .4 * fine), smoothstep(.62, .70, n3(loc * .5 + .55) + (fine - .5) * .16) * age * .75);
c = mix(c, vec3(.80, .74, .62), smoothstep(-.55, -1.25, loc.y + (mid - .5) * .8) * age * .6);
glow += vec3(1., .78, .42) * tell * (.05 + .9 * pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`}));return i.frustumCulled=!1,i}function ty(){Oi(77);let i=new qt,e=st?1.35:1,t=[],n=[],s=(O,V,B)=>Qt(O,V)<-.75-B*1.15&&n.push([O,V,B]);for(let[O,V,B]of[[-4.6,-1.6,1.35],[-6.4,1.6,1],[5.1,-2.6,1.5],[7,1.2,.9],[-2.9,-5.6,1.1],[3,-6.8,1.3],[-8.8,-3.2,1.9],[10.2,-4.4,2],[-4.9,5.2,.55],[4.4,3.6,.5],[-12.6,2.4,1.7],[13.4,1.4,1.6],[-.4,-10.2,1],[-7.9,7.2,.8],[7.9,6.6,.75],[-15,-6,2.1],[16,-7,2.2],[-6,-9.5,1.6],[7,-10.5,1.5]])s(O,V,B);for(let O=0;O<26;O++){let V=pt()*6.283,B=Le(15,34),[I,U]=[Math.cos(V)*B,Math.sin(V)*B*.8+3];s(I,U,Le(.7,2.2))}let r=jt((O,V,B)=>Nt(an(O,V-.25,B,1,.75,.85),an(O-.7,V-.05,B+.3,.6,.45,.6),.4)+.24*nc(O*1.7,V*1.7,B*1.7,4),[-1.5,-.5,-1.4],[1.7,1.4,1.4],.085*e);i.add(vs(r,ut({fragment:`float big = n2(at.xz * .23 + at.y * .1), mid = n3(loc * .55), fine = n3(loc * 2.2), tiny = n3(loc * 6.);
c = mix(vec3(.30, .24, .20), vec3(.46, .40, .30), mid);
c = mix(c, vec3(.60, .24, .34), smoothstep(.52, .62, mid + (fine - .5) * .4));
c = mix(c, vec3(.62, .44, .12), smoothstep(.55, .63, n3(loc * .7 + .4) + (fine - .5) * .3) * .9);
c = mix(c, vec3(.25, .42, .24), smoothstep(.54, .66, n3(loc * .43 + .8) + (tiny - .5) * .3) * .8);
c *= .45 + 1.0 * tiny; n = normalize(n + (vec3(n3(loc * 2.5 + .3), n3(loc * 2.5 + .7), n3(loc * 2.5 + .1)) - .5) * 1.5);
c *= .55 + .45 * smoothstep(-.4, .5, n.y);`}),n.map(([O,V,B])=>vt(O,Qt(O,V)-.12*B,V,{turn:pt()*6.28,size:[B*Le(.9,1.2),B*Le(.8,1.25),B]}))));let o=(O,V)=>{let B=[];for(let I=0;B.length<O&&I<O*30;I++){let[U,C,q]=n[Math.floor(pt()**1.4*n.length)],J=pt()*6.283,ge=Math.sqrt(pt())*q*V,[Z,te]=[U+Math.cos(J)*ge,C+Math.sin(J)*ge];if(Math.abs(Z)<2.3+Math.max(0,te)*.25&&te>-8&&te<16||[[-2.7,-5.6],[1.8,-4.7],[.6,-6.4],[2.3,4.9]].some(([Me,re])=>Math.hypot(Me-Z,re-te)<2.4))continue;let pe=Qt(Z,te)+Math.max(0,.86*q*Math.sqrt(Math.max(0,1-(ge/q)**2)))-.08;B.push([Z,pe,te])}return t.push(...B),B},a=[.95,.34,.42],l=[.93,.62,.16],c=[.62,.42,.88],h=[.35,.72,.5],u=[.9,.78,.55],d=[.98,.42,.14],f=[.3,.45,.9],m=O=>O[Math.floor(pt()*O.length)],v=(O,V,B,I,U,C=.25)=>{let q=[],J=B.map(([ge,Z,te])=>(q.push(pt(),...m(U)),vt(ge,Z,te,{turn:pt()*6.28,tilt:Le(-C,C),size:Le(...I)})));i.add(vs(O,V,J,{kind:{size:4,data:q}}))},p="attribute vec4 kind; varying_ vec4 kind_;".replace("attribute vec4 kind;",`
attribute vec4 kind;
`),x="kind_ = kind;",_=[],M=(O,V,B,I,U,C,q,J)=>{let ge=Le(.16,.3)*(.7+J*.14),[Z,te,pe]=[O+I*ge,V+U*ge,B+C*ge];if(_.push([O,V,B,Z,te,pe,q,q*.82]),J!==0)for(let Me=0,re=J>2?3:2;Me<re;Me++){let[Pe,xt,Ae]=[I+Le(-.85,.85),U+Le(-.1,.6),C+Le(-.85,.85)],je=Math.hypot(Pe,xt,Ae);M(Z,te,pe,Pe/je,xt/je,Ae/je,q*.84,J-1)}};for(let[O,V]of[[.3,.4],[-.4,.2],[.1,-.5]])M(0,0,0,O,.8,V,.05,3);let y=jt((O,V,B)=>_.reduce((I,U)=>Nt(I,_n(O,V,B,...U),.03),9),[-.95,-.05,-.95],[.95,1.2,.95],.046*e,(O,V,B)=>Array(3).fill(.55+.6*Math.min(1,Math.hypot(O,V,B)/1)));v(y,ut({head:p,vertex:x,fragment:"c *= kind_.yzw; float tip = smoothstep(.95, 1.15, tone.r); c = mix(c, vec3(.95, .92, .88), tip * .5); soft = .35; c *= .75 + .5 * n3(loc * 9.);"}),o(st?34:70,1.25),[.5,1],[l,u,c,f,a]);let w=jt((O,V,B)=>{let I=Math.hypot(O,B),U=Math.max(Math.abs(V-.5-.1*I*I-.05*on(O*4,1,B*4))-.046-.014*on(O*14,V*14,B*14),I-.9-.12*on(O*3,2,B*3));return Nt(U,_n(O,V,B,.05,0,0,0,.52,0,.16,.12),.18)},[-1.1,-.05,-1.1],[1.1,.75,1.1],.052*e,(O,V,B)=>Array(3).fill(.6+.55*Math.min(1,Math.hypot(O,B))**3));v(w,ut({head:p,vertex:x,fragment:"c *= kind_.yzw * (.6 + .7 * n3(loc * 7.)); soft = .2; n = normalize(n + (vec3(n3(loc * 8.), 0., n3(loc * 8. + .5)) - .5) * .8);"}),o(st?10:20,.9),[.7,1.5],[u,h,c,l],.18);let b=jt((O,V,B)=>an(O,V,B,.5,.42,.5)+.05*on(O*4,V*4,B*4),[-.62,-.1,-.62],[.62,.55,.62],.07*e);v(b,ut({head:p,vertex:x,fragment:`vec3 q = loc * 13. + (vec3(n3(loc * .8), n3(loc * .8 + .3), n3(loc * .8 + .6)) - .5) * 42.;
float maze = abs(sin(q.x + 1.7 * sin(q.y * .7)) * cos(q.z + 1.3 * sin(q.x * .5)) + .5 * sin(q.y * 1.3 + q.z));
float wall = smoothstep(.16, .5, maze); c = kind_.yzw * mix(.38, 1.05, wall); c = mix(c, vec3(.45, .85, .5) * .8, (1. - wall) * .4); n = normalize(n * (1. + wall));`}),o(st?26:52,1.35),[.5,1.5],[l,h,u,a]);let g=[[0,0,.62,.13],[.24,.1,.42,.11],[-.2,.15,.5,.12],[.08,-.24,.34,.1],[-.16,-.18,.27,.09]],S=jt((O,V,B)=>g.reduce((I,[U,C,q,J])=>{let[ge,Z]=[O-U-U*V*.5,B-C-C*V*.5],te=Math.max(Math.abs(Math.hypot(ge,Z)-J*(.85+.25*(V/q)))-.026,V-q,-V-.05);return Nt(I,te,.05)},9),[-.5,-.05,-.5],[.55,.72,.5],.04*e,(O,V)=>Array(3).fill(.55+.8*Math.max(0,V)));v(S,ut({head:p,vertex:x,fragment:"c *= kind_.yzw * (.75 + .5 * n3(loc * 6.)); soft = .5;"}),o(st?12:26,1),[.6,1.25],[d,c,a]);let P=[],R=(O,V,B,I,U,C)=>{let[q,J]=[O+Math.sin(B)*I,V+Math.cos(B)*I];if(P.push([O,V,q,J,U]),C)for(let ge of C>4?[-.5,0,.5]:[Le(-.55,-.2),Le(.2,.55)])R(q,J,B*.94+ge,I*Le(.78,.98),U*.76,C-1)};R(0,0,0,.2,.024,5);let[F,k,N]=[[],[],[]];for(let[O,V,B,I,U]of P){let[C,q]=[B-O,I-V],J=Math.hypot(C,q)||1,[ge,Z]=[-q/J*U,C/J*U],te=F.length/3;F.push(O+ge,V+Z,0,O-ge,V-Z,0,B-ge*.8,I-Z*.8,0,B+ge*.8,I+Z*.8,0);for(let pe=0;pe<4;pe++)k.push(0,0,1);N.push(te,te+1,te+2,te,te+2,te+3)}let G=new Qe;return G.setAttribute("position",new ke(new Float32Array(F),3)),G.setAttribute("normal",new ke(new Float32Array(k),3)),G.setAttribute("color",new ke(new Float32Array(F.length).fill(1),3)),G.setIndex(N),v(G,ut({side:wt,head:p,vertex:`${x} p.z += p.y * p.y * (.10 * sin(time * 1.1 + kind.x * 6.) + p.x * .2);`,fragment:"c = kind_.yzw * (.7 + .5 * loc.y); soft = .9;"}),o(st?14:30,1.05),[.8,1.7],[a,c,d,[.85,.1,.25]],.1),i}function ny(){let[i,e]=[16,9],[t,n,s,r]=[[],[],[],[]],o=c=>.235*Math.sin(Math.PI*Math.min(1,c*1.02)**.62)**.8*(1-.72*Ms(.55,1,c))+.012;for(let c=0;c<=i;c++){let h=c/i;for(let u=0;u<e;u++){let d=u/e*Math.PI*2;t.push(Math.cos(d)*o(h)*.42,Math.sin(d)*o(h),.5-h*.86),n.push(Math.cos(d),Math.sin(d)*.45,0),s.push(h,Math.sin(d),0),c<i&&r.push(c*e+u,c*e+(u+1)%e,(c+1)*e+u,c*e+(u+1)%e,(c+1)*e+(u+1)%e,(c+1)*e+u)}}let a=c=>{let h=t.length/3;for(let[u,d,f]of c)t.push(0,u,d),n.push(1,0,0),s.push(f,0,1);for(let u=1;u<c.length-1;u++)r.push(h,h+u,h+u+1)};a([[0,-.3,.9],[.05,-.36,1],[.24,-.6,1.2],[.06,-.46,1.1],[0,-.45,1.1],[-.06,-.46,1.1],[-.22,-.58,1.2],[-.05,-.36,1]]),a([[.18,.18,.3],[.34,.02,.45],[.27,-.16,.7],[.1,-.2,.75]]),a([[-.14,.02,.5],[-.27,-.1,.6],[-.1,-.2,.75]]);let l=new Qe;for(let[c,h]of[["position",t],["normal",n],["color",s]])l.setAttribute(c,new ke(new Float32Array(h),3));return l.setIndex(r),l}var _p=st?130:260;function iy(){Oi(1234);let i=[],e=[];for(let f=0;f<_p;f++){let m=f<_p*.72,v=m?0:1+Math.floor(pt()*3);e.push({isSchool:m,way:pt(),pace:m?Le(.92,1.08):Le(.6,1.2),side:Le(-1,1),over:Le(-1,1),turn:pt()*6.28,size:m?Le(.13,.2):Le(.14,.27),ring:[Le(-9,9),Le(-3.2,-1.1),Le(-7,7),Le(1.5,4)],away:new L}),i.push(v,pt())}let t=vs(ny(),ut({side:wt,head:`
attribute vec2 kind;
varying_ vec2 kind_;`,vertex:"kind_ = kind; float wag = sin(time * 13. + kind.y * 40. + p.z * 6.) * (.5 - p.z) * (.5 - p.z) * .16; p.x += wag; n.z += wag * 2.;",fragment:`float t = tone.r, h = tone.g, fin = tone.b;
vec3 back = vec3(.05, .22, .62), belly = vec3(.80, .92, .95), tail = vec3(1., .74, .06);
if (kind_.x > 2.5) { back = vec3(1., .35, .12); belly = vec3(1., .72, .42); tail = vec3(1., .9, .8); }
else if (kind_.x > 1.5) { back = vec3(.10, .12, .30); belly = vec3(.16, .30, .80); tail = vec3(1., .85, .1); }
else if (kind_.x > .5) { back = vec3(1., .80, .05); belly = vec3(1., .93, .45); tail = vec3(1., .82, .1); }
c = mix(belly, back, smoothstep(-.25, .35, h));
if (kind_.x < .5) c = mix(c, vec3(1., .80, .08), smoothstep(.12, .0, abs(h - .12)) * .9);
if (kind_.x > .5 && kind_.x < 1.5) c = mix(c, vec3(.06, .05, .08), smoothstep(.05, .03, abs(t - .20)) );
c = mix(c, tail, max(fin, smoothstep(.78, .92, t)));
c = mix(c, vec3(.01), smoothstep(.035, .02, length(vec2(t - .11, (h - .35) * .12))));
shine = .35 * (1. - fin); soft = fin * .5; c *= .8;`}),e.map(()=>new Ne),{kind:{size:2,data:i}}),n=new ro([[0,0,2.2],[0,0,.7],[0,0,0],[0,0,-.7],[-.4,.3,-3],[-3.4,1.2,-4.6],[-6.2,1.5,-1.6],[-5.6,1,1.4],[-2.8,.4,3],[-.6,0,3.4]].map(f=>new L(...f)),!0,"centripetal");n.arcLengthDivisions=400;let s=n.getLength(),r=Array.from({length:401},(f,m)=>n.getPointAt(m/400)),[o,a,l,c,h,u]=[new L,new L,new Ne,new L(0,1,0),new L,new L],d=(f,m)=>{let v=(f%1+1)%1*400,p=Math.floor(v);return m.copy(r[p]).lerp(r[p+1],v-p)};return t.fear=0,t.update=(f,m,v)=>{t.fear=Math.max(0,t.fear-m*.7),e.forEach((p,x)=>{if(p.isSchool){let _=p.way*.42+f*.95*p.pace*.985/s,M=(y,w)=>{d(y,w);let b=.13+.62*Ms(.3,2.6,w.length());return w.x+=p.side*b+.12*Math.sin(f*.8+p.turn),w.y+=p.over*b*.75+.06*Math.sin(f*1.1+p.turn*2),w.applyMatrix4(v)};M(_,o),M(_+.012,a)}else{let[_,M,y,w]=p.ring,b=p.turn+f*.33*p.pace/Math.sqrt(w);o.set(_+Math.cos(b)*w,M+.3*Math.sin(b*2+p.turn),y+Math.sin(b)*w*.7),a.set(_+Math.cos(b+.05)*w,M+.3*Math.sin((b+.05)*2+p.turn),y+Math.sin(b+.05)*w*.7)}if(t.fear>.01){h.copy(o).sub(Ke.stoneAt.value);let _=t.fear*1.6*Math.exp(-h.length()*.35);p.away.lerp(h.normalize().multiplyScalar(_),1-Math.exp(-m*9))}else p.away.multiplyScalar(Math.exp(-m*1.2));o.add(p.away),o.y=Math.min(o.y,Ke.sea.value-.4-.3*Math.abs(p.side)),u.copy(o).sub(a.add(p.away)).negate(),l.lookAt(u,h.set(0,0,0),c),l.scale(h.setScalar(p.size)),l.setPosition(o),t.setMatrixAt(x,l)}),t.instanceMatrix.needsUpdate=!0},t}function yp(){let i=new qt,e=K_(),t=ey(),n=iy();i.add(ty(),n),Tn.add(e,i,t);let s=new Ne;return{land:e,under:i,fish:n,stone:t,lay(r,o,a,l,c,h=0){t.position.set(r,o,a),t.rotation.set(c,l,h,"YXZ"),t.updateMatrixWorld(),Ke.stoneAt.value.copy(t.position),Ke.stoneTo.value.set(0,0,1).transformDirection(t.matrixWorld),s.copy(t.matrixWorld)},update(r,o){i.visible&&n.update(r,o,s)}}}function Mp(){let i=st?500:1400;Oi(9);let e=new Qe;e.setAttribute("position",new ke(Float32Array.from({length:i*3},()=>pt()),3));let t=new Ci(e,new gt({uniforms:{...Ke,pixel:{value:900},wind:{value:new L}},transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`uniform float time, sea, pixel, isShade; uniform vec3 eye, wind; varying float a;
void main(){
  vec3 p = position; float s = fract(p.x * 91.7 + p.y * 13.);
  p = p * 14. + vec3(sin(time * .13 + s * 40.), sin(time * .1 + s * 90.), cos(time * .12 + s * 60.)) * .5 + wind;
  p = mod(p - eye, 14.) - 7. + eye;
  vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v;
  a = smoothstep(7., 3., -v.z) * smoothstep(.2, .9, -v.z) * step(p.y, sea - .1) * (.3 + .7 * s) * (1. - isShade);
  gl_PointSize = min(pixel * (.004 + .008 * s * s) / -v.z, 14.);
}`,fragmentShader:"varying float a; void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d); if (r > .25) discard; gl_FragColor = vec4(vec3(.7, .95, 1.) * a * .32 * smoothstep(.25, .0, r), 0.); }"}));return t.frustumCulled=!1,Tn.add(t),t}var Su=[0,0,0],sy=[1,0,0],bp=[2,0,0],ry=[3,0,0];function oy(i=st?.058:.052,{sits:e=!1}={}){let t=(m,v,p)=>{let x=Math.min(1,Math.max(0,(1-v)/.52)),_=.012*Math.sin(Math.atan2(m,p)*9)*x;return Math.max(an(m,v-.72,p,.205+.05*x+_,.62,.16+.06*x+_),.47-v,v-1)},n=(m,v,p)=>{let x=Math.abs(m),_=_n(x,v,p,.085,.86,0,.1,.44,.012,.088,.06);return _=Nt(_,_n(x,v,p,.1,.44,.012,.105,.07,-.02,.062,.042),.04),_=Nt(_,_n(x,v,p,.105,.04,-.03,.125,.03,.13,.042,.034),.04),_=Nt(_,an(m,v-1,p,.165,.17,.12),.08),_=Nt(_,an(m,v-1.24,p-.01,.185,.2,.125),.1),_=Nt(_,_n(x,v,p,.05,1.4,-.01,.17,1.37,-.01,.06,.062),.06),_=Nt(_,_n(m,v,p,0,1.38,-.01,0,1.52,.005,.056,.05),.04),Math.min(_,t(m,v,p))},s=(m,v,p)=>Nt(an(m,v-1.63,p-.015,.098,.125,.11),iu(m,v-1.58,p-.085,.024),.05),r=(m,v,p)=>Nt(Math.max(an(m,v-1.655,p+.012,.116,.122,.122),1.6-v-.12*Math.max(0,-p)*5+Math.max(0,p)*.9),iu(m,v-1.74,p+.09,.05),.05),o=(m,v,p)=>Math.hypot(Math.hypot(m,p+.005)-.118,v-1.69-p*.25)-.021-.01*Math.sin(Math.atan2(m,p)*15),a=(m,v,p)=>Nt(_n(m,v,p,.2,1.36,-.01,.255,1.08,-.02,.05,.04),Nt(_n(m,v,p,.255,1.08,-.02,.275,.83,.05,.042,.031),an(m-.28,v-.76,p-.07,.026,.062,.036),.03),.03),l=(m,v,p)=>Math.max(Nt(an(m,v-1.5,p+.085,.115,.26,.055),an(m,v-1.66,p+.03,.12,.12,.115),.05),p-.035),c=(m,v,p,x,_,M=i)=>({geometry:jt(m,v,p,M,x),set:_}),h=jt(n,[-.33,-.02,-.3],[.33,1.56,.32],i,(m,v,p)=>t(m,v,p)<.014?sy:Su),u=jt(a,[.12,.66,-.12],[.36,1.46,.16],i*.62,()=>Su),d=u.clone();d.scale(-1,1,1),d.index.array.reverse();let f=d.getAttribute("normal");return un([{geometry:h,set:{part:0}},{geometry:u,set:{part:1}},{geometry:d,set:{part:2}},c(s,[-.14,1.46,-.14],[.14,1.8,.16],()=>Su,{part:3},i*.62),c(r,[-.16,1.5,-.18],[.16,1.84,.16],()=>bp,{part:3},i*.62),c(l,[-.17,1.2,-.18],[.17,1.82,.08],()=>bp,{part:4},i*.7),c(o,[-.17,1.6,-.18],[.17,1.78,.18],()=>ry,{part:3},i*.55)],{part:1})}var Sp=[[.86,.16,.1],[.95,.58,.06],[.05,.36,.66],[.1,.52,.34],[.8,.22,.45],[.46,.24,.66],[.93,.86,.7],[.04,.55,.6]],wp=[[.36,.19,.105],[.43,.235,.13],[.3,.155,.085],[.49,.28,.16]];function gc(i){let e=[];for(let v=0;v<i;v++)e.push(...Sp[v%Sp.length].map(p=>p*(.85+pt()*.3)),pt());let t=[];for(let v=0;v<i;v++)t.push(...wp[Math.floor(pt()*wp.length)],pt());let n=oy(),s=(v,p,x)=>n.setAttribute(v,new Rn(new Float32Array(p),x));s("wear",e,4),s("face",t,4),s("act",new Array(i*4).fill(0),4),s("kind",new Array(i).fill([0,0,0,.8]).flat(),4),s("form",new Array(i).fill([0,1,1,0]).flat(),4);let r=new Ji(n,ut({head:`
attribute float part;
attribute vec4 wear, face, act;
attribute vec4 kind;
attribute vec4 form;
varying_ vec4 wear_, face_; varying_ float glow_, grey_;`,vertex:`// kind: grey hair, bent back, sitting, how far the left arm goes with the right. form: long hair, broad, large head, stride
grey_ = kind.x; wear_ = wear; face_ = face; glow_ = act.w; tint = color;
float s = face.w * 40.;
if (part > .5 && part < 2.5) { // an arm turns at the shoulder and bends as it rises
  float side = part < 1.5 ? 1. : -1.; float up = act.x * (part < 1.5 ? 1. : kind.w) + .035 * sin(time * 1.3 + s);
  up += act.x * .22 * sin(time * 5.2 + s + side); vec3 o = vec3(side * .2, 1.36, -.01);
  float bend = smoothstep(1.12, 1.02, p.y) * act.x * (part < 1.5 ? 1. : kind.w) * .9; vec3 e = vec3(side * .255, 1.08, -.02);
  mat3 b = mat3(1.,0.,0., 0.,cos(bend),-sin(bend), 0.,sin(bend),cos(bend)); p = b * (p - e) + e; n = b * n;
  float a = up * 1.75, w = side * up * .45;
  mat3 r = mat3(1.,0.,0., 0.,cos(a),-sin(a), 0.,sin(a),cos(a)); mat3 q = mat3(cos(w),sin(w),0., -sin(w),cos(w),0., 0.,0.,1.);
  p = q * r * (p - o) + o; n = q * r * n;
} else if (part > 2.5) {
  float y = act.y; vec3 o = vec3(0., 1.52, 0.); float k = act.z * .5 + .03 * sin(time * .7 + s);
  mat3 r = mat3(cos(y),0.,-sin(y), 0.,1.,0., sin(y),0.,cos(y)); mat3 q = mat3(1.,0.,0., 0.,cos(k),sin(k), 0.,-sin(k),cos(k));
  p = r * q * ((p - o) * form.z) + o; n = r * q * n; if (part > 3.5 && form.x < .5) p = o;
}
if (part < 2.5) p.xz *= form.y;
{ // an old back
  float w = kind.y * smoothstep(.82, 1.15, p.y); vec3 o = vec3(0., .95, 0.); mat3 r = mat3(1.,0.,0., 0.,cos(w),sin(w), 0.,-sin(w),cos(w)); p = r * (p - o) + o; n = r * n;
}
if (kind.z > .5) { // on the ground, with the legs crossed
  float d = .86 - p.y, side = clamp(p.x * 9., -1., 1.);
  if (part < .5 && d > 0.) { float up_ = min(d, .44), low_ = max(d - .44, 0.); p = vec3(p.x * .8 + side * (up_ * .44 - low_ * .78), .27 - .34 * up_ + p.z * .85 + .03, p.z * .3 + up_ * .78 - low_ * .16); n = normalize(n * .6 + vec3(0., .8, .2)); }
  else p.y -= .60;
} else if (part < .5 && p.y < .86) p.z += form.w * sin(time * 11. + s) * sign(p.x) * (.86 - p.y) * .62;
p.x += .018 * sin(time * .9 + s) * p.y; p.z += .012 * sin(time * 1.1 + s * 2.) * p.y;`,fragment:`float t = tone.r;
if (t < .5) { c = face_.rgb; shine = .35; soft = .12;
  if (loc.y > 1.54 && loc.z > .05) { vec2 e = vec2(abs(loc.x), loc.y); // eyes and a mouth, no more
    c *= 1. - .85 * smoothstep(.016, .010, length((e - vec2(.037, 1.642)) * vec2(1., .8))); c = mix(c, c * vec3(.62, .36, .34), smoothstep(.008, .004, abs(loc.y - 1.580 - loc.x * loc.x * 7.)) * smoothstep(.036, .028, e.x)); } }
else if (t < 1.5) { c = mix(vec3(dot(wear_.rgb, vec3(.3, .5, .2))), wear_.rgb, .74) * .86; float band = fract(loc.y * 9. + wear_.w); float weave = .86 + .14 * sin(loc.y * 260.) * sin(atan(loc.x, loc.z) * 60.);
  c = mix(c, wear_.w > .5 ? vec3(.92, .86, .72) : c * .35, step(.72, band) * step(.35, wear_.w)); c *= weave; soft = .12; }
else if (t < 2.5) { c = mix(vec3(.018, .014, .013), vec3(.46, .44, .41), grey_); shine = .35; }
else { c = mix(vec3(.95, .82, .30), vec3(.95, .35, .20), step(.6, wear_.w)); c = mix(c, vec3(.14, .34, .10), step(.45, fract(atan(loc.x, loc.z) * 2.4))); soft = .4; if (face_.w > .55) c = mix(vec3(.018, .014, .013), vec3(.46, .44, .41), grey_); }
self *= .72 + .28 * smoothstep(.2, 1.3, loc.y);
glow = wear_.rgb * glow_ * .55 * (.3 + pow(1. - max(dot(n, normalize(eye - at)), 0.), 2.));`}),i);r.frustumCulled=!1;let o=n.getAttribute("act"),[a,l]=[n.getAttribute("kind"),n.getAttribute("form")],c=[],h=new Ne,[u,d,f,m]=[new tn,new L,new L,new L(0,1,0)];return{mesh:r,tone:v=>[e[v*4],e[v*4+1],e[v*4+2]],face:v=>[t[v*4],t[v*4+1],t[v*4+2]],hand(v,p){let{x,y:_,z:M,turn:y,tall:w,arms:b}=c[v],g=b*.9,[S,P]=[b*1.75,b*.45];return p.set(.275,.79,.06).sub(f.set(.255,1.08,-.02)),p.set(p.x,p.y*Math.cos(g)+p.z*Math.sin(g),-p.y*Math.sin(g)+p.z*Math.cos(g)).add(f).sub(f.set(.2,1.36,-.01)),p.set(p.x,p.y*Math.cos(S)+p.z*Math.sin(S),-p.y*Math.sin(S)+p.z*Math.cos(S)),p.set(p.x*Math.cos(P)-p.y*Math.sin(P),p.x*Math.sin(P)+p.y*Math.cos(P),p.z).add(f).multiplyScalar(w),p.applyAxisAngle(m,y).add(f.set(x,_,M))},is(v,{grey:p=0,bent:x=0,sits:_=0,left:M=.8,long:y=0,broad:w=1,head:b=1}){a.setXYZW(v,p,x,_,M),l.setXYZW(v,y,w,b,0),a.needsUpdate=l.needsUpdate=!0},stride(v,p){l.getW(v)!==p&&(l.setW(v,p),l.needsUpdate=!0)},set(v,p,x,_,M,y=1,[w=0,b=0,g=0,S=0]=[]){c[v]={x:p,y:x,z:_,turn:M,tall:y,arms:w},r.setMatrixAt(v,h.compose(d.set(p,x,_),u.setFromAxisAngle(m,M),f.setScalar(y))),o.setXYZW(v,w,b,g,S),r.instanceMatrix.needsUpdate=o.needsUpdate=!0}}}function xc(i,e){let t=new Qe,n=new ke(new Float32Array(e*3).fill(-999),3),s=new ke(new Float32Array(e*2),2);t.setAttribute("position",n),t.setAttribute("is",s);let r={value:800},o={bubble:"float r = length(p); if (r > 1.) discard; float edge = smoothstep(.45, .98, r) * smoothstep(1., .92, r); float spot = smoothstep(.35, .0, length(p - vec2(-.35, .45))); gl_FragColor = vec4(vec3(.55, .85, .95) * lightAt * (edge * 1.3 + spot * 2.6) * a, 0.);",sand:"float r = length(p); if (r > 1.) discard; float w = (1. - r * r); w *= w * a * 1.5 * smoothstep(.30, .72, texture2D(noise, p * .21 + seed).r * .7 + texture2D(noise, p * .6 + seed * 3.).g * .35); gl_FragColor = vec4(vec3(.72, .70, .60) * lightAt * w, w);",drop:"float r = length(p); if (r > 1.) discard; float w = (1. - r) * a; gl_FragColor = vec4(vec3(.8, .9, .95) * lightAt * w, w * .6);"}[i],a=new Ci(t,new gt({uniforms:{...Ke,pixel:r,glow:{value:1}},transparent:!0,depthWrite:!1,blending:ji,blendSrc:Pi,blendDst:ms,vertexShader:"attribute vec2 is; uniform float pixel, isShade, sea, glow; uniform vec3 take; varying float a, seed; varying vec3 lightAt; void main(){ vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; if (isShade > .5 || is.y <= 0.) gl_Position = vec4(2.); a = is.y * smoothstep(.1, .5, -v.z); seed = fract(position.x * 7.1 + is.x * 90.); gl_PointSize = min(pixel * is.x * 2. / max(-v.z, .1), 420.); lightAt = exp(-take * max(sea - position.y, 0.)) * glow; }",fragmentShader:`uniform sampler2D noise; varying float a, seed; varying vec3 lightAt; void main(){ vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); ${o} }`}));a.frustumCulled=!1,Tn.add(a);let l=Array.from({length:e},()=>({x:0,y:-999,z:0,a:0,b:0,c:0,size:0,grow:0,life:0,long:1,loud:1})),c=0;return{mesh:a,pixel:r,glow:a.material.uniforms.glow,add(h,u,d,f,m,v,p,x,_=1,M=0){Object.assign(l[c++%e],{x:h,y:u,z:d,a:f,b:m,c:v,size:p,grow:M,life:x,long:x,loud:_})},clear:()=>l.forEach(h=>h.life=0),update(h,u){let d=!1;l.forEach((f,m)=>{if(f.life>0)if(d=!0,f.life-=h,f.x+=f.a*h,f.y+=f.b*h,f.z+=f.c*h,f.size+=f.grow*h,i==="bubble")f.x+=Math.sin(u*5+m)*.12*h,f.z+=Math.cos(u*4+m*2)*.12*h,f.a*=Math.exp(-h*1.5),f.c*=Math.exp(-h*1.5),f.b+=(.9+f.size*14-f.b)*h*2,f.y>Ke.sea.value&&(f.life=0);else if(i==="sand"){let p=Math.exp(-h*1.4);f.a*=p,f.b=f.b*p-h*.012,f.c*=p}else f.b-=h*9.8;let v=Math.max(0,f.life/f.long);n.setXYZ(m,f.x,f.y,f.z),s.setXY(m,f.size,f.life>0?f.loud*Math.min(1,v*2)*Math.min(1,(1-v)*12):0)}),a.visible=d,n.needsUpdate=s.needsUpdate=!0}}}function Ep(){let i=st?500:1100;Oi(3);let e=new Float32Array(i*6),t=new Float32Array(i*2);for(let o=0;o<i;o++){let[a,l,c]=[Le(0,1),Le(0,1),Le(0,1)];e.set([a,l,c,a,l,c],o*6),t.set([0,1],o*2)}let n=new Qe;n.setAttribute("position",new ke(e,3)),n.setAttribute("end",new ke(t,1));let s={value:0},r=new eo(n,new gt({uniforms:{...Ke,much:s},transparent:!0,depthWrite:!1,blending:Ki,vertexShader:"attribute float end; uniform float time, isShade, much; uniform vec3 eye; varying float a; void main(){ vec3 box = vec3(16., 12., 16.); vec3 p = position * box + vec3(7., -19., 4.) * time; p = mod(p - eye, box) - box * .5 + eye; p -= vec3(7., -19., 4.) * end * .022; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.); a = much * (1. - end * .8) * smoothstep(8., 2., -v.z) * smoothstep(.3, 1.2, -v.z); }",fragmentShader:"varying float a; void main(){ gl_FragColor = vec4(vec3(.55, .66, .72) * a * .22, 0.); }"}));return r.frustumCulled=!1,r.visible=!1,Tn.add(r),{mesh:r,much:s}}function Tp(i){let e=st?22:34,t=[],n=[];for(let[a,l,c,h]of i)for(let u=0;u<e;u++)t.push(a,l,c),n.push((u+.7*Math.sin(u*9.1))/e,Math.sin(u*12.9)*.5+.5,h);let s=new Qe;s.setAttribute("position",new ke(new Float32Array(t),3)),s.setAttribute("own",new ke(new Float32Array(n),3));let r={value:800},o=new Ci(s,new gt({uniforms:{...Ke,pixel:r},transparent:!0,depthWrite:!1,blending:ji,blendSrc:Pi,blendDst:ms,vertexShader:`attribute vec3 own; uniform float pixel, time, isShade; varying float a, seed; void main(){
float k = fract(own.x + time * .045), big = own.z; vec3 q = position + big * vec3(-1.7 * k * k + .22 * sin(k * 9. + own.y * 6. + time * .3) * k, 5.2 * k, .5 * k + .2 * cos(k * 7. + own.y * 9.) * k);
vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.);
gl_PointSize = min(pixel * big * (.16 + .95 * k) * 1.5 / max(-v.z, .1), 300.); a = smoothstep(0., .08, k) * pow(1. - k, 1.5) * .42; seed = own.y * 7. + own.x * 3.; }`,fragmentShader:"uniform sampler2D noise; varying float a, seed; void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p); if (r > 1.) discard; float w = (1. - r * r) * smoothstep(.2, .75, texture2D(noise, p * .16 + seed).r) * a * 1.5; gl_FragColor = vec4(vec3(.80, .83, .86) * w * 1.15, w); }"}));return o.frustumCulled=!1,{mesh:o,pixel:r}}var ay=(i,e,t)=>new nn(i,e,t,1,1,1),Ap=i=>{let e=i.toNonIndexed();return e.computeVertexNormals(),e};function ly(){let[i,e]=[18,7],[t,n]=[[],[]];for(let r of[-1,1]){let o=t.length/3;for(let a=0;a<=i;a++){let l=a/i*2-1;for(let c=0;c<=e;c++){let h=c/e,u=5.1+.75*l**2,d=(2.7+1*(1-h))*l;t.push(d,u-h*(u-1.35),r*(h*2.25+.22*Math.sin(h*Math.PI)*-1))}}for(let a=0;a<i;a++)for(let l=0;l<e;l++){let[c,h,u,d]=[o+a*(e+1)+l,o+(a+1)*(e+1)+l,o+(a+1)*(e+1)+l+1,o+a*(e+1)+l+1];n.push(...r>0?[c,d,u,c,u,h]:[c,u,d,c,h,u])}}let s=new Qe;return s.setAttribute("position",new ke(new Float32Array(t),3)),s.setIndex(n),s.computeVertexNormals(),s}function cy(){let[i,e,t,n]=[[0,0,0],[1,0,0],[2,0,0],[3,0,0]],s=new Zt(4.4,5.6,6,6,1);s.scale(1,1,.74);let r=[{geometry:Ap(s),matrix:vt(0,-2.4,0),color:t},{geometry:ly(),color:i},{geometry:Ap(ay(4.7,1.25,3.3)),matrix:vt(0,1.15,0),color:n}];for(let o of[-2.6,-.9,.9,2.6])for(let a of[-1.85,1.85])r.push({geometry:new Zt(.1,.13,1.9,7),matrix:vt(o,1.3,a),color:e});for(let o of[-2.75,2.75])r.push({geometry:new Zt(.09,.12,5,7),matrix:vt(o,3,0),color:e});return un(r)}var hy=`float t = tone.r;
if (t < .5) { float s = n2(vec2(loc.x * 1.9, loc.y * .16 + loc.z * .1)), k = n2(vec2(loc.x * 6.3, loc.y * .5)); float row = fract(loc.y * 1.7 + s * .5);
  c = mix(vec3(.40, .28, .15), vec3(.80, .64, .40), s * .6 + k * .5) * (.62 + .5 * smoothstep(0., .5, row)); n = normalize(n + vec3(k - .5, .5 - row, 0.) * .7); soft = .1; }
else if (t < 1.5) c = vec3(.30, .19, .11) * (.7 + .6 * n2(loc.xy * .7));
else if (t < 2.5) { float q = n3(loc * .3), w = n3(loc * 1.1); c = mix(vec3(.30, .28, .25), vec3(.62, .57, .49), q) * (.55 + .8 * w); }
else { float m = sin(loc.x * 34.) * sin(loc.y * 34.); c = vec3(.66, .50, .30) * (.8 + .14 * m) * (.8 + .4 * n2(loc.xy * .8)); }
self *= t > .5 && t < 3.5 && t != 2. ? .75 : 1.;`;function uy(){let i=[],e=n=>[.9*(n/7)**2,n,.25*(n/7)**2];for(let n=0;n<9;n++){let[s,r]=[e(n/9*7),e((n+1)/9*7)],o=new Zt(.16-n*.008,.185-n*.008,Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])*1.03,7,1);i.push({geometry:o,matrix:new Ne().makeTranslation((s[0]+r[0])/2,(s[1]+r[1])/2,(s[2]+r[2])/2).multiply(new Ne().makeRotationZ(-Math.atan2(r[0]-s[0],r[1]-s[1]))),color:[1,0,0]})}let t=e(7);for(let n=0;n<20;n++){let s=n*2.399,r=1.25-n/20*1.6,o=Le(2.7,3.6),[a,l,c,h]=[[],[],[],[]],u=13,[d,f,m]=[0,0,r];for(let p=0;p<=u;p++){let x=p/u,_=.62*Math.sin(Math.PI*Math.min(1,.12+x*.9))**.7+.02;for(let y of[-1,1]){let w=a.length/3,b=.17,g=[d+_*.55,f-_*.45,y*_];a.push(d,f,0,d+b,f,0,...g);for(let S=0;S<3;S++)l.push(-.3,.9,y*.35),c.push(0,x,S===2?1:0);h.push(...y>0?[w,w+2,w+1]:[w,w+1,w+2])}let M=o/u;d+=Math.cos(m)*M,f+=Math.sin(m)*M,m-=.135}let v=new Qe;for(let[p,x]of[["position",a],["normal",l],["color",c]])v.setAttribute(p,new ke(new Float32Array(x),3));v.setIndex(h),i.push({geometry:v,matrix:vt(...t,{turn:s})})}for(let n=0;n<4;n++)i.push({geometry:new oo(.15,1),matrix:vt(t[0]+Math.cos(n*1.7)*.2,t[1]-.22,t[2]+Math.sin(n*1.7)*.2),color:[2,0,0]});return un(i)}var dy=()=>ut({side:wt,vertex:"if (color.r < .5) { float s = m[3].x + m[3].z; p.y += .16 * sin(time * 1.7 + p.x * .8 + s) * length(p.xz) * .4; p.x += .05 * sin(time * 1.1 + s) * p.y; } else p.x += .05 * sin(time * 1.1 + m[3].x + m[3].z) * p.y * p.y * .14;",fragment:`if (tone.r < .5) { c = mix(vec3(.16, .38, .07), vec3(.50, .62, .14), tone.b * .7 + tone.g * .3); soft = .75; shine = .25; }
else if (tone.r < 1.5) { c = vec3(.46, .38, .29) * (.65 + .35 * step(.25, fract(loc.y * 3.6))) * (.7 + .6 * n2(loc.xy)); }
else c = vec3(.45, .32, .10);`}),fy=()=>jt((e,t,n)=>Math.min(Math.max(Math.hypot(e,t*1.15,n)-.24,t-.05),...[[0,.1,0],[.12,.08,.05],[-.1,.09,.08],[.02,.08,-.12]].map(([s,r,o])=>Math.hypot(e-s,t-r,n-o)-.085)),[-.28,-.26,-.28],[.28,.24,.28],.04,(e,t)=>[t>.055?1:0,0,0]),rt={ida:0,first:1,middle:2,liar:3,amara:4},py={wide:[[-4.15,-13.5],[-2.1,-14],[0,-13.6],[2.1,-14],[4.15,-13.5]],tall:[[-1.12,-12.9],[1.12,-13.1],[.05,-15.6],[-1.5,-18.2],[1.55,-18.2]]},my=[{role:"old",tall:1,is:{grey:1,bent:.1,long:1,left:.4}},{role:"tells",tall:.98,is:{left:.2,long:1,broad:.94}},{role:"adult",tall:1.06,is:{left:.75,broad:1.12}},{role:"adult",tall:1.04,is:{left:.95,broad:1.05}},{role:"adult",tall:1,is:{left:.4,long:1,broad:.92}}];function Rp({isTall:i},e){Oi(i?4242:2024);let t=new qt,n=i?[[-6.5,-27,.35],[6.8,-28,-.4],[.5,-36,.05],[-13,-24,.7],[13.5,-23,-.7]]:[[-14.5,-22.5,.5],[14.8,-23,-.5],[-6.2,-34,.18],[7.5,-34.5,-.2],[-24,-20,.8],[24.5,-20.5,-.85],[.5,-43,0]];t.add(vs(cy(),ut({side:wt,fragment:hy}),n.map(([I,U,C])=>vt(I,Qt(I,U)+.25,U,{turn:C,size:.92}))));let s=(I,U,C)=>n.every(([q,J])=>Math.hypot(q-I,(J-U)*1.2)>C),r=[],o=(I,U,C)=>r.push(vt(I,Qt(I,U)-.1,U,{turn:pt()*6.28,tilt:Le(-.12,.12),size:C}));for(let[I,U]of i?[[-5.4,-14.6],[6.1,-14.2],[9,-18],[3.4,-21.5]]:[[-17.5,-12.5],[15.6,-11.6],[9.4,-13.2],[-19.5,-14.5],[21,-15.5],[-11.5,-16.6],[12.3,-17.2]])o(I,U,Le(.9,1.15));for(let I=0,U=0;I<(st?34:64)&&U<900;U++){let[C,q]=[Le(-48,48),Le(-70,-16)];Qt(C,q)<1.2||!s(C,q,4.6)||Math.abs(C)<13&&q>-34||(o(C,q,Le(.8,1.4)),I++)}t.add(vs(uy(),dy(),r));let a=i?34:46,l=3,c=[],h=i?{x:-2.3,z:-21.5}:{x:-6.6,z:-18.6},u=r.map(I=>[I.elements[12],I.elements[14]]),d=i?.21:.44,f=(I,U,C)=>[I/(7.5-C)*34,U/(7.5-C)*40];py[i?"tall":"wide"].forEach(([I,U],C)=>{let q=Qt(I,U);c.push({x:I,y:q,z:U,seen:f(I,q,U),isCast:!0,turn:-I*.05,next:C<4?C+1:void 0,big:i?[.74,.74,.8,.86,.86][C]:.8,...my[C]})});let m=(I,U,C,q,J)=>{let ge=[],Z=Le(-.45,.15);for(let te=0;te<C;te++){let pe=C===1?1.57:Z+te/(C-1)*(Math.PI-2*Z)+Le(-.14,.14),Me=I+Math.cos(pe)*J*1.15,re=U-Math.sin(pe)*J*.85,Pe=Qt(Me,re);if(Pe<.45||!s(Me,re,4.3)||Math.abs(Me)>d*(7.5-re)*1.04||u.some(([Ae,je])=>Math.hypot(Ae-Me,je-re)<.75))return!1;let xt=f(Me,Pe,re);if(c.some(Ae=>Math.hypot(Ae.x-Me,Ae.z-re)<q*.85||Math.hypot(Ae.seen[0]-xt[0],Ae.seen[1]-xt[1])<q*.5))return!1;ge.push({x:Me,y:Pe,z:re,seen:xt,turn:Math.atan2(I-Me,U+J*1.1-re)*(C===1?0:1)+Le(-.2,.2)})}return c.push(...ge),ge},v=m(h.x,h.z,6,.6,1.5)||[];v.forEach((I,U)=>I.role=["child","old","sits","old","sits","child"][U]);let p=[4,5,3,2,4,3,5,2,1];for(let I=1.9,U=0,C=0;c.length<a;C++){C%400===399&&(I*=.95);let q=Math.min(p[U%p.length],a-c.length),J=i?Le(28,41):Le(25.5,37);m(Le(-1,1)*d*J,7.5-J,q,I,.35+.27*q)&&U++}let x=["adult","adult","old","adult","child","adult","adult","child","adult","tells","adult","sits"];c.forEach((I,U)=>{I.role??=x[Math.floor(pt()*x.length)];let C=I.role==="child",q=I.role==="old";I.sits=I.role==="sits"||q&&!I.isCast&&pt()<.55||C&&v.includes(I),I.tall??=C?Le(.5,.76):q?Le(.87,.97):Le(.9,1.1),I.is=I.is?{sits:0,grey:0,bent:0,long:0,broad:1,head:1,...I.is}:{grey:q?Le(.6,1):0,bent:q?Le(.12,.34):I.sits?.1:0,sits:I.sits?1:0,left:I.role==="tells"?.1:[.05,.75,.95,.4][U%4],long:pt()<.42?1:0,broad:C?.94:Le(.88,1.16),head:C?1.24:1},I.big??=i?.5:.44,I.shown=I.leaf=I.grey=I.struck=I.pulse=0,I.old=I.page=Ln.empty,I.arms=I.nod=I.glow=I.yaw=I.no=I.hop=0,I.i=U,I.own=I.role==="tells"?Le(.5,.72):pt()<.35?Le(.1,.36):0,I.pace=Le(.5,1.3),I.chest=(I.sits?.5:1.1)*I.tall});let _=vp(c),M=gc(a+l);c.forEach((I,U)=>M.is(U,I.is)),M.is(a,{head:1.24,broad:.92}),M.is(a+1,{head:1.28,broad:.94,long:1}),M.is(a+2,{sits:1,grey:.8,bent:.42,left:.9});let y=i?{x:5.3,z:-15}:{x:11.4,z:-14.6},w=fp(e),b=dc(a,w),g=(()=>{let I=[];for(let C=0;C<9;C++){let q=C/9*6.28+Le(-.15,.15);I.push({geometry:jt((J,ge,Z)=>an(J,ge,Z,.15,.11,.13)+.03*on(J*9,ge*9+C,Z*9),[-.22,-.18,-.2],[.22,.18,.2],.05),matrix:vt(Math.cos(q)*.46,.05,Math.sin(q)*.46,{turn:q}),color:[0,0,0]})}for(let C=0;C<5;C++)I.push({geometry:new Zt(.035,.05,.75,6),matrix:vt(Math.cos(C*1.26)*.16,.15,Math.sin(C*1.26)*.16,{turn:-C*1.26,roll:1.15}),color:[1,0,0]});let U=new it(un(I),ut({fragment:"float w = n3(loc * 3.); if (tone.r < .5) c = mix(vec3(.16, .15, .14), vec3(.45, .42, .38), w); else { c = vec3(.10, .07, .05); float hot = smoothstep(.32, .04, length(loc.xz)) * (.6 + .4 * sin(time * 7. + loc.x * 30.) * sin(time * 5.3 + loc.z * 24.)); glow = vec3(2.6, .75, .12) * hot * (.4 + w); }"}));return U.position.set(h.x,Qt(h.x,h.z)+.02,h.z),U})(),S=Tp([[h.x,Qt(h.x,h.z)+.35,h.z,.75],...(i?[[4.2,0,-30,1.3]]:[[-11.2,0,-27,1.3],[10.6,0,-30,1.5]]).map(([I,,U,C])=>[I,Qt(I,U)+.4,U,C])]);t.add(M.mesh,b.mesh,g,S.mesh);let P=vs(fy(),ut({fragment:"float k = tone.r; c = mix(vec3(.62, .44, .22) * (.75 + .35 * sin(loc.y * 90.) * sin(atan(loc.x, loc.z) * 24.)), mix(vec3(.30, .52, .10), vec3(.95, .55, .10), step(.0, loc.x + loc.z)), k);"}),Array.from({length:50},()=>new Ne().makeScale(0,0,0)));t.add(P);let R=Array.from({length:50},()=>({t:9,from:c[0],to:c[0],late:0}));Tn.add(t);let F=new Ne,k=new L,N=new An,G={[rt.ida]:Ln.ida,[rt.amara]:Ln.amara,[-1]:Ln.me},O=(I,U)=>{I.old=I.page,I.page=U,I.leaf=.001},V=I=>I.y+(I.sits?1.18:1.78)*I.tall+.2+.69*I.big,B={group:t,places:c,ledger:_,folk:M,books:b,pages:w,smoke:S,all:a,onNews:()=>{},book:I=>({x:c[I].x,y:V(c[I]),z:c[I].z,big:c[I].big}),open(I,U=2.5){_.write(I);let C=J=>J.isCast?0:Math.hypot(J.x,J.z+13.5),q=Math.max(...c.map(C));for(let J of c)J.old=J.page=G[I],J.leaf=0,J.due=J.isCast?.05+J.i*.16:.9+C(J)/q*U},clear(){for(let I of c)Object.assign(I,{shown:0,isShown:!1,due:void 0})},pay(I,U,C=50){R.forEach((q,J)=>J<C&&Object.assign(q,{t:0,from:I,to:U,late:J*.045,side:Le(-1,1),out:Math.sqrt(pt())}))},agree(){let I=c[rt.amara];for(let U of c)U.hop=.55+Math.hypot(U.x-I.x,U.z-I.z)*.055},strike(){c[rt.liar].isStruck=!0},update(I,U){if(t.visible){for(let C of _.step(I)){let q=C.book.place;if(C.isTelling!==void 0){let J=c[C.isTelling];q.arms=1,q.yaw=sn(Math.atan2(J.x-q.x,J.z-q.z)-q.turn,-1.3,1.3),J.yaw=sn(Math.atan2(q.x-J.x,q.z-J.z)-J.turn,-1.3,1.3);continue}q.pulse=1,C.isLooking?(q.nod=1,C.isRight&&(q.old=q.page=Ln.checked)):C.isRight?(q.glow=1,O(q,G[C.book.owner])):q.no=1,B.onNews(q,C)}c.forEach((C,q)=>{C.arms=vn(C.arms,0,I,1.1),C.nod=vn(C.nod,0,I,2.2),C.glow=vn(C.glow,0,I,1.4),C.yaw=vn(C.yaw,0,I,.5),C.no=vn(C.no,0,I,.55),C.pulse=vn(C.pulse,0,I,C.isCast?1.5:2.6),C.leaf>0&&(C.leaf+=I/.7)>=1&&(C.leaf=0,C.old=C.page),C.due!==void 0&&(C.due-=I)<=0&&(C.isShown=!0,C.due=void 0),C.shown=C.isShown?Math.min(1,C.shown+I/.75):0,C.grey=vn(C.grey,C.isStruck?.75:0,I,2.5),C.struck=vn(C.struck,C.isStruck?1:0,I,5);let J=0;C.hop>0&&(C.hop=Math.max(0,C.hop-I),J=C.hop<.55?Math.sin(C.hop/.55*Math.PI):0);let ge=_.books[q].owner===-1,Z=C.own*(.72+.28*Math.sin(U*C.pace*1.7+q)),te=zt(C.no*1.6)*Math.sin(U*8+q);M.set(q,C.x,C.y+J*(C.sits?0:.1),C.z,C.turn,C.tall,[Math.max(C.arms,Z,J*1.1,ge&&!C.isStruck?.7:0),C.yaw+(C.isCast?.1:.3)*Math.sin(U*.31*C.pace+q*3.7)+.6*te,Math.sin(C.nod*Math.PI)+(C.isStruck?.8:0),C.glow]);let pe=(yt?.01:.035)*Math.sin(U*1.3+q*2.1);k.set(C.x,V(C)+pe+J*.35*(yt?.5:1),C.z),N.copy(dn.rotation),N.y+=.06*Math.sin(U*.7+q*3),N.z+=(yt?.03:.07)*te+(ge&&!C.isStruck&&!yt?.03*Math.sin(U*13):0);let Me=C.shown>0?jh(C.shown*1.25):0;b.set(q,k,N,C.big*Me*(1+.13*C.pulse),{cells:[Ln.stone,C.old,C.page,zt(C.leaf)],glow:.12*C.pulse,grey:C.grey,open:zt(C.shown*1.4-.4),struck:C.struck})});for(let[C,q]of[[0,0],[1,.42]]){let J=U*.42-q,ge=(i?4.4:8.6)+(i?.8:1.6)*Math.sin(J),Z=-12.6-.5*Math.cos(J*2.3);M.stride(a+C,1),M.set(a+C,ge,Qt(ge,Z)+Math.abs(Math.sin(U*5.5+C))*.09,Z,Math.cos(J)>0?1.45:-1.45,C?.56:.66,[.42+.2*Math.sin(U*5.5+C),0,0,0])}M.set(a+2,y.x,Qt(y.x,y.z),y.z,-.5,.94,[.12,0,.25+.1*Math.sin(U*.8),0]),R.forEach((C,q)=>{C.t+=I;let J=sn((C.t-C.late)/.8),{from:ge,to:Z}=C,te=q*2.399,pe=.5+.12*q**.62,[Me,re]=[Z.x+Math.cos(te)*pe,Z.z+.35+Math.sin(te)*pe*.8],Pe=zt(J),xt=ge.x+(Me-ge.x)*Pe,Ae=ge.z+(re-ge.z)*Pe+.9*Math.sin(Pe*Math.PI),je=(ge.y+.8)*(1-Pe)+(Qt(Me,re)+.17)*Pe+Math.sin(Pe*Math.PI)*.35,_t=J<=0?0:.85*jh(Math.min(1,J*4))*(1-zt((C.t-6.5)/1.2));P.setMatrixAt(q,F.makeRotationY(te).scale(new L(_t,_t,_t)).setPosition(xt,je,Ae))}),P.instanceMatrix.needsUpdate=!0}}};return B}function gy(){let t=[{geometry:jt((n,s,r)=>{let o=r/4.6,a=1.05*Math.abs(o)**5+.18*o*o,l=.36*(1-Math.min(1,Math.abs(o))**2.6)+.035,c=.52+a,h=-.42+a*.72+.28*o*o,u=sn((s-h)/(c-h)),d=Math.abs(n)-l*(.35+.65*u**.6),f=Math.max(d,s-c,h-s,Math.abs(r)-4.75),m=Math.max(Math.abs(n)-l*(.35+.65*u**.6)+.06,h+.12-s,Math.abs(r)-3.9),v=Math.max(Math.abs(s-c+.16)-.05,4.35-Math.abs(r));return Math.max(f,-m,-v)},[-.55,-.6,-4.95],[.55,1.9,4.95],st?.085:.055),color:[0,0,0]},{geometry:jt((n,s,r)=>_n(n,s,r,2.7,-.22+.05*r*r*.1,-2.1,2.7,-.22,2.1,.1,.1),[2.5,-.45,-2.4],[2.9,.1,2.4],.07),color:[1,0,0]},{geometry:new nn(1.5,.06,1.7),matrix:vt(.95,.66,0),color:[2,0,0]}];for(let n of[-.8,0,.8])t.push({geometry:new Zt(.045,.045,3.2,7),matrix:vt(1.25,.56,n,{roll:Math.PI/2}),color:[1,0,0]});for(let n of[-.9,.9])t.push({geometry:new Zt(.03,.03,.8,6),matrix:vt(2.65,.2,n),color:[1,0,0]});return t.push({geometry:new Zt(.05,.065,5.2,8),matrix:vt(.05,3.1,.35,{tilt:.1}),color:[1,0,0]}),un(t)}function xy(){let[e,t,n]=[[],[],[]],[s,r,o]=[new L(0,.75,3.7),new L(0,6.3,-.4),new L(0,1.55,-3.6)],a=new L;for(let c=0;c<=16;c++)for(let h=0;h<=16;h++){let[u,d]=[c/16,h/16];if(a.copy(r).lerp(o,d).sub(s).multiplyScalar(u).add(s),a.x-=.95*Math.sin(Math.PI*d)*u**1.2*.8,e.push(a.x,a.y,a.z),t.push(u,d,0),c<16&&h<16){let f=c*17+h;n.push(f,f+16+1,f+16+2,f,f+16+2,f+1)}}let l=new Qe;return l.setAttribute("position",new ke(new Float32Array(e),3)),l.setAttribute("color",new ke(new Float32Array(t),3)),l.setIndex(n),l.computeVertexNormals(),l}function Cp(){Oi(271);let i=new qt,e=new qt;e.add(new it(gy(),ut({side:wt,fragment:`float grain = n2(vec2(loc.z * .12, loc.y * 1.6 + loc.x)), fine = n2(vec2(loc.z * .5, loc.y * 5.));
if (tone.r < .5) { c = mix(vec3(.42, .09, .045), vec3(.62, .16, .07), grain) * (.75 + .4 * fine); c = mix(c, vec3(.03, .025, .025), smoothstep(.02, .0, loc.y - .18 * loc.z * loc.z / 21. - .1)); c = mix(c, vec3(.85, .78, .62), step(abs(loc.y - .46 - 1.05 * pow(abs(loc.z / 4.6), 5.) - .18 * loc.z * loc.z / 21.), .025)); shine = .5; }
else if (tone.r < 1.5) c = vec3(.58, .43, .25) * (.7 + .5 * grain); else c = vec3(.70, .56, .34) * (.6 + .5 * step(.2, fract(loc.x * 9.)));`})));let t=new it(xy(),ut({side:wt,vertex:"p.x += .07 * sin(time * 2.6 + color.g * 5.) * color.r * sin(color.g * 3.14);",fragment:`float strip = fract(tone.g * 9.), weave = sin(loc.y * 120.) * sin(loc.z * 120.);
c = mix(vec3(.80, .66, .42), vec3(.90, .78, .56), n2(vec2(tone.g * 3., tone.r))) * (.9 + .06 * weave); c *= 1. - .35 * smoothstep(.07, .0, min(strip, 1. - strip)); c = mix(c, vec3(.55, .14, .08), smoothstep(.02, .0, abs(tone.r - .93) - .02)); soft = .85;`}));e.add(t);let n=(M,y)=>{let w=new Zt(.045,.05,M.distanceTo(y),7),b=new it(un([{geometry:w,color:[.5,.36,.2]}]),ut({}));return b.position.copy(M).lerp(y,.5),b.quaternion.setFromUnitVectors(new L(0,1,0),y.clone().sub(M).normalize()),b},[s,r,o]=[new L(0,.75,3.7),new L(0,6.3,-.4),new L(0,1.55,-3.6)];e.add(n(s,r),n(s,o));let a=gc(5);e.add(a.mesh);let l=new qt,c=[];for(let M=0;M<13;M++)c.push({geometry:new Zt(.15,.15,5.2+Le(-.4,.4),9),matrix:vt((M-6)*.31,0,Le(-.1,.1),{tilt:Math.PI/2}),color:[0,pt(),0]});for(let M of[-1.9,-.65,.65,1.9])c.push({geometry:new Zt(.12,.12,4.3,9),matrix:vt(0,.25,M,{roll:Math.PI/2}),color:[1,pt(),0]});l.add(new it(un(c),ut({fragment:"float l = tone.r < .5 ? loc.z : loc.x; c = mix(vec3(.62, .56, .22), vec3(.78, .66, .36), tone.g) * (.7 + .4 * n2(vec2(l * .3, tone.g * 9.))); c *= 1. - .45 * smoothstep(.05, .0, abs(fract(l * 1.7 + tone.g * 4.) - .5) - .01); shine = .4;"}))),i.add(e,l);let h=60,u=new Cn(1,1,h,8);u.setAttribute("color",new ke(new Float32Array(u.getAttribute("position").count*3).fill(1),3));let d={a:{value:new L},b:{value:new L},sag:{value:.3},cut:{value:0},thick:{value:.055},hum:{value:0},at_:{value:.14},snap:{value:0}},f=new it(u,ut({side:wt,uniforms:d,head:"uniform vec3 a, b; uniform float sag, cut, thick, hum, at_, snap; varying_ vec2 along_;",late:`float t = position.x + .5; along_ = vec2(t * distance(a, b), position.y);
vec3 mid = mix(a, b, t); mid.y -= sag * 4. * t * (1. - t); mid += vec3(1., .6, 0.) * hum * sin(time * 46. + t * 9.) * sin(t * 3.14159) * .02;
if (snap > 0.) { float side = t < at_ ? 1. : 0.; vec3 end = side > .5 ? a : b; float back = clamp(snap * 1.6, 0., .94); mid = mix(mid, end + vec3(sin(t * 40.) * .25, sin(t * 23. + snap * 9.) * .5 * (1. - snap), 0.), back); }
float ripped = smoothstep(.02, .0, abs(t - at_)) * cut;
vec3 dir = normalize(b - a), out_ = normalize(cross(dir, eye - mid)), front = normalize(cross(out_, dir));
float ang = position.y * 3.14159, r = thick * (1. - .62 * ripped) * (1. + .10 * abs(sin((along_.x * 9. + position.y * 1.5) * 3.14159)));
to = mid + (out_ * sin(ang) + front * cos(ang)) * r; wn = normalize(out_ * sin(ang) + front * cos(ang));`,fragment:`if (snap > 0. && floor(along_.x / distance(a, b) * 60.) == floor(at_ * 60.)) discard; // the two ends hang on nothing
float turn = along_.x * 9. + along_.y * 1.5, strand = abs(sin(turn * 3.14159)), hair = n2(vec2(along_.x * 2.2 + along_.y * .3, along_.y * 3.)); float near_ = smoothstep(.10, .0, abs(along_.x / max(distance(a, b), .1) - at_));
c = mix(vec3(.30, .20, .10), vec3(.80, .63, .38), pow(strand, .6)) * (.65 + .6 * hair); c = mix(c, vec3(1., .88, .62), near_ * cut * .8); self *= .5 + .5 * strand;`}));f.frustumCulled=!1,i.add(f),Tn.add(i);let[m,v,p,x]=[new Ne,new L,new L,new L],_=(M,y,w,b,g,S,P,R,F,k=0)=>{let[N,G]=[Math.sin(b),Math.cos(b)],O=(ge,Z)=>mu(y+G*ge+N*Z,w-N*ge+G*Z),[V,B,I,U]=[O(0,g),O(0,-g),O(S,0),O(-S,0)],C=(V+B+I+U)/4+P;M.position.x=y,M.position.z=w,M.position.y=F?vn(M.position.y,C,F,R):C;let q=-Math.atan2(V-B,2*g)+k,J=Math.atan2(I-U,2*S)*.7;M.rotation.order="YXZ",M.rotation.y=b,M.rotation.x=F?vn(M.rotation.x,q,F,R):q,M.rotation.z=F?vn(M.rotation.z,J,F,R):J,M.updateMatrixWorld()};return{group:i,canoe:e,raft:l,rope:d,line:f,sail:t,speed:2.4,way:0,pull:0,isCut:!1,fear:0,knife:0,stone:new L,update(M,y){if(!i.visible)return;this.way+=M*this.speed;let w=this.way;_(e,0,w,0,3.6,1.6,.02-this.pull*.34,3.2,M,-this.pull*.13),this.isCut||_(l,.2*Math.sin(y*.4),w-13.5,.05*Math.sin(y*.5),2.3,1.7,-.02-this.pull*.18,2.6,M),e.localToWorld(d.a.value.set(0,.86,-4.1)),l.localToWorld(d.b.value.set(0,.32,2.4)),this.stone.set(0,.62,0),l.localToWorld(this.stone);let b=this.fear;[[0,.32,2.1,.15,0],[0,.32,1,-.2,1],[.9,.7,.1,.6,2],[0,.4,-1.7,3,3],[.02,.6,-2.85,3.14,4]].forEach(([S,P,R,F,k])=>{let G=k===4?Mt(.25,.95,this.knife):b*(.35+.3*Math.sin(y*3+k*2));a.set(k,S,P-.42,R,F+.1*Math.sin(y*.6+k),.94,[G,.35*Math.sin(y*.5+k*2)*(1-b),.1+b*.2,0])})}}}var wu={en:{title:"The Stone at the Bottom of the Sea",line:"What is in your bank account? No notes and no coins. It is a line in the bank's book.",trust:"Only the bank keeps that book. Most of the time that goes well. But you have to trust it.",idea:"On the island of Yap, big stones have long counted as wealth. One of them, the story goes, sank into the sea. And it still counted, because everybody knew whose it was.",stepOne:"So the stone doesn\u2019t have to move. Everybody just has to know who owns it. Now imagine that everybody in the village writes that down, in a book of their own.",stepTwo:"Somebody pays, and says so. The news goes from one to the next, and everybody checks: was it theirs to give?",stepThree:"Then somebody lies. Everybody looks into their own book, and nobody accepts it.",name:"That is how Bitcoin works, only without a stone: the book itself says who has how much. A bank has one book. Bitcoin has thousands of copies, on computers all over the world, and they all agree.",take:"A book that everybody keeps, and nobody owns.",next:"But what if somebody changes an old page, in secret?",s1:"Everybody has the book",s2:"Everybody checks",s3:"A lie stands out",accounts:"Accounts",you:"You",before:"\u20AC 2,400",spent:"\u2212 \u20AC 40",after:"\u20AC 2,360",stone:"The stone",belongs:"belongs to",ida:"Ida",amara:"Amara",me:"ME",old:"An old page",empty:"No notes, no coins",bank:"the bank's book",pen:"Only the bank holds the pen",worth:"One stone: worth fifty baskets of food",sunk:"the stone",village:"the village",idaIs:"Ida owns the stone",ownBook:"a book of their own",idaPays:"Ida: \u201CI pay Amara with the stone.\u201D",amaraIs:"Amara",tell:"Tell the first one",check:"Was it Ida's to give? Yes.",allHave:"Now every book says: Amara",liar:"\u201CThe stone is mine now!\u201D",ownSays:"\u201CMy book says: Amara.\u201D",refused:"Nobody accepts it",oneBook:"a bank: one book",copies:"Each light: a computer with the whole book",truth:["On the island of Yap a man told a visitor about a stone like this. William Furness printed the story in 1910: lost in a storm, never seen again, and still the wealth of a family, because everybody knew about it. It is one story, and nobody has shown the stone. For stones like these he names prices such as fifty baskets of food.","Rai, the stones of Yap, still exist, and they are still given on important days. People there kept in their heads who owns which one. The books over the heads are our picture. The island, the people and the bank are drawn and stand for no real ones.","In the film everybody in the village really has a book of their own and really checks: a change counts only if the stone belonged, in that very book, to the one who gives it away. That is why the lie gets nowhere. The light under water is computed too, ray by ray, bent at the waves.","Bitcoin keeps its book in a similar way. The check is a signature that only the owner can make, and new pages come about every ten minutes. On 24 December 2026, 23,553 computers with a copy could be reached. That is how many lights there are over the sea.","One honest limit: the comparison is disputed. Rai are more than money, and on Yap people know and trust each other. Bitcoin's book has to work among strangers. And whoever does not run a copy of their own relies on somebody else's."]},de:{title:"Der Stein am Meeresgrund",line:"Was liegt eigentlich auf deinem Konto? Keine Scheine, keine M\xFCnzen. Nur eine Zeile im Buch der Bank.",trust:"In dieses Buch schreibt nur die Bank. Meistens geht das gut. Aber du musst ihr vertrauen.",idea:"Auf der Insel Yap gelten gro\xDFe Steine seit langer Zeit als Reichtum. Einer davon, so erz\xE4hlt man, ist im Meer versunken. Und er z\xE4hlte trotzdem, denn alle wussten, wem er geh\xF6rt.",stepOne:"Der Stein muss sich also gar nicht bewegen. Es reicht, wenn alle wissen, wem er geh\xF6rt. Und jetzt stell dir vor, jeder im Dorf schreibt das auf, in ein eigenes Buch.",stepTwo:"Jemand bezahlt und sagt es laut. Die Nachricht geht von einem zum n\xE4chsten, und jeder pr\xFCft: Durfte sie ihn \xFCberhaupt hergeben?",stepThree:"Dann l\xFCgt jemand. Alle schauen in ihr eigenes Buch, und keiner nimmt es ihm ab.",name:"Genau so funktioniert Bitcoin, nur ohne Stein: Das Buch selbst sagt, wer wie viel hat. Eine Bank hat ein einziges Buch. Von diesem gibt es Tausende Kopien, auf Computern in der ganzen Welt, und in allen steht dasselbe.",take:"Ein Buch, das alle f\xFChren und das niemandem geh\xF6rt.",next:"Aber was ist, wenn jemand heimlich eine alte Seite \xE4ndert?",s1:"Jeder hat das Buch",s2:"Jeder pr\xFCft",s3:"Eine L\xFCge f\xE4llt auf",accounts:"Konten",you:"Du",before:"2.400 \u20AC",spent:"\u2212 40 \u20AC",after:"2.360 \u20AC",stone:"Der Stein",belongs:"geh\xF6rt",ida:"Ida",amara:"Amara",me:"MIR",old:"Eine alte Seite",empty:"Keine Scheine, keine M\xFCnzen",bank:"das Buch der Bank",pen:"Nur die Bank hat den Stift",worth:"Ein Stein, so viel wert wie f\xFCnfzig K\xF6rbe Essen",sunk:"der Stein",village:"das Dorf",idaIs:"Der Stein geh\xF6rt Ida",ownBook:"ein eigenes Buch",idaPays:"Ida: \u201EDer Stein geht an Amara.\u201C",amaraIs:"Amara",tell:"Sag es der Ersten",check:"Hat er Ida geh\xF6rt? Ja.",allHave:"Jetzt steht in jedem Buch: Amara",liar:"\u201EDer Stein geh\xF6rt jetzt mir!\u201C",ownSays:"\u201EIn meinem Buch steht Amara.\u201C",refused:"Keiner glaubt es",oneBook:"eine Bank: ein Buch",copies:"Jedes Licht: ein Computer mit dem ganzen Buch",truth:["Von so einem Stein hat ein Mann auf der Insel Yap einem Besucher erz\xE4hlt. William Furness druckte die Geschichte 1910: im Sturm verloren, nie wieder gesehen und trotzdem der Reichtum einer Familie, weil alle davon wussten. Es ist eine einzige Erz\xE4hlung, und den Stein hat niemand gezeigt. F\xFCr solche Steine nennt er Preise wie f\xFCnfzig K\xF6rbe Essen.","Rai, die Steine von Yap, gibt es noch, und an wichtigen Tagen werden sie noch immer \xFCbergeben. Wem welcher geh\xF6rt, behielten die Menschen dort im Kopf. Die B\xFCcher \xFCber den K\xF6pfen sind unser Bild daf\xFCr. Die Insel, die Menschen und die Bank sind gezeichnet und meinen keine wirklichen.","Im Film hat wirklich jeder im Dorf ein eigenes Buch und pr\xFCft wirklich selbst: Eine \xC4nderung gilt nur, wenn der Stein in genau diesem Buch dem geh\xF6rt, der ihn hergibt. Darum kommt die L\xFCge nicht weit. Auch das Licht unter Wasser ist gerechnet, Strahl f\xFCr Strahl, an den Wellen gebrochen.","Bitcoin f\xFChrt sein Buch so \xE4hnlich. Gepr\xFCft wird dort eine Unterschrift, die nur der Besitzer leisten kann, und neue Seiten kommen ungef\xE4hr alle zehn Minuten. Am 24. Dezember 2026 waren 23.553 Computer mit einer Kopie erreichbar. So viele Lichter stehen \xFCber dem Meer.","Und ehrlich: Der Vergleich ist umstritten. Rai sind mehr als Geld, und auf Yap kennt und vertraut man einander. Das Buch von Bitcoin muss unter Fremden funktionieren. Und wer keine eigene Kopie f\xFChrt, verl\xE4sst sich auf die von jemand anderem."]}};var _c={en:{line:5.91,trust:6.04,idea:11.17,stepOne:10.17,stepTwo:8.64,stepThree:6.05,name:14.24,take:2.9,next:3.31},de:{line:6.38,trust:5.22,idea:9.75,stepOne:8.7,stepTwo:7.48,stepThree:4.79,name:13.79,take:2.73,next:2.85}};var{camera:bs,world:ht,lens:$n,onPage:Es,seaAt:Eu,setSun:Fr,shadeAround:Vo}=hc,On=(i,e,t)=>new L(i,e,t),Lr=(i,e)=>i+(e-i)*Math.random(),ce=kf({step:Ry,draw:vu,highest:st?1.5:2,lowest:.5,resize(i){pu(i);let e=i.H*i.ratio/2;for(let t of[Ec,Cu,Go])t.pixel.value=e*1.7;Ru.material.uniforms.pixel.value=Ut.smoke.pixel.value=e*1.7,ws.houses.pixel.value=e*(i.W<i.H?.95:1.9)}}),_y=ce.isTall,qe=(i,e)=>ce.isTall?e:i,Un=()=>!ce.isTall&&ce.H<500,Ts,Dr=i=>Ts?.of(i)??wu.en[i],Yn=yp(),Ru=Mp(),Ut=Rp(ce,Dr),ot=mp(Dr),at=Cp(),ws=gp(),Ec=xc("bubble",st?260:460),Cu=xc("sand",60),Go=xc("drop",260),bc=Ep();cc.push(Yn.under,Ru,bc.mesh,Ut.smoke.mesh);var Lp=Yn.stone.material.uniforms.tell,yy=No.uniforms;function Wo(i){let e=i==="village"||i==="evening";Yn.land.visible=e,Yn.under.visible=i==="village",Ut.group.visible=e,Ut.folk.mesh.visible=Ut.books.mesh.visible=i==="village",ot.group.visible=i==="bank"||i==="evening",at.group.visible=i==="voyage"||i==="village",at.isAtHome=e;for(let t of[at.raft,at.line])t.visible=i==="voyage";Yn.stone.visible=i==="voyage"||i==="village",Yn.stone.visible||ht.stoneAt.value.set(0,-99,0),bc.mesh.visible=i==="voyage",ws.show(i==="high"),Ru.visible=i==="village"||i==="voyage",ht.shadeOn.value=i==="high"?0:1;for(let t of[Ec,Cu,Go])t.clear();ht.sea.value=ht.swell.value=ht.storm.value=ht.still.value=0,bc.much.value=0,ht.chop.value=1,ht.shafts.value=.9,yy.foamOn.value=e?1:.14,ht.take.value.set(.11,.03,.021),ht.give.value.set(4e-4,.0052,.0082),$n.warm.value=0,ht.ring.value.y=0,bs.far=i==="high"?4e3:900}var Ss={x:0,y:Qt(0,0)+bu.R*.7,z:0,turn:0,tilt:-.35,roll:.4},My=()=>Yn.lay(Ss.x,Ss.y,Ss.z,Ss.turn,Ss.tilt,Ss.roll),ct={at:On(0,0,5),to:On(0,0,0),fov:50,shot:void 0,since:0,k:1,seconds:1,from:{at:On(),to:On(),fov:50},shake:0},yc={at:On(),to:On(),fov:50};function Jn(i,e=0,t=rn){ct.from.at.copy(ct.at),ct.from.to.copy(ct.to),ct.from.fov=ct.fov,Object.assign(ct,{shot:i,since:0,seconds:e,k:e?0:1,ease:t}),e||Dp(0)}function Dp(i){if(!ct.shot)return;ct.since+=i,ct.k<1&&(ct.k=Math.min(1,ct.k+i/ct.seconds)),ct.shot(ct.since,yc);let e=ct.ease(ct.k);if(ct.at.lerpVectors(ct.from.at,yc.at,e),ct.to.lerpVectors(ct.from.to,yc.to,e),ct.fov=Mt(ct.from.fov,yc.fov,e),bs.position.copy(ct.at),bs.fov=ct.fov,bs.lookAt(ct.to),!yt){let t=ce.time,n=ct.quiet??1;bs.rotation.x+=.0035*n*Math.sin(t*.63)+ct.shake*.022*Math.sin(t*17),bs.rotation.y+=.0035*n*Math.sin(t*.47+2)+ct.shake*.018*Math.sin(t*13.3+1),bs.rotation.z+=ct.shake*.02*Math.sin(t*9.1)}ct.shake*=Math.exp(-i*3.4),bs.updateMatrixWorld()}var Ip=On(),Mc=On();function Pr(i,e,t,n,{wide:s,high:r,y:o=qe(.38,.36),part:a=qe(.6,.55)}){Mc.set(...t).normalize(),i.at.copy(e).addScaledVector(Mc,n);let l=Math.max(s/(ce.W/ce.H),r/a);Ip.set(0,1,0).addScaledVector(Mc,-Mc.y).normalize(),i.to.copy(e).addScaledVector(Ip,-(.5-o)*l),i.fov=2*Math.atan(l/2/n)*180/Math.PI}var by={x:0,y:6,z:0,tilt:-.74,isBank:!0},ki={x:qe(.4,0),y:0,z:-15.2,tilt:-1,turn:.12,isBank:!1};ki.y=Qt(ki.x,ki.z)+.78;var Sy=On(0,6,0),wy=On(ki.x,ki.y,ki.z),Ho=On(),li={desk(i,e){let t=rn(We.near);Pr(e,Sy,[.03*Math.sin(i*.2),.52,.9],3.7,{wide:qe(Mt(5.4,3.9,t),Mt(2.75,2.5,t)),high:Mt(1.75,1.5,t),y:qe(Un()?.39:.4,.36)})},rock(i,e){Pr(e,wy,[.16+.02*i,.86,.9],3.6,{wide:qe(4.2,2.5),high:1.62,y:qe(.4,.37)})},sail(i,e){if(ce.isTall){e.at.set(3.4-.12*i,3.5+.1*i,at.way-21.5+.2*i),e.to.set(.7,.4,at.way-6),e.fov=62;return}e.at.set(6.4-.12*i,3+.08*i,at.way-18.6+.15*i),e.to.set(-.6,Un()?-.9:.35,at.way-9.5),e.fov=50},split(i,e){e.at.set(qe(.35,0)+.12*Math.sin(i*.2),ht.sea.value+.0035,qe(7.4,8.6)),e.to.set(0,Un()?-2.4:qe(-1.55,-1.75),0),e.fov=Un()?75:qe(62,66)},cast(i,e){let t=.02*Math.sin(i*.16);ce.isTall?Pr(e,Ho.set(0,3.25,-15.2),[t,.42,1],14,{wide:4.55,high:6.4,y:.37}):Pr(e,Ho.set(0,2.55,-13.8),[t,.24,1],13,{wide:11.2,high:Un()?3.2:4.1,y:Un()?.42:.41})},all(i,e){ce.isTall?Pr(e,Ho.set(0,4.1,-18),[.02*Math.sin(i*.16),.5,1],17,{wide:7.6,high:9,y:.37}):Pr(e,Ho.set(0,3.7,-17),[.03*Math.sin(i*.16),.36,1],17,{wide:16.5,high:Un()?5.6:6.6,y:.4})},rise(i,e){li.cast(0,e);let t=(i/2.6)**3;e.at.y+=60*t,e.at.z+=26*t,e.to.y+=3*t},world(i,e){let t=rn(We.climb),n=[qn.x+qe(.5,.1),2,qn.z+qe(5.6,7.4)];e.at.set(Mt(n[0],0,t),Mt(n[1],qe(84,98),t**1.5),Mt(n[2],qe(98,100),t**1.3)),e.to.set(Mt(qn.x,0,t),Mt(qe(-.15,-.5),0,t),Mt(qn.z,qe(-2,8),t)),e.fov=qe(50,66)}},Nr=[];function yn(i,e,t=""){let n=Object.assign(document.createElement("p"),{className:`label ${t}`,textContent:Dr(i)});document.body.append(n);let s={key:i,box:n,put:e};return Nr.push(s),requestAnimationFrame(()=>requestAnimationFrame(()=>s.isGone||n.classList.add("shown"))),s}function Zn(...i){for(let e of i)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),setTimeout(()=>(e.box.remove(),Nr.splice(Nr.indexOf(e),1)),600))}function Ey(){for(let{box:i,put:e}of Nr){let{x:t,y:n}=e(),s=i.offsetWidth/2+12;i.style.transform=`translate(${sn(t,s,Math.max(s,ce.W-s))}px, ${Math.max(n,i.offsetHeight/2+8)}px) translate(-50%, -50%)`}}var Tu=(i,e,t)=>()=>Es(i,e,t),Zs=i=>()=>{let e=Ut.places[i];return Es(e.x,e.y+(Un()?.55:-.12),e.z)},Ty=i=>()=>{let{x:e,y:t,z:n,big:s}=Ut.book(i),r=Es(e,t+s*.72,n);return{x:r.x,y:r.y-qe(26,16)}},Fn=Object.assign(document.createElement("button"),{type:"button",id:"first",hidden:!0});Fn.append(Object.assign(document.createElement("span"),{className:"pulse"}),Object.assign(document.createElement("b"),{}));document.body.append(Fn);function Ay(){if(Fn.hidden)return;let i=Ut.places[rt.first],[e,t]=[Es(i.x,i.y+1.85,i.z),Es(i.x,i.y,i.z)],n=Math.max(74,(t.y-e.y)*.82);Fn.style.transform=`translate(${e.x}px, ${(e.y+t.y)/2}px) translate(-50%, -50%)`,Fn.style.width=Fn.style.height=`${n}px`}var Np=()=>{Nr.forEach(({key:i,box:e})=>e.textContent=Dr(i)),Fn.lastChild.textContent=Dr("tell"),Ut.pages.draw(),ot.pages.draw()};Ts=jf(ce,Ie,wu,()=>queueMicrotask(Np));document.fonts?.load?.("600 40px Fraunces").then(Np).catch(()=>{});var As=Jf(ce,Ie,Ts,_c),Iu=["s1","s2","s3"],Up={};function os(i,e){return Up[i]=ce.time,As.tell(i,e)}function $s(i,e,t=0){let n=Ts.of(i),s=n.split(/(?<=[.?!]) /).slice(0,e).join(" ").length;return ce.wait(Math.max(0,Up[i]+_c[Ts.language][i]*(s/n.length)-t-ce.time))}var Rs=1,rs=0,We={act:"start",near:0,climb:0,isTold:!1,isRefused:!1,isOver:!1,reached:0,steps:0};function Ry(i,e){ht.time.value=e,ht.waves.value=e*(yt?.6:1),at.isAtHome&&at.group.visible?(at.canoe.position.set(_y?5.2:10.8,.42,-11.6),at.canoe.rotation.set(-.1,-.5,.05,"YXZ")):at.update(i,e),We.step?.(i,e),Dp(i),Yn.update(e,i),Ut.update(i,e),ot.update(e);for(let t of[Ec,Cu,Go])t.update(i,e);ws.houses.now.value+=i,ht.ring.value.x+=i*7,ht.ring.value.y*=Math.exp(-i*.9),Lp.value*=Math.exp(-i*1.1),$n.light.value=vn($n.light.value,Rs,i,1.6),Ey(),Ay()}function Cy(i,e=1){ht.ringAt.value.copy(i),ht.ring.value.set(0,yt?e*.5:e)}var Sc=(i,e,t)=>ce.during(t,n=>$n.white.value=Mt(i,e,zt(n))),Ur=(i,e,t)=>ce.during(t,n=>$n.dark.value=Mt(i,e,zt(n)));async function Iy(){We.act="bank",Wo("bank"),ot.lay(by),ce.isTall&&ot.dish.position.set(0,-.69,1.02),Object.assign(ot.state,{open:0,leaf:0,written:0,hand:0,left:Ht.accounts,before:Ht.before,after:Ht.after}),We.near=0,Fr(52,-40),Vo(0,6,-.6,7),Bi.strength=.1,Rs=$n.light.value=.8,Jn(li.desk),dt.shore(.8),Ie.mood("open",{loud:.36,open:620}),As.ready("line","trust","idea"),await Yf(ce,{to:()=>({...ot.at(0,.5,.24),size:qe(ce.H*.2,ce.W*.24)}),hold:.7,seconds:1.4});let i=yn("bank",()=>ot.at(0,-.13)),e=os("line",{rest:.5});await $s("line",1,.5);let t=yn("empty",()=>{let r=ot.dish.getWorldPosition(Ho),o=Es(r.x,r.y+.1,r.z);return{x:o.x,y:o.y-o.metre*qe(.34,-.48)}});Ie.note("bowl",74,{loud:.12,wet:.7,pan:-.4}),await ce.wait(1.35),ce.during(2.6,r=>We.near=r),await ce.wait(.45),dt.leaf(.3),await ce.during(1.3,r=>ot.state.open=rn(r)),Zn(t),Ie.note("glass",74,{loud:.14,wet:.9}),await e,We.act="trust";let n=os("trust",{rest:.5});Object.assign(ot.state,{tip:[.13,zi.after],lift:1}),Zn(i);let s=yn("pen",()=>ot.at(0,-.13));await ce.during(1.1,r=>ot.state.hand=rn(r)),await ce.during(.35,r=>ot.state.lift=1-zt(r)),dt.pen(1.9),await ce.during(2.1,r=>(ot.state.written=Mt(.11,.95,r),ot.state.tip=[ot.state.written,zi.after])),ot.state.written=1,await ce.during(.25,r=>ot.state.lift=zt(r)),await ce.wait(.25),ce.during(1,r=>ot.state.hand=1-rn(r)),await ce.wait(.55),Zn(s),await ce.during(1.15,r=>ot.state.open=1-rn(r)),dt.shut(),await n,await Sc(0,1,.45)}async function Py(){We.act="sail",We.slip=0,Wo("voyage"),mc.value=0,ht.shafts.value=.8,ht.take.value.set(.13,.04,.022),ht.give.value.set(3e-4,.0044,.0074),Fr(36,62),Bi.strength=.26,rs=0,Rs=$n.light.value=1.05,Object.assign(at,{way:0,isCut:!1,pull:0,fear:0,knife:0,speed:2.6}),at.rope.cut.value=at.rope.snap.value=at.rope.hum.value=0,at.rope.sag.value=.45;let i=!1;We.step=()=>{if(ht.storm.value=rs,ht.swell.value=Mt(.34,1.3,rs),ht.chop.value=Mt(1.1,1.7,rs),bc.much.value=zt(rs*1.6-.5),at.fear=zt(rs*1.4-.3),i)return;let{slip:o}=We,a=at.raft.localToWorld(On(o*o*3.4,.62-Math.max(0,o-.55)*2.4,0));Yn.lay(o?a.x:at.stone.x,o?a.y:at.stone.y,o?a.z:at.stone.z,at.raft.rotation.y,Math.PI/2+at.raft.rotation.x,at.raft.rotation.z),Vo(0,0,at.way-6,13),dt.sea(rs)},ht.swell.value=.34,at.update(0,ce.time),Jn(li.sail),Ie.mood("lift",{loud:.42,open:900}),Sc(1,0,.6),await ce.wait(.9);let e=os("idea",{rest:2.4});await ce.wait(.5);let t=yn("worth",()=>{let{x:o,y:a,z:l}=Yn.stone.position,c=Es(o,a+.5,l);return{x:c.x,y:c.y-qe(Un()?30:52,46)}});await $s("idea",1,.8),Zn(t),We.act="storm",await Ur(0,1,.16),rs=.86,Rs=$n.light.value=1.9,at.isCut=!0,at.rope.snap.value=.6;let n=at.raft,s=n.position.clone();dt.snap(),dt.sea(.9),Ie.mood("dark",{loud:.4,open:320,seconds:.4}),ct.shake=yt?.3:1.2,Jn((o,a)=>{a.at.set(s.x+qe(-4.6,-3.4),Math.max(s.y+2.5,Eu(s.x-4,s.z+6)+1.2),s.z+qe(6.6,8.4)-.3*o),a.to.set(s.x+qe(.7,.5),s.y-qe(Un()?1.7:.5,1.1),s.z),a.fov=qe(46,58)}),Ur(1,0,.16);let r=!1;await ce.during(1.9,o=>{if(n.position.set(s.x,Eu(s.x,s.z)-.1-.8*o*o,s.z),n.rotation.z=-1.15*zt(o*1.3)**1.3,n.updateMatrixWorld(),We.slip=zt(o*1.45-.35),o>.5&&!r){r=!0,dt.splash(.9);for(let a=0;a<130;a++){let l=Math.random()*6.283;Go.add(n.position.x+1.7+Math.cos(l)*1.1,Eu(1.6,n.position.z),n.position.z+Math.sin(l)*1.3,Math.cos(l)*Lr(.4,2.8),Lr(2,6.5),Math.sin(l)*Lr(.4,2.6),Lr(.02,.09),1.6,.8)}}}),i=!0,await Ly(),await Pu(),await e}async function Ly(){We.act="sink";let{raft:i}=at,e=On(i.position.x+1.4,-.6,i.position.z),t=e.clone();at.line.visible=!1,Go.clear(),dt.silence(.12),dt.under(1),Ie.air({from:900,to:140,seconds:1.4,loud:.5,type:"lowpass",attack:.01,wet:.8}),Ie.mood("alone",{loud:.4,open:260,seconds:1}),ht.shafts.value=2,ht.take.value.set(.12,.034,.021),ht.give.value.set(4e-4,.0042,.0092),Fr(48,40),Bi.strength=.34,Rs=$n.light.value=1.55,rs=.1;let n=We.step,[s,r,o,a,l]=[1.6,0,.35,1,0];We.step=(c,h)=>{for(n(c,h),s=vn(s,2.1,c,.8),t.y-=s*c,t.x+=.22*Math.sin(h*.7)*c,o+=.2*c,a+=.55*c,l+=.24*c,Yn.lay(t.x,t.y,t.z,o,a,l),r+=c*80;r>1;r--){let[u,d]=[Math.random()*6.283,Lr(.4,1.4)],f=On(Math.cos(u)*d,Math.sin(u)*d,0).applyEuler(Yn.stone.rotation);Ec.add(t.x+f.x,t.y+f.y,t.z+f.z,0,.2,0,.014+.075*Math.random()**3,Lr(2.5,5.5),1),Math.random()<.05&&dt.bubble()}Vo(t.x,t.y,t.z,6)},Jn((c,h)=>{h.at.set(e.x+qe(2.3,1.4),e.y-qe(9.4,11)-.25*c,e.z+qe(3.4,3.8)),h.to.copy(t),h.to.y-=qe(.9,1.5),h.fov=qe(56,70)}),await ce.wait(3),await Ur(0,1,.3)}async function Pu(i){We.act="split",We.step=void 0,Wo("village"),mc.value=1,My(),ht.still.value=1,ht.chop.value=.9,ht.shafts.value=1.1,Fr(30,50),Vo(0,4,-20,qe(27,25)),Bi.strength=.16,Rs=$n.light.value=.95,Ut.clear(),Ut.ledger.write(rt.ida),Jn(li.split),dt.shore(1),Ie.mood("warm",{loud:.36,open:760}),!i&&(Ur(1,0,.45),We.marks=[yn("sunk",Tu(Ss.x,Ss.y+1.95,0)),yn("village",qe(Tu(0,3.1,-14),Tu(0,4.3,-14)))],await ce.wait(.6),dt.stone(.4),ce.during(6,e=>Lp.value=.9*zt(e*6)*(1-zt(e*4-3))),Cy(ht.stoneAt.value,.9))}async function Dy(){We.act="books",Ut.folk.mesh.visible||await Pu(!0),As.ready("stepOne","stepTwo","stepThree"),As.steps(Iu,1);let i=os("stepOne",{rest:.7});await $s("stepOne",1,.5),Zn(...We.marks??[]),Jn(li.cast,2.4),await ce.wait(1.7);let e=Ut.places[rt.ida];e.glow=1.4,e.arms=1,Ie.note("bowl",62,{loud:.2,wet:.8,pan:-.5}),We.idaIs=yn("idaIs",Zs(rt.ida)),await $s("stepOne",2),dt.start(),Ut.open(rt.ida,2.4);for(let n=0;n<9;n++)ce.wait(n*.2).then(()=>(dt.leaf(.08,n/5-.8),dt.book(n/5-.8)));await ce.wait(.9);let t=yn("ownBook",Zs(qe(rt.middle,rt.first)));await i,Zn(t)}async function Ny(){We.act="news";let{ledger:i,places:e}=Ut;As.steps(Iu,2),Ut.onNews=(u,d)=>{let f=sn(u.x/9,-.8,.8);if(d.isLooking)return u.isCast&&dt.look(f);d.isRight?(dt.book(f),u.isCast&&dt.leaf(.12,f)):dt.no(f)};let t=i.give(rt.ida,rt.amara);Zn(We.idaIs);let n=yn("idaPays",Un()?Zs(rt.ida):Ty(rt.ida)),s=yn("amaraIs",Zs(rt.amara));e[rt.ida].arms=e[rt.amara].arms=1,Ut.pay(e[rt.amara],e[rt.ida]);for(let u=0;u<12;u++)ce.wait(.6+u*.16).then(()=>dt.basket(-.5));let r=!1;Fn.hidden=!1,requestAnimationFrame(()=>Fn.classList.add("shown")),Fn.onclick=()=>r=!0,ce.touch=()=>{let{x:u,y:d,width:f,height:m}=Fn.getBoundingClientRect();return{x:u+f/2,y:d+m/2}},await ce.until(()=>r,1.3);let o=os("stepTwo",{rest:.6}),a=_c[Ts.language].stepTwo;await ce.until(()=>r,4.4),We.isTold=!0,We.byHand=r,Fn.classList.remove("shown"),Fn.onclick=null,ce.touch=void 0,ce.wait(.4).then(()=>Fn.hidden=!0),dt.start(),Object.assign(i.pace,{look:.5,tell:.3}),e[rt.ida].arms=1,i.tell(rt.first,t),await ce.wait(.5),Zn(n);let l=qe(rt.middle,rt.first);await ce.until(()=>i.books[l].hears?.look!==void 0,4);let c=yn("check",Zs(l),"good");await ce.until(()=>i.books[rt.amara].hears?.look!==void 0,4),Jn(li.all,Math.min(2.6,a*.3)),await ce.wait(.5),Zn(c,s),await ce.until(()=>i.share(rt.amara)>=1,7),We.agreed=i.share(rt.amara),await o,dt.agreed(.24),Ut.agree();let h=yn("allHave",()=>({x:ce.W/2,y:ce.H*qe(Un()?.23:.125,.2)}),"good");await ce.wait(2.4),Zn(h)}async function Uy(){We.act="lie";let{ledger:i,places:e}=Ut;As.steps(Iu,3),Jn(li.cast,1.7),Ie.mood("tense",{loud:.36,open:480,seconds:.8}),await ce.wait(.7);let t=os("stepThree",{rest:.6});await ce.wait(.5),dt.lie();let n=i.lie(rt.liar),s=yn("liar",Zs(rt.liar),"bad");await $s("stepThree",1,.9);let r=e[rt.liar];Object.assign(i.pace,{look:.8}),e.forEach((a,l)=>l!==rt.liar&&i.tell(l,n,.12*Math.hypot(a.x-r.x,a.z-r.z))),await ce.wait(1);let o=yn("ownSays",Zs(rt.first),"good");await ce.until(()=>!i.isBusy(),6),We.lied=i.share(-1),We.isRefused=i.share(rt.amara)===(e.length-1)/e.length,Ut.strike(),dt.shut(),s.key="refused",s.box.textContent=Dr("refused"),Ie.mood("warm",{loud:.4,open:800,seconds:1.2}),await t,await ce.wait(1.5),Zn(s,o),As.noSteps()}function Pp(i){ws.look.hour.value=i,Fr(Mt(2.5,13,i),196)}async function Fy(){We.act="rise",As.ready("name","take","next");let i=os("name",{rest:.8});Ie.mood("open",{loud:.36,open:700,seconds:1}),Jn(li.rise),Ie.air({from:200,to:2400,seconds:2.6,loud:.2,attack:2,wet:.8}),await $s("name",1,.75),await Sc(0,1,.5),We.act="world",Wo("high"),Bi.strength=qe(.42,.3),Rs=$n.light.value=1,Pp(.42),We.climb=0,Jn(li.world),dt.high();let[e,t,n]=ws.alone();Sc(1,0,.6);let s=yn("oneBook",()=>{let a=Es(e,t+.32,n);return{x:a.x,y:a.y-qe(Un()?40:66,60)}});await $s("name",2,.2),Zn(s),ws.tell(!0),dt.theme(),Ie.mood("home",{loud:.6,open:1500,seconds:1.5}),ce.during(yt?7:11,a=>{We.climb=a,Pp(Mt(.42,0,zt(a*1.2)))}),await ce.wait(1.2);let r=yn("copies",()=>({x:ce.W/2,y:ce.H*qe(Un()?.1:.07,.1)}),"wide"),o=()=>{let{steps:a,reached:l}=ws.tell(!1);Object.assign(We,{steps:a,reached:l}),dt.round(We.rounds=(We.rounds??0)+1)};await i,o(),await ce.wait(2.6),o(),await ce.wait(2.2),Zn(r),We.act="take",await os("take",{rest:.9}),await Ur(0,1,.6)}async function Oy(){We.act="old",Wo("evening"),ot.lay(ki),Object.assign(ot.state,{open:1,leaf:.75,written:0,hand:0,lift:1,tip:[.16,zi.forged],left:Ht.oldLeft,before:Ht.old,after:Ht.forged,glow:0}),Fr(19,-52),Vo(ki.x,ki.y,ki.z,9),Bi.strength=.2,Rs=$n.light.value=.62,$n.warm.value=1,Jn(li.rock),dt.shore(.5),Ie.mood("tense",{loud:.3,open:420,seconds:1}),Ur(1,0,.8),dt.leaf(.2),ce.during(1,e=>ot.state.leaf=.75*(1-rn(e))),await ce.wait(.5);let i=os("next",{rest:1});await ce.wait(.5),await ce.during(1,e=>ot.state.hand=rn(e)),await ce.during(.3,e=>ot.state.lift=1-zt(e)),dt.pen(1.4),await ce.during(1.5,e=>(ot.state.written=Mt(.1,.97,e),ot.state.tip=[ot.state.written,zi.forged])),ot.state.written=1,We.isForged=!0,ce.during(.3,e=>ot.state.lift=zt(e)),await ce.wait(.3),ce.during(.9,e=>ot.state.hand=1-rn(e)),await i,await Ts.end({from:()=>({...ot.at(.53,zi.forged),size:qe(90,60)})}),We.isOver=!0}var Fp={bank:Iy,stone:Py,books:Dy,news:Ny,lie:Uy,world:Fy,old:Oy},Au=Object.keys(Fp);async function Op(i="bank"){for(let e of Au.slice(Au.indexOf(i)))e!=="bank"&&globalThis.ascent?.bookmark(e).catch(()=>{}),await Fp[e]()}async function By(i){$f(),["books","news","lie","world"].includes(i)&&await Pu(!0),["news","lie","world"].includes(i)&&(Jn(li.cast),Ut.open(i==="news"?rt.ida:rt.amara))}var wc=!1;globalThis.ascent?.onSpot?.(i=>{!Au.includes(i)||wc||(wc=!0,By(i).then(()=>Op(i)))});globalThis.film=Object.assign(ce,{state:We,stage:hc,world:ht,shore:Ut,reef:Yn,bank:ot,voyage:at,high:ws,eye:ct,shots:li,words:Ts,NODES:ln,look:Jn,labels:Nr,async to(i,e=60){for(let t=0;t<e;t+=.1){if(i())return!0;await ce.run(.1)}return!!i()}});ce.start(kt);wc||(wc=!0,await Op());
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
