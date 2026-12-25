await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var nf=0,zh=1,sf=2;var Oo=1,rf=2,Jr=3,Hn=0,Jt=1,Tt=2,rr=0,Kr=1,Pi=2,kh=3,Hh=4,As=5;var or=100,of=101,af=102,lf=103,Nl=104,cf=200,Li=201,hf=202,uf=203,Gh=204,Rs=205,df=206,ff=207,pf=208,mf=209,gf=210,xf=211,vf=212,_f=213,yf=214,ja=0,Qa=1,el=2,Br=3,tl=4,nl=5,il=6,sl=7,Vh=0,Mf=1,Sf=2,Di=0,Wh=1,qh=2,Xh=3,Yh=4,Zh=5,$h=6,Jh=7;var Kh=300,Qi=301,Cs=302,Bo=303,zo=304,vs=1e3,Ei=1001,rl=1002,dt=1003,Ul=1004;var jh=1005;var kt=1006,bf=1007;var es=1008;var Gn=1009,Qh=1010,eu=1011,jr=1012,Fl=1013,Vn=1014,xn=1015,Kt=1016,Ol=1017,Bl=1018,ar=1020,tu=35902,nu=35899,iu=1021,su=1022,_i=1023,Ri=1026,Ni=1027,Is=1028,zl=1029,Ps=1030,kl=1031;var Hl=1033,ko=33776,Ho=33777,Go=33778,Vo=33779,Gl=35840,Vl=35841,Wl=35842,ql=35843,Xl=36196,Yl=37492,Zl=37496,$l=37488,Jl=37489,Wo=37490,Kl=37491,jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,lc=37818,cc=37819,hc=37820,uc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,qo=36285,xc=36286;var bo=2300,ol=2301,$a=2302,Ph=2303,Lh=2400,Dh=2401,Nh=2402;var wf=3200;var ru=0,Tf=1,ts="",Bn="srgb",Ks="srgb-linear",wo="linear",gt="srgb";var Ja=7680;var Ef=519,Af=512,Rf=513,Cf=514,ou=515,If=516,Pf=517,au=518,lu=519,Lf=35044;var cu="300 es",Qn=2e3,To=2001;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lm.Float16Array=Float16Array);function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=zr("canvas");return i.style.display="block",i}var Sd={},kr=null;function hu(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function Nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Nf(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=Nf(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,Oe(...i))}function Uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff={[ja]:ja,[el]:il,[tl]:tl,[Br]:nl,[Qa]:Qa,[il]:el,[sl]:sl,[nl]:Br},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,al=180/Math.PI;function Xo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Nm(i,e){return(i%e+e)%e}function oh(i,e,t){return(1-t)*i+t*e}function vc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Um(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+v*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new I,bd=new zn,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*v+a*y+l*T,r[3]=o*m+a*M+l*S,r[6]=o*g+a*_+l*x,r[1]=c*v+h*y+d*T,r[4]=c*m+h*M+d*S,r[7]=c*g+h*_+d*x,r[2]=u*v+f*y+p*T,r[5]=u*m+f*M+p*S,r[8]=u*g+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new ze,wd=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var st=Om();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,ll=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=zr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var zm=0,hh=new I,wn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=kt,o=es,a=_i,l=Gn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Xo(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Kh;wn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,T=(g+1)/2,S=(h+u)/4,x=(d+v)/4,E=(p+m)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dt,this.minFilter=dt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,v,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(km,e,Hm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ps.crossVectors(n,Fn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ps.crossVectors(n,Fn)),ps.normalize(),Ma.crossVectors(Fn,ps),s[0]=ps.x,s[4]=Ma.x,s[8]=Fn.x,s[1]=ps.y,s[5]=Ma.y,s[9]=Fn.y,s[2]=ps.z,s[6]=Ma.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],T=n[15],S=s[0],x=s[4],E=s[8],P=s[12],R=s[1],N=s[5],F=s[9],D=s[13],O=s[2],H=s[6],X=s[10],V=s[14],K=s[3],W=s[7],j=s[11],_e=s[15];return r[0]=o*S+a*R+l*O+c*K,r[4]=o*x+a*N+l*H+c*W,r[8]=o*E+a*F+l*X+c*j,r[12]=o*P+a*D+l*V+c*_e,r[1]=h*S+d*R+u*O+f*K,r[5]=h*x+d*N+u*H+f*W,r[9]=h*E+d*F+u*X+f*j,r[13]=h*P+d*D+u*V+f*_e,r[2]=p*S+v*R+m*O+g*K,r[6]=p*x+v*N+m*H+g*W,r[10]=p*E+v*F+m*X+g*j,r[14]=p*P+v*D+m*V+g*_e,r[3]=y*S+M*R+_*O+T*K,r[7]=y*x+M*N+_*H+T*W,r[11]=y*E+M*F+_*X+T*j,r[15]=y*P+M*D+_*V+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*f-c*u,M=a*f-c*d,_=a*u-l*d,T=o*f-c*h,S=o*u-l*h,x=o*d-a*h;return t*(v*y-m*M+g*_)-n*(p*y-m*T+g*S)+s*(p*M-v*T+g*x)-r*(p*_-v*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-s*o,_=t*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,E=h*v-d*p,P=h*m-u*p,R=h*g-f*p,N=d*m-u*v,F=d*g-f*v,D=u*g-f*m,O=y*D-M*F+_*N+T*R-S*P+x*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*D-l*F+c*N)*H,e[1]=(s*F-n*D-r*N)*H,e[2]=(v*x-m*S+g*T)*H,e[3]=(u*S-d*x-f*T)*H,e[4]=(l*R-o*D-c*P)*H,e[5]=(t*D-s*R+r*P)*H,e[6]=(m*_-p*x-g*M)*H,e[7]=(h*x-u*_+f*M)*H,e[8]=(o*F-a*R+c*E)*H,e[9]=(n*R-t*F-r*E)*H,e[10]=(p*S-v*_+g*y)*H,e[11]=(d*_-h*S-f*y)*H,e[12]=(a*P-o*N-l*E)*H,e[13]=(t*N-n*P+s*E)*H,e[14]=(v*M-p*T-m*y)*H,e[15]=(h*T-d*M+u*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,m=o*d,g=a*d,y=l*c,M=l*h,_=l*d,T=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+_)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(u+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=br.set(s[0],s[1],s[2]).length(),a=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Qn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===To)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Qn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===To)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new I,di=new ut,km=new I(0,0,0),Hm=new I(1,1,1),ps=new I,Ma=new I,Fn=new I,Ed=new ut,Ad=new zn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gm=0,Rd=new I,wr=new zn,Wi=new ut,Sa=new I,mo=new I,Vm=new I,Wm=new zn,Cd=new I(1,0,0),Id=new I(0,1,0),Pd=new I(0,0,1),Ld={type:"added"},qm={type:"removed"},Tr={type:"childadded",child:null},uh={type:"childremoved",child:null},dh=!0,fh=!0,xi=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ei,n=new zn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new ze}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=dh,this.matrixWorldAutoUpdate=fh,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(mo,Sa,this.up):Wi.lookAt(Sa,mo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Wi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fh=e}};xi.DEFAULT_UP=new I(0,1,0);var gn=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Nm(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ph(o,r,e+1/3),this.g=ph(o,r,e),this.b=ph(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return st.workingToColorSpace(Sn.copy(this),e),Math.round(Ye(Sn.r*255,0,255))*65536+Math.round(Ye(Sn.g*255,0,255))*256+Math.round(Ye(Sn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Bn){st.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Xs),fi.s===0&&(fi.h=Xs.h),Xs.s===0&&(Xs.h=fi.h);let n=oh(fi.h,Xs.h,t),s=oh(fi.s,Xs.s,t),r=oh(fi.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ze;Ze.NAMES=Of;var js=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new I,qi=new I,mh=new I,Xi=new I,Er=new I,Ar=new I,Dd=new I,gh=new I,xh=new I,vh=new I,_h=new pt,yh=new pt,Mh=new pt,Ao=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),qi.subVectors(n,t),mh.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(qi),l=pi.dot(mh),c=qi.dot(qi),h=qi.dot(mh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return _h.setScalar(0),yh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(Mh,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),qi.subVectors(e,t),pi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),pi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Ar.subVectors(r,n),gh.subVectors(e,n);let l=Er.dot(gh),c=Ar.dot(gh);if(l<=0&&c<=0)return t.copy(n);xh.subVectors(e,s);let h=Er.dot(xh),d=Ar.dot(xh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Er,o);vh.subVectors(e,r);let f=Er.dot(vh),p=Ar.dot(vh);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ar,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Dd.subVectors(r,s),a=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Dd,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(go),wa.subVectors(this.max,go),Rr.subVectors(e.a,go),Cr.subVectors(e.b,go),Ir.subVectors(e.c,go),!Sh(Ym,Rr,Cr,Ir,wa)))return!1;ms.subVectors(Cr,Rr),gs.subVectors(Ir,Cr),Ys.subVectors(Rr,Ir);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ys.z,Ys.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ys.z,0,-Ys.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ys.y,Ys.x,0];return Sh(t,Rr,Cr,Ir,wa)?(Ta.crossVectors(ms,gs),t=[Ta.x,Ta.y,Ta.z],Sh(t,Rr,Cr,Ir,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new I,new I,new I,new I,new I,new I,new I,new I],mi=new I,ba=new Ii,Rr=new I,Cr=new I,Ir=new I,ms=new I,gs=new I,Ys=new I,go=new I,wa=new I,Ta=new I,Zs=new I,Ym=[1,0,0,0,1,0,0,0,1];function Sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new I,Ea=new ue,Zm=0,Pt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Um(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fm(e,this.array)}};var Wr=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=new Ii,xo=new I,bh=new I,Ji=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(bh)),this.expandByPoint(xo.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jm=0,jn=new ut,wh=new xi,Pr=new I,On=new Ii,vo=new Ii,wi=new I,Aa=new I,Ra=new I,_t=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?qr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,On.min),Ra.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Aa.addVectors(On.min,vo.min),Ra.addVectors(On.max,vo.max),On.expandByPoint(Aa),On.expandByPoint(Ra)):(On.expandByPoint(vo.min),On.expandByPoint(vo.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(e,c),wi.add(Pr)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;let h=new I,d=new I,u=new I,f=new ue,p=new ue,v=new ue,m=new I,g=new I;function y(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(F),a[P].add(m),a[R].add(m),a[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){let N=M[P],F=N.start,D=N.count;for(let O=F,H=Math.min(e.count,F+D);O<H;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new I,T=new I,S=new I,x=new I;function E(P){S.fromBufferAttribute(s,P),x.copy(S);let R=a[P];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,R);let F=T.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Pt(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Th=new I,Km=new I,jm=new ze,gi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Th.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jm.getNormalMatrix(e),s=this.coplanarPoint(Th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qm=0,_s=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Kr,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Rs,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new I,Eh=new I,Ca=new I,Ia=new I,Xr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Eh.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Ia.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=Ia.dot(this.direction),l=-Ia.dot(Ca),c=Ia.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Eh).addScaledVector(Ca,u),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,E,P,R,N,F,D,O,H,X,V,K;if(_>=T&&_>=S?(P=l,F=d,H=p,K=g,l>=0?(x=c,E=h,R=u,N=f,D=v,O=m,X=y,V=M):(x=h,E=c,R=f,N=u,D=m,O=v,X=M,V=y)):T>=S?(P=c,F=u,H=v,K=y,c>=0?(x=h,E=l,R=f,N=d,D=m,O=p,X=M,V=g):(x=l,E=h,R=d,N=f,D=p,O=m,X=g,V=M)):(P=h,F=f,H=m,K=M,h>=0?(x=l,E=c,R=d,N=u,D=p,O=v,X=g,V=y):(x=c,E=l,R=u,N=d,D=v,O=p,X=y,V=g)),P===0)return null;let W=x/P,j=E/P,_e=1/P,Se=R-W*F,Qe=N-j*F,$=D-W*H,ge=O-j*H,we=X-W*K,Le=V-j*K,xe=we*ge-Le*$,He=Se*Le-Qe*we,Yt=$*Qe-ge*Se;if(s){if(xe<0||He<0||Yt<0)return null}else if((xe<0||He<0||Yt<0)&&(xe>0||He>0||Yt>0))return null;let Ne=xe+He+Yt;if(Ne===0)return null;let vt=_e*(xe*F+He*H+Yt*K);return(Ne>0?vt<0:vt>0)?null:this.at(vt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nd=new ut,$s=new Xr,Pa=new Ji,Ud=new I,La=new I,Da=new I,Na=new I,Fd=new I,Od=new I,Bd=new I,Ua=new ue,Fa=new ue,Oa=new ue,Ah=new pt,Ba=new pt,zd=new I,za=new I,ct=class extends xi{constructor(e=new _t,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ba.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Ah.fromBufferAttribute(o[c],t),a?Ba.addScaledVector(Ah,d):Ba.addScaledVector(Ah.sub(n),d))}n.add(Ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(Pa.containsPoint($s.origin)===!1&&($s.intersectSphere(Pa,Ud)===null||$s.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){let S=a.getX(_),x=a.getX(_+1),E=a.getX(_+2);s=ka(this,g,e,n,c,h,d,S,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=ka(this,o,e,n,c,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=M;_<T;_+=3){let S=_,x=_+1,E=_+2;s=ka(this,g,e,n,c,h,d,S,x,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,M=m+1,_=m+2;s=ka(this,o,e,n,c,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Hn,a),l===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(za);return c<t.near||c>t.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,La),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Na);let h=e0(i,e,t,n,La,Da,Na,zd);if(h){let d=new I;Ao.getBarycoord(zd,La,Da,Na,d),s&&(i.getVertexAttribute("uv",a,Ua),i.getVertexAttribute("uv",l,Fa),i.getVertexAttribute("uv",c,Oa),h.uv=new ue().addScaledVector(Ua,d.x).addScaledVector(Fa,d.y).addScaledVector(Oa,d.z)),r&&(i.getVertexAttribute("uv1",a,Ua),i.getVertexAttribute("uv1",l,Fa),i.getVertexAttribute("uv1",c,Oa),h.uv1=new ue().addScaledVector(Ua,d.x).addScaledVector(Fa,d.y).addScaledVector(Oa,d.z)),o&&(i.getVertexAttribute("normal",a,Fd),i.getVertexAttribute("normal",l,Od),i.getVertexAttribute("normal",c,Bd),h.normal=new I().addScaledVector(Fd,d.x).addScaledVector(Od,d.y).addScaledVector(Bd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Ao.getNormal(La,Da,Na,u.normal),h.face=u,h.barycoord=d}return h}var Qs=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dt,h=dt,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new ut,kd=new ut,Ha=[],Hd=new Ii,t0=new ut,_o=new ct,yo=new Ji,Ro=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Hd.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),yo.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),kd.multiplyMatrices(n,Lr),_o.matrixWorld=kd,_o.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,t.push(l)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,Is,xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Ji,n0=new ue(.5,.5),Ga=new I,er=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-y).normalize(),s[1].setComponents(c+o,f+h,g+p,T+y).normalize(),s[2].setComponents(c+a,f+d,g+v,T+M).normalize(),s[3].setComponents(c-a,f-d,g-v,T-M).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,g-m,T-_).normalize();else if(s[4].setComponents(c-l,f-u,g-m,T-_).normalize(),t===Qn)s[5].setComponents(c+l,f+u,g+m,T+_).normalize();else if(t===To)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=n0.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new ut,ul=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new er),n[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new er),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dl=class extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new ut,Uh=new Xr,Va=new Ji,Wa=new I,tr=class extends xi{constructor(e=new _t,t=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Vd.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(Vd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,v=f;p<v;p++){let m=c.getX(p);Wa.fromBufferAttribute(d,m),Wd(Wa,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,v=f;p<v;p++)Wa.fromBufferAttribute(d,p),Wd(Wa,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(i,e,t,n,s,r,o){let a=Uh.distanceSqToPoint(i);if(a<t){let l=new I;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Co=class extends wn{constructor(e=[],t=Qi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Io=class extends wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends wn{constructor(e,t,n=Vn,s,r,o,a=dt,l=dt,c,h=Ri,d=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends vi{constructor(e,t=Vn,n=Qi,s,r,o=dt,a=dt,l,c=Ri){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2));function p(v,m,g,y,M,_,T,S,x,E,P){let R=_/x,N=T/E,F=_/2,D=T/2,O=S/2,H=x+1,X=E+1,V=0,K=0,W=new I;for(let j=0;j<X;j++){let _e=j*N-D;for(let Se=0;Se<H;Se++){let Qe=Se*R-F;W[v]=Qe*y,W[m]=_e*M,W[g]=O,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(Se/x),d.push(1-j/E),V+=1}}for(let j=0;j<E;j++)for(let _e=0;_e<x;_e++){let Se=u+_e+H*j,Qe=u+_e+H*(j+1),$=u+(_e+1)+H*(j+1),ge=u+(_e+1)+H*j;l.push(Se,Qe,ge),l.push(Qe,$,ge),K+=6}a.addGroup(f,K,P),f+=K,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ii=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function y(){let _=new I,T=new I,S=0,x=(t-e)/n;for(let E=0;E<=r;E++){let P=[],R=E/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,O=D*l+a,H=Math.sin(O),X=Math.cos(O);T.x=N*H,T.y=-R*n+m,T.z=N*X,d.push(T.x,T.y,T.z),_.set(H,x,X).normalize(),u.push(_.x,_.y,_.z),f.push(D,1-R),P.push(p++)}v.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let R=v[P][E],N=v[P+1][E],F=v[P+1][E+1],D=v[P][E+1];(e>0||P!==0)&&(h.push(R,N,D),S+=3),(t>0||P!==r-1)&&(h.push(N,F,D),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let T=p,S=new ue,x=new I,E=0,P=_===!0?e:t,R=_===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=s;F++){let O=F/s*l+a,H=Math.cos(O),X=Math.sin(O);x.x=P*X,x.y=m*R,x.z=P*H,d.push(x.x,x.y,x.z),u.push(0,R,0),S.x=H*.5+.5,S.y=X*.5*R+.5,f.push(S.x,S.y),p++}for(let F=0;F<s;F++){let D=T+F,O=N+F;_===!0?h.push(O,O+1,D):h.push(O+1,O,D),E+=3}c.addGroup(g,E,_===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new ut;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Do{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qd=new I,Xd=new I,Rh=new du,Ch=new du,Ih=new du,Yr=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xd.subVectors(s[0],s[1]).add(s[0]),c=Xd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Rh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),Ch.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),Ih.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ch.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ih.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Rh.calc(l),Ch.calc(l),Ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function i0(i,e){let t=1-i;return t*t*e}function s0(i,e){return 2*(1-i)*i*e}function r0(i,e){return i*i*e}function Mo(i,e,t,n){return i0(i,e)+s0(i,t)+r0(i,n)}function o0(i,e){let t=1-i;return t*t*t*e}function a0(i,e){let t=1-i;return 3*t*t*i*e}function l0(i,e){return 3*(1-i)*i*i*e}function c0(i,e){return i*i*i*e}function So(i,e,t,n,s){return o0(i,e)+a0(i,t)+l0(i,n)+c0(i,s)}var pl=class extends si{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(e,s.x,r.x,o.x,a.x),So(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends si{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(e,s.x,r.x,o.x,a.x),So(e,s.y,r.y,o.y,a.y),So(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends si{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends si{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends si{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends si{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y),Mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Yd(a,l.x,c.x,h.x,d.x),Yd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},h0=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Yr,CubicBezierCurve:pl,CubicBezierCurve3:ml,EllipseCurve:Do,LineCurve:gl,LineCurve3:xl,QuadraticBezierCurve:vl,QuadraticBezierCurve3:Ms,SplineCurve:_l});var Ss=class i extends _t{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new I,u=new ue,f=new I,p=new I,v=new I,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=t;y++){let M=n+y*h*s,_=Math.sin(M),T=Math.cos(M);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*T,o.push(d.x,d.y,d.z),u.x=y/t,u.y=S/(e.length-1),a.push(u.x,u.y);let x=l[3*S+0]*_,E=l[3*S+1],P=l[3*S+0]*T;c.push(x,E,P)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,T=_,S=_+e.length,x=_+e.length+1,E=_+1;r.push(T,S,E),r.push(x,E,S)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var cn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let M=0;M<c;M++){let _=M*d-r;p.push(_,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;f.push(M,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,T=e*Math.cos(_),S=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let P=E/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],_=h[g][y],T=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,S),(g!==n-1||l<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,p=new I;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var nr=class i extends _t{constructor(e=new Ms(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ue,h=new I,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),g()}function m(M){h=e.getPointAt(M/t,h);let _=o.normals[M],T=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,E=Math.sin(x),P=-Math.cos(x);l.x=P*_.x+E*T.x,l.y=P*_.y+E*T.y,l.z=P*_.z+E*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let T=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),x=(s+1)*M+_,E=(s+1)*(M-1)+_;p.push(T,S,E),p.push(S,x,E)}}function y(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new h0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zd(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Yo={clone:lr,merge:Tn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends Ge{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ml=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,a=2*t-n;break;case Nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*n-t;break;case Nh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[c+T]+M*o[l+T]+_*o[d+T];return r}},wl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Tl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends ws{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*u+p*2,y=d[g],M=d[g+1],_=e*u+p*2,T=h[_],S=h[_+1],x=m0(n,t,y,T,s);r[p]=Bf(x,v,M,S,m)}return r}};function Bf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function p0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function m0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Bf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=p0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Dm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ol;var Ts=class extends kn{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=bo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="color";var Rl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="number";var Cl=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends kn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=bo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new Pl,Zr=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Ll=class extends Zr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Nr.get(o);d===void 0&&(d=[],Nr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=zr("img");function l(){h(),t&&t(this);let d=Nr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ka.remove(`image:${e}`);let u=Nr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ka.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Uo=class extends Zr{constructor(e){super(e)}load(e,t,n,s){let r=new wn,o=new Ll(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Xa=new I,Ya=new zn,Ti=new I,ir=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,Ya,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xa,Ya,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new I,jd=new ue,Qd=new ue,bn=class extends ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sr=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ur=-90,Fr=1,$r=class extends xi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new bn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new bn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new bn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let l=new bn(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new bn(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",g0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",x0="[^"+pu.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",mu),_0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),S0=new RegExp("^"+v0+_0+y0+M0+"$"),b0=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],Fh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(n)||Za.includes(t.objectIndex)||Za.includes(s)||Za.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Fh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var ef=new ut,Fo=class{constructor(e,t,n=0,s=1/0){this.ray=new Xr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(e,t=!0,n=[]){return Oh(e,this,n,t),n.sort(tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Oh(e[s],this,n,t);return n.sort(tf),n}};function tf(i,e){return i.distance-e.distance}function Oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Oh(r[o],e,t,!0)}}var Bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gu(i,e,t,n){let s=w0(n);switch(t){case iu:return i*e;case Is:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case Ps:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case ko:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case Xl:case Yl:case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Wo:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qo:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(i){switch(i){case Gn:case Qh:return{byteLength:1,components:1};case jr:case eu:case Kt:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Vn:case Fl:case xn:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:k0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:q0,iridescence_fragment:X0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:vg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:qg,morphcolor_vertex:Xg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:$g,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:dx,roughnessmap_pars_fragment:fx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:_x,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Nx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:zx,distance_vert:kx,distance_frag:Hx,equirect_vert:Gx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:qx,meshbasic_vert:Xx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:$x,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},Jo=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:rr});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=kt),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new ct(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(i,e,t){return new Jo(i,{minFilter:es,generateMipmaps:e,type:Kt,colorSpace:Ks,depthBuffer:t})}function eo(i,e,t){return new Ge({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Jt,blending:rr,depthTest:!1,depthWrite:!1})}function kf(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dv=256,Gf=256,fv=512,_u=class{constructor(e){this._cubeMapGenerator=new Mc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(vc(6/r),16),dv),a=Math.min(2*o,Gf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sc(o,!1,!1),n.texture.minFilter=kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===Cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vc(s),Gf),fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pv(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Fi={basic:{uniforms:Tn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Tn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Tn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Tn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Tn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Tn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Tn([me.points,me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Tn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Tn([me.common,me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Tn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Tn([me.sprite,me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Tn([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Tn([me.lights,me.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Fi.physical={uniforms:Tn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var _c={r:0,b:0,g:0},mv=new ut,lp=new ze;lp.set(-1,0,0,0,1,0,0,0,1);function gv(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Qi||x===Cs||x===Bo||x===zo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let E=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new _u(i)),x.renderTarget=p.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(T){let S=!1,x=v(T);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ct(new ni(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:lr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=st.getTransfer(x.colorSpace)!==gt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ct(new cn(2,2),new Ge({name:"BackgroundMaterial",uniforms:lr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(_c,fu(i)),t.buffers.color.setClear(_c.r,_c.g,_c.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:g,addToRenderList:y,dispose:_}}function xv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,F,D,O,H){let X=!1,V=d(N,O,D,F);r!==V&&(r=V,c(r.object)),X=f(N,O,D,H),X&&p(N,O,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(N,F,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,F,D,O){let H=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let V=N.isInstancedMesh===!0?N.id:0,K=X[V];K===void 0&&(K={},X[V]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let j=W[H];return j===void 0&&(j=u(l()),W[H]=j),j}function u(N){let F=[],D=[],O=[];for(let H=0;H<t;H++)F[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:N,attributes:{},index:null}}function f(N,F,D,O){let H=r.attributes,X=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let _e=H[W],Se=X[W];if(Se===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),_e===void 0||_e.attribute!==Se||Se&&_e.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function p(N,F,D,O){let H={},X=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let _e=X[W];_e===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor));let Se={};Se.attribute=_e,_e&&_e.data&&(Se.data=_e.data),H[W]=Se,V++}r.attributes=H,r.attributesNum=V,r.index=O}function v(){let N=r.newAttributes;for(let F=0,D=N.length;F<D;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),H[N]!==F&&(i.vertexAttribDivisor(N,F),H[N]=F)}function y(){let N=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==N[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function M(N,F,D,O,H,X,V){V===!0?i.vertexAttribIPointer(N,F,D,H,X):i.vertexAttribPointer(N,F,D,O,H,X)}function _(N,F,D,O){v();let H=O.attributes,X=D.getAttributes(),V=F.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let _e=j.normalized,Se=j.itemSize,Qe=e.get(j);if(Qe===void 0)continue;let $=Qe.buffer,ge=Qe.type,we=Qe.bytesPerElement,Le=ge===i.INT||ge===i.UNSIGNED_INT||j.gpuType===Fl;if(j.isInterleavedBufferAttribute){let xe=j.data,He=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Yt=j.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ne=0;Ne<W.locationSize;Ne++)g(W.location+Ne,xe.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ne=0;Ne<W.locationSize;Ne++)M(W.location+Ne,Se/W.locationSize,ge,_e,He*we,(Yt+Se/W.locationSize*Ne)*we,Le)}else{if(j.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe,j.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<W.locationSize;xe++)m(W.location+xe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xe=0;xe<W.locationSize;xe++)M(W.location+xe,Se/W.locationSize,ge,_e,Se*we,Se/W.locationSize*xe*we,Le)}}else if(V!==void 0){let _e=V[K];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(W.location,_e);break;case 3:i.vertexAttrib3fv(W.location,_e);break;case 4:i.vertexAttrib4fv(W.location,_e);break;default:i.vertexAttrib1fv(W.location,_e)}}}}y()}function T(){P();for(let N in n){let F=n[N];for(let D in F){let O=F[D];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let D in F){let O=F[D];for(let H in O){let X=O[H];for(let V in X)h(X[V].object),delete X[V];delete O[H]}}delete n[N.id]}function x(N){for(let F in n){let D=n[F];for(let O in D){let H=D[O];if(H[N.id]===void 0)continue;let X=H[N.id];for(let V in X)h(X[V].object),delete X[V];delete H[N.id]}}}function E(N){for(let F in n){let D=n[F],O=N.isInstancedMesh===!0?N.id:0,H=D[O];if(H!==void 0){for(let X in H){let V=H[X];for(let K in V)h(V[K].object),delete V[K];delete H[X]}delete D[O],Object.keys(D).length===0&&delete n[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function vv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _v(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==_i&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==xn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:S}}function yv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,f);for(let T=0;T!==M;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Vf=256,Mv=3,Sv=20,cp=256,hp=16,bv=3,wv=new I,Tv=new Ze,bc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=wv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Tv));let m=new $r(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,vc(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===Cs?this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sc(e,!1,!1),n=Math.log2(e)-Mv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ev(),this._integrationMaterial=Av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ev(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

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
	`)}function Av(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function Rv(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sv}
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
	`)}function Cv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Bo||f===zo)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Jo(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Bo||f===zo,v=f===Qi||f===Cs;if(p||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new bc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new bc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Bo?u.mapping=Qi:f===zo&&(u.mapping=Cs),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Pv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?qr:Wr,_=new M(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,P=0;E<y;E+=3){let R=x[E+0],N=x[E+1],F=x[E+2];T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=F,T[P++]=F,T[P++]=R}}else{g=m.version;for(let x=0,E=0;x<y;x+=3){let P=x+0,R=x+1,N=x+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=N,T[E++]=N,T[E++]=P}}_.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Lv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:De("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nv(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*d),x=new Eo(S,_,T,d);x.type=xn,x.needsUpdate=!0;let E=M*4;for(let R=0;R<d;R++){let N=m[R],F=g[R],D=y[R],O=_*T*4*R;for(let H=0;H<N.count;H++){let X=H*E;f===!0&&(s.fromBufferAttribute(N,H),S[O+X+0]=s.x,S[O+X+1]=s.y,S[O+X+2]=s.z,S[O+X+3]=0),p===!0&&(s.fromBufferAttribute(F,H),S[O+X+4]=s.x,S[O+X+5]=s.y,S[O+X+6]=s.z,S[O+X+7]=0),v===!0&&(s.fromBufferAttribute(D,H),S[O+X+8]=s.x,S[O+X+9]=s.y,S[O+X+10]=s.z,S[O+X+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ue(_,T)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Uv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Fv={[Wh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function Ov(i,e,t,n,s,r){let o=new Ht(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _t;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let d=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),f=new ji(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,M=[],_=!1,T=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<M.length;E++){let P=M[E];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let x=o.width,E=o.height;M.length>0&&a===null&&(a=new Ht(x,E,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(x,E,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new vi(x,E),r===!0&&(c.format=Ni,c.type=ar)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<M.length;R++){let N=M[R];N.setSize&&N.setSize(x,E),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Di&&M.length===0)return!1;if(y=x,x!==null){let E=x.width,P=x.height;(o.width!==E||o.height!==P)&&this.setSize(E,P)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Di,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),E=(x-T)/1e3;T=x;let P=o,R=a;for(let N=0;N<M.length;N++){let F=M[N];F.enabled!==!1&&(F.render(S,R,P,E),F.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},st.getTransfer(p)===gt&&(d.defines.SRGB_TRANSFER="");let N=Fv[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(y),S.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var up=new wn,dp=new vi(1,1),fp=new Po(1),pp=new Eo,mp=new hl,gp=new Co,Wf=[],qf=[],Xf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),sn(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),sn(t,n)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),sn(t,n)}}function qv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Ec(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ec(dp):r=up,t.setTexture2D(e||r,s)}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ec(fp):r=gp,t.setTextureCube(e||r,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function i_(i){switch(i){case 5126:return Bv;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function o_(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function a_(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function l_(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c_(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h_(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u_(i,e){i.uniform1iv(this.addr,e)}function d_(i,e){i.uniform2iv(this.addr,e)}function f_(i,e){i.uniform3iv(this.addr,e)}function p_(i,e){i.uniform4iv(this.addr,e)}function m_(i,e){i.uniform1uiv(this.addr,e)}function g_(i,e){i.uniform2uiv(this.addr,e)}function x_(i,e){i.uniform3uiv(this.addr,e)}function v_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ec(dp):o=up;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function y_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mp,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ec(fp):o=gp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function S_(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pp,r[o])}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i_(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function w_(i,e,t){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$f(t,c===void 0?new yu(a,i,e):new Mu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Su(a),$f(t,d)),t=d}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);w_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T_=37297,E_=0;function A_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kf=new ze;function R_(i){st._getMatrix(Kf,st.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(e),a)}else return r}function C_(i,e){let t=R_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[Wh]:"Linear",[qh]:"Reinhard",[Xh]:"Cineon",[Yh]:"ACESFilmic",[$h]:"AgX",[Jh]:"Neutral",[Zh]:"Custom"};function P_(i,e){let t=I_[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new I;function L_(){st.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function N_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function Qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(F_,O_)}function O_(i,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bu(t)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(B_,z_)}function z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var k_={[Oo]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function H_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Cs]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(t),d=q_(t),u=D_(t),f=N_(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),m.length>0&&(m+=`
`)):(v=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Di?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,C_("linearToOutputTexel",t.outputColorSpace),L_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=bu(o),o=Qf(o,t),o=ep(o,t),a=bu(a),a=Qf(a,t),a=ep(a,t),o=tp(o),a=tp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,M=g+m+a,_=Jf(s,s.VERTEX_SHADER,y),T=Jf(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(T)||"",O=N.trim(),H=F.trim(),X=D.trim(),V=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let W=jf(s,_,"vertex"),j=jf(s,T,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Oe("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(T),x=new Qr(s,p),E=U_(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,T_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var Y_=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};function Z_(i){return i===Ps||i===Wo||i===qo}function $_(i,e,t,n,s,r){let o=new Gr,a=new wu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,P,R,N,F){let D=R.fog,O=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,X),K=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=j!==void 0?j.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let Qe,$,ge,we;if(K){let pe=Fi[K];Qe=pe.vertexShader,$=pe.fragmentShader}else{Qe=x.vertexShader,$=x.fragmentShader;let pe=a.getVertexShaderStage(x),We=a.getFragmentShaderStage(x);a.update(x,pe,We),ge=pe.id,we=We.id}let Le=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,Yt=N.isBatchedMesh===!0,Ne=!!x.map,vt=!!x.matcap,Lt=!!V,nt=Lt&&V.isPMREMTexture===!0,pn=!!x.aoMap,Bt=!!x.lightMap,Zn=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,ci=!!x.displacementMap,mn=!!x.emissiveMap,Un=!!x.metalnessMap,$n=!!x.roughnessMap,Jn=x.anisotropy>0,U=x.clearcoat>0,Kn=x.diffuseRoughness>0,Nt=x.dispersion>0,Ut=x.retroreflectivity>0,ae=x.iridescence>0,en=x.sheen>0,Ue=x.transmission>0,ke=Jn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,Q=Kn&&!!x.diffuseRoughnessMap,J=ae&&!!x.iridescenceMap,se=ae&&!!x.iridescenceThicknessMap,le=en&&!!x.sheenColorMap,Y=en&&!!x.sheenRoughnessMap,Z=!!x.specularMap,re=!!x.specularColorMap,be=!!x.specularIntensityMap,C=Ue&&!!x.transmissionMap,q=Ue&&!!x.thicknessMap,ee=!!x.gradientMap,ie=!!x.alphaMap,de=x.alphaTest>0,fe=!!x.alphaHash,Fe=!!x.extensions,te=Di;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ve=nt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Re={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:$,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Yt,batchingColor:Yt&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:vt,envMap:Lt,envMapMode:Lt&&V.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ve.length-1:null,envMapSize:nt?Ve[0].width:null,aoMap:pn,lightMap:Bt,bumpMap:Zn,normalMap:Dt,displacementMap:ci,emissiveMap:mn,normalMapObjectSpace:Dt&&x.normalMapType===Tf,normalMapTangentSpace:Dt&&x.normalMapType===ru,packedNormalMap:Dt&&x.normalMapType===ru&&Z_(x.normalMap.format),metalnessMap:Un,roughnessMap:$n,anisotropy:Jn,anisotropyMap:ke,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Kn,diffuseRoughnessMap:Q,dispersion:Nt,retroreflection:Ut,iridescence:ae,iridescenceMap:J,iridescenceThicknessMap:se,sheen:en,sheenColorMap:le,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:re,specularIntensityMap:be,transmission:Ue,transmissionMap:C,thicknessMap:q,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:fe,combine:x.combine,mapUv:Ne&&f(x.map.channel),aoMapUv:pn&&f(x.aoMap.channel),lightMapUv:Bt&&f(x.lightMap.channel),bumpMapUv:Zn&&f(x.bumpMap.channel),normalMapUv:Dt&&f(x.normalMap.channel),displacementMapUv:ci&&f(x.displacementMap.channel),emissiveMapUv:mn&&f(x.emissiveMap.channel),metalnessMapUv:Un&&f(x.metalnessMap.channel),roughnessMapUv:$n&&f(x.roughnessMap.channel),anisotropyMapUv:ke&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:re&&f(x.specularColorMap.channel),specularIntensityMapUv:be&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ie&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Dt||Jn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ne||ie),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:mn&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tt,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||Yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let E=u[x.type],P;if(E){let R=Fi[E];P=Yo.clone(R.uniforms)}else P=x.uniforms;return P}function M(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new X_(i,E,x,s),c.push(P),h.set(E,P)),P}function _(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function J_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,v,m,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(u,f,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(u,f,p,v,m,g){let y=a(u,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||K_),n.length>1&&n.sort(f||ip),s.length>1&&s.sort(f||ip)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function j_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sp,i.set(n,[o])):s>=r.length?(o=new sp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ze};break;case"SpotLight":t={position:new I,direction:new I,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ty=0;function ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iy(i){let e=new Q_,t=ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ut,o=new ut;function a(c){let h=0,d=0,u=0,f=0,p=0,v=0,m=0,g=0,y=0,M=0,_=0,T=0,S=0,x=0,E=0,P=0;c.sort(ny);for(let N=0,F=c.length;N<F;N++){let D=c[N],O=D.color,H=D.intensity,X=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ps?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=V;let _e=W.getViewportCount();for(let Se=0;Se<_e;Se++)n.sunShadowMatrix[v+Se]=W.getMatrix(Se),n.sunShadowCascade[v+Se]=W._cascadeData[Se];v+=_e,p++}n.sun[f]=K,f++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=K,m++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[y]=K;let W=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=W.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=V,x++}y++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=K,M++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(H),K.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[_]=K,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=E,n.version=ty++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function rp(i){let e=new iy(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rp(i),e.set(s,[a])):r>=o.length?(a=new rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ay=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ly=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],op=new ut,Zo=new I,vu=new I;function cy(i,e,t){let n=new er,s=new ue,r=new ue,o=new pt,a=new Ml,l=new Sl,c={},h=t.maxTextureSize,d={[Hn]:Jt,[Jt]:Hn,[Tt]:Tt},u=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let g=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oo);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(rr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=S.length;O<H;O++){let X=S[O],V=X.shadow;if(V===void 0){Oe("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Jr){if(X.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ht(s.x,s.y,{format:Ps,type:Kt,minFilter:kt,magFilter:kt,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new vi(s.x,s.y,xn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=Ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dt,V.map.depthTexture.magFilter=dt}else X.isPointLight?(V.map=new Jo(s.x),V.map.depthTexture=new Po(s.x,Vn)):(V.map=new Ht(s.x,s.y),V.map.depthTexture=new vi(s.x,s.y,Vn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=Ri,this.type===Oo?(V.map.depthTexture.compareFunction=W?au:ou,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dt,V.map.depthTexture.magFilter=dt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,E);let _e=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let Se=0;Se<j;Se++){let Qe=V.getCamera(Se);if(X.isPointLight){let $=V.camera,ge=V.matrix,we=X.distance||$.far;we!==$.far&&($.far=we,$.updateProjectionMatrix()),Zo.setFromMatrixPosition(X.matrixWorld),$.position.copy(Zo),vu.copy($.position),vu.add(ay[Se]),$.up.copy(ly[Se]),$.lookAt(vu),$.updateMatrixWorld(),ge.makeTranslation(-Zo.x,-Zo.y,-Zo.z),op.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(op,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(Se);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(o)}n=V.getFrustum(Se),_(x,E,Qe,X,_e,this.type)}V.isPointLightShadow!==!0&&this.type===Jr&&y(V,E),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,N)};function y(S,x){let E=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ht(s.x,s.y,{format:Ps,type:Kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,f,v,null)}function M(S,x,E,P){let R=null,N=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[D];H===void 0&&(H=R.clone(),O[D]=H,x.addEventListener("dispose",T)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Jr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=E}return R}function _(S,x,E,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let O=e.update(S),H=S.material;if(Array.isArray(H)){let X=O.groups;for(let V=0,K=X.length;V<K;V++){let W=X[V],j=H[W.materialIndex];if(j&&j.visible){let _e=M(S,j,P,N);S.onBeforeShadow(i,S,x,E,O,_e,W),i.renderBufferDirect(E,null,O,_e,S,W),S.onAfterShadow(i,S,x,E,O,_e,W)}}}else if(H.visible){let X=M(S,H,P,N);S.onBeforeShadow(i,S,x,E,O,X,null),i.renderBufferDirect(E,null,O,X,S,null),S.onAfterShadow(i,S,x,E,O,X,null)}}let D=S.children;for(let O=0,H=D.length;O<H;O++)_(D[O],x,E,P,R,N)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let P=c[E],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function hy(i,e){function t(){let C=!1,q=new pt,ee=null,ie=new pt(0,0,0,0);return{setMask:function(de){ee!==de&&!C&&(i.colorMask(de,de,de,de),ee=de)},setLocked:function(de){C=de},setClear:function(de,fe,Fe,te,Ve){Ve===!0&&(de*=te,fe*=te,Fe*=te),q.set(de,fe,Fe,te),ie.equals(q)===!1&&(i.clearColor(de,fe,Fe,te),ie.copy(q))},reset:function(){C=!1,ee=null,ie.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ee=null,ie=null,de=null;return{setReversed:function(fe){if(q!==fe){let Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),q=fe;let te=de;de=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(fe){fe?xe(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(fe){ee!==fe&&!C&&(i.depthMask(fe),ee=fe)},setFunc:function(fe){if(q&&(fe=Ff[fe]),ie!==fe){switch(fe){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=fe}},setLocked:function(fe){C=fe},setClear:function(fe){de!==fe&&(de=fe,q&&(fe=1-fe),i.clearDepth(fe))},reset:function(){C=!1,ee=null,ie=null,de=null,q=!1}}}function s(){let C=!1,q=null,ee=null,ie=null,de=null,fe=null,Fe=null,te=null,Ve=null;return{setTest:function(Re){C||(Re?xe(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Re){q!==Re&&!C&&(i.stencilMask(Re),q=Re)},setFunc:function(Re,pe,We){(ee!==Re||ie!==pe||de!==We)&&(i.stencilFunc(Re,pe,We),ee=Re,ie=pe,de=We)},setOp:function(Re,pe,We){(fe!==Re||Fe!==pe||te!==We)&&(i.stencilOp(Re,pe,We),fe=Re,Fe=pe,te=We)},setLocked:function(Re){C=Re},setClear:function(Re){Ve!==Re&&(i.clearStencil(Re),Ve=Re)},reset:function(){C=!1,q=null,ee=null,ie=null,de=null,fe=null,Fe=null,te=null,Ve=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,T=null,S=null,x=null,E=new Ze(0,0,0),P=0,R=!1,N=null,F=null,D=null,O=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let j=null,_e={},Se=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),$=new pt().fromArray(Se),ge=new pt().fromArray(Qe);function we(C,q,ee,ie){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(C,fe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ee;Fe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let Le={};Le[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Br),Dt(!1),ci(zh),xe(i.CULL_FACE),Bt(rr);function xe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function He(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Yt(C,q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(i.bindFramebuffer(C,q),u[C]=q,!0)}function Ne(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function vt(C,q){let ee=p,ie=!1;if(C){ee=f.get(q),ee===void 0&&(ee=[],f.set(q,ee));let de=C.textures;if(ee.length!==de.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Fe=de.length;fe<Fe;fe++)ee[fe]=i.COLOR_ATTACHMENT0+fe;ee.length=de.length,ie=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ie=!0);ie&&i.drawBuffers(ee)}function Lt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let nt={[or]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};nt[lf]=i.MIN,nt[Nl]=i.MAX;let pn={[cf]:i.ZERO,[Li]:i.ONE,[hf]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[df]:i.DST_ALPHA,[uf]:i.ONE_MINUS_SRC_COLOR,[Rs]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(C,q,ee,ie,de,fe,Fe,te,Ve,Re){if(C===rr){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),C!==As){if(C!==g||Re!==R){if((y!==or||T!==or)&&(i.blendEquation(i.FUNC_ADD),y=or,T=or),Re)switch(C){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}M=null,_=null,S=null,x=null,E.set(0,0,0),P=0,g=C,R=Re}return}de=de||q,fe=fe||ee,Fe=Fe||ie,(q!==y||de!==T)&&(i.blendEquationSeparate(nt[q],nt[de]),y=q,T=de),(ee!==M||ie!==_||fe!==S||Fe!==x)&&(i.blendFuncSeparate(pn[ee],pn[ie],pn[fe],pn[Fe]),M=ee,_=ie,S=fe,x=Fe),(te.equals(E)===!1||Ve!==P)&&(i.blendColor(te.r,te.g,te.b,Ve),E.copy(te),P=Ve),g=C,R=!1}function Zn(C,q){C.side===Tt?He(i.CULL_FACE):xe(i.CULL_FACE);let ee=C.side===Jt;q&&(ee=!ee),Dt(ee),C.blending===Kr&&C.transparent===!1?Bt(rr):Bt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let ie=C.stencilWrite;a.setTest(ie),ie&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Un(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function ci(C){C!==nf?(xe(i.CULL_FACE),C!==F&&(C===zh?i.cullFace(i.BACK):C===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),F=C}function mn(C){C!==D&&(V&&i.lineWidth(C),D=C)}function Un(C,q,ee){C?(xe(i.POLYGON_OFFSET_FILL),(O!==q||H!==ee)&&(O=q,H=ee,o.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):He(i.POLYGON_OFFSET_FILL)}function $n(C){C?xe(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Jn(C){C===void 0&&(C=i.TEXTURE0+X-1),j!==C&&(i.activeTexture(C),j=C)}function U(C,q,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+X-1:ee=j);let ie=_e[ee];ie===void 0&&(ie={type:void 0,texture:void 0},_e[ee]=ie),(ie.type!==C||ie.texture!==q)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(C,q||Le[C]),ie.type=C,ie.texture=q)}function Kn(){let C=_e[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ae(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function en(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Q(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function J(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function se(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function le(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function Y(C){ge.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ge.copy(C))}function Z(C,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ie=ee.get(C);ie===void 0&&(ie=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,ie,ie),ee.set(C,ie))}function re(C,q,ee){let de=c.get(q).get(C);l[de]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ee),l[de]=ee)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,_e={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,T=null,S=null,x=null,E=new Ze(0,0,0),P=0,R=!1,N=null,F=null,D=null,O=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:He,bindFramebuffer:Yt,getBoundFramebuffer:Ne,drawBuffers:vt,useProgram:Lt,setBlending:Bt,setMaterial:Zn,setFlipSided:Dt,setCullFace:ci,setLineWidth:mn,setPolygonOffset:Un,setScissorTest:$n,activeTexture:Jn,bindTexture:U,unbindTexture:Kn,compressedTexImage2D:Nt,compressedTexImage3D:Ut,texImage2D:B,texImage3D:Q,pixelStorei:se,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:re,texStorage2D:A,texStorage3D:b,texSubImage2D:ae,texSubImage3D:en,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ke,scissor:le,viewport:Y,reset:be}}function uy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):zr("canvas")}function y(A,b,B){let Q=1,J=ke(A);if((J.width>B||J.height>B)&&(Q=B/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let se=Math.floor(Q*J.width),le=Math.floor(Q*J.height);u===void 0&&(u=g(se,le));let Y=b?g(se,le):u;return Y.width=se,Y.height=le,Y.getContext("2d").drawImage(A,0,0,se,le),Oe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+le+")."),Y}else return"data"in A&&Oe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function M(A){return A.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,b,B,Q,J,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;Q&&(le=e.get("EXT_texture_norm16"),le||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&le&&(Y=le.R16_EXT),B===i.SHORT&&le&&(Y=le.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&le&&(Y=le.RG16_EXT),B===i.SHORT&&le&&(Y=le.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&le&&(Y=le.RGB16_EXT),B===i.SHORT&&le&&(Y=le.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){let Z=se?wo:st.getTransfer(J);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===gt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&le&&(Y=le.RGBA16_EXT),B===i.SHORT&&le&&(Y=le.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,b){let B;return A?b===null||b===Vn||b===ar?B=i.DEPTH24_STENCIL8:b===xn?B=i.DEPTH32F_STENCIL8:b===jr&&(B=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vn||b===ar?B=i.DEPTH_COMPONENT24:b===xn?B=i.DEPTH_COMPONENT32F:b===jr&&(B=i.DEPTH_COMPONENT16),B}function E(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==dt&&A.minFilter!==kt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);n.get(A).__ref=b,p.add(b),v.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function N(A){D(A.target)}function F(A){O(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),K(A)}function H(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):D(b))}p.clear(),d.clear()}function X(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,Q=f.get(B);if(Q){let J=Q[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(A),Object.keys(Q).length===0&&f.delete(B)}n.remove(A)}function V(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let B=A.source,Q=f.get(B);delete Q[b.__cacheKey],o.memory.textures--}function K(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let se=0;se<b.__webglFramebuffer[J].length;se++)i.deleteFramebuffer(b.__webglFramebuffer[J][se]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Q=A.textures;for(let J=0,se=Q.length;J<se;J++){let le=n.get(Q[J]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(Q[J])}n.remove(A)}let W=0;function j(){W=0}function _e(){return W}function Se(A){W=A}function Qe(){let A=W;return A>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function $(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ge(A,b){let B=n.get(A);if(A.isVideoTexture&&en(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Q=A.image;if(Q===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function we(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Bt(B,A,b);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Le(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Bt(B,A,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function xe(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Zn(B,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let He={[vs]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},Yt={[dt]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[bf]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Ne={[Af]:i.NEVER,[lu]:i.ALWAYS,[Rf]:i.LESS,[ou]:i.LEQUAL,[Cf]:i.EQUAL,[au]:i.GEQUAL,[If]:i.GREATER,[Pf]:i.NOTEQUAL};function vt(A,b){let B=b.magFilter,Q=b.minFilter;if(b.type===xn&&b.format!==Ri&&b.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((B!==dt||Q!==dt&&Q!==Ul)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=dt,Q=Q!==dt&&Q!==kt&&b.mipmaps.length>0?Ul:dt),i.texParameteri(A,i.TEXTURE_WRAP_S,He[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,He[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,He[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Yt[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Yt[Q]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dt||b.minFilter!==jh&&b.minFilter!==es||b.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Lt(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),P(b));let Q=b.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let se=$(b);if(se!==A.__cacheKey){J[se]===void 0&&(J[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[se].usedTimes++;let le=J[A.__cacheKey];le!==void 0&&(J[A.__cacheKey].usedTimes--,le.usedTimes===0&&V(b)),A.__cacheKey=se,A.__webglTexture=J[se].texture}return B}function nt(A,b,B){return Math.floor(Math.floor(A/B)/b)}function pn(A,b,B,Q){let se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,Q,b.data);else{se.sort((be,C)=>be.start-C.start);let le=0;for(let be=1;be<se.length;be++){let C=se[le],q=se[be],ee=C.start+C.count,ie=nt(q.start,b.width,4),de=nt(C.start,b.width,4);q.start<=ee+1&&ie===de&&nt(q.start+q.count-1,b.width,4)===ie?C.count=Math.max(C.count,q.start+q.count-C.start):(++le,se[le]=q)}se.length=le+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let be=0,C=se.length;be<C;be++){let q=se[be],ee=Math.floor(q.start/4),ie=Math.ceil(q.count/4),de=ee%b.width,fe=Math.floor(ee/b.width),Fe=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,de,fe,Fe,te,B,Q,b.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function Bt(A,b,B){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);let J=Lt(A,b),se=b.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+B);let le=n.get(se);if(se.version!==le.__version||J===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let te=st.getPrimaries(st.workingColorSpace),Ve=b.colorSpace===ts?null:st.getPrimaries(b.colorSpace),Re=b.colorSpace===ts||te===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=y(b.image,!1,s.maxTextureSize);Z=Ue(b,Z);let re=r.convert(b.format,b.colorSpace),be=r.convert(b.type),C=S(b.internalFormat,re,be,b.normalized,b.colorSpace,b.isVideoTexture);vt(Q,b);let q,ee=b.mipmaps,ie=b.isVideoTexture!==!0,de=le.__version===void 0||J===!0,fe=se.dataReady,Fe=E(b,Z);if(b.isDepthTexture)C=x(b.format===Ni,b.type),de&&(ie?t.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,re,be,null));else if(b.isDataTexture)if(ee.length>0){ie&&de&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ee[0].width,ee[0].height);for(let te=0,Ve=ee.length;te<Ve;te++)q=ee[te],ie?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,re,be,q.data);b.generateMipmaps=!1}else ie?(de&&t.texStorage2D(i.TEXTURE_2D,Fe,C,Z.width,Z.height),fe&&pn(b,Z,re,be)):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,re,be,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,ee[0].width,ee[0].height,Z.depth);for(let te=0,Ve=ee.length;te<Ve;te++)if(q=ee[te],b.format!==_i)if(re!==null)if(ie){if(fe)if(b.layerUpdates.size>0){let Re=gu(q.width,q.height,b.format,b.type);for(let pe of b.layerUpdates){let We=q.data.subarray(pe*Re/q.data.BYTES_PER_ELEMENT,(pe+1)*Re/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,pe,q.width,q.height,1,re,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,re,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,Z.depth,0,q.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,re,be,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,Z.depth,0,re,be,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ee[0].width,ee[0].height);for(let te=0,Ve=ee.length;te<Ve;te++)q=ee[te],b.format!==_i?re!==null?ie?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,q.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,re,be,q.data)}else if(b.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,Z.width,Z.height,Z.depth),fe)if(b.layerUpdates.size>0){let te=gu(Z.width,Z.height,b.format,b.type);for(let Ve of b.layerUpdates){let Re=Z.data.subarray(Ve*te/Z.data.BYTES_PER_ELEMENT,(Ve+1)*te/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,Z.width,Z.height,1,re,be,Re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,re,be,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,re,be,Z.data);else if(b.isData3DTexture)ie?(de&&t.texStorage3D(i.TEXTURE_3D,Fe,C,Z.width,Z.height,Z.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,re,be,Z.data)):t.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,re,be,Z.data);else if(b.isFramebufferTexture){if(de)if(ie)t.texStorage2D(i.TEXTURE_2D,Fe,C,Z.width,Z.height);else{let te=Z.width,Ve=Z.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(i.TEXTURE_2D,Re,C,te,Ve,0,re,be,null),te>>=1,Ve>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==te){te.appendChild(Z),d.add(b),te.onpaint=We=>{let Zt=We.changedElements;for(let hi of d)Zt.includes(hi.image)&&(hi.needsUpdate=!0)},te.requestPaint();return}let Ve;try{Ve=te.getElementImageDefaultSize(Z)}catch(We){if(We.name!=="InvalidStateError")throw We;te.requestPaint();return}let Re=Math.ceil(Ve.width),pe=Math.ceil(Ve.height);if(Re===0||pe===0)return;(de||A.__width!==Re||A.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Re,A.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Re,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&de){let te=ke(ee[0]);t.texStorage2D(i.TEXTURE_2D,Fe,C,te.width,te.height)}for(let te=0,Ve=ee.length;te<Ve;te++)q=ee[te],ie?fe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,be,q):t.texImage2D(i.TEXTURE_2D,te,C,re,be,q);b.generateMipmaps=!1}else if(ie){if(de){let te=ke(Z);t.texStorage2D(i.TEXTURE_2D,Fe,C,te.width,te.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,be,Z)}else t.texImage2D(i.TEXTURE_2D,0,C,re,be,Z);M(b)&&b.mipmapsAutoUpdate===!0&&_(Q),le.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Zn(A,b,B){if(b.image.length!==6)return;let Q=Lt(A,b),J=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let se=n.get(J);if(J.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let le=st.getPrimaries(st.workingColorSpace),Y=b.colorSpace===ts?null:st.getPrimaries(b.colorSpace),Z=b.colorSpace===ts||le===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let re=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,C=[];for(let pe=0;pe<6;pe++)!re&&!be?C[pe]=y(b.image[pe],!0,s.maxCubemapSize):C[pe]=be?b.image[pe].image:b.image[pe],C[pe]=Ue(b,C[pe]);let q=C[0],ee=r.convert(b.format,b.colorSpace),ie=r.convert(b.type),de=S(b.internalFormat,ee,ie,b.normalized,b.colorSpace),fe=b.isVideoTexture!==!0,Fe=se.__version===void 0||Q===!0,te=J.dataReady,Ve=E(b,q);vt(i.TEXTURE_CUBE_MAP,b);let Re;if(b.isDepthTexture){if(de=x(b.format===Ni,b.type),Fe)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,q.width,q.height,0,ee,ie,null)}else if(re){fe&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,de,q.width,q.height);for(let pe=0;pe<6;pe++){Re=C[pe].mipmaps;for(let We=0;We<Re.length;We++){let Zt=Re[We];b.format!==_i?ee!==null?fe?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,Zt.width,Zt.height,ee,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,de,Zt.width,Zt.height,0,Zt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,Zt.width,Zt.height,ee,ie,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,de,Zt.width,Zt.height,0,ee,ie,Zt.data)}}}else{if(Re=b.mipmaps,fe&&Fe){Re.length>0&&Ve++;let pe=ke(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(be){fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,C[pe].width,C[pe].height,ee,ie,C[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,C[pe].width,C[pe].height,0,ee,ie,C[pe].data);for(let We=0;We<Re.length;We++){let hi=Re[We].image[pe].image;fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,hi.width,hi.height,ee,ie,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,de,hi.width,hi.height,0,ee,ie,hi.data)}}else{fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ee,ie,C[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,ee,ie,C[pe]);for(let We=0;We<Re.length;We++){let Zt=Re[We];fe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,ee,ie,Zt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,de,ee,ie,Zt.image[pe])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),se.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Dt(A,b,B,Q,J,se){let le=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=S(B.internalFormat,le,Y,B.normalized,B.colorSpace),re=n.get(b),be=n.get(B);if(be.__renderTarget=b,!re.__hasExternalTextures){let C=Math.max(1,b.width>>se),q=Math.max(1,b.height>>se);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,se,Z,C,q,b.depth,0,le,Y,null):t.texImage2D(J,se,Z,C,q,0,le,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,be.__webglTexture,0,Ut(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,be.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ci(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let Q=b.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,se=x(b.stencilBuffer,J),le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),se,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{let Q=b.textures;for(let J=0;J<Q.length;J++){let se=Q[J],le=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),Z=S(se.internalFormat,le,Y,se.normalized,se.colorSpace);ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),Z,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mn(A,b,B){let Q=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let se=Q?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||se.width!==b.width||se.height!==b.height)&&(se.width=b.width,se.height=b.height,b.depthTexture.needsUpdate=!0),Q?xe(b.depthTexture,0):ge(b.depthTexture,0);let le=J.__webglTexture,Y=Ut(b),Z=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,re=b.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ri)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Z,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,Z,le,0);else if(b.depthTexture.format===Ni)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Z,le,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)mn(b.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?mn(b.__webglFramebuffer[0],A,0):mn(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),ci(b.__webglDepthbuffer[Q],A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ci(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(A,b,B){let Q=n.get(A);b!==void 0&&Dt(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Un(A)}function Jn(A){let b=A.texture,B=n.get(A),Q=n.get(b);A.addEventListener("dispose",F),P(A);let J=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,o.memory.textures++),se){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(le)for(let Y=0,Z=J.length;Y<Z;Y++){let re=n.get(J[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ae(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Z=J[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let re=r.convert(Z.format,Z.colorSpace),be=r.convert(Z.type),C=S(Z.internalFormat,re,be,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),q=Ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ci(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),vt(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Dt(B.__webglFramebuffer[Y][Z],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Dt(B.__webglFramebuffer[Y],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Y=0,Z=J.length;Y<Z;Y++){let re=J[Y],be=n.get(re),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,be.__webglTexture),vt(C,re),Dt(B.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+Y,C,0),M(re)&&_(C)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),vt(Y,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Dt(B.__webglFramebuffer[Z],A,b,i.COLOR_ATTACHMENT0,Y,Z);else Dt(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,Y,0);M(b)?_(Y):b.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Un(A)}function U(A){let b=A.textures;for(let B=0,Q=b.length;B<Q;B++){let J=b[B];if(M(J)&&J.mipmapsAutoUpdate===!0){let se=T(A),le=n.get(J).__webglTexture;t.bindTexture(se,le),_(se),t.unbindTexture()}}}let Kn=[];function Nt(A){if(A.samples>0){if(ae(A)===!1){let b=A.textures,B=A.width,Q=A.height,J=i.COLOR_BUFFER_BIT,se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),Y=b.length>1;if(Y)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<b.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let be=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,J,i.NEAREST),l===!0&&(Kn.length=0,Kn.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Kn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let be=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ut(A){return Math.min(s.maxSamples,A.samples)}function ae(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function en(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ue(A,b){let B=A.colorSpace,Q=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ks&&B!==ts&&(st.getTransfer(B)===gt?(Q!==_i||J!==Gn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",B)),b}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=j,this.getTextureUnits=_e,this.setTextureUnits=Se,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=Le,this.setTextureCube=xe,this.rebindTextures=$n,this.setupRenderTarget=Jn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ae,this.dispose=H}function dy(i,e){function t(n,s=ts){let r,o=st.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===eu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===_i)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Is)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===ko||n===Ho||n===Go||n===Vo)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===Wo||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===Yl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===qo||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ge({vertexShader:fy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Eu,g={},y=t.getContextAttributes(),M=null,_=null,T=[],S=[],x=new ue,E=null,P=null,R=new bn;R.viewport=new pt;let N=new bn;N.viewport=new pt;let F=[R,N],D=new Dl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ge=T[$];return ge===void 0&&(ge=new Vr,T[$]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function($){let ge=T[$];return ge===void 0&&(ge=new Vr,T[$]=ge),ge.getGripSpace()},this.getHand=function($){let ge=T[$];return ge===void 0&&(ge=new Vr,T[$]=ge),ge.getHandSpace()};function X($){let ge=S.indexOf($.inputSource);if(ge===-1)return;let we=T[ge];we!==void 0&&(we.update($.inputSource,$.frame,c||o),we.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let $=0;$<T.length;$++){let ge=S[$];ge!==null&&(S[$]=null,T[$].disconnect(ge))}O=null,H=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,_=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Ni:Ri,Le=y.stencil?ar:Vn);let He={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Ht(u.textureWidth,u.textureHeight,{format:_i,type:Gn,depthTexture:new vi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ht(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let ge=0;ge<$.removed.length;ge++){let we=$.removed[ge],Le=S.indexOf(we);Le>=0&&(S[Le]=null,T[Le].disconnect(we))}for(let ge=0;ge<$.added.length;ge++){let we=$.added[ge],Le=S.indexOf(we);if(Le===-1){for(let He=0;He<T.length;He++)if(He>=S.length){S.push(we),Le=He;break}else if(S[He]===null){S[He]=we,Le=He;break}if(Le===-1)break}let xe=T[Le];xe&&xe.connect(we)}}function W($,ge){ge===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ge.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ge=$.near,we=$.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(we=m.depthFar)),D.near=N.near=R.near=ge,D.far=N.far=R.far=we,(O!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Le=$.parent,xe=D.cameras;W(D,Le);for(let He=0;He<xe.length;He++)W(xe[He],Le);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),j($,D,Le)};function j($,ge,we){we===null?$.matrix.copy(ge.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(ge.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ge.projectionMatrix),$.projectionMatrixInverse.copy(ge.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=al*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return g[$]};let _e=null;function Se($,ge){if(h=ge.getViewerPose(c||o),p=ge,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Le=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let Ne=0;Ne<we.length;Ne++){let vt=we[Ne],Lt=null;if(f!==null)Lt=f.getViewport(vt);else{let pn=d.getViewSubImage(u,vt);Lt=pn.viewport,Ne===0&&(e.setRenderTargetTextures(_,pn.colorTexture,pn.depthStencilTexture),e.setRenderTarget(_))}let nt=F[Ne];nt===void 0&&(nt=new bn,nt.layers.enable(Ne),nt.viewport=new pt,F[Ne]=nt),nt.matrix.fromArray(vt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(vt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Ne===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(nt)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ne=d.getDepthInformation(we[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ne=0;Ne<we.length;Ne++){let vt=we[Ne].camera;if(vt){let Lt=g[vt];Lt||(Lt=new Lo,g[vt]=Lt);let nt=d.getCameraImage(vt);Lt.sourceTexture=nt}}}}for(let we=0;we<T.length;we++){let Le=S[we],xe=T[we];Le!==null&&xe!==void 0&&xe.update(Le,ge,c||o)}_e&&_e($,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Qe=new ap;Qe.setAnimationLoop(Se),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},my=new ut,xp=new ze;xp.set(-1,0,0,0,1,0,0,0,1);function gy(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,e,t,n){let s={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,M){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=_.length;S<x;S++){let E=_[S];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],S,P,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,_,T){if(u(y,M,_,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){let R=x[P],N=v(R,!0);d(R,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function d(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,T){let S=y.value,x=M+"_"+_;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let E=T[x],P=!1;for(let R=0;R<S.length;R++)f(S[R],E,R)===!0&&(P=!0);return P}return f(S,T,x)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let T=M[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,T=16;for(let x=0,E=M.length;x<E;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,N=P.length;R<N;R++){let F=P[R],D=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(M[x])||Array.isArray(F.value),H=_;for(let V=0,K=D.length;V<K;V++){let W=D[V],j=v(W,O),_e=_%T,Se=_e%j.boundary,Qe=_e+Se;_+=Se,Qe!==0&&T-Qe<j.storage&&(_+=T-Qe),V===0&&(H=_),_+=j.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((_-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let S=_%T;return S>0&&(_+=T-S),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function _y(){return Ui===null&&(Ui=new Qs(vy,16,16,Ps,Kt),Ui.name="DFG_LUT",Ui.minFilter=kt,Ui.magFilter=kt,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var wc=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Hl,kl,zl]),g=new Set([Gn,Vn,jr,ar,Ol,Bl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,D=null,O=null,H=null;this._outputColorSpace=Bn;let X=0,V=0,K=null,W=-1,j=null,_e=new pt,Se=new pt,Qe=null,$=new Ze(0),ge=0,we=t.width,Le=t.height,xe=1,He=null,Yt=null,Ne=new pt(0,0,we,Le),vt=new pt(0,0,we,Le),Lt=!1,nt=new er,pn=new ul,Bt=!1,Zn=!1,Dt=new ut,ci=new I,mn=new pt,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function Jn(){return K===null?xe:1}let U=n;function Kn(w,L){return t.getContext(w,L)}let Nt,Ut,ae,en,Ue,ke,A,b,B,Q,J,se,le,Y,Z,re,be,C,q,ee,ie,de,fe;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){let L="webgl2";if(U=Kn(L,w),U===null)throw Kn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(w){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),De("WebGLRenderer: "+w.message),w}function Fe(){Nt=new Iv(U),Nt.init(),ie=new dy(U,Nt),Ut=new _v(U,Nt,e,ie),ae=new hy(U,Nt),Ut.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),en=new Dv(U),Ue=new J_,ke=new uy(U,Nt,ae,Ue,Ut,ie,en),A=new Cv(R),b=new L0(U),de=new xv(U,b),B=new Pv(U,b,en,de),Q=new Uv(U,B,b,de,en),C=new Nv(U,Ut,ke),Z=new yv(Ue),J=new $_(R,A,Nt,Ut,de,Z),se=new gy(R,Ue),le=new j_,Y=new sy(Nt),be=new gv(R,A,ae,Q,p,l),re=new cy(R,Q,Ut),fe=new xy(U,en,Ut,ae),q=new vv(U,Nt,en),ee=new Lv(U,Nt,en),en.programs=J.programs,R.capabilities=Ut,R.extensions=Nt,R.properties=Ue,R.renderLists=le,R.shadowMap=re,R.state=ae,R.info=en}v!==Gn&&(P=new Ov(v,t.width,t.height,a,s,r));let te=new Au(R,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(w){w===void 0||w===xe||(xe=w,this.setSize(we,Le,!1))},this.getSize=function(w){return w.set(we,Le)},this.setSize=function(w,L,G=!0){if(te.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Le=L,t.width=Math.floor(w*xe),t.height=Math.floor(L*xe),G===!0&&(t.style.width=w+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(we*xe,Le*xe).floor()},this.setDrawingBufferSize=function(w,L,G){we=w,Le=L,xe=G,t.width=Math.floor(w*G),t.height=Math.floor(L*G),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(v===Gn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_e)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,L,G,z){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,L,G,z),ae.viewport(_e.copy(Ne).multiplyScalar(Jn()).round())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,L,G,z){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,L,G,z),ae.scissor(Se.copy(vt).multiplyScalar(Jn()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(w){ae.setScissorTest(Lt=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){Yt=w},this.getClearColor=function(w){return w.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,G=!0){let z=0;if(w){let k=!1;if(K!==null){let ce=K.texture.format;k=m.has(ce)}if(k){let ce=K.texture.type,Te=g.has(ce),he=be.getClearColor(),ve=be.getClearAlpha(),Ce=he.r,Be=he.g,it=he.b;Te?(y[0]=Ce,y[1]=Be,y[2]=it,y[3]=ve,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=Ce,M[1]=Be,M[2]=it,M[3]=ve,U.clearBufferiv(U.COLOR,0,M))}else z|=U.COLOR_BUFFER_BIT}L&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),P!==null&&P.dispose(),be.dispose(),le.dispose(),Y.dispose(),ke.dispose(),Ue.dispose(),A.dispose(),Q.dispose(),B.dispose(),de.dispose(),fe.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",dd),te.removeEventListener("sessionend",fd),Vs.stop()};function Ve(w){w.preventDefault(),hu("WebGLRenderer: Context Lost."),N=!0}function Re(){hu("WebGLRenderer: Context Restored."),N=!1;let w=en.autoReset,L=re.enabled,G=re.autoUpdate,z=re.needsUpdate,k=re.type;Fe(),en.autoReset=w,re.enabled=L,re.autoUpdate=G,re.needsUpdate=z,re.type=k}function pe(w){De("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let L=w.target;L.removeEventListener("dispose",We),Zt(L)}function Zt(w){hi(w),Ue.remove(w)}function hi(w){let L=Ue.get(w).programs;L!==void 0&&(L.forEach(function(G){J.releaseProgram(G)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,G,z,k,ce){L===null&&(L=Un);let Te=k.isMesh&&k.matrixWorld.determinantAffine()<0,he=Rm(w,L,G,z,k);ae.setMaterial(z,Te);let ve=G.index,Ce=1;if(z.wireframe===!0){if(ve=B.getWireframeAttribute(G),ve===void 0)return;Ce=2}let Be=G.drawRange,it=G.attributes.position,Ae=Be.start*Ce,Ke=(Be.start+Be.count)*Ce;ce!==null&&(Ae=Math.max(Ae,ce.start*Ce),Ke=Math.min(Ke,(ce.start+ce.count)*Ce)),ve!==null?(Ae=Math.max(Ae,0),Ke=Math.min(Ke,ve.count)):it!=null&&(Ae=Math.max(Ae,0),Ke=Math.min(Ke,it.count));let zt=Ke-Ae;if(zt<0||zt===1/0)return;de.setup(k,z,he,G,ve);let wt,St=q;if(ve!==null&&(wt=b.get(ve),St=ee,St.setIndex(wt)),k.isMesh)z.wireframe===!0?(ae.setLineWidth(z.wireframeLinewidth*Jn()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(k.isLine){let _n=z.linewidth;_n===void 0&&(_n=1),ae.setLineWidth(_n*Jn()),k.isLineSegments?St.setMode(U.LINES):k.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else k.isPoints?St.setMode(U.POINTS):k.isSprite&&St.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let _n=k._multiDrawStarts,Ee=k._multiDrawCounts,An=k._multiDrawCount,ft=ve?b.get(ve).bytesPerElement:1,Ws=Ue.get(z).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)Ws.setValue(U,"_gl_DrawID",yn),St.render(_n[yn]/ft,Ee[yn])}else if(k.isInstancedMesh)St.renderInstances(Ae,zt,k.count);else if(G.isInstancedBufferGeometry){let _n=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,_n);St.renderInstances(Ae,zt,Ee)}else St.render(Ae,zt)};function ud(w,L,G,z){F!==null&&w.isNodeMaterial&&F.setObject(z,w),Bt===!0&&Z.setState(w,G,!1),w.transparent===!0&&w.side===Tt&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,po(w,L,z),w.side=Hn,w.needsUpdate=!0,po(w,L,z),w.side=Tt):po(w,L,z)}this.compile=function(w,L,G=null){G===null&&(G=w),F!==null&&F.renderStart(w,L,G),S=Y.get(G),S.init(L),E.push(S),G.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Zn=this.localClippingEnabled,Bt=Z.init(this.clippingPlanes,Zn),Bt===!0&&Z.setGlobalState(this.clippingPlanes,L),F!==null&&re.render(S.state.shadowsArray,G,L);let z=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ce=k.material;if(ce)if(Array.isArray(ce))for(let Te=0;Te<ce.length;Te++){let he=ce[Te];ud(he,G,L,k),z.add(he)}else ud(ce,G,L,k),z.add(ce)}),S=E.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(w,L,G=null){let z=this.compile(w,L,G);return new Promise(k=>{function ce(){if(z.forEach(function(Te){let ve=Ue.get(Te).currentProgram;(ve===void 0||ve.isReady())&&z.delete(Te)}),z.size===0){k(w);return}setTimeout(ce,10)}Nt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ih=null;function Em(w){ih&&ih(w)}function dd(){Vs.stop()}function fd(){Vs.start()}let Vs=new ap;Vs.setAnimationLoop(Em),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(w){ih=w,te.setAnimationLoop(w),w===null?Vs.stop():Vs.start()},te.addEventListener("sessionstart",dd),te.addEventListener("sessionend",fd),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(w,L);let G=te.enabled===!0&&te.isPresenting===!0,z=P!==null&&(K===null||G)&&P.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(L),L=te.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,L,K),S=Y.get(w,E.length),S.init(L),S.state.textureUnits=ke.getTextureUnits(),E.push(S),Dt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?pn.setFromArrayCamera(L):nt.setFromProjectionMatrix(Dt,Qn,L.reversedDepth),Zn=this.localClippingEnabled,Bt=Z.init(this.clippingPlanes,Zn),T=le.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&sh(Te,L,-1/0,R.sortObjects)}sh(w,L,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(He,Yt),$n=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,$n&&be.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&Z.beginShadows();let k=S.state.shadowsArray;if(re.render(k,w,L),Bt===!0&&Z.endShadows(),(z&&P.hasRenderPass())===!1){let Te=T.opaque,he=T.transmissive;if(S.setupLights(),L.isArrayCamera){let ve=L.cameras;if(he.length>0)for(let Ce=0,Be=ve.length;Ce<Be;Ce++){let it=ve[Ce];md(Te,he,w,it)}$n&&be.render(w);for(let Ce=0,Be=ve.length;Ce<Be;Ce++){let it=ve[Ce];pd(T,w,it,it.viewport)}}else he.length>0&&md(Te,he,w,L),$n&&be.render(w),pd(T,w,L)}K!==null&&V===0&&(ke.updateMultisampleRenderTarget(K),ke.updateRenderTargetMipmap(K)),z&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,L),de.resetDefaultState(),W=-1,j=null,E.pop(),E.length>0?(S=E[E.length-1],ke.setTextureUnits(S.state.textureUnits),Bt===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function sh(w,L,G,z){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Te=L.isArrayCamera?pn:nt;if(!w.frustumCulled||w.intersectsFrustum(Te)){z&&mn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let he=Q.update(w),ve=w.material;ve.visible&&T.push(w,he,ve,G,mn.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Te=L.isArrayCamera?pn:nt;if(!w.frustumCulled||w.intersectsFrustum(Te)){let he=Q.update(w),ve=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),mn.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),mn.copy(he.boundingSphere.center)),mn.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(ve)){let Ce=he.groups;for(let Be=0,it=Ce.length;Be<it;Be++){let Ae=Ce[Be],Ke=ve[Ae.materialIndex];Ke&&Ke.visible&&T.push(w,he,Ke,G,mn.z,Ae,L)}}else ve.visible&&T.push(w,he,ve,G,mn.z,null,L)}}}let ce=w.children;for(let Te=0,he=ce.length;Te<he;Te++)sh(ce[Te],L,G,z)}function pd(w,L,G,z){let{opaque:k,transmissive:ce,transparent:Te}=w;S.setupLightsView(G),Bt===!0&&Z.setGlobalState(R.clippingPlanes,G),z&&ae.viewport(_e.copy(z)),k.length>0&&_a(k,L,G),ce.length>0&&_a(ce,L,G),Te.length>0&&_a(Te,L,G),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function md(w,L,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ae=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Ht(1,1,{generateMipmaps:!0,type:Ae?Kt:Gn,minFilter:es,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ce=S.state.transmissionRenderTarget[z.id],Te=z.viewport||_e;ce.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ce),R.getClearColor($),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),$n&&be.render(G);let Be=R.toneMapping;R.toneMapping=Di;let it=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Bt===!0&&Z.setGlobalState(R.clippingPlanes,z),_a(w,G,z),ke.updateMultisampleRenderTarget(ce),ke.updateRenderTargetMipmap(ce),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ke=0,zt=L.length;Ke<zt;Ke++){let wt=L[Ke],{object:St,geometry:_n,material:Ee,group:An}=wt;if(Ee.side===Tt&&St.layers.test(z.layers)){let ft=Ee.side;Ee.side=Jt,Ee.needsUpdate=!0,gd(St,G,z,_n,Ee,An),Ee.side=ft,Ee.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(ce),ke.updateRenderTargetMipmap(ce))}R.setRenderTarget(he,ve,Ce),R.setClearColor($,ge),it!==void 0&&(z.viewport=it),R.toneMapping=Be}function _a(w,L,G){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ce=w.length;k<ce;k++){let Te=w[k],{object:he,geometry:ve,group:Ce}=Te,Be=Te.material;Be.allowOverride===!0&&z!==null&&(Be=z),he.layers.test(G.layers)&&gd(he,L,G,ve,Be,Ce)}}function gd(w,L,G,z,k,ce){F!==null&&k.isNodeMaterial&&F.setObject(w,k),w.onBeforeRender(R,L,G,z,k,ce),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(R,L,G,z,w,ce),k.transparent===!0&&k.side===Tt&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,R.renderBufferDirect(G,L,z,k,w,ce),k.side=Hn,k.needsUpdate=!0,R.renderBufferDirect(G,L,z,k,w,ce),k.side=Tt):R.renderBufferDirect(G,L,z,k,w,ce),w.onAfterRender(R,L,G,z,k,ce)}function xd(w){let L=0;for(let G of w)G.texture!==null&&L++;return L}function po(w,L,G){L.isScene!==!0&&(L=Un);let z=Ue.get(w),k=S.state.lights,ce=S.state.shadowsArray,Te=k.state.version,he=J.getParameters(w,k.state,ce,L,G,S.state.lightProbeGridArray),ve=J.getProgramCacheKey(he),Ce=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Be=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=A.get(w.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Ce===void 0&&(w.addEventListener("dispose",We),Ce=new Map,z.programs=Ce,z.programVariants=new Map);let it=Ce.get(ve);if(it!==void 0){if(z.currentProgram===it&&z.lightsStateVersion===Te)return _d(w,he),it}else he.uniforms=J.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,G,he),w.onBeforeCompile(he,R),it=J.acquireProgram(he,ve),Ce.set(ve,it),z.uniforms=he.uniforms;let Ae=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=Z.uniform),_d(w,he),z.needsLights=Im(w),z.lightsStateVersion=Te,z.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=xd(S.state.lightProbeGridArray),z.currentProgram=it,z.uniformsList=null,it}function Am(w,L,G,z,k){let ce=Ue.get(w),Te=ce.currentProgram.id+","+z+","+k,he=ce.programVariants.get(Te);return he===void 0?(he=po(w,L,G),ce.programVariants.set(Te,he)):(ce.currentProgram=he,ce.uniformsList=null,ce.outputColorSpace=z,ce.toneMapping=k),he}function vd(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Qr.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function _d(w,L){let G=Ue.get(w);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Rm(w,L,G,z,k){L.isScene!==!0&&(L=Un),ke.resetTextureUnits();let ce=L.fog,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,he=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:st.workingColorSpace,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ce=A.get(z.envMap||Te,ve),Be=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,it=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ae=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,zt=!!G.morphAttributes.color,wt=Di;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(wt=R.toneMapping);let St=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_n=St!==void 0?St.length:0,Ee=Ue.get(z),An=S.state.lights;if(Bt===!0&&(Zn===!0||w!==j)){let Ct=w===j&&z.id===W;Z.setState(z,w,Ct)}let ft=!1,Ws=!1;z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==An.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Ce||z.fog===!0&&Ee.fog!==ce||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Z.numPlanes||Ee.numIntersection!==Z.numIntersection)||Ee.vertexAlphas!==Be||Ee.vertexTangents!==it||Ee.morphTargets!==Ae||Ee.morphNormals!==Ke||Ee.morphColors!==zt||Ee.morphTargetsCount!==_n||Ee.numLightProbeGrids!==xd(S.state.lightProbeGridArray)?ft=!0:(Ee.outputColorSpace!==he||Ee.toneMapping!==wt)&&(Ws=!0):(ft=!0,Ee.__version=z.version);let yn=Ee.currentProgram;(ft===!0||Ws===!0)&&(yn=Ws===!0?Am(z,L,k,he,wt):po(z,L,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,yn,Ee));let ya=!1,fs=!1,qs=!1,ht=yn.getUniforms(),ln=Ee.uniforms;if(ae.useProgram(yn.program)&&(ya=!0,fs=!0,qs=!0),z.id!==W&&(W=z.id,fs=!0),ya||j!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ht.setValue(U,"projectionMatrix",w.projectionMatrix),ht.setValue(U,"viewMatrix",w.matrixWorldInverse);let tn=ht.map.cameraPosition;tn!==void 0&&tn.setValue(U,ci.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&ht.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ht.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,fs=!0,qs=!0)}if(Ee.needsLights&&(An.state.sunShadowMap.length>0&&ht.setValue(U,"sunShadowMap",An.state.sunShadowMap,ke),An.state.directionalShadowMap.length>0&&ht.setValue(U,"directionalShadowMap",An.state.directionalShadowMap,ke),An.state.spotShadowMap.length>0&&ht.setValue(U,"spotShadowMap",An.state.spotShadowMap,ke),An.state.pointShadowMap.length>0&&ht.setValue(U,"pointShadowMap",An.state.pointShadowMap,ke)),k.isSkinnedMesh){ht.setOptional(U,k,"bindMatrix"),ht.setOptional(U,k,"bindMatrixInverse");let Ct=k.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ht.setValue(U,"boneTexture",Ct.boneTexture,ke))}k.isBatchedMesh&&(ht.setOptional(U,k,"batchingTexture"),ht.setValue(U,"batchingTexture",k._matricesTexture,ke),ht.setOptional(U,k,"batchingIdTexture"),ht.setValue(U,"batchingIdTexture",k._indirectTexture,ke),ht.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&ht.setValue(U,"batchingColorTexture",k._colorsTexture,ke));let ui=G.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&C.update(k,G,yn),(fs||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,ht.setValue(U,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(ln.envMapIntensity.value=L.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=_y()),fs){if(ht.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Cm(ln,qs),ce&&z.fog===!0&&se.refreshFogUniforms(ln,ce),se.refreshMaterialUniforms(ln,z,xe,Le,S.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Ct=_,tn=0;for(let bi of S.state.lightProbeGridArray)bi.texture!==null&&(Ct.textures[tn]=bi.texture,Ct.min[tn]=bi.boundingBox.min,Ct.max[tn]=bi.boundingBox.max,Ct.resolution[tn]=bi.resolution,Ct.intensity[tn]=bi.intensity,tn++);for(let bi in Ct)Ct[bi].length=tn;ln.probesSH.value=Ct.textures,ln.probesMin.value=Ct.min,ln.probesMax.value=Ct.max,ln.probesResolution.value=Ct.resolution,ln.probesIntensity.value=Ct.intensity}Qr.upload(U,vd(Ee),ln,ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Qr.upload(U,vd(Ee),ln,ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ht.setValue(U,"center",k.center),ht.setValue(U,"modelViewMatrix",k.modelViewMatrix),ht.setValue(U,"normalMatrix",k.normalMatrix),ht.setValue(U,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Ct=z.uniformsGroups;for(let tn=0,bi=Ct.length;tn<bi;tn++){let Md=Ct[tn];fe.update(Md,yn),fe.bind(Md,yn)}}return yn}function Cm(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function Im(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,L,G){let z=Ue.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(w.texture).__webglTexture=L,Ue.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let G=Ue.get(w);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,G=0){K=w,X=L,V=G;let z=null,k=!1,ce=!1;if(w){let he=Ue.get(w);if(he.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(U.FRAMEBUFFER,he.__webglFramebuffer),_e.copy(w.viewport),Se.copy(w.scissor),Qe=w.scissorTest,ae.viewport(_e),ae.scissor(Se),ae.setScissorTest(Qe),W=-1;return}else if(he.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(he.__hasExternalTextures)ke.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let ve=w.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ce=!0);let Ce=Ue.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?z=Ce[L][G]:z=Ce[L],k=!0):w.samples>0&&ke.useMultisampledRTT(w)===!1?z=Ue.get(w).__webglMultisampledFramebuffer:Array.isArray(Ce)?z=Ce[G]:z=Ce,_e.copy(w.viewport),Se.copy(w.scissor),Qe=w.scissorTest}else _e.copy(Ne).multiplyScalar(xe).round(),Se.copy(vt).multiplyScalar(xe).round(),Qe=Lt;if(G!==0&&(z=D),ae.bindFramebuffer(U.FRAMEBUFFER,z)&&ae.drawBuffers(w,z),ae.viewport(_e),ae.scissor(Se),ae.setScissorTest(Qe),k){let he=Ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,he.__webglTexture,G)}else if(ce){let he=L;for(let ve=0;ve<w.textures.length;ve++){let Ce=Ue.get(w.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Ce.__webglTexture,G,he)}}else if(w!==null&&G!==0){let he=Ue.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,G)}W=-1};function yd(w){let L=Ue.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=Ut.textureFormatReadable(w.format),L.__typeReadable=Ut.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,G,z,k,ce,Te,he=0){if(!(w&&w.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ce=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,ve);try{let Be=w.textures[he],it=Be.format,Ae=Be.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let Ke=yd(Be);if(Ke.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-z&&G>=0&&G<=w.height-k&&U.readPixels(L,G,z,k,ie.convert(it),ie.convert(Ae),ce)}finally{ae.bindFramebuffer(U.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(w,L,G,z,k,ce,Te,he=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve)if(L>=0&&L<=w.width-z&&G>=0&&G<=w.height-k){let Ce=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,ve);let Be=w.textures[he],it=Be.format,Ae=Be.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+he);let Ke=yd(Be);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(L,G,z,k,ie.convert(it),ie.convert(Ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);let wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Uf(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(zt),U.deleteSync(wt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,G=0){let z=Math.pow(2,-G),k=Math.floor(w.image.width*z),ce=Math.floor(w.image.height*z),Te=L!==null?L.x:0,he=L!==null?L.y:0;ke.setTexture2D(w,0),ae.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,Te,he,k,ce),ae.unbindTexture()},this.copyTextureToTexture=function(w,L,G=null,z=null,k=0,ce=0){let Te,he,ve,Ce,Be,it,Ae,Ke,zt,wt=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(G!==null)Te=G.max.x-G.min.x,he=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,Be=G.min.y,it=G.isBox3?G.min.z:0;else{let ht=Math.pow(2,-k);Te=Math.floor(w.width*ht),he=Math.floor(w.height*ht),w.isDataArrayTexture?ve=wt.depth:w.isData3DTexture?ve=Math.floor(wt.depth*ht):ve=1,Ce=0,Be=0,it=0}z!==null?(Ae=z.x,Ke=z.y,zt=z.z):(Ae=0,Ke=0,zt=0);let St=ie.convert(L.format),_n=ie.convert(L.type),Ee;L.isData3DTexture?(ke.setTexture3D(L,0),Ee=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),Ee=U.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),Ee=U.TEXTURE_2D),ae.activeTexture(U.TEXTURE0),ae.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ae.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ae.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let An=ae.getParameter(U.UNPACK_ROW_LENGTH),ft=ae.getParameter(U.UNPACK_IMAGE_HEIGHT),Ws=ae.getParameter(U.UNPACK_SKIP_PIXELS),yn=ae.getParameter(U.UNPACK_SKIP_ROWS),ya=ae.getParameter(U.UNPACK_SKIP_IMAGES);ae.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),ae.pixelStorei(U.UNPACK_SKIP_ROWS,Be),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,it);let fs=w.isDataArrayTexture||w.isData3DTexture,qs=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let ht=Ue.get(w),ln=Ue.get(L),ui=Ue.get(ht.__renderTarget),Ct=Ue.get(ln.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,ui.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let tn=0;tn<ve;tn++)fs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,k,it+tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,ce,zt+tn)),U.blitFramebuffer(Ce,Be,Ce+Te,Be+he,Ae,Ke,Ae+Te,Ke+he,U.DEPTH_BUFFER_BIT,U.NEAREST);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Ue.has(w)){let ht=Ue.get(w),ln=Ue.get(L);ae.bindFramebuffer(U.READ_FRAMEBUFFER,O),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let ui=0;ui<ve;ui++)fs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ht.__webglTexture,k,it+ui):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,k),qs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,ce,zt+ui):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,ce),k!==0?U.blitFramebuffer(Ce,Be,Ce+Te,Be+he,Ae,Ke,Ae+Te,Ke+he,U.COLOR_BUFFER_BIT,U.NEAREST):qs?U.copyTexSubImage3D(Ee,ce,Ae,Ke,zt+ui,Ce,Be,Te,he):U.copyTexSubImage2D(Ee,ce,Ae,Ke,Ce,Be,Te,he);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ee,ce,Ae,Ke,zt,Te,he,ve,St,_n,wt.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,ce,Ae,Ke,zt,wt.width,wt.height,ve,St,wt.data):U.texSubImage3D(Ee,ce,Ae,Ke,zt,Te,he,ve,St,_n,wt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,Te,he,St,_n,wt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,wt.width,wt.height,St,wt.data):U.texSubImage2D(U.TEXTURE_2D,ce,Ae,Ke,Te,he,St,_n,wt);ae.pixelStorei(U.UNPACK_ROW_LENGTH,An),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Ws),ae.pixelStorei(U.UNPACK_SKIP_ROWS,yn),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,ya),ce===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),ae.unbindTexture()},this.initRenderTarget=function(w){Ue.get(w).__webglFramebuffer===void 0&&ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ke.setTextureCube(w,0):w.isData3DTexture?ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ke.setTexture2DArray(w,0):ke.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){X=0,V=0,K=null,ae.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var bt=matchMedia("(prefers-reduced-motion: reduce)").matches,et=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$e=(i,e,t)=>i+(e-i)*t,tt=i=>(i=et(i))*i*(3-2*i),ns=i=>(i=et(i))*i*i*(i*(i*6-15)+10),Ac=i=>1-(1-et(i))**3,vp=(i,e=1.5)=>1+(e+1)*(et(i)-1)**3+e*(et(i)-1)**2,jt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ru=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function yy(){Ru>=3||(location.replace(`#gently-${Ru+1}`),location.reload())}function _p({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**Ru),o=[],a=!1,l,c=[],h=0,d,u={time:0,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){u.idle=0},during(y,M=()=>{}){return new Promise(_=>o.push({t:0,seconds:y,fn:M,done:_}))},wait:y=>u.during(y),until(y,M=1/0){return new Promise(_=>o.push({t:0,seconds:M,test:y,done:_}))},async run(y,M=1/30){for(let _=0;_<y;_+=M){v(M);for(let T=0;T<4;T++)await null}e(M)},sharpen(y=2){a=!0,r=y,f()},async start(y){f(),addEventListener("resize",f),addEventListener("webglcontextlost",yy,{capture:!0});for(let M of["pointerdown","pointermove","keydown","wheel"])addEventListener(M,_=>(M!=="pointermove"||_.buttons||_.pointerType==="mouse")&&u.touched(),{capture:!0,passive:!0});y&&await p(y),requestAnimationFrame(g)}};function f(){u.W=innerWidth,u.H=innerHeight,u.isTall=innerWidth<innerHeight*.95,u.ratio=r,t({W:u.W,H:u.H,ratio:r})}async function p(y){let{render:M,debug:_}=y;_.checkShaderErrors=!1,y.render=(S,x)=>y.compile(S,x);try{e(0)}finally{y.render=M,y.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!y.info.programs.every(S=>S.isReady());)await new Promise(S=>setTimeout(S,30))}function v(y){u.time+=y,u.idle+=y;let M=o;o=[];for(let _ of M){if(_.t+=y,_.test){let T=!!_.test();T||_.t>=_.seconds?_.done(T):o.push(_);continue}_.fn(_.seconds>0?et(_.t/_.seconds):1,_.t),_.t>=_.seconds?_.done():o.push(_)}i(y,u.time)}function m(y){if(a||y>.4||(h+=y,c.push(y)<30&&(c.length<9||h<.8)))return;let M=c.sort((_,T)=>_-T)[c.length>>1];c=[],h=0,d&&M>d.usual*.9?(d.isAgain||r<=s?(r=d.ratio,a=!0):(d.isAgain=!0,r=Math.max(s,r*.65)),f()):M>.026&&r>s?(d={ratio:r,usual:M},r=Math.max(s,r*et(Math.sqrt(.018/M),.5,.85)),f()):d=void 0}function g(y){let M=l===void 0?0:(y-l)/1e3;l=y,M>0&&m(M);let _=Math.ceil(Math.min(.4,M)/.05)||1;for(let T=0;T<_;T++)v(Math.min(.4,M)/_);e(Math.min(.05,M)),requestAnimationFrame(g)}return u}var yp=[62,69,71,66],My=[67,69,64,62],Pu=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],Sy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},is=i=>440*2**((i-69)/12),by=1.8,[Iu,wy]=[1.15,.72],ye,jo,Sp,Cc,ea,ta,hr,Qo=!1,bp=[],ri={chord:"alone",loud:0,open:500},Cu=new Map,Et=(i,e)=>{let t=new GainNode(ye,{gain:i});return e&&t.connect(e),t};function Ty(i){let e=Float32Array.from({length:4097},(n,s)=>{let r=(s/2048-1)*2,o=Math.abs(r);return o<=.7?r:Math.sign(r)*(.7+.27*Math.tanh((o-.7)/.27))}),t=new WaveShaperNode(ye,{curve:e});return t.connect(i),Et(.5,t)}function Ey(){ye=new AudioContext({latencyHint:"interactive"}),jo=Et(Qo?0:1,Ty(ye.destination));let i=new DynamicsCompressorNode(ye,{threshold:-14,knee:12,ratio:6,attack:.004,release:.25});i.connect(jo),Sp=Et(by,i),Cc=Et(Iu,jo);let e=new DynamicsCompressorNode(ye,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});e.connect(Cc),ea=Et(1,e);let t=Math.floor(ye.sampleRate*4.6),n=ye.createBuffer(2,t,ye.sampleRate);hr=ye.createBuffer(1,ye.sampleRate*3,ye.sampleRate);let s=hr.getChannelData(0);for(let a=0;a<s.length;a++)s[a]=Math.random()*2-1;for(let a of[0,1]){let l=n.getChannelData(a),c=0;for(let h=0;h<t;h++){let d=h/ye.sampleRate;d<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-d*1.5)),l[h]=c*Math.exp(-d*1.35)*(1-h/t))}}let r=new ConvolverNode(ye,{buffer:n});ta=Et(1,r),r.connect(Et(.9,e));for(let a=0;a<7;a++){let l=Et(0,ea);l.connect(Et(.6,ta));let c=new BiquadFilterNode(ye,{type:"lowpass",frequency:500,Q:.3});c.connect(l);let h=[-6,5].map((d,u)=>{let f=new OscillatorNode(ye,{type:u?"triangle":"sawtooth",frequency:110,detune:d});return f.connect(Et(u?.9:.42,c)),f.start(),f});bp.push({loud:l,filter:c,tones:h})}let o=new AudioBufferSourceNode(ye,{buffer:hr,loop:!0});o.connect(new BiquadFilterNode(ye,{type:"lowpass",frequency:650,Q:.2})).connect(Et(.14,jo)),o.start(),Rc(.05)}function Rc(i){if(!ye)return;let e=Array.isArray(ri.chord)?ri.chord:Sy[ri.chord];bp.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:ri.loud*.055/(1+n*.28),ye.currentTime,i),t.filter.frequency.setTargetAtTime(ri.open,ye.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(is(s),ye.currentTime,.35)})}function Ay(i,e){let t=`${i}:${e}`;if(Cu.has(t))return Cu.get(t);let n=ye.sampleRate,s=Math.round(n/is(i)),r=ye.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return Cu.set(t,r),r}var Mp={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Ry={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Cy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function Ko(i,e,t,n){let s=Et(e),r=new StereoPannerNode(ye,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(ea),r.connect(Et(n,ta)),s}var Ie={wake(){ye||Ey(),ye.state!=="running"&&!document.hidden&&ye.resume()},get isAwake(){return!!ye&&ye.state==="running"},get inside(){return ye?{audio:ye,out:Sp,dry:ea,hall:ta,noise:hr,gain:Et}:void 0},toggle(){return Qo=!Qo,jo?.gain.setTargetAtTime(Qo?0:1,ye.currentTime,.08),!Qo},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){ri={chord:i,loud:e,open:t},Rc(n)},duck(i=0){if(!Cc)return;let{gain:e}=Cc;e.cancelAndHoldAtTime?.(ye.currentTime)??e.cancelScheduledValues(ye.currentTime),i>0&&e.setTargetAtTime(Iu*wy,ye.currentTime,.3),e.setTargetAtTime(Iu,ye.currentTime+Math.max(0,i-.3),.9)},hush(i=.25){ri={...ri,loud:ri.loud*.45},Rc(i)},rest(){ri={...ri,loud:ri.loud*.35},Rc(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!ye||ye.state!=="running")return;let l=ye.currentTime+s;if(i in Mp){let{partials:c,attack:h}=Mp[i],d=Ko(l,t,n,o);for(let[u,f,p]of c){let v=is(e)*u;if(v>15e3)continue;let m=new OscillatorNode(ye,{frequency:v}),g=Et(0,d),y=p*Math.min(1.4,(440/is(e))**.35);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(f,l+h),g.gain.exponentialRampToValueAtTime(1e-4,l+h+y),m.connect(g),m.start(l),m.stop(l+h+y+.05)}}else if(i==="pluck"||i==="paper"){let c=Ko(l,t*1.5,n,o),h=new AudioBufferSourceNode(ye,{buffer:Ay(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:d,attack:u,shake:f,air:p}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Ry[i],v=Ko(l,t*(c?1.4:1),n,o),m=Et(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+u),m.gain.setValueAtTime(1,l+Math.max(u,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(u,r-.1),.18);let g=new BiquadFilterNode(ye,{type:"lowpass",frequency:d,Q:.4});if(c)for(let[M,_,T]of Cy[a])g.connect(new BiquadFilterNode(ye,{type:"bandpass",frequency:M,Q:T})).connect(Et(_,m));else g.connect(m);m.connect(v);let y=l+r+1.4;for(let[M,_,T]of h){let S=new OscillatorNode(ye,{type:M,frequency:is(e)*_});if(S.connect(Et(T,g)),f){let x=new OscillatorNode(ye,{frequency:f}),E=Et(0,S.detune);E.gain.setValueAtTime(0,l),E.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),x.connect(E),x.start(l),x.stop(y)}S.start(l),S.stop(y)}if(p){let M=new AudioBufferSourceNode(ye,{buffer:hr,loop:!0});M.connect(new BiquadFilterNode(ye,{type:"bandpass",frequency:is(e)*2,Q:4})).connect(Et(p,m)),M.start(l),M.stop(y)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...yp,...My]:yp,c=l.map((h,d)=>d*e+(d>=4?e*.5:0));return l.forEach((h,d)=>Ie.note(i,h+s,{loud:t,pan:o,wet:a,late:r+c[d],long:d%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!ye||ye.state!=="running")return;let h=ye.currentTime+r,d=Et(0,Ko(h,1,s,c));d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+a),d.gain.exponentialRampToValueAtTime(1e-4,h+a+t);let u=new BiquadFilterNode(ye,{type:l,frequency:i,Q:o});u.frequency.setValueAtTime(i,h),u.frequency.exponentialRampToValueAtTime(e,h+a+t);let f=new AudioBufferSourceNode(ye,{buffer:hr,loop:!0});f.connect(u).connect(d),f.start(h,Math.random()*2),f.stop(h+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!ye||ye.state!=="running")return;let s=ye.currentTime+n,r=Et(0,Ko(s,bt?e*.5:e,0,.3)),o=new OscillatorNode(ye,{frequency:is(i)*2.4});o.frequency.setValueAtTime(is(i)*2.4,s),o.frequency.exponentialRampToValueAtTime(is(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!ye)return;let h=new StereoPannerNode(ye,{pan:o});h.connect(ea),h.connect(Et(r,ta));let d=Et(0,h),u=new BiquadFilterNode(ye,{type:n,frequency:i,Q:t}),f=new AudioBufferSourceNode(ye,{buffer:hr,loop:!0});if(f.connect(u).connect(d),f.start(0,Math.random()*2),s){let p=new OscillatorNode(ye,{frequency:s}),v=Et(1,h);d.disconnect(),d.connect(v),p.connect(Et(.45,v.gain)),p.start()}l={level:d,filter:u,side:h}};return{set(h,d=.15){a={...a,...h},c(),l&&(l.level.gain.setTargetAtTime(a.loud,ye.currentTime,d),l.filter.frequency.setTargetAtTime(a.frequency,ye.currentTime,d),l.side.pan.setTargetAtTime(a.pan,ye.currentTime,d))}}}};for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>Ie.wake(),{capture:!0});Ie.wake();document.addEventListener("visibilitychange",()=>ye&&void(document.hidden?ye.suspend():ye.resume()));var na=Object.assign(document.createElement("div"),{id:"together-night"}),Ic=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(na,Ic);var Oi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Lu=document.querySelector("#together-wait");function Iy(){let i=Lu;Lu=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var ss={...Oi(),light:0,turn:0};function Ls(i){ss={...ss,...i},Ic.style.transform=`translate(${ss.x}px, ${ss.y}px) rotate(${ss.turn}rad) scale(${Math.max(1e-4,ss.size/86)})`,Ic.style.opacity=ss.light,Ic.style.visibility=ss.light>.003?"visible":"hidden",Lu&&ss.light>.97&&Iy()}Ls({});var wp=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:$e(i.x,e.x,t)+s*(e.y-i.y)*.35,y:$e(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function Tp(i,{to:e=Oi,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>Ls({...Oi(),light:a,turn:0,size:Oi().size*$e(.86,1,ns(a))})),await i.during(t,a=>Ls({...Oi(),light:1,size:Oi().size*(1+Math.sin(a*Math.PI)*(bt?0:.05))})),await i.during(bt?.9:n,a=>{let l=ns(a);Ls({...wp(Oi(),o(),bt?a<.5?0:1:l,s),light:bt?Math.abs(a*2-1):1,turn:bt?0:l*Math.PI*.5}),na.style.opacity=1-ns(et((a-.25)/.75))}),na.style.opacity=0,r||await i.during(.5,a=>Ls({...o(),light:1-a}))}async function Ep(i,{from:e=Oi,seconds:t=2.2,bend:n=-.5}={}){let s=typeof e=="function"?e():e;await i.during(.6,r=>Ls({...s,light:ns(r),turn:0})),await i.during(bt?1:t,r=>{let o=ns(r);Ls({...wp(s,Oi(),bt?r<.5?0:1:o,n),light:bt?Math.abs(r*2-1):1,turn:bt?0:o*Math.PI*.5}),na.style.opacity=ns(et(r/.8))}),Ls({...Oi(),light:1,turn:0}),na.style.opacity=1}var Pc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Py=new ji(-1,1,1,-1,0,1),Du=class extends _t{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},Ly=new Du,Lc=class{constructor(e){this._mesh=new ct(Ly,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Dc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ap={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var no=class i extends Pc{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,o,{type:Kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ht(r,o,{type:Kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ht(r,o,{type:Kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Ap;this.highPassUniforms=Yo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yo.clone(Dc.uniforms),this.blendMaterial=new Ge({uniforms:this.copyUniforms,vertexShader:Dc.vertexShader,fragmentShader:Dc.fragmentShader,premultipliedAlpha:!0,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new ys,this._fsQuad=new Lc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ge({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ge({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};no.BlurDirectionX=new ue(1,0);no.BlurDirectionY=new ue(0,1);var zi=document.querySelector("#beach"),yt=new wc({canvas:zi,powerPreference:"high-performance",antialias:!1});yt.outputColorSpace=Ks;yt.setClearColor(0,0);yt.autoClear=!1;var At=new js,je=new bn(40,1,.1,1500),Dy=(()=>{let e=new Uint8Array(1048576),t=11,n=()=>(t=t*16807%2147483647)/2147483647;for(let o of[0,3]){let a=new Float32Array(262144);for(let h=8,d=1;h<=128;h*=2,d*=.55){let u=Float32Array.from({length:h*h},n),f=512/h;for(let p=0;p<512;p++){let v=Math.floor(p/f),m=p/f-v,g=m*m*(3-2*m);for(let y=0;y<512;y++){let M=Math.floor(y/f),_=y/f-M,T=_*_*(3-2*_),S=(M+1)%h,x=(v+1)%h;a[p*512+y]+=d*((u[v*h+M]*(1-T)+u[v*h+S]*T)*(1-g)+(u[x*h+M]*(1-T)+u[x*h+S]*T)*g)}}}let l=9,c=-9;for(let h of a)l=Math.min(l,h),c=Math.max(c,h);a.forEach((h,d)=>e[d*4+o]=255*(h-l)/(c-l))}for(let o=0;o<512*512;o++)e[o*4+1]=n()*255;let s=new Float32Array(512*512);for(let[o,a]of[[20,.62],[46,.38]]){let l=Array.from({length:o*o},()=>[n(),n()]),c=512/o;for(let h=0;h<512;h++)for(let d=0;d<512;d++){let u=d/c,f=h/c,p=Math.floor(u),v=Math.floor(f),m=9,g=9;for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){let[_,T]=l[(v+y+o)%o*o+(p+M+o)%o],S=Math.hypot(p+M+_-u,v+y+T-f);S<m?(g=m,m=S):S<g&&(g=S)}s[h*512+d]+=a*et((g-m)*1.7)}}s.forEach((o,a)=>e[a*4+2]=255*o);let r=new Qs(e,512,512);return r.wrapS=r.wrapT=vs,r.magFilter=kt,r.minFilter=es,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r})(),io=(...i)=>({value:new I(...i)}),Pe={time:{value:0},noise:{value:Dy},eye:{value:je.position},sunDir:io(0,1,0),sunCol:io(),zenith:io(),horizon:io(),glow:io(),night:{value:0},pool:{value:new pt(0,0,1,0)},lampAt:io(0,6,0),lamp:{value:0},beams:{value:new ue(0,0)},boxed:{value:0},shadowMap:{value:null},shadowMat:{value:new ut}},Nc=[{at:0,high:19,side:-40,sun:[3.05,2.1,1.22],zenith:[.1,.27,.5],horizon:[.66,.56,.44],glow:[.7,.42,.2]},{at:.35,high:12,side:-32,sun:[2.9,1.5,.66],zenith:[.075,.17,.36],horizon:[.78,.44,.27],glow:[1,.42,.15]},{at:.65,high:4.5,side:-24,sun:[1.5,.52,.24],zenith:[.018,.055,.155],horizon:[.33,.155,.185],glow:[1.25,.36,.12]},{at:1,high:8,side:30,sun:[.018,.04,.06],zenith:[.0022,.0085,.026],horizon:[.0075,.036,.062],glow:[.004,.02,.03]}];function Ip(i){let e=0;for(;e<Nc.length-2&&i>Nc[e+1].at;)e++;let[t,n]=[Nc[e],Nc[e+1]],s=et((i-t.at)/(n.at-t.at)),r=h=>t[h].map((d,u)=>$e(d,n[h][u],s)),o=e===2,a=(o?$e(4.5,2,tt(s*2))+tt(s*2-1)*20:$e(t.high,n.high,s))*(Math.PI/180),l=(o?s<.5?t.side:n.side:$e(t.side,n.side,s))*(Math.PI/180),c=o?Math.abs(1-s*2)**.7:1;Pe.sunDir.value.set(Math.sin(l)*Math.cos(a),Math.sin(a),-Math.cos(l)*Math.cos(a)),Pe.sunCol.value.set(...r("sun")).multiplyScalar(o&&s<.5?c*1:c),Pe.zenith.value.set(...r("zenith")),Pe.horizon.value.set(...r("horizon")),Pe.glow.value.set(...r("glow")).multiplyScalar(o?1-tt(s*1.4)*.8:1),Pe.night.value=tt((i-.6)/.4)}var Vt=`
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
}`,Nu=new ct(new cn(2,2));Nu.frustumCulled=!1;var Ny=new ji(-1,1,1,-1,0,1),Uu="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",dr=(i,e)=>{Nu.material=i,yt.setRenderTarget(e),yt.render(Nu,Ny)},Pp=i=>new Ht(4,4,{type:Kt,...i}),Fc=Pp({samples:4}),Bc=Pp({samples:0}),Oc=new Ht(1024,1024,{depthTexture:new vi(1024,1024,Vn)});Oc.depthTexture.minFilter=Oc.depthTexture.magFilter=dt;Pe.shadowMap.value=Oc.depthTexture;var ur=new ji(-11,11,9,-9,1,80),Uy=new ys({colorWrite:!1,side:Tt}),Fu=1,rs=2,Bi=new bn,Uc=new no(new ue(256,256),.3,.7,1),sa={picture:{value:Fc.texture},time:Pe.time,dark:{value:0},shape:{value:1},night:Pe.night,bright:{value:1},warm:{value:0}},Fy=new Ge({depthTest:!1,depthWrite:!1,uniforms:sa,vertexShader:Uu,fragmentShader:`varying vec2 uv_; uniform sampler2D picture; uniform float time, dark, shape, night, bright;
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
}`});function Lp({W:i,H:e,ratio:t}){yt.setPixelRatio(t),yt.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Fc.setSize(n,s),Uc.setSize(n,s),Bc.setSize(Math.round(n/2),Math.round(s/2)),je.aspect=i/e,sa.shape.value=i/e}var Rp=new ut,Oy=new ut().makeScale(-1,1,1),Cp=new I,ia={y:0,isOn:!0};function Dp(i,e=()=>{}){je.updateProjectionMatrix(),je.updateMatrixWorld();let{value:t}=Pe.sunDir;ur.position.copy(t).multiplyScalar(40).add({x:0,y:0,z:-1}),ur.lookAt(0,0,-1),ur.updateMatrixWorld(),Pe.shadowMat.value.multiplyMatrices(ur.projectionMatrix,ur.matrixWorldInverse),ur.layers.set(Fu),At.overrideMaterial=Uy,yt.setRenderTarget(Oc),yt.clear(),yt.render(At,ur),At.overrideMaterial=null,e("mirror"),yt.setRenderTarget(Bc),yt.clear(),ia.isOn&&(Bi.projectionMatrix.copy(je.projectionMatrix).premultiply(Oy),Bi.projectionMatrixInverse.copy(Bi.projectionMatrix).invert(),Cp.set(je.position.x,2*ia.y-je.position.y,je.position.z),Pe.eye.value=Cp,Rp.set(1,0,0,0,0,-1,0,2*ia.y,0,0,1,0,0,0,0,1),Bi.matrixAutoUpdate=!1,Bi.matrixWorldAutoUpdate=!1,Bi.matrixWorld.multiplyMatrices(Rp,je.matrixWorld),Bi.matrixWorldInverse.copy(Bi.matrixWorld).invert(),Bi.layers.set(rs),yt.render(At,Bi),Pe.eye.value=je.position),e("picture"),yt.setRenderTarget(Fc),yt.clear(),yt.render(At,je),Uc.strength=$e(.13,.3,Pe.night.value),Uc.threshold=$e(1.7,.85,Pe.night.value),Uc.render(yt,null,Fc,i,!1),dr(Fy,null)}var so=new ct(new Ki(900,48,32),new Ge({side:Jt,depthWrite:!1,uniforms:{...Pe},vertexShader:"varying vec3 to; void main(){ to = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`varying vec3 to; ${Vt}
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
}`}));so.frustumCulled=!1;so.renderOrder=50;At.add(so);var xt={x:-12,z:-9},ot={x:24,z:16},aa=Math.min(screen.width,screen.height)<500,fr=aa?[1152,768]:[1536,1024],os=aa?[480,320]:[768,512],By=ot.x/os[0],Hu=i=>-4.6+.35*Math.sin(i*.42+.6);function kc(i,e){let t=Math.max(-4.6-i,0),n=(t/34)**.909,s=(o,a)=>Math.exp(-(((t-o)/a)**2)),r=e>0?4.6*Math.sin(t*.047+.5)+2.6*Math.sin(t*.125+2)-11*s(92,17)+7*s(140,24):5.2*Math.sin(t*.034+2.6)+2.2*Math.sin(t*.15)-9*s(52,12)+8*s(84,17)-12*s(205,30);return 14+36*n/(1+n)+r*Math.min(1,t/22)*(1+t*.004)}var zy=(i,e)=>Math.max(e-Hu(i),(Math.abs(i)-kc(e,i))*.9),Rn=(i,e)=>Math.max(-2.5,.052*zy(i,e))+.028*Math.sin(i*.5+1.3*Math.sin(e*.35))*Math.sin(e*.62+.4),Hc=`
float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); }
float hill(float o, float at, float wide){ float q = (o - at) / wide; return exp(-q * q); }
float narrowAt(float z, float side){ float o = max(-4.6 - z, 0.), r = pow(o / 34., .909); float own = side > 0. ? 4.6 * sin(o * .047 + .5) + 2.6 * sin(o * .125 + 2.) - 11. * hill(o, 92., 17.) + 7. * hill(o, 140., 24.) : 5.2 * sin(o * .034 + 2.6) + 2.2 * sin(o * .15) - 9. * hill(o, 52., 12.) + 8. * hill(o, 84., 17.) - 12. * hill(o, 205., 30.); return 14. + 36. * r / (1. + r) + own * min(1., o / 22.) * (1. + o * .004); }
float inland(vec2 p){ return max(p.y - coastAt(p.x), (abs(p.x) - narrowAt(p.y, p.x)) * .9); }
float bedAt(vec2 p){ return max(-2.5, .052 * inland(p)) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }
const vec2 LOW = vec2(${xt.x.toFixed(1)}, ${xt.z.toFixed(1)}), SIZE = vec2(${ot.x.toFixed(1)}, ${ot.z.toFixed(1)});
uniform float level, crest; uniform vec3 bore;
/** The long low waves that come in from outside. */
float waveAt(vec2 p, float t){ float w = p.y * .62 - t * 1.25 + .5 * sin(p.x * .21 + t * .13) + .25 * sin(p.x * .57); return crest * (pow(.5 + .5 * sin(w), 7.) * 1.1 + pow(.5 + .5 * sin(w * .61 + 2.), 9.) * .8 - .12); }
/** The one large wave: where it is, how high, how steep. */
float boreAt(vec2 p){ float d = p.y + 1.6 * sin(p.x * .06 + .4) - bore.x; return bore.y * (d > 0. ? exp(-d * d * bore.z) : exp(-d * d * bore.z * .07)); }
`,yi=(i,e={})=>new Ht(...i,{type:Kt,depthBuffer:!1,minFilter:kt,magFilter:kt,...e}),Gu=[yi(fr),yi(fr)],Vu=[yi(os),yi(os)],Wu=[yi(os,{minFilter:dt,magFilter:dt}),yi(os,{minFilter:dt,magFilter:dt})],qu=yi(fr),Up={minFilter:dt,magFilter:dt,format:Is,type:yt.extensions.has("EXT_color_buffer_float")?xn:Kt},Fp=yi(os,Up),Op=yi(os,Up),Bp=[fr[0]/16,fr[1]/16],zp=yi(Bp,{format:Is}),kp=yi(Bp,{format:Is}),rn={level:{value:0},crest:{value:.09},front:{value:-20},tower:{value:new pt(0,0,1,0)},erode:{value:1},wild:{value:0},soaked:{value:0},bore:{value:new I(-90,0,1.4)}},as={sandMap:{value:null},waterMap:{value:null},flowMap:{value:null},marks:{value:qu.texture},floorMap:{value:Fp.texture},bedMap:{value:Op.texture},patchMap:{value:zp.texture},dt:{value:.005},noise:Pe.noise,time:Pe.time,...rn},pr=(i,e=as)=>new Ge({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:Uu,fragmentShader:`varying vec2 uv_; uniform sampler2D sandMap, waterMap, flowMap, floorMap, bedMap, patchMap, marks, noise; uniform float dt, time, front, erode, wild; uniform vec4 tower; ${Hc}
const vec2 E = 1. / vec2(${os.map(t=>t.toFixed(1)).join(", ")}); const vec2 G = 1. / vec2(${fr.map(t=>t.toFixed(1)).join(", ")}); const float CELL = ${By.toFixed(6)};
float rand(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
${i}`}),ky=pr("void main(){ gl_FragColor = vec4(bedAt(LOW + uv_ * SIZE)); }"),Hy=pr(`
void main(){ vec2 p = LOW + uv_ * SIZE; gl_FragColor = vec4(texture2D(bedMap, uv_).r + texture2D(sandMap, uv_).r + tower.w * 2. * smoothstep(tower.z + .05, tower.z - .12, length(p - tower.xy))); }`),Gy=pr(`
void main(){ float most = 0.; for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) most = max(most, abs(texture2D(sandMap, uv_ + (vec2(float(i), float(j)) * 2. - 7.) * G).r)); gl_FragColor = vec4(most); }`),Vy=pr(`
void main(){ float most = 0.; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) most = max(most, texture2D(patchMap, uv_ + vec2(float(i), float(j)) * 16. * G).r); gl_FragColor = vec4(most); }`),Wy=pr(`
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
  float sum = (next.x + next.y + next.z + next.w) * dt / CELL;
  gl_FragColor = next * min(1., d / max(sum, 1e-5));
}`),qy=pr(`
void main(){
  vec4 w = texture2D(waterMap, uv_), f = texture2D(flowMap, uv_);
  float l = texture2D(flowMap, uv_ - vec2(E.x, 0.)).y * step(E.x, uv_.x), r = texture2D(flowMap, uv_ + vec2(E.x, 0.)).x * step(uv_.x, 1. - E.x);
  float t = texture2D(flowMap, uv_ - vec2(0., E.y)).w * step(E.y, uv_.y), b = texture2D(flowMap, uv_ + vec2(0., E.y)).z * step(uv_.y, 1. - E.y);
  float d = max(0., w.r + dt / CELL * (l + r + t + b - f.x - f.y - f.z - f.w));
  float mid = max((w.r + d) * .5, .012);
  vec2 v = clamp(vec2(l - f.x + f.y - r, t - f.z + f.w - b) * .5 / mid, -4., 4.);
  vec2 p = LOW + uv_ * SIZE;
  // Outside the sea does what it wants. At the edges and where the tide holds it, the water follows.
  float k = smoothstep(-7.4, -8.6, p.y) * 9.; k = max(k, smoothstep(9.6, 11.8, abs(p.x)) * 6.);
  k = max(k, smoothstep(front - 1.5, front - 4., p.y + (texture2D(noise, p * .02).r - .5) * 3.) * 2.);
  if (k > 0.) d = mix(d, max(0., level + waveAt(p, time) + boreAt(p) - texture2D(floorMap, uv_).r), 1. - exp(-dt * k));
  // The sand drinks.
  d = max(0., d - dt * .006 * step(d, .03) - dt * .0015);
  float gone = length(v) * smoothstep(.14, .015, d) * smoothstep(.001, .008, d);
  // The first water that comes over dry sand foams.
  gone = max(gone, smoothstep(.015, .09, (d - w.r) / dt) * smoothstep(.06, .015, d) * smoothstep(.001, .006, d));
  gl_FragColor = vec4(d, v, mix(w.a, gone, .3));
}`),Xy=pr(`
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
}`),Xu=1500,mr=new sr;mr.setAttribute("position",new Pt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));mr.setIndex([0,1,2,0,2,3]);var Bu=new ti(new Float32Array(Xu*4),4),zu=new ti(new Float32Array(Xu*4),4);mr.setAttribute("ends",Bu);mr.setAttribute("kind",zu);mr.instanceCount=0;var Hp=new ct(mr,new Ge({depthTest:!1,depthWrite:!1,blending:As,blendEquation:Nl,blendSrc:Li,blendDst:Li,uniforms:{noise:Pe.noise},vertexShader:`attribute vec4 ends, kind; varying vec2 p; varying vec4 e, k; ${Hc}
void main(){ e = ends; k = kind; vec2 a = ends.xy, b = ends.zw; vec2 mid = (a + b) * .5, half_ = abs(a - b) * .5 + kind.x * 2.6; p = mid + position.xy * half_; gl_Position = vec4((p - LOW) / SIZE * 2. - 1., 0., 1.); }`,fragmentShader:`varying vec2 p; varying vec4 e, k; uniform sampler2D noise;
void main(){ vec2 a = e.xy, b = e.zw - a, o = p - a; float t = clamp(dot(o, b) / max(dot(b, b), 1e-6), 0., 1.); float q = length(o - b * t) / k.x;
  q += (texture2D(noise, p * 1.7).r - .5) * .42 * k.w;
  float cut = k.y * (1. - pow(min(q, 1.), 2.4));
  float l = length(b), raw = dot(o, b) / max(l, 1e-4);
  // The sand goes to the sides. One piece of the line joins the next without a lump.
  float side = l < .012 ? 1. : smoothstep(-.016, 0., raw) * smoothstep(l + .016, l, raw);
  float rim = k.z * exp(-pow((q - 1.38) / .36, 2.)) * side;
  gl_FragColor = vec4(q < 1. ? max(cut, 0.0001) : 0., rim, 0., 1.); }`}));Hp.frustumCulled=!1;var Gp=new js;Gp.add(Hp);var Yy=new ir,ku=[];function oi(i,e,t,n,{radius:s=.1,depth:r=.06,rim:o=.045,rough:a=1}={}){ku.push([i,e,t,n,s,r,o,a])}function Ou(i,e,t){dr(i,e[1]),e.reverse(),as[t].value=e[0].texture}for(let i of[...Gu,...Vu,...Wu,qu])yt.setRenderTarget(i),yt.clear();as.sandMap.value=Gu[0].texture;as.waterMap.value=Vu[0].texture;as.flowMap.value=Wu[0].texture;dr(ky,Op);var Np=aa?.0068:.0043,ra=0;function Vp(i,e){if(ra+=i,ra<=0||e&&ra<.028)return;let t=Math.min(ra,.05);if(ra=0,yt.setRenderTarget(qu),yt.clear(),ku.length){let s=ku.splice(0,Xu);s.forEach((r,o)=>(Bu.setXYZW(o,r[0],r[1],r[2],r[3]),zu.setXYZW(o,r[4],r[5],r[6],r[7]))),Bu.needsUpdate=zu.needsUpdate=!0,mr.instanceCount=s.length,yt.render(Gp,Yy)}let n=Math.min(9,Math.ceil(t/Np));as.dt.value=Math.min(Np,t/n),dr(Hy,Fp);for(let s=0;s<n;s++)Ou(Wy,Wu,"flowMap"),Ou(qy,Vu,"waterMap");as.dt.value=t,Ou(Xy,Gu,"sandMap"),dr(Gy,zp),dr(Vy,kp)}var gr={...Pe,...rn,sandMap:as.sandMap,waterMap:as.waterMap,roughMap:{value:kp.texture},mirrorMap:{value:Bc.texture},screen:{value:new ue(1,1)},under:{value:Array.from({length:10},()=>new pt(0,0,1,0))}},Zy=`
varying vec3 at, lies; varying vec2 uv_;
uniform sampler2D sandMap, waterMap, mirrorMap, roughMap; uniform vec2 screen; uniform vec4 under[10], tower; uniform float soaked;
${Vt}
${Hc}
vec2 uvOf(vec2 p){ return (p - LOW) / SIZE; }
float inside(vec2 u){ vec2 e = min(u, 1. - u) * SIZE; return smoothstep(0., .5, e.y) * smoothstep(0., 2.2, e.x); }
const vec2 G = 1. / vec2(${fr.map(i=>i.toFixed(1)).join(", ")});
const vec2 E = 1. / vec2(${os.map(i=>i.toFixed(1)).join(", ")});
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
}`,$y=`
varying vec3 at, lies; varying vec2 uv_; uniform sampler2D sandMap, waterMap, noise; uniform float time;
${Hc}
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
}`,Wp=(i={})=>new Ge({defines:i,uniforms:gr,vertexShader:$y,fragmentShader:Zy}),oa=new cn(ot.x,ot.z,aa?360:560,aa?240:384).rotateX(-Math.PI/2).translate(xt.x+ot.x/2,0,xt.z+ot.z/2),qp=new ct(oa,Wp()),zc=new Map([[1,oa.index]]);function Xp(i){if(!zc.has(i)){let{widthSegments:e,heightSegments:t}=oa.parameters,n=[];for(let s=0;s<t;s+=i)for(let r=0;r<e;r+=i){let[o,a]=[s*(e+1)+r,(s+i)*(e+1)+r];n.push(o,a,o+i,a,a+i,o+i)}zc.set(i,new Pt(new Uint32Array(n),1))}oa.index!==zc.get(i)&&oa.setIndex(zc.get(i))}qp.frustumCulled=!1;At.add(qp);var Yu=(()=>{let i=(l,c,h,d)=>{let u=[l];for(let f=l,p=h;Math.abs(f)<Math.abs(c);p*=d)u.push(f+=Math.sign(c-l)*p);return u},e=[...i(xt.x,-520,.6,1.07).reverse(),...Array.from({length:39},(l,c)=>xt.x+(c+1)*ot.x/40),...i(xt.x+ot.x,520,.6,1.07)],t=[...i(xt.z,-640,.4,1.055).reverse(),...Array.from({length:27},(l,c)=>xt.z+(c+1)*ot.z/28),...i(xt.z+ot.z,90,.6,1.12)],n=[];for(let l of t)for(let c of e)n.push(c,0,l);let s=[],r=(l,c)=>l>xt.x&&l<xt.x+ot.x&&c>xt.z&&c<xt.z+ot.z;for(let l=0;l<t.length-1;l++)for(let c=0;c<e.length-1;c++){if(r((e[c]+e[c+1])/2,(t[l]+t[l+1])/2))continue;let h=l*e.length+c;s.push(h,h+e.length,h+1,h+1,h+e.length,h+e.length+1)}let o=new _t;o.setAttribute("position",new qe(n,3)),o.setIndex(s);let a=new ct(o,Wp({OUTER:1}));return a.frustumCulled=!1,At.add(a),a})();function Yp(i,e,t,n){let s=new Map,r,o=0,a=(d,u)=>{let f=`voice/${d}/${u}.mp3`;return s.has(f)||s.set(f,(async()=>{let p=await fetch(f);if(!p.ok)throw new Error(`${f} is missing`);return new OfflineAudioContext(1,1,48e3).decodeAudioData(await p.arrayBuffer())})().catch(p=>console.warn(p.message))),s.get(f)},l=()=>{r?.stop(),r=void 0};async function c(d){let u=++o;l();let f=await a(t.language,d);if(u!==o||!f||!e.isAwake)return;let{audio:p,out:v,gain:m}=e.inside;r=new AudioBufferSourceNode(p,{buffer:f}),r.connect(m(.55,v)),r.start(),e.duck(f.duration)}let h=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});return document.body.append(h),document.getElementById("together-line").classList.add("told"),{ready:(...d)=>d.forEach(u=>{a(t.language,u)}),async tell(d,{at:u,rest:f=.25,fill:p,isShown:v=!0}={}){let m=n[t.language]?.[d];if(!m)throw new Error(`Nobody has spoken the line ${d}`);c(d),await(v?t.say(d,{seconds:m+f,at:u,fill:p}):i.wait(m+f))},steps(d,u){h.hidden=!1,h.replaceChildren(...d.map((f,p)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(f)});return p+1===u?v.setAttribute("aria-current","step"):p+1<u&&(v.className="done"),v})),requestAnimationFrame(()=>h.classList.add("shown"))},noSteps(){h.classList.remove("shown")},stop(){o++,l(),e.duck()}}}var Zp={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},xr=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function $p(i,e,t,n=()=>{}){let s=xr("p","together-line");s.setAttribute("aria-live","polite");let r=xr("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...Zp.en,...t.en},l,c=0,h=!0,d=()=>{r.setAttribute("aria-label",h?a.soundOff:a.soundOn),r.setAttribute("aria-pressed",String(h))},u=setInterval(()=>{!e.isAwake&&h&&!document.hidden?r.dataset.tap=a.tap:delete r.dataset.tap,e.isAwake&&clearInterval(u)},1500);r.onclick=()=>{if(r.dataset.tap)return void delete r.dataset.tap;e.wake(),h=e.toggle(),d()};function f(v){let[m]=v.map(g=>g.slice(0,2).toLowerCase()).filter(g=>t[g]);o=m??"en",a={...Zp[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(s.textContent=typeof a[l]=="function"?a[l](p.fill):a[l]),d(),n(o,a)}let p={fill:{},get language(){return o},of:v=>a[v],async say(v,{seconds:m,at:g="low",fill:y={}}={}){let M=++c;if(s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),M!==c))return;if(!(v in a))throw new Error(`No line is called ${v}`);l=v,p.fill=y;let _=typeof a[v]=="function"?a[v](y):a[v];s.dataset.at=g,s.textContent=_,s.classList.add("shown");let T=m??Math.max(3.2,1.6+_.length*.062);T!==1/0&&(await i.wait(T),M===c&&(s.classList.remove("shown"),await i.wait(.6)))},hush(){c++,s.classList.remove("shown")},async end({from:v,again:m=()=>location.reload()}={}){p.hush(),e.rest?.(),await Ep(i,{from:v});let g=xr("div","together-end"),y=xr("button","together-ask",{type:"button",textContent:a.truth}),M=xr("button","together-again",{type:"button",textContent:a.again,hidden:!0}),_=xr("dialog","together-truth"),T=xr("button","together-back",{type:"button",textContent:a.back}),S=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});_.append(S,...a.truth_.map(E=>Object.assign(document.createElement("p"),{textContent:E})),T),_.setAttribute("aria-label",a.truth),g.append(y,M),document.body.append(g,_),requestAnimationFrame(()=>g.classList.add("shown"));let x=!0;y.onclick=()=>{x=!1,_.showModal(),S.focus({preventScroll:!0}),_.scrollTop=0},T.onclick=()=>_.close(),_.oncancel=E=>E.stopPropagation(),_.addEventListener("keydown",E=>E.key==="Escape"&&(E.preventDefault(),_.close())),_.onclose=()=>x=!0,M.onclick=m,await i.wait(6.5),await i.until(()=>x),p.isOver=!0,globalThis.ascent?.finished().catch(E=>console.warn(E.message)),M.hidden=!1}};for(let v of Object.values(t))v.truth_??=v.truth,delete v.truth;return globalThis.ascent?ascent.onLanguages(f):f(navigator.languages),p}function Kp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Jp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let p=Jp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Jp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?xn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Jy=new Float64Array(1),Iw=new Int32Array(Jy.buffer);var ro=(i,e,t)=>Math.sqrt(i*i+e*e+t*t),on=(i,e,t,n)=>(s,r,o)=>ro(s-i,r-e,o-t)-n,mt=(i,e,t,n,s,r)=>(o,a,l)=>{let[c,h,d]=[(o-i)/n,(a-e)/s,(l-t)/r],u=ro(c,h,d);return(u-1)*u/(ro(c/n,h/s,d/r)||1e-6)},at=([i,e,t],[n,s,r],o,a=o)=>{let[l,c,h]=[n-i,s-e,r-t],d=l*l+c*c+h*h;return(u,f,p)=>{let v=Math.min(1,Math.max(0,((u-i)*l+(f-e)*c+(p-t)*h)/d));return ro(u-i-l*v,f-e-c*v,p-t-h*v)-o-(a-o)*v}},jp=(i,e,t,n,s,r,o=.02)=>(a,l,c)=>{let[h,d,u]=[Math.abs(a-i)-n+o,Math.abs(l-e)-s+o,Math.abs(c-t)-r+o];return ro(Math.max(h,0),Math.max(d,0),Math.max(u,0))+Math.min(Math.max(h,d,u),0)-o};function Wt(i,e,t,n){let s=[0,1,2].map(M=>Math.ceil((t[M]-e[M])/n)+1),r=(M,_,T)=>{let S=1e3;for(let[x,,E]of i){let P=x(M,_,T);if(!E)S=Math.min(S,P);else{let R=Math.max(E-Math.abs(S-P),0)/E;S=Math.min(S,P)-R*R*E*.25}}return S},[o,a,l]=s,c=new Float32Array(o*a*l);for(let M=0,_=0;M<l;M++)for(let T=0;T<a;T++)for(let S=0;S<o;S++,_++)c[_]=r(e[0]+S*n,e[1]+T*n,e[2]+M*n);let h=(M,_,T)=>T*o*a+_*o+M,d=new Int32Array(c.length).fill(-1),u=[],f=[];for(let M=0;M<l-1;M++)for(let _=0;_<a-1;_++)for(let T=0;T<o-1;T++){let S=0,x=[];for(let R=0;R<8;R++){let N=c[h(T+(R&1),_+(R>>1&1),M+(R>>2))];x.push(N),N<0&&S++}if(S===0||S===8)continue;let E=[0,0,0],P=0;for(let R=0;R<8;R++)for(let N of[1,2,4]){if(R&N)continue;let[F,D]=[x[R],x[R|N]];if(F<0==D<0)continue;let O=F/(F-D);E[0]+=(R&1)+(N===1?O:0),E[1]+=(R>>1&1)+(N===2?O:0),E[2]+=(R>>2)+(N===4?O:0),P++}d[h(T,_,M)]=u.length/3,u.push(e[0]+(T+E[0]/P)*n,e[1]+(_+E[1]/P)*n,e[2]+(M+E[2]/P)*n)}let p=(M,_,T,S,x)=>{M<0||_<0||T<0||S<0||(x?f.push(M,T,_,M,S,T):f.push(M,_,T,M,T,S))};for(let M=1;M<l-1;M++)for(let _=1;_<a-1;_++)for(let T=1;T<o-1;T++){let S=c[h(T,_,M)]<0;S!==c[h(T+1,_,M)]<0&&p(d[h(T,_-1,M-1)],d[h(T,_,M-1)],d[h(T,_,M)],d[h(T,_-1,M)],!S),S!==c[h(T,_+1,M)]<0&&p(d[h(T-1,_,M-1)],d[h(T-1,_,M)],d[h(T,_,M)],d[h(T,_,M-1)],!S),S!==c[h(T,_,M+1)]<0&&p(d[h(T-1,_-1,M)],d[h(T,_-1,M)],d[h(T,_,M)],d[h(T-1,_,M)],!S)}let v=new Float32Array(u.length),m=new Float32Array(u.length),g=n*.3;for(let M=0;M<u.length;M+=3){let[_,T,S]=[u[M],u[M+1],u[M+2]],x=r(_,T,S),E=[r(_+g,T,S)-r(_-g,T,S),r(_,T+g,S)-r(_,T-g,S),r(_,T,S+g)-r(_,T,S-g)],P=ro(...E)||1;for(let N=0;N<3;N++)v[M+N]=E[N]/P,u[M+N]-=E[N]/P*x;[_,T,S]=[u[M],u[M+1],u[M+2]];let R=1e3;for(let[N,F]of i){let D=N(_,T,S);D<=R+1e-4&&(R=D,m.set(typeof F=="function"?F(_,T,S):F,M))}}let y=new _t;return y.setAttribute("position",new qe(u,3)),y.setAttribute("normal",new Pt(v,3)),y.setAttribute("color",new Pt(m,3)),y.setIndex(f),y}function hn(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(typeof e=="function"?e(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s)):e,s*3);return i.setAttribute("color",new Pt(n,3)),i}var vr=({gloss:i=.12,glows:e=0,side:t=Hn}={})=>new Ge({side:t,uniforms:{...Pe,gloss:{value:i},glows:{value:e}},vertexShader:"attribute vec3 color; varying vec3 at, n, c; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 at, n, c; uniform float gloss, glows; ${Vt}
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
}`});function Ds(i,{hasShadow:e=!0,isMirrored:t=!0}={}){return i.traverse(n=>{e&&n.layers.enable(Fu),t&&n.layers.enable(rs)}),i}var Mt=(i,e)=>new ct(i,e),oo=(...i)=>new gn().add(...i),Us=vr(),ju=vr({gloss:.6}),[Ns,Ky,Ln,la,Gc,Qp,Zu,ki]=[[.035,.06,.13],[.42,.095,.04],[.82,.8,.76],[.68,.36,.24],[.13,.13,.15],[.9,.55,.12],[.36,.2,.09],[.015,.015,.02]],ls=(()=>{let i=Mt(Wt([[mt(0,.62,-.02,.25,.27,.22),Ns],[mt(0,.93,-.16,.25,.24,.17),Ns,.16],[at([.22,1,-.15],[.35,.72,0],.085,.075),Ns,.06],[at([.35,.72,0],[.26,.6,.24],.075,.06),Ns,.05],[on(.24,.59,.29,.062),la,.02],[at([-.11,.5,.02],[-.15,.55,.46],.115,.09),Gc,.05],[at([-.15,.55,.46],[-.17,.12,.64],.088,.065),Gc,.04],[at([.11,.5,.02],[.14,.53,.44],.115,.09),Gc,.05],[at([.14,.53,.44],[.24,.12,.7],.088,.065),Gc,.04],[mt(-.18,.07,.72,.075,.07,.14),Zu,.03],[mt(.26,.07,.78,.075,.07,.14),Zu,.03],[mt(0,1.12,-.15,.125,.075,.12),Ky,.02],...[.62,.76,.9].map(d=>[on(.03,d,.205-Math.max(0,d-.62)*.75,.02),Qp])],[-.5,-.05,-.45],[.5,1.3,1],.026),Us),e=Mt(Wt([[mt(0,.17,0,.135,.16,.14),la],[on(0,.155,.15,.036),[.75,.3,.2],.03],[on(-.135,.17,0,.035),la,.02],[on(.135,.17,0,.035),la,.02],[mt(0,.045,.06,.125,.15,.095),Ln,.03],[mt(-.045,.108,.142,.05,.024,.026),Ln,.012],[mt(.045,.108,.142,.05,.024,.026),Ln,.012],[mt(-.13,.16,-.04,.03,.09,.07),Ln,.02],[mt(.13,.16,-.04,.03,.09,.07),Ln,.02],[mt(0,.14,-.1,.12,.12,.07),Ln,.02],[at([-.082,.232,.115],[-.03,.238,.13],.013),Ln],[at([.082,.232,.115],[.03,.238,.13],.013),Ln],[on(-.052,.195,.126,.014),ki],[on(.052,.195,.126,.014),ki]],[-.2,-.15,-.22],[.2,.38,.24],.0125),Us),t=Mt(Wt([[mt(0,.09,-.02,.2,.062,.2),Ns],[mt(0,.03,0,.158,.05,.162),Ns,.03],[mt(0,.012,.13,.13,.014,.1),ki,.01],[on(0,.052,.165,.021),Qp]],[-.24,-.05,-.26],[.24,.2,.28],.0135),Us),n=Mt(Wt([[at([0,0,0],[-.13,-.27,.15],.085,.072),Ns],[at([-.13,-.27,.15],[.03,-.17,.39],.072,.06),Ns,.05],[on(.045,-.155,.43,.062),la,.02]],[-.3,-.42,-.14],[.2,.14,.55],.021),Us),s=oo(Mt(hn(new Ss([[.001,0],[.052,0],[.058,.012],[.062,.115],[.056,.115],[.052,.085],[.001,.085]].map(([d,u])=>new ue(d,u)),28),(d,u)=>u>.105?[.05,.16,.42]:Math.hypot(d,0)<.0515&&u>.08&&u<.09?[.22,.07,.015]:[.85,.85,.8]),vr({gloss:.7,side:Tt})),Mt(hn(new bs(.036,.009,8,20).translate(-.07,.06,0),[.85,.85,.8]),ju)),r=(()=>{let d=new cn(.64,1,44,30),{position:u}=d.attributes,f=[[.42,.5],[.3,.33],[.06,.3],[-.16,.46],[-.3,.8],[-.42,1.2],[-.47,1.36]];for(let p=0;p<u.count;p++){let v=(u.getY(p)+.5)*(f.length-1.001),m=Math.floor(v),[g,y]=[f[m],f[m+1]],M=u.getX(p);u.setXYZ(p,M,$e(g[1],y[1],v-m)-.035*Math.cos(M/.64*Math.PI),$e(g[0],y[0],v-m))}return d.computeVertexNormals(),Mt(hn(d,p=>Math.floor((p+.32)/.0915)%2?[.86,.82,.72]:[.62,.1,.055]),vr({side:Tt}))})(),o=(d,u,f=.024)=>{let[p,v]=[new I(...d),new I(...u)],m=hn(new ni(f*2,p.distanceTo(v),f*1.5),Zu),g=Mt(m,Us);return g.position.lerpVectors(p,v,.5),g.quaternion.setFromUnitVectors(new I(0,1,0),v.sub(p).normalize()),g},a=oo(r,...[-.35,.35].flatMap(d=>[o([d,0,.56],[d,1.42,-.5]),o([d,.52,.45],[d,0,-.5]),o([d,.03,.55],[d,.03,-.5])]),o([-.36,1.38,-.48],[.36,1.38,-.48]),o([-.36,.5,.43],[.36,.5,.43]),o([-.36,.03,-.48],[.36,.03,-.48])),l=oo(i,e,n,a);e.position.set(0,1.17,-.13),e.add(t),t.position.set(0,.275,-.005),t.rotation.x=-.12,n.position.set(-.22,1,-.13),n.add(s);let c=new I(.05,-.16,.48);s.position.copy(c),l.scale.setScalar(1.12),Ds(l),At.add(l);let h={at:[4,-1.6],turn:-.75,look:0,sip:0,up:0,lift:0,point:0,float:0,nod:0};return Object.assign(h,{all:l,head:e,cap:t,cup:s,step(d,u,f){let[p,v]=h.at,m=Rn(p,v),g=f>m+.12;h.float=jt(h.float,g?1:0,d,2.2);let y=Math.max(m,f-.16);h.y=jt(h.y??m,y,d,3.2);let M=h.float;l.position.set(p+Math.sin(u*.37)*.25*M,h.y+Math.sin(u*1.5)*.05*M,v+Math.sin(u*.29+1)*.14*M),l.rotation.set(Math.sin(u*1.2)*.055*M,h.turn+Math.sin(u*.4)*.22*M,Math.sin(u*1.5+.8)*.06*M);let _=Math.sin(u*1.4)*.012;i.scale.set(1,1+_*.4,1+_),e.rotation.set(-h.up*.62+h.sip*.02+_+h.nod*.3,h.look,Math.sin(u*.5)*.03),n.rotation.set(-h.sip*.62-h.lift*1.25+h.point*.1,-h.point*.2,h.point*.9+h.sip*.18),s.rotation.set(h.sip*1+h.lift*1.25,0,-h.sip*.18-h.point*.9),s.position.copy(c),s.position.y+=(h.cupUp??0)+(h.cupUp?Math.sin(u*3)*.02:0),t.position.y=.275+(h.capUp??0),t.rotation.y=(h.capUp??0)*3.2,t.rotation.z=Math.sin((h.capUp??0)*5)*.4}})})(),jy=Wt([[mt(0,.27,0,.095,.095,.19),(i,e,t)=>e>.292-t*.12?t<-.15?ki:[.36,.41,.48]:Ln],[at([0,.29,-.14],[0,.31,-.31],.045,.02),(i,e,t)=>t<-.24?ki:[.36,.41,.48],.05],[at([0,.31,.12],[0,.42,.17],.06,.048),Ln,.06]],[-.13,.13,-.36],[.13,.5,.25],.0155),Qy=Wt([[mt(0,.02,0,.056,.055,.066),Ln],[at([0,.01,.055],[0,-.005,.135],.019,.009),[.95,.5,.05],.01],[on(-.045,.036,.03,.011),ki],[on(.045,.036,.03,.011),ki]],[-.08,-.06,-.09],[.08,.1,.16],.0075),e1=hn(new ii(.008,.008,.2,6).translate(0,.1,0),[.9,.42,.06]),t1=(()=>{let i=new cn(.62,.2,10,3).rotateX(-Math.PI/2).translate(.31,0,0),{position:e}=i.attributes;for(let t=0;t<e.count;t++){let n=e.getX(t),s=n/.62;e.setXYZ(t,n,Math.sin(s*2.6)*.07,e.getZ(t)*(1-s*s*.75)-s*s*.16+.02)}return i.computeVertexNormals(),hn(i,t=>t>.5?ki:[.5,.55,.62])})(),n1=vr({side:Tt}),cs=Array.from({length:4},(i,e)=>{let t=Mt(Qy,ju);t.position.set(0,.43,.18);let n=[0,1].map(()=>Mt(e1,Us));n.forEach((a,l)=>a.position.set(l?.035:-.035,0,0));let s=[1,-1].map(a=>{let l=Mt(t1,n1);return l.position.set(a*.05,.33,.02),l.scale.set(a*.001,1,1),l}),r=Ds(oo(Mt(jy,Us),t,...n,...s));r.scale.setScalar(1.25+e%3*.08),At.add(r);let o={all:r,home:[0,0],x:0,y:0,z:0,turn:e*1.7,look:0,wish:0,up:0,upWish:0,flight:0,isAway:!1,t:0,seed:e*1.37,next:1+e};return o.scare=()=>o.isAway?!1:(o.isAway=!0,o.t=0,!0),o.step=(a,l,c)=>{o.t+=a,o.flight=jt(o.flight,o.isAway?1:0,a,o.isAway?3:1.6);let h=tt(o.flight),[d,u]=o.home,f=Math.max(Rn(d,u),c-.12),p=l*(.42+e%2*.07)+o.seed*2,v=5.5+e*.8,[m,g,y]=[Math.sin(p)*v,4.4+e*.5+Math.sin(l*.7+e)*.4,-7.5+Math.cos(p)*3.4];r.position.set($e(d,m,h),$e(f,g,h),$e(u,y,h)),(o.next-=a)<0&&(o.next=1.2+Math.random()*3,o.wish=(Math.random()-.5)*2.2),o.look=jt(o.look,o.upWish?0:o.wish,a,14),o.up=jt(o.up,o.upWish,a,12),t.rotation.set(-o.up*.95,o.look*(1-h),o.up*.35*(e%2?1:-1)),r.rotation.set(0,$e(o.turn,p+Math.PI/2,h),h*.28);let M=Math.sin(l*(bt?5:11)+o.seed)*(o.t<2.2||Math.sin(l*.6+o.seed)>.2?.75:.12);s.forEach((_,T)=>{_.scale.x=(T?-1:1)*Math.max(.001,h)*1.15,_.rotation.z=(T?-1:1)*M*h});for(let _ of n)_.scale.y=Math.max(.05,1-h)},o}),oe=(()=>{let i=[.78,.13,.03],e=vr({gloss:.6,glows:.1}),t=e,n=Mt(Wt([[mt(0,.09,0,.13,.062,.09),(h,d)=>d<.07?[.85,.42,.2]:i],[at([-.045,.12,.06],[-.055,.185,.075],.011),i,.02],[at([.045,.12,.06],[.055,.185,.075],.011),i,.02],[on(-.056,.2,.077,.027),Ln],[on(.056,.2,.077,.027),Ln],[on(-.056,.203,.095,.014),ki],[on(.056,.203,.095,.014),ki]],[-.17,0,-.13],[.17,.25,.14],.0105),e),s=Wt([[at([0,0,0],[.09,.02,.06],.017),i],[mt(.125,.045,.09,.043,.055,.036),i,.02],[at([.115,.08,.1],[.095,.13,.105],.018,.006),i,.01],[at([.145,.08,.1],[.155,.13,.105],.02,.006),i,.01]],[-.03,-.03,-.03],[.2,.15,.15],.0095),r=[1,-1].map(h=>{let d=Mt(s,e);return d.position.set(h*.1,.09,.04),d.scale.x=h,d}),o=Wt([[at([0,0,0],[.09,.05,0],.012),i],[at([.09,.05,0],[.15,-.075,0],.012,.005),i,.01]],[-.03,-.1,-.03],[.18,.08,.03],.01),a=[1,-1].flatMap(h=>[-.05,0,.05].map(d=>{let u=Mt(o,t);return u.position.set(h*.095,.08,d),u.scale.x=h,u}));for(let h of[...r,...a])h.material.side=Tt;let l=Ds(oo(n,...r,...a));l.scale.setScalar(1.7),At.add(l);let c={all:l,x:2,z:1.4,y:0,isHeld:!1,go:void 0,speed:0,wave:0,turn:0,walked:0,rest:2};return Object.assign(c,{step(h,d){if(!c.isHeld){if(c.go){let[f,p]=[c.go[0]-c.x,c.go[1]-c.z],v=Math.hypot(f,p);c.speed=jt(c.speed,v<.06?0:c.haste??.8,h,9);let m=Math.min(1,c.speed*h/(v||1));c.x+=f*m,c.z+=p*m,c.walked+=c.speed*h,v<.06&&(c.go=void 0),c.turn=jt(c.turn,et(Math.atan2(-p*Math.sign(f||1),Math.abs(f)),-.7,.7),h,8)}else c.speed=jt(c.speed,0,h,9);c.y=Rn(c.x,c.z)}let u=Math.min(1,c.speed);l.position.set(c.x,c.y+Math.abs(Math.sin(c.walked*24))*.02*u,c.z),l.rotation.set(0,c.turn,Math.sin(c.walked*24)*.07*u),a.forEach((f,p)=>f.rotation.z=Math.sin(c.walked*26+p*2.1)*.5*u*(p<3?1:-1)),r.forEach((f,p)=>f.rotation.z=(p?-1:1)*(Math.sin(d*1.6+p)*.08+c.wave*(.75+Math.sin(d*13+p*2)*.35)))}})})(),Rt=(()=>{let i=(n,s,r)=>{let o=.75+.35*Math.sin(s*31+Math.sin(n*60)*2)*Math.sin(s*7);return[.4*o,.275*o,.17*o]},e=Ds(Mt(Wt([[at([0,0,0],[.02,.5,.01],.022,.04),i],[at([.02,.5,.01],[-.03,1.05,.02],.04,.046),i,.03],[at([-.03,1.05,.02],[.03,1.5,0],.046,.036),i,.03],[at([-.02,.98,.02],[.15,1.2,.05],.028,.015),i,.03]],[-.12,-.05,-.08],[.2,1.58,.12],.0155),Us));At.add(e);let t={one:e,x:-.6,z:.8,lean:.42,bow:0,down:.05,y:0,vx:0,vz:0};return Object.assign(t,{step(n,s){t.y=jt(t.y,t.down,n,20),e.position.set(t.x,Rn(t.x,t.z)-t.y,t.z),t.vx=jt(t.vx,0,n,5),t.vz=jt(t.vz,0,n,5),e.rotation.set(.3+et(t.vz*.05,-.3,.3),0,-t.lean-et(t.vx*.06,-.35,.35)+Math.sin(s*.9)*.006,"XZY")}})})();function em(i){let e=[Wt([[mt(0,0,0,1,.55,.75),Ln]],[-1.2,-.8,-1],[1.2,.8,1],.24)],t=Wt(Array.from({length:5},(a,l)=>[at([0,0,0],[Math.sin(l*1.2566)*1,0,Math.cos(l*1.2566)*1],.3,.13),(c,h,d)=>Math.sin(Math.hypot(c,d)*24)>.3?[.9,.42,.16]:[.82,.24,.07],.25]),[-1.3,-.4,-1.3],[1.3,.4,1.3],.07),n=Wt([[mt(0,0,0,1,.36,.85),(a,l,c)=>Math.sin(Math.atan2(a,c+.9)*26)>0?[.85,.66,.55]:[.8,.46,.38]],[jp(0,0,-.78,.35,.1,.16,.08),[.8,.5,.42],.1]],[-1.1,-.5,-1.1],[1.1,.5,1],.075),s=[],r=5,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<190;a++){let[l,c]=[xt.x+o()*ot.x,$e(-4.4,6.4,o()**1.3)];if(!i(l,c))continue;let h=a%31===7?t:a%9===3?n:e[0],d=h===t?.13:h===n?.055+o()*.035:.018+o()**4*.07,u=h.clone();if(h===e[0]){let f=.25+o()*.5,p=o();hn(u,[f,f*$e(.8,.97,p),f*$e(.62,.98,p)])}s.push(u.scale(d,d,d).rotateY(o()*6.3).translate(l,Rn(l,c)+d*.16,c))}At.add(Ds(Mt(Kp(s),ju)))}var $u=(i,e=72)=>new Ss(i.map(([t,n])=>new ue(t,n)),e),ca={transparent:!0,depthWrite:!1,blending:As,blendSrc:Li,blendDst:Rs,blendSrcAlpha:Li,blendDstAlpha:Rs},un=(()=>{let i={shine:{value:1},warm:{value:.3},blink:{value:1},belly:{value:.4},size:{value:1}},e="varying vec3 at, n, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",t=new Ge({side:Tt,uniforms:{...Pe,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float shine, belly; ${Vt}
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
}`}),n=Mt($u([[.001,.03],[.86,.02],[.92,.05],[1.3,.13],[1.66,.27],[1.85,.41],[1.885,.46],[1.85,.505],[1.6,.6],[1.3,.69],[1.06,.745],[.98,.76],[.001,.76]]),t),s=(v,m)=>new Ge({uniforms:{...Pe,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float warm, blink; ${Vt} void main(){ gl_FragColor = vec4(vec3(${v}) * ${m}, 1.); }`}),r=Mt(new bs(1.875,.016,8,110).rotateX(Math.PI/2).translate(0,.485,0),s("1.,.62,.16","(.75 + .5 * warm)")),o=Array.from({length:10},(v,m)=>{let g=m/10*Math.PI*2,y=Mt(new Ki(.095,18,12),s("1.,.60,.18","(.4 + 1.5 * blink)"));return y.position.set(Math.sin(g)*1.63,.265,Math.cos(g)*1.63),y}),a=new Ge({uniforms:{...Pe,...i},vertexShader:e,side:Tt,fragmentShader:`varying vec3 at, n, o; uniform float shine, warm; ${Vt}
void main(){ vec3 m = normalize(n), to = normalize(eye - at); float e = pow(max(1. - abs(dot(m, to)), 0.), 2.); vec3 c = vec3(.01,.14,.14) * (sunCol * .3 + softLight(at, m)) + TEAL * (.02 + .30 * e) * shine + GOLD * warm * .12; gl_FragColor = vec4(c, 1.); }`}),l=[0,1,2,3].map(v=>{let m=Mt(new ii(.035,.035,1.16,10).translate(0,1.34,0),a);return m.position.set(Math.sin(v*1.5708+.785)*.72,0,Math.cos(v*1.5708+.785)*.72),m}),c=Mt($u([[.001,2.28],[.4,2.2],[.74,1.99],[.8,1.93],[.74,1.9],[.001,1.9]],48),a),h=Mt(new cn(1,1),new Ge({...ca,uniforms:{...Pe,...i},vertexShader:"varying vec2 q; uniform float size; void main(){ q = position.xy * 2.; vec4 p = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * 2.7 * size; p.z += .62 * size; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec2 q; uniform float warm; ${Vt}
void main(){ vec2 a = abs(q) * mix(2.5, 1.7, warm); float r = length(a); float s = pow(a.x * .8 + .002, .55) + pow(a.y * .62 + .002, .55); float star = smoothstep(.86, .60, s); float halo = exp(-r * 3.6) * .42 + exp(-r * 10.) * 1.1;
  vec3 c = vec3(1.,.93,.76) * star * (.7 + 2.4 * warm) + GOLD * halo * (.16 + .8 * warm); c *= smoothstep(1.0, .6, length(q)); gl_FragColor = vec4(c, star * .8); }`}));h.position.y=1.36;let d=$u([[1,.75],[1,1],[1,1.3],[1,1.62],...Array.from({length:14},(v,m)=>[Math.cos((m+1)/14*1.5708)*1,1.62+Math.sin((m+1)/14*1.5708)*.95])],64),u=[Jt,Hn].map((v,m)=>{let g=Mt(d,new Ge({...ca,side:v,uniforms:{...Pe,...i},vertexShader:e,fragmentShader:`varying vec3 at, n, o; uniform float shine, warm; ${Vt}
void main(){
  vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); float f = 1. - max(dot(m, to), 0.);
  float edge = pow(f, 3.2), back = ${m?"1.":".45"};
  float cap = smoothstep(1.9, 2.15, o.y);
  vec3 c = TEAL * shine * (edge * .62 + .012 + cap * .07) * back + skyAt(reflect(-to, m)) * (.06 + edge * .8) * back;
  c += vec3(1.,.50,.10) * warm * (1. - cap) * (.16 + .26 * pow(f, 1.4)) * smoothstep(.7, 1.1, o.y); float amber = (1. - cap) * (1. - warm) * (1. - night); c = c * (1. - amber * .4) + vec3(.85,.33,.05) * amber * .42 * back;
  c += sunCol * pow(max(dot(normalize(to + sunDir), m), 0.), 160.) * 2.6 * back;
  ${m?"vec3 side_ = normalize(cross(vec3(0.,1.,0.), to)); vec2 g = vec2(dot(m, side_), m.y); float gleam = smoothstep(.10, .0, abs(length(g - vec2(-.12, .12)) - .62) ) * smoothstep(.0, .25, -g.x - .15) * smoothstep(.12,.4,g.y); c += vec3(.55,.95,.92) * gleam * (.30 * shine + .06 * length(sunCol));":""}
  gl_FragColor = vec4(haze(c, at), clamp(edge * .6 + cap * .55 + .16 + amber * .5, 0., .94) * back);
}`}));return g.renderOrder=m?6:3,g});h.renderOrder=5;let f=Ds(oo(n,r,...o,...l,c,h,...u));h.layers.disable(1),f.visible=!1,At.add(f);let p={all:f,own:i,at:new I,size:.001,wobble:.12,spin:0,lampAt:new I};return Object.assign(p,{step(v,m){let g=p.wobble*(bt?.3:1);p.spin+=v*.12,i.size.value=p.size,f.scale.setScalar(p.size),f.position.copy(p.at),f.rotation.set(Math.sin(m*2.3)*.05*g,p.spin,Math.cos(m*1.7)*.06*g,"XZY"),f.updateMatrixWorld(),h.getWorldPosition(p.lampAt),o.forEach((y,M)=>y.scale.setScalar(.8+.3*Math.max(0,Math.sin(m*4-M*1.257))))}})})(),Vc=5,Os=[2,.6],_r=2.6,Ju=.46,Fs=(()=>{let i=Object.assign(document.createElement("canvas"),{width:2048,height:512}),e=new Io(i);e.wrapS=vs,e.generateMipmaps=!1,e.minFilter=kt;let t={canvas:i,texture:e,aspect:{value:4},box:{x:0,z:0,w:4,h:1}};return t.copy=n=>{let s=n.flat(),[r,o]=[Math.min(...s.map(([v])=>v)),Math.max(...s.map(([v])=>v))],[a,l]=[Math.min(...s.map(([,v])=>v)),Math.max(...s.map(([,v])=>v))],c=Math.max(.5,(l-a)/1.4),h=Math.max(.5,o-r),d=.16,u=i.getContext("2d"),f=et(h/c+.5,1.2,7.5),p=Math.min(512*(1-d*2)/c,512*(f-.4)/h);t.aspect.value=f,u.setTransform(1,0,0,1,0,0),u.fillStyle="#000",u.fillRect(0,0,2048,512),u.setTransform(2048/(512*f),0,0,1,0,0),u.lineCap=u.lineJoin="round";for(let[v,m,g]of[[62,.16,30],[40,.25,12],[25,1,0]]){u.strokeStyle=u.shadowColor=`rgb(255 255 255 / ${m})`,u.shadowBlur=g,u.lineWidth=v,u.beginPath();for(let y of n)y.forEach(([M,_],T)=>{let[S,x]=[256*f+(M-(r+o)/2)*p,256+(_-(a+l)/2)/1.4*p];T?u.lineTo(S,x):(u.moveTo(S,x),u.lineTo(S+.1,x))});u.stroke()}e.needsUpdate=!0,t.box={x:(r+o)/2,z:(a+l)/2,w:h,h:c,scale:p,aspect:f}},t})(),Ku=`
const float TURNS = ${_r.toFixed(3)}, BAND = ${Ju.toFixed(3)};
uniform vec3 foot, head; uniform vec2 wide; uniform float aspect, scroll, wound;
float reach(float T){ return 6.28318 * (wide.x * T + (wide.y - wide.x) * T * T / (2. * TURNS)); }
float bandHigh(){ return (head.y - foot.y) / TURNS * BAND; }`,dn=(()=>{let i={foot:{value:new I},head:{value:new I(0,5,0)},wide:{value:new ue(...Os)},solid:{value:0},light:{value:0},wound:{value:0},scroll:{value:0},door:{value:0},flare:{value:0},words:{value:Fs.texture},aspect:Fs.aspect},e=new ii(1,1,1,128,40,!0),t=[Jt,Hn].map((n,s)=>{let r=Mt(e,new Ge({...ca,side:n,uniforms:{...Pe,...i},vertexShader:`varying vec3 at, n; varying float v, a; ${Ku}
void main(){ v = uv.y; a = uv.x * 6.28318; float r = mix(wide.x, wide.y, v); vec3 out_ = vec3(sin(a), 0., cos(a)); at = mix(foot, head, v) + out_ * r; n = normalize(out_ + vec3(0., (wide.x - wide.y) / max(head.y - foot.y, .1), 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`varying vec3 at, n; varying float v, a; uniform sampler2D words; uniform float solid, light, door, flare; ${Vt} ${Ku}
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
}`}));return r.frustumCulled=!1,r.renderOrder=s?4:1,r.visible=!1,r.layers.enable(rs),At.add(r),r});return Object.assign(i,{show:n=>t.forEach(s=>s.visible=n)})})(),Mi=(()=>{let i={power:{value:0},turn:{value:0}},e=30,t=new ii(e*.235,.12,e,64,30,!0).rotateZ(-Math.PI/2).translate(e/2,0,0),n=new gn;for(let s of[0,1]){let r=Mt(t,new Ge({transparent:!0,depthWrite:!1,blending:Pi,premultipliedAlpha:!0,side:Tt,uniforms:{...Pe,...i},vertexShader:"varying vec3 at, n; varying float k; void main(){ k = position.x / 30.; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 at, n; varying float k; uniform float power; ${Vt}
void main(){ vec3 to = normalize(eye - at); float thick = abs(dot(normalize(n), to)); float dust = .6 + .8 * texture2D(noise, at.xy * .03 + vec2(at.z * .02, time * .012)).r;
  float a = pow(smoothstep(.0, .95, thick), 1.7) * exp(-k * 7.5) * (1. - k) * .27; a *= dust * smoothstep(.0, .012, k); gl_FragColor = vec4(vec3(1.,.54,.13) * a * power * (1. + 2.2 * exp(-k * 14.)), 0.); }`}));r.rotation.y=s*Math.PI,r.renderOrder=7,r.frustumCulled=!1,n.add(r)}return Ds(n,{hasShadow:!1}),n.visible=!1,At.add(n),Object.assign(i,{all:n})})(),hs=(()=>{let e=new Pt(new Float32Array(45e3),3),t=new Pt(new Float32Array(15e3*4),4),n=new _t;n.setAttribute("position",e),n.setAttribute("to",t);let s={...Object.fromEntries(["foot","head","wide","aspect","scroll","wound"].map(o=>[o,dn[o]])),t:{value:0},px:{value:800}},r=new tr(n,new Ge({transparent:!0,depthWrite:!1,blending:Pi,premultipliedAlpha:!0,uniforms:{...Pe,...s},vertexShader:`attribute vec4 to; uniform float t, px, time; varying float k, s; ${Ku}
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
}`,fragmentShader:"varying float k, s; void main(){ float r = length(gl_PointCoord - .5); float a = smoothstep(.5, .1, r); vec3 c = mix(vec3(1.,.62,.24), mix(vec3(.2,1.,.85), vec3(1.,.95,.75), s), smoothstep(.05, .55, k)); gl_FragColor = vec4(c * a * mix(.55, .8, smoothstep(.2, .8, k)) * smoothstep(0., .04, k), 0.); }"}));return r.frustumCulled=!1,r.visible=!1,r.renderOrder=8,r.layers.enable(rs),At.add(r),{own:s,points:r,fill(o){let a=[],l=0;for(let M of o)for(let _=1;_<M.length;_++){let T=Math.hypot(M[_][0]-M[_-1][0],M[_][1]-M[_-1][1]);T>0&&a.push([M[_-1],M[_],l+=T])}if(!a.length)return;let{x:c,z:h,scale:d,aspect:u}=Fs.box,f=Vc/_r*Ju,[p,v]=Os,m=M=>2*Math.PI*(p*M+(v-p)*M*M/(2*_r)),g=m(_r-.3),y=Math.max(1,Math.floor(g/(f*u)));for(let M=0;M<15e3;M++){let _=Math.random()*l,[T,S]=[0,a.length-1];for(;T<S;){let X=T+S>>1;a[X][2]<_?T=X+1:S=X}let[x,E]=a[T],P=Math.random(),[R,N]=[$e(x[0],E[0],P)+(Math.random()-.5)*.12,$e(x[1],E[1],P)+(Math.random()-.5)*.12];e.setXYZ(M,R,Rn(R,N)+.02,N);let F=(256*u+(R-c)*d)/(512*u),D=1-(256+(N-h)/1.4*d)/512,O=(Math.floor(Math.random()*y)+F)*f*u,H=O/(2*Math.PI*p);for(let X=0;X<6;X++)H-=(m(H)-O)/(2*Math.PI*(p+(v-p)*H/_r));t.setXYZW(M,et(H,0,_r-.2),et(D,0,1)*Ju,H/_r*2.6+Math.random()*.9,Math.random())}e.needsUpdate=t.needsUpdate=!0}}})(),Wc=(()=>{let e=new _t;e.setAttribute("position",new Pt(new Float32Array(14e3*3),3)),e.setAttribute("seed",new Pt(Float32Array.from({length:14e3*4},()=>Math.random()),4));let t={t:{value:-1},foot:dn.foot,px:hs.own.px},n=new tr(e,new Ge({...ca,uniforms:{...Pe,...t},vertexShader:`attribute vec4 seed; uniform float t, px; uniform vec3 foot; varying float k; varying vec3 at;
void main(){
  // Most of it comes from the side of the sea and flies past on both sides.
  float a = 3.14159 + (seed.x - .5) * (seed.x > .5 ? 1. : 1.) * 4.6; float late = abs(seed.x - .5) * 1.0 + seed.w * .5; float s = t - late; float life = 1.0 + seed.y * 1.0; k = s / life;
  vec3 dir = vec3(sin(a), 0., cos(a)); vec3 v = dir * (.6 + seed.z * 2.2) + vec3(0., 2.6 + 7.4 * seed.y * (1. - abs(seed.x - .5) * 1.1), 1.8 * seed.w);
  at = vec3(foot.x, foot.y + .35, foot.z) + dir * 2.02 + v * s + vec3(0., -5.2, 0.) * s * s;
  vec4 p = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * p; gl_PointSize = s > 0. && k < 1. ? clamp(px * (.018 + .055 * seed.w * seed.w * seed.w * seed.w) * (1. + k * .7) / -p.z, 1., 60.) : 0.;
}`,fragmentShader:`varying float k; varying vec3 at; ${Vt} void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .2, r) * (1. - k) * .8; vec3 c = (softLight(at, vec3(0.,1.,0.)) * 1.2 + sunCol * .32 + TEAL * pool.w * .5) * .9; gl_FragColor = vec4(c * a, a); }`}));return n.frustumCulled=!1,n.visible=!1,n.renderOrder=8,At.add(n),{own:t,points:n}})(),Wn=(()=>{let t=[[[-11,1.5,1.08],[-27,4,.86],[-33,11,.72],[-63,1.5,1.05],[-94,1,1.12],[-101,9,.8],[-112,3,.95],[-171,2,1.1],[-184,15,.85],[-262,3,1.05],[-288,9,.9],[-405,3,1.1]],[[-16,2,.98],[-46,1.5,.85],[-55,1,1.12],[-62,10,.75],[-101,3,1],[-146,1.5,.92],[-153,12,.8],[-206,1,1.12],[-219,5,.9],[-318,4,1.1],[-338,13,.85],[-352,3,.95]]].flatMap((d,u)=>d.map(([f,p,v],m)=>{let g=u?-1:1,y=g*(kc(f,g)+p);return{side:g,i:m,x:y,y:Rn(y,f)-.1,z:f,size:v}})),n=new sr;n.setAttribute("position",new qe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("where",new ti(new Float32Array(t.flatMap(({x:d,y:u,z:f,size:p})=>[d,u,f,p])),4)),n.setAttribute("late",new ti(new Float32Array(t.map(({i:d})=>d)),1)),n.instanceCount=t.length;let s={called:{value:-1},sent:{value:-10}},r=Mt(n,new Ge({...ca,depthTest:!0,uniforms:{...Pe,...s},vertexShader:`attribute vec4 where; attribute float late; varying vec2 q; varying float on, hit; varying vec3 at; uniform float called, sent;
void main(){ q = vec2(position.x * 9., position.y * 9.6 - .3); vec4 p = viewMatrix * vec4(where.xyz, 1.); vec4 u = viewMatrix * vec4(0., 1., 0., 0.); float far = max(1., -p.z / 150.); p.xy += (vec2(q.x, 0.) + u.xy * q.y) * where.w * far; at = where.xyz; on = clamp((called - late) * 1.3, 0., 1.); hit = exp(-pow((sent - late) * 1.1, 2.)); gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 q; varying float on, hit; varying vec3 at; ${Vt}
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
}`}));r.frustumCulled=!1,r.visible=!1,r.renderOrder=2,r.layers.enable(rs),At.add(r);let o=[];for(let d=0;d<260;d++){let u=-6-330*Math.random()**2.2,f=2+Math.random()**1.7*16,p=d%2?1:-1;o.push(p*(kc(u,p)+f),.9+f*.16+Math.random()*.8,u)}let a=new tr(new _t().setAttribute("position",new qe(o,3)),new Ge({transparent:!0,depthWrite:!1,blending:Pi,premultipliedAlpha:!0,uniforms:{...Pe,px:hs.own.px},vertexShader:"varying float k; uniform float px; void main(){ vec4 p = viewMatrix * vec4(position, 1.); k = fract(position.x * 7.31 + position.y * 3.7); gl_Position = projectionMatrix * p; gl_PointSize = clamp(px * .55 / -p.z, 2.5, 26.); }",fragmentShader:`varying float k; ${Vt} void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.52,.18) * (smoothstep(.34, .2, r) * .9 + exp(-r * 5.) * .35) * (.4 + .6 * k) * smoothstep(.55, .95, night) * (1. - boxed) * smoothstep(1., .8, r), 0.); }`}));a.frustumCulled=!1,a.layers.enable(rs),a.visible=!1,At.add(a);let l={t:{value:-1},bright:{value:0}},c=[1,-1].map(d=>({side:d,line:[],mesh:void 0}));function h(d){for(let u of c){let f=[d,...t.filter(({side:_})=>_===u.side).map(({x:_,y:T,z:S,size:x})=>new I(_,T+6.45*x,S))],[p,v,m]=[[],[],[]],g=0,y;for(let _=0;_<f.length-1;_++)for(let T=0;T<=24;T++){let S=T/24,x=new I().lerpVectors(f[_],f[_+1],S),E=f[_].distanceTo(f[_+1]);x.y+=Math.sin(S*Math.PI)*E*.085,y&&(g+=x.distanceTo(y)),y=x;let P=.55+g*.008;for(let N of[0,1])p.push(x.x,x.y+(N-.5)*P*2,x.z),v.push(_+S,N,g,P*2);let R=p.length/3;R>=4&&m.push(R-4,R-3,R-2,R-2,R-3,R-1)}let M=new _t;M.setAttribute("position",new qe(p,3)),M.setAttribute("path",new qe(v,4)),M.setIndex(m),u.mesh?.geometry.dispose(),u.mesh??=Mt(M,new Ge({transparent:!0,depthWrite:!1,blending:Pi,premultipliedAlpha:!0,side:Tt,uniforms:{...Pe,...l,words:{value:Fs.texture},aspect:Fs.aspect,way:{value:u.side}},vertexShader:"attribute vec4 path; varying vec4 w; void main(){ w = path; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 w; uniform sampler2D words; uniform float t, bright, aspect, way, time, boxed;
void main(){ float front = t - w.x; if (front < 0.) discard; float u = (w.z * way - time * way * 1.6) / (w.w * aspect); float ink = texture2D(words, vec2(u, w.y)).r;
  float thread = exp(-abs(w.y - .5) * 34.) * .35; float head = exp(-front * 2.6); float a = (ink * (.75 + 2.4 * head) + thread * (.4 + 2. * head)) * smoothstep(0., .06, front) * smoothstep(.02, .3, w.x);
  gl_FragColor = vec4(mix(vec3(1.,.70,.30), vec3(.55,1.,.88), smoothstep(0., 9., w.x) * .6) * a * bright * (1. - boxed), 0.); }`})),u.mesh.geometry=M,u.mesh.frustumCulled=!1,u.mesh.renderOrder=9,u.mesh.parent||At.add(u.mesh),u.mesh.visible=!1,u.mesh.layers.enable(rs)}}return{own:s,strip:l,places:t,lay:h,show(d){r.visible=d,a.visible=d;for(let u of c)u.mesh&&(u.mesh.visible=d)}}})();var ha=[];function qn(i,e,t=""){let n=Object.assign(document.createElement("p"),{className:`tag ${t}`});document.body.append(n);let s={box:n,put:i,lines:e};return ha.push(s),Qu(s),requestAnimationFrame(()=>requestAnimationFrame(()=>s.isGone||n.classList.add("shown"))),s}function Qu({box:i,lines:e}){i.replaceChildren(...e().map((t,n)=>Object.assign(document.createElement(n?"small":"b"),{textContent:t})))}function qc(i,e,t){i.lines=e,Qu(i),t&&i.box.classList.add(t)}function Hi(...i){for(let e of i)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),setTimeout(()=>(e.box.remove(),ha.splice(ha.indexOf(e),1)),700))}function tm(i){for(let{box:e,put:t}of ha){let{x:n,y:s}=t(i),r=e.offsetWidth/2+14;e.style.transform=`translate(${et(n,r,Math.max(r,i.W-r))}px, ${s}px) translate(-50%, -50%)`}}var nm=()=>ha.forEach(Qu),ai=(i,e,...t)=>{let n=Object.assign(document.createElement(i),{className:e});return n.append(...t),n};function ed(i,...e){let t=ai("div",`card ${i}`,...e);return document.body.append(t),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("shown"))),t}async function td(i,e){let t=e.querySelector(".press");t.classList.add("aimed"),await i.wait(.55),t.classList.add("pressed"),await i.wait(.3),t.classList.remove("aimed","pressed")}function nd(i){i.classList.remove("shown"),setTimeout(()=>i.remove(),700)}var im={a:[1.12,[[.85,.9],[.5,1.04],[.12,.75],[.08,.3],[.4,0],[.74,.25],[.87,.85],[.84,.25],[1.02,.02]]],b:[1.02,[[.12,1.75],[.1,.9],[.1,.1],[.14,.62],[.48,1],[.86,.65],[.75,.15],[.4,-.02],[.12,.16]]],c:[.98,[[.85,.82],[.5,1.04],[.1,.7],[.12,.25],[.5,-.02],[.92,.2]]],d:[1.12,[[.84,.82],[.5,1.02],[.1,.65],[.12,.2],[.45,0],[.82,.35],[.9,1.75],[.88,.4],[1.04,0]]],e:[1,[[.12,.5],[.5,.56],[.86,.74],[.55,1.04],[.15,.75],[.1,.3],[.45,-.02],[.92,.2]]],h:[1.05,[[.12,1.75],[.1,.8],[.1,0],[.14,.6],[.48,1],[.8,.76],[.82,.3],[.96,0]]],i:[.46,[[.12,1],[.12,.3],[.28,0]],[[.13,1.5],[.17,1.53]]],l:[.46,[[.12,1.75],[.1,.4],[.3,0]]],m:[1.5,[[.1,1],[.1,0],[.14,.62],[.4,1],[.64,.7],[.66,0],[.7,.62],[.96,1],[1.2,.7],[1.22,.3],[1.36,0]]],n:[1.05,[[.1,1],[.1,0],[.14,.6],[.48,1],[.8,.76],[.82,.3],[.96,0]]],o:[1.02,[[.55,1.03],[.14,.78],[.12,.22],[.5,-.02],[.88,.3],[.82,.82],[.52,1.04]]],\u00F6:[1.02,[[.55,1.03],[.14,.78],[.12,.22],[.5,-.02],[.88,.3],[.82,.82],[.52,1.04]],[[.3,1.42],[.33,1.45]],[[.68,1.44],[.71,1.47]]],r:[.82,[[.1,1],[.1,0],[.13,.55],[.36,.94],[.74,.98]]],s:[.92,[[.78,.88],[.42,1.04],[.14,.78],[.46,.52],[.8,.26],[.46,-.03],[.08,.14]]],t:[.84,[[.38,1.55],[.35,.4],[.48,.02],[.76,.1]],[[.05,1.05],[.72,1.1]]],u:[1.08,[[.1,1],[.1,.3],[.4,-.02],[.76,.3],[.82,1],[.82,.3],[.98,0]]],w:[1.32,[[.06,1],[.22,.2],[.34,.02],[.58,.78],[.8,.02],[.94,.25],[1.16,1.04]]],I:[.52,[[.2,1.72],[.17,.8],[.2,0]]],B:[1.18,[[.14,1.7],[.12,0]],[[.12,1.68],[.6,1.72],[.86,1.35],[.55,.95],[.2,.9],[.7,.88],[1,.45],[.6,.02],[.1,.02]]],T:[1.06,[[.02,1.7],[1.06,1.66]],[[.54,1.68],[.5,0]]],\u00E1:[1.12,[[.85,.9],[.5,1.04],[.12,.75],[.08,.3],[.4,0],[.74,.25],[.87,.85],[.84,.25],[1.02,.02]],[[.42,1.38],[.72,1.7]]],"+":[1,[[.08,.6],[.88,.62]],[[.48,1.02],[.46,.18]]]," ":[.55]};function sm(i,e){if(i.length<3){let[[n,s],[r,o]]=i,a=Math.max(1,Math.ceil(Math.hypot(r-n,o-s)/e));return Array.from({length:a+1},(l,c)=>[n+(r-n)*c/a,s+(o-s)*c/a])}let t=[i[0]];for(let n=0;n<i.length-1;n++){let[s,r,o,a]=[i[Math.max(0,n-1)],i[n],i[n+1],i[Math.min(i.length-1,n+2)]],l=Math.max(1,Math.ceil(Math.hypot(o[0]-r[0],o[1]-r[1])/e));for(let c=1;c<=l;c++){let h=c/l;t.push([0,1].map(d=>.5*(2*r[d]+(o[d]-s[d])*h+(2*s[d]-5*r[d]+4*o[d]-a[d])*h*h+(3*r[d]-s[d]-3*o[d]+a[d])*h**3)))}}return t}var ua=i=>[...i].reduce((e,t)=>e+im[t][0],0);function Xc(i,e,t,n,{deep:s=1.4,tilt:r=0}={}){let[o,a]=[Math.cos(r),Math.sin(r)],l=[],c=-ua(i)/2;return[...i].forEach((h,d)=>{let[u,...f]=im[h],p=Math.sin(d*2.3+i.length)*.07;for(let v of f)l.push(sm(v,.09).map(([m,g])=>{let[y,M]=[(c+m+g*.08)*n,-(g-.6+p)*n*s];return[e+y*o-M*a,t+y*a+M*o]}));c+=u}),l}var Dn=(i,e,t,n,s=1.4)=>sm(i,.06).map(([r,o])=>[e+r*n,t-o*n*s]),ao={heart:(i,e,t)=>[Dn([[0,-.75],[-.62,-.05],[-.72,.45],[-.35,.68],[0,.3],[.38,.7],[.75,.42],[.6,-.08],[.02,-.78]],i,e,t)],dino:(i,e,t)=>[Dn([[-1.5,.15],[-1,.12],[-.62,.42],[-.1,.62],[.42,.45],[.62,.7],[.72,1.35],[.95,1.62],[1.32,1.52],[1.36,1.3],[1.02,1.22],[.98,.7],[.78,.1],[.6,-.12]],i,e,t),Dn([[-1.5,.15],[-.95,-.12],[-.66,-.2]],i,e,t),Dn([[-.66,-.15],[-.68,-.72],[-.4,-.74],[-.36,-.26],[.18,-.28],[.2,-.74],[.48,-.72],[.56,-.16]],i,e,t),Dn([[1.12,1.42],[1.14,1.44]],i,e,t),Dn([[-.5,.62],[-.4,.84],[-.26,.66]],i,e,t),Dn([[-.12,.74],[0,.94],[.12,.7]],i,e,t)],game:(i,e,t)=>[...[-.34,.34].flatMap(n=>[Dn([[n,-1],[n+.03,.98]],i,e,t),Dn([[-1,n],[1.02,n+.04]],i,e,t)]),...[[-.68,.68],[.02,.02],[.7,.66]].flatMap(([n,s])=>[Dn([[n-.2,s-.2],[n+.2,s+.2]],i,e,t),Dn([[n-.2,s+.2],[n+.2,s-.18]],i,e,t)]),...[[-.68,-.7],[0,.7]].map(([n,s])=>Dn([[n,s+.21],[n-.21,s],[n,s-.21],[n+.21,s],[n,s+.21]],i,e,t))],loaf:(i,e,t,n)=>[Dn([[-1.3,-.45],[-1.42,.05],[-1.05,.52],[-.35,.72],[.4,.7],[1.08,.48],[1.4,0],[1.26,-.46],[.6,-.52],[-.6,-.5],[-1.32,-.44]],i,e,t,n),...[-.68,.02,.72].map(s=>Dn([[s-.2,-.02],[s-.02,.2],[s+.2,.38]],i,e,t,n))]};var rm={en:{title:"Written in Sand",photos:"Think of something you wrote online ten years ago. Who is looking after it right now?",tide:"Services close down, and companies change their minds. And then the words of many years go out with the tide.",yours:"It was a nice beach. It just wasn't yours.",idea:"What you want to keep needs a place that belongs to you.",stepOne:"That place is Beacon. It is a relay of your own, on a small computer at home. The same one that Moonstone runs on, if you like.",stepTwo:"You add it to your app, once. From then on, whatever you post is kept here as well.",stepThree:"If it disappears out there, you still have it. And you can send it out again.",honest:"Like everything at home it needs a little care: power, and now and then a backup.",take:"The copy that counts is the one that belongs to you.",next:"So now your words are yours. But what about your money? To see that, we have to start with a loaf of bread.",s1:"A relay at home",s2:"It keeps a copy",s3:"Send it out again",first_:"I was here",again_:"still here",bread_:"Tom\xE1s + bread",write:"Write a short word",old:["something you wrote","ten years ago"],somebody:["somebody else's computer"],own:["your own relay"],beacon:["Beacon","the real app"],computer:["a small computer","at your home"],post:["your post","on somebody else's computer"],copy:["your copy","in your own relay"],gone:["gone"],others:["other relays"],power:["power"],backup:["a backup"],app:"Your app",keeps:"Your posts go to",club:"a club's relay",company:"a company's relay",mine:"your own relay",kept:"Kept in your relay",send:"Send it out again",truth:["Beacon is a real relay for a small computer at home. The phone showed one post as its real app draws it, only bigger, from a made-up person. The lighthouse has the shape of its sign.",'It works like this: in an app that speaks Nostr you add the address of your relay once, and from then on the app sends your new posts there as well. Beacon does not go and collect by itself what you posted before. To send something out again, you pick it in Beacon and choose "Send to". The two small cards in the film were only drawn.',"The sand and the sea were computed while you watched: the furrows, their rims, and the water that ran into them. The tide is real too: the pull of the Moon, and at most coasts two high waters in a little more than a day. Here it is only much faster.","To be honest: a relay at home can be reached at home, until you open it to others yourself. And a computer can break. Whoever loves their words keeps them in more than one place."]},de:{title:"In Sand geschrieben",photos:"Denk an etwas, das du vor zehn Jahren ins Netz geschrieben hast. Wer passt heute eigentlich darauf auf?",tide:"Dienste machen zu, Firmen \xFCberlegen es sich anders. Und dann nimmt die Flut mit, was du in vielen Jahren geschrieben hast.",yours:"Es war ein sch\xF6ner Strand. Er hat dir nur nie geh\xF6rt.",idea:"Was du behalten willst, braucht einen Platz, der dir geh\xF6rt.",stepOne:"Dieser Platz hei\xDFt Beacon. Das ist dein eigenes Relay, auf einem kleinen Rechner zu Hause. Gern auf demselben, auf dem auch Moonstone l\xE4uft.",stepTwo:"Du tr\xE4gst es einmal in deiner App ein. Ab dann liegt alles, was du postest, auch hier.",stepThree:"Verschwindet es da drau\xDFen, hast du es immer noch. Und du kannst es noch einmal losschicken.",honest:"Wie alles zu Hause will es ein bisschen Pflege: Strom, und ab und zu eine Sicherung.",take:"Es z\xE4hlt die Kopie, die dir geh\xF6rt.",next:"Deine Worte geh\xF6ren jetzt also dir. Und dein Geld? Um das zu sehen, fangen wir mit einem Laib Brot an.",s1:"Ein Relay zu Hause",s2:"Es beh\xE4lt eine Kopie",s3:"Noch einmal losschicken",first_:"ich war hier",again_:"noch da",bread_:"Tom\xE1s + Brot",write:"Schreib ein kurzes Wort",old:["etwas, das du geschrieben hast","vor zehn Jahren"],somebody:["der Rechner von jemand anderem"],own:["dein eigenes Relay"],beacon:["Beacon","die echte App"],computer:["ein kleiner Rechner","bei dir zu Hause"],post:["dein Beitrag","auf einem fremden Rechner"],copy:["deine Kopie","in deinem eigenen Relay"],gone:["weg"],others:["andere Relays"],power:["Strom"],backup:["eine Sicherung"],app:"Deine App",keeps:"Deine Beitr\xE4ge gehen an",club:"Relay eines Vereins",company:"Relay einer Firma",mine:"dein eigenes Relay",kept:"Liegt in deinem Relay",send:"Noch einmal losschicken",truth:["Beacon ist ein echtes Relay f\xFCr einen kleinen Rechner zu Hause. Das Telefon hat einen Beitrag gezeigt, wie ihn die echte App zeichnet, nur gr\xF6\xDFer, von einer erfundenen Person. Der Leuchtturm hat die Form ihres Zeichens.","So geht es: In einer App, die Nostr spricht, tr\xE4gst du die Adresse deines Relays einmal ein, und ab dann schickt die App deine neuen Beitr\xE4ge auch dorthin. Was du fr\xFCher anderswo gepostet hast, holt Beacon nicht von allein. Willst du etwas noch einmal losschicken, w\xE4hlst du es in Beacon aus und nimmst \u201ESend to\u201C. Die zwei kleinen Karten im Film sind nur gezeichnet.","Sand und Meer wurden gerechnet, w\xE4hrend du zugesehen hast: die Rillen, ihre R\xE4nder und das Wasser, das in sie hineinl\xE4uft. Auch die Gezeiten sind echt: Der Mond zieht, und an den meisten K\xFCsten kommt in gut einem Tag zweimal Hochwasser. Hier geht es nur viel schneller.","Und ehrlich: Ein Relay zu Hause ist zu Hause erreichbar, bis du es selbst f\xFCr andere \xF6ffnest. Und ein Rechner kann kaputtgehen. Wem seine Worte lieb sind, der bewahrt sie an mehr als einem Ort auf."]}};var i1=Ie.bed({frequency:420,loud:0,q:.3,breath:.17,wet:.2}),s1=Ie.bed({frequency:3200,loud:0,q:.4,type:"highpass",breath:.13,wet:.1}),r1=Ie.bed({frequency:2400,loud:0,q:.8,type:"bandpass",wet:.12}),o1=Ie.bed({frequency:300,loud:0,q:1.6,type:"bandpass",breath:.07,wet:.3});function lo(i,{loud:e=.1,type:t="sine",pan:n=0,shake:s=0,late:r=0,wet:o=.4}={}){let a=Ie.inside;if(!a||a.audio.state!=="running")return;let{audio:l,dry:c,hall:h,gain:d}=a,u=l.currentTime+r,f=i.at(-1)[0],p=new OscillatorNode(l,{type:t,frequency:i[0][1]}),v=d(0),m=new StereoPannerNode(l,{pan:et(n,-1,1)});p.connect(v).connect(m),m.connect(c),m.connect(d(o,h)),p.frequency.setValueAtTime(i[0][1],u);for(let[g,y]of i.slice(1))p.frequency.exponentialRampToValueAtTime(y,u+g);if(v.gain.setValueAtTime(1e-4,u),v.gain.exponentialRampToValueAtTime(e,u+Math.min(.05,f*.2)),v.gain.setValueAtTime(e,u+f*.6),v.gain.exponentialRampToValueAtTime(1e-4,u+f+.05),s){let g=new OscillatorNode(l,{frequency:6});g.connect(d(s,p.detune)),g.start(u),g.stop(u+f+.1)}p.start(u),p.stop(u+f+.1)}var fn={glide:lo,quiet:1,step(i,{speed:e,x:t,level:n,rush:s,night:r}){let o=fn.quiet,a=et(n*1.6,0,1);i1.set({loud:(.1+a*.13+Math.min(.25,s*.4))*o,frequency:380+a*500+s*900},.2),s1.set({loud:(.011+Math.min(.05,s*.09))*o*(1-r*.4),frequency:3e3},.25),r1.set({loud:Math.min(.17,e*.022),frequency:1700+Math.min(2600,e*330),pan:et(t*.14,-.8,.8)},.03),o1.set({loud:.02*o},.5)},dip:()=>Ie.air({from:1500,to:420,seconds:.11,loud:.14,q:.8}),wave:(i=.3,e=0)=>Ie.air({from:300,to:1300,seconds:1.6,attack:.6,loud:i,pan:e,q:.5}),crash(){Ie.air({from:1600,to:240,seconds:3.6,attack:.25,loud:bt?.3:.6,q:.3,type:"lowpass"}),Ie.air({from:5e3,to:1800,seconds:2.6,attack:.4,loud:.12,q:.4,type:"highpass"})},gull(i=0){for(let e=0;e<3;e++)lo([[0,1150],[.07,1750],[.26,1050]],{type:"triangle",loud:.03,pan:i,late:e*.29+Math.random()*.04,shake:30})},scuttle:(i=0)=>{for(let e=0;e<9;e++)Ie.note("wood",88+e%3*2,{loud:.045,late:e*.045,pan:i,wet:.15})},rise(i){Ie.air({from:160,to:620,seconds:i,attack:.5,loud:.34,q:.5,type:"lowpass"}),Ie.air({from:1500,to:2600,seconds:i*.9,attack:.3,loud:.07,q:.7})},oh:()=>lo([[0,300],[.12,520],[.4,330]],{loud:.09,type:"triangle"}),hm:()=>lo([[0,240],[.18,230],[.32,420]],{loud:.09,type:"triangle"}),yes:()=>{lo([[0,420],[.1,640]],{loud:.09,type:"triangle"}),lo([[0,640],[.14,960]],{loud:.09,type:"triangle",late:.14})},purr(i=.15,e=4){let t=Ie.inside;if(!t||t.audio.state!=="running")return;let{audio:n,dry:s,noise:r,gain:o}=t,a=n.currentTime,l=o(0,s);l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(i*3,a+.5),l.gain.setValueAtTime(i*3,a+e-.8),l.gain.linearRampToValueAtTime(1e-4,a+e);let c=o(.4,l),h=new AudioBufferSourceNode(n,{buffer:r,loop:!0});h.connect(new BiquadFilterNode(n,{type:"lowpass",frequency:210,Q:1.2})).connect(c);let d=new OscillatorNode(n,{type:"sawtooth",frequency:25});d.connect(o(.4,c.gain));let u=new OscillatorNode(n,{frequency:.42});u.connect(o(4,d.frequency));for(let f of[h,d,u])f.start(a),f.stop(a+e+.1)},slurp:(i=0)=>Ie.air({from:900,to:2600,seconds:.32,loud:.09,q:5,pan:i,attack:.1})};var da=new I;function li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;da.copy(e),da[n]=0,da.normalize();let c=.5*o/(o+a),h=1-da.angleTo(i)/l;return Math.sign(da[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Nn=class i extends ni{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,v=new I,m=.5/o;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),f[y+0]=li(v,c,"z","y",r,n),f[y+1]=1-li(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-li(v,c,"z","y",r,n),f[y+1]=1-li(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-li(v,c,"x","z",r,e),f[y+1]=li(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-li(v,c,"x","z",r,e),f[y+1]=1-li(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-li(v,c,"x","y",r,e),f[y+1]=1-li(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=li(v,c,"x","y",r,e),f[y+1]=1-li(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gt=-7,Zc=-66,a1=.95,Mr={on:{value:0},screen:{value:0},eyes:{value:0},look:{value:new ue(0,-.3)}},$c=`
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
float beside(vec3 p){ vec2 q = max(abs(p.xz - vec2(0., -1.)) - vec2(12.6, 8.6), 0.); return mix(.10, 1., smoothstep(0., 9., length(q))); }`,l1="attribute vec3 color; varying vec3 at, n, c, o; void main(){ vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; o = position; n = mat3(modelMatrix) * normal; c = color; gl_Position = projectionMatrix * viewMatrix * p; }",ds=(i,e={})=>new Ge({uniforms:{...Pe,...rn,...Mr},vertexShader:l1,fragmentShader:`varying vec3 at, n, c, o; ${Vt} ${$c} uniform float level; ${i}`,...e}),us=new gn,Cn=(i,e,t=0,n=0,s=0,r=[1,1,1])=>{let o=new ct(i.attributes.color?i:hn(i,r),e);return o.position.set(t,n,s),us.add(o),o},In=ds("void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l * (.92 + .12 * texture2D(noise, at.xy * .07 + at.z * .05).r) + l * e * .10, 1.); }",{side:Tt}),c1=ds(`
vec3 grain(vec2 p){ float w = texture2D(noise, p * vec2(.0035,.055)).r; float r = sin((p.y * 1.1 + w * 9. + texture2D(noise, p * vec2(.0011, .012)).a * 16.)); float f = texture2D(noise, p * vec2(.012, .5)).g; return mix(vec3(.150,.070,.028), vec3(.29,.155,.068), .5 + .38 * r) * (.80 + .3 * f) * (.8 + .4 * w); }
void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec2 p = abs(m.y) > .5 ? at.xz : at.xy; vec3 b = grain(p); vec3 l = roomLight(at, m) * (abs(m.y) > .5 ? beside(at) : .55);
  vec3 r = reflect(-to, m); float e = .04 + .5 * pow(max(1. - max(dot(m, to), 0.), 0.), 4.);
  // The small light lies in the varnish.
  vec3 v = normalize(lampAt - at), g = normalize(vec3(pool.x, 3.5, pool.y) - at);
  vec3 s = GOLD * pow(max(dot(r, v), 0.), 26.) * 1.4 + TEAL * pow(max(dot(r, g), 0.), 14.) * .55; gl_FragColor = vec4(b * l * 1.9 + s * e * on * step(.5, m.y) * 1.6, 1.); }`);Cn(new Nn(420,7,92,3,.8),c1,0,Gt-3.5,-20);var h1=ds(`void main(){ vec3 m = vec3(0.,0.,1.); vec3 l = roomLight(at, m); float w = texture2D(noise, at.xy * .012).r * .5 + texture2D(noise, at.xy * .05).a * .3; gl_FragColor = vec4(vec3(.30,.27,.25) * l * (.75 + .5 * w) * mix(.35, 1., smoothstep(${Gt.toFixed(1)}, 12., at.y)), 1.); }`);Cn(new cn(700,320),h1,0,70,Zc);Cn(new cn(74,84),ds(`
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
  gl_FragColor = vec4(c * on, 1.); }`),-48,42,Zc+.6);for(let[i,e,t,n]of[[82,4,0,44],[82,4,0,-44],[4,92,-39,0],[4,92,39,0],[2,84,0,0],[76,2,0,8]])Cn(new Nn(i,e,4,2,.5),In,-48+t,42+n,Zc+2,[.4,.37,.33]);Cn(new Nn(92,2.6,9,2,.5),In,-48,-4,Zc+4.5,[.4,.37,.33]);{let i=[[.3,.075,.045],[.07,.13,.17],[.4,.29,.14],[.1,.17,.1],[.36,.32,.26],[.22,.06,.09],[.06,.08,.15],[.42,.19,.06]],e=-84;for(let t=0;t<11;t++){let[n,s,r]=[4+t*7%5*.9,33+t*5%7*2.1,24+t*3%4],o=t===10?.22:0,a=i[t%i.length],l=Cn(hn(new Nn(n,s,r,2,.45),(c,h)=>Math.abs(Math.abs(h)-s*.36)<.5||Math.abs(h-s*.3)<.25?[.62,.42,.16]:a),In,e+n/2+(o?4.6:0),Gt+s/2-(o?.25:0),-34+t*11%5*.7);l.rotation.z=o,e+=n+.25}}{let i=new gn,e=hn(new Ss([[.001,0],[.052,0],[.058,.012],[.062,.115],[.0595,.1175],[.056,.115],[.053,.09],[.001,.09]].map(([n,s])=>new ue(n,s)),64),(n,s)=>s>.107?[.05,.16,.42]:Math.hypot(n)<.0535&&s>.085&&s<.095?[.2,.07,.02]:[.72,.71,.66]),t=ds("void main(){ vec3 m = normalize(n) * (gl_FrontFacing ? 1. : -1.), to = normalize(eye - at); vec3 l = roomLight(at, m); vec3 r = reflect(-to, m), v = normalize(lampAt - at); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 4.); gl_FragColor = vec4(c * l + (GOLD * pow(max(dot(r, v), 0.), 60.) * 1.6 + l * e * .3) * on, 1.); }",{side:Tt});i.add(new ct(e,t),new ct(hn(new bs(.036,.0075,14,40).translate(-.07,.06,0),[.72,.71,.66]),t)),i.scale.setScalar(118),i.position.set(-31,Gt,0),i.rotation.y=.35,us.add(i)}var Bs=new gn;{let i=new Uo().load("beacon.webp");i.anisotropy=8;let[e,t]=[9.6,20.8],n=new ct(new cn(e,t),new Ge({uniforms:{...Pe,...Mr,picture:{value:i}},vertexShader:"varying vec2 u; varying vec3 at, n; void main(){ u = uv; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 u; varying vec3 at, n; uniform sampler2D picture; uniform float screen; ${Vt} ${$c}
void main(){ vec2 q = abs(u - .5) * vec2(${e.toFixed(1)}, ${t.toFixed(1)}) - vec2(${(e/2-1).toFixed(2)}, ${(t/2-1).toFixed(2)}); if (length(max(q, 0.)) > 1.) discard;
  vec3 c = pow(texture2D(picture, u).rgb, vec3(2.0)) * 1.9 + vec3(.010,.009,.012); vec3 l = roomLight(at, normalize(n)); gl_FragColor = vec4(c * screen + l * .03, 1.); }`}));n.position.z=.56,Bs.add(new ct(hn(new Nn(e+.7,t+.7,1.05,4,.5),[.05,.055,.06]),In),n),Bs.position.set(33.5,Gt+10.5,-16.5),Bs.rotation.set(-.27,-.47,0,"YXZ"),us.add(Bs)}var om={at:Bs.position.clone(),turn:Bs.quaternion.clone()},u1=new zn().setFromEuler(new ei(-.05,-.12,Math.PI/2+.02,"YXZ")),am=new I,d1=new zn;Cn(new Nn(ot.x+1.1,5.4,ot.z+1.1,5,1),ds(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 3.); vec3 b = vec3(.030,.036,.042);
  float slot = smoothstep(.10, .05, abs(mod(o.x, .62) - .31)) * step(abs(o.y + .5), .85) * step(5.4, o.x) * step(o.x, 10.2) * step(.9, m.z); b *= 1. - .85 * slot;
  vec3 x = b * l * 1.6 + l * e * .14 + TEAL * .05 * smoothstep(1.4, 2.7, o.y) * on; vec2 q = o.xy - vec2(-9.6, -.5); x += step(.9, m.z) * TEAL * (smoothstep(.24, .15, length(q)) * 1.7 + exp(-length(q) * 2.6) * .22) * on; gl_FragColor = vec4(x, 1.); }`),0,Gt+2.7+.15,xt.z+ot.z/2);for(let[i,e]of[[-10,-7.4],[10,-7.4],[-10,5.4],[10,5.4]])Cn(new ii(.7,.7,.5,16),In,i,Gt+.2,e,[.02,.02,.02]);var cm=(i,e)=>ds(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); gl_FragColor = vec4(vec3(${i}) * ${e} * (.55 + .6 * max(dot(m, to), 0.)) * on, 1.); }`),id=[.045,.045,.05],hm=(i,e)=>new nr(new Yr(i.map(t=>new I(...t))),60,e,10),Jc={wide:[-20.5,13],tall:[-8.5,18]},f1=Object.entries(Jc).map(([i,[e,t]])=>{let n=us.children.length;return Cn(new Nn(11,2.6,5,4,.7),In,e,Gt+1.3,t,[.62,.6,.55]),Cn(new Nn(2.2,.7,3,3,.25),cm("1.,.22,.05","1.5"),e-3.6,Gt+2.7,t),Cn(new ii(1.75,1.9,.3,32),In,e+1.6,Gt+2.7,t,[.3,.29,.27]),Cn(new Nn(2.3,3,2.3,4,.6),In,e+1.6,Gt+4.1,t,id),Cn(hm([[e+1.6,Gt+5.4,t],[e+2.4,Gt+7.2,t-.6],[e+5.6,Gt+3.6,t-2.5],...i==="wide"?[[e+6.4,Gt+.5,t-5],[-13.8,Gt+.5,3.5],[-12.2,Gt+1.8,1]]:[[e+6,Gt+.5,t-5],[-1.5,Gt+.5,11],[-1.5,Gt+1.8,7.4]]],.42),In,0,0,0,id),{shape:i,parts:us.children.slice(n)}}),co=new gn;{let i=(e,t,n,s,r,o=[1,1,1])=>{let a=new ct(hn(e,o),t);a.position.set(n,s,r),co.add(a)};i(new Nn(8.4,2.4,12,4,.6),In,0,1.2,0,[.16,.2,.24]),i(new Nn(6.4,.2,9.6,2,.1),In,0,2.42,0,[.24,.29,.34]),i(new ii(.5,.5,.3,20).rotateX(Math.PI/2),cm("1.,.62,.2","(1.1 + 1.1 * sin(time * 11.))"),-2.4,1.2,6.05),i(hm([[-4.2,1.2,-2],[-6,.8,-2.2],[-7.6,1.3,-2.6],[-9.4,2.2,-3]],.36),In,0,0,0,id),co.visible=!1,us.add(co)}var sd=Gt+5.5,p1="float coastAt(float x){ return -4.6 + .35 * sin(x * .42 + .6); } float bedAt(vec2 p){ return max(-2.5, .052 * (p.y - coastAt(p.x))) + .028 * sin(p.x * .5 + 1.3 * sin(p.y * .35)) * sin(p.y * .62 + .4); }",m1=ds(`${p1}
void main(){ vec2 p = at.xz; float b = bedAt(p), w = level + .03 * sin(p.x * .9 + time * .9) * step(b, level); float top = max(b, w); if (at.y > top) discard;
  vec2 q = vec2(p.x + p.y * 1.3, at.y); vec3 c_; vec3 glow_ = TEAL * .55 / (1. + dot(p - pool.xy, p - pool.xy) * .03) + GOLD * lamp * .10;
  if (at.y < b) { float s = at.y + (texture2D(noise, q * vec2(.021, .05)).r - .5) * 1.6; float layer = smoothstep(.35, .65, texture2D(noise, vec2(.37, s * .16)).r); float g = texture2D(noise, q * .9).g, g2 = texture2D(noise, q * .33 + .2).g; c_ = mix(vec3(.20,.115,.052), vec3(.50,.34,.18), layer) * (.45 + .6 * g + .35 * g2); c_ *= mix(1., .55, smoothstep(-.9, -.1, at.y - b + .0) * 0. + smoothstep(level + .5, level - .3, at.y)); c_ *= (roomLight(at, normalize(n)) * 1.9 + glow_ * on * .5 * smoothstep(-1.5, .2, at.y)); }
  else { float d = w - at.y; c_ = (vec3(.01,.10,.10) * .6 + glow_ * .55 * exp(-d * .8)) * on; c_ += vec3(.5,.9,.85) * .28 * smoothstep(.05, .0, d) * on; }
  gl_FragColor = vec4(c_, 1.); }`);for(let[i,e,t,n]of[[ot.x,0,xt.z+ot.z,0],[ot.z,xt.x+ot.x,xt.z+ot.z/2,Math.PI/2],[ot.z,xt.x,xt.z+ot.z/2,-Math.PI/2],[ot.x,0,xt.z,Math.PI]])Cn(new cn(i,4.4),m1,e,sd+2.2,t).rotation.y=n;{let i=a1-sd,e=ds(`void main(){ vec3 m = normalize(n), to = normalize(eye - at); float f = pow(max(1. - abs(dot(m, to)), 0.), 4.); float rim = smoothstep(${(i/2-.12).toFixed(2)}, ${(i/2-.03).toFixed(2)}, o.y); vec3 l = roomLight(at, vec3(0.,1.,0.));
    float sheen = smoothstep(.45, .55, fract((o.x * .5 + o.y * 1.1) * .042 + .12)) * smoothstep(.75, .65, fract((o.x * .5 + o.y * 1.1) * .042 + .12)); vec3 c_ = l * (.012 + f * .5 + rim * .7 + sheen * .05) + TEAL * rim * .22 * on; gl_FragColor = vec4(c_, .03 + rim * .3 * on); }`,{side:Tt,transparent:!0,depthWrite:!1,blending:As,blendSrc:Li,blendDst:Rs});for(let[t,n,s,r]of[[ot.x+.3,0,xt.z+ot.z+.15,0],[ot.z+.3,xt.x+ot.x+.15,xt.z+ot.z/2,Math.PI/2],[ot.z+.3,xt.x-.15,xt.z+ot.z/2,Math.PI/2],[ot.x+.3,0,xt.z-.15,0]]){let o=Cn(new ni(t,i,.16),e,n,sd+i/2,s);o.rotation.y=r,o.renderOrder=12}}var[fa,Yc,yr,lm]=[[.62,.27,.085],[.34,.115,.03],[.8,.7,.58],[.62,.25,.2]],pa=(i,e,t)=>i.map((n,s)=>$e(n,e[s],et(t))),um=bt?18:22,g1=(i,e)=>new Ge({uniforms:{...Pe,...Mr,hair:{value:i},breath:{value:0}},vertexShader:`attribute vec3 color; varying vec3 at, n, c, o; varying float h; uniform float hair, breath;
void main(){ h = float(gl_InstanceID) / ${(um-1).toFixed(1)}; vec3 m = normal; vec3 p = position * (1. + vec3(.2, 1., .6) * breath); vec3 comb = normalize(vec3(p.x * .02, -.55, -.75)); comb -= m * dot(comb, m); vec3 q = p + (m + comb * h * .85) * hair * h;
  vec4 w = modelMatrix * vec4(q, 1.); at = w.xyz; o = position; n = mat3(modelMatrix) * normalize(m + comb * h * .35); c = color; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 at, n, c, o; varying float h; ${Vt} ${$c}
float r3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
void main(){ vec3 q = o * ${e.toFixed(2)}; vec3 i = floor(q); vec3 f = fract(q) - .5; float r = r3(i); float tall = .35 + .65 * r;
  if (h > .02 && (h > tall || length(f) > .72 * (1. - h / tall) + .14)) discard;
  vec3 m = normalize(n), to = normalize(eye - at); vec3 l = roomLight(at, m); float e = pow(max(1. - max(dot(m, to), 0.), 0.), 2.5);
  vec3 v = lampAt - at; float back = pow(max(1. - max(dot(m, to), 0.), 0.), 2.) * max(dot(normalize(v), -to) * .5 + .5, 0.);
  vec3 x = c * (.68 + .55 * r3(i + 5.)) * l * mix(.28, 1.25, h) * 1.35; x += c * (roomLight(at, normalize(v)) * back * .55 + l * e * .55) * h;
  gl_FragColor = vec4(x, 1.); }`}),ma=(i,e,t)=>{let n=g1(e,t),s=new Ro(i,n,um);return s.frustumCulled=!1,s.breath=n.uniforms.breath,s},x1=new I(10,9.4,-19),Qt;function v1(){if(Qt)return;let i=(m,g,y)=>tt((Math.sin(Math.abs(m)*1.55+Math.sin(g*.6)*.8)-.15)*1.6)*tt((g-1.5)/3)*tt((6.4-Math.abs(m))/2),e=(m,g,y)=>pa(pa(fa,Yc,i(m,g,y)*.85+tt((Math.sin(g*1.9+Math.abs(m)*.7)-.45)*2)*tt((Math.abs(m)-5.2)/1.5)*.7),yr,tt((-1-g+y*.12)/1.7)*.92),t=ma(Wt([[mt(0,0,0,8.3,7,7.2),e],[mt(-4.1,-2.7,3,4.5,3.7,3.8),e,2],[mt(4.1,-2.7,3,4.5,3.7,3.8),e,2],[mt(0,-1,5.4,2.5,2.6,3),e,2],[on(-1.6,-3.1,6.7,2.15),yr,.8],[on(1.6,-3.1,6.7,2.15),yr,.8],[mt(0,-5,5.2,2.6,1.7,2.2),yr,.8]],[-10.5,-9,-9.5],[10.5,9,11],.46),.85,8.5),n=Wt([[at([0,0,0],[.9,6.2,-.4],3.1,.45),(m,g,y)=>y>.7&&g>.4?lm:g>4.9?Yc:fa]],[-3.8,-3.6,-3.8],[4.4,7.4,3.8],.42);for(let m=0;m<n.attributes.position.count;m++)n.attributes.position.setZ(m,n.attributes.position.getZ(m)*.5-(n.attributes.position.getZ(m)>0?.75:0));let s=[-1,1].map(m=>{let g=ma(n,.4,9);return g.position.set(m*5,5,-.6),g.scale.x=m,g.rotation.set(-.1,m*.22,-m*.2),g.material.side=Tt,g}),r=(m,g,y)=>pa(pa(fa,Yc,tt((Math.sin(m*.52+Math.sin(g*.24+y*.1)*1.3)-.1)*1.6)*.8),yr,tt((-9-g)/4)*.7),o=ma(Wt([[at([3,-4,-11],[30,-1.5,-22],10.5,13.8),r],[mt(41,-4,-19,14,11.6,12.5),r,6],[at([-4,-7,-9],[-3,-7,-3],5.4,4.4),r,4]],[-15,-17.5,-38],[58,15,5],1.02),1.4,4.6),a=(m,g,y)=>pa(fa,yr,(y-3.4)/1.6),l=[-1,1].map(m=>{let g=ma(Wt([[at([0,0,-6],[0,0,6.6],2.9,2.5),a],...[-1.5,0,1.5].map(y=>[mt(y,-.35,8.3-Math.abs(y)*.35,1.05,1.35,1.5),yr,.5])],[-4,-3.8,-10],[4,3.8,11],.4),.42,9);return g.position.set(m*8.6,-6.2,0),g.rotation.y=-m*.1,g}),c=[-1,1].map(m=>{let g=new Ms(new I(-2.2,.5,-.5),new I(0,-1.9,.9),new I(2.2,.5,-.5)),y=new ct(hn(new nr(g,24,.2,6),[.09,.03,.012]),In);return y.position.set(m*3.75,.45,7.5),y.rotation.set(-.05,m*.42,m*.12),y}),h=ma(Wt([[at([0,0,0],[3,-1,12],2.9,2.8),r],[at([3,-1,12],[-4,-1.6,23],2.8,2.6),r,2],[at([-4,-1.6,23],[-17,-1.8,26],2.6,1.7),m=>m<-11?Yc:fa,2]],[-22,-6,-5],[8,5,31],.75),1.5,3.6);h.position.set(50,-11.3,-20);let d=new ct(Wt([[mt(0,0,0,.92,.62,.5),lm],[at([0,-.3,.1],[0,-1.3,.1],.13),[.2,.07,.05]]],[-1.2,-1.7,-.8],[1.2,.9,.8],.13),In);d.position.set(0,-1.35,9.15);let u=[];for(let m of[-1,1])for(let g=0;g<5;g++){let y=new Ms(new I(m*2.4,-2.7-g*.28,7.8),new I(m*8,-1.2-g*.9,8.4),new I(m*(13-g*.4),-2.6-g*1.5,6.4));u.push(new ct(hn(new nr(y,14,.045,4),[1.6,1.5,1.4]),In))}let f=[-1,1].map(m=>{let g=new ct(hn(new Ki(2.45,48,32),[1,1,1]),new Ge({uniforms:{...Pe,...Mr,side:{value:m}},vertexShader:"varying vec3 o, at, n; void main(){ o = position; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 o, at, n; uniform float eyes, side; uniform vec2 look; ${Vt} ${$c}
void main(){ if (o.z < 0.) discard; vec2 p = vec2(o.x * side, o.y) / 2.45; p.y -= p.x * .22; float up = .90 * (1. - p.x * p.x * 1.08) * eyes, low = -.78 * (1. - p.x * p.x * 1.08) * mix(1., .9, eyes);
  float cutUp = mix(low + .02, up, eyes); float in_ = smoothstep(-.015, .03, cutUp - p.y) * smoothstep(-.015, .03, p.y - low);
  vec2 q = (vec2(o.x, o.y) / 2.45 - look * vec2(.34, .30)); float r = length(q);
  vec3 iris = mix(vec3(.62,.80,.10), vec3(.05,.42,.20), smoothstep(.15, .85, r)); float ray = texture2D(noise, vec2(atan(q.y, q.x) * .64, r * .10)).r; iris *= .5 + .95 * ray; iris *= smoothstep(.98, .72, r);
  float slit = smoothstep(.05, .0, abs(q.x) - .23 * sqrt(max(0., 1. - q.y * q.y * 1.55))) * step(abs(q.y), .81); vec3 e = mix(iris * 1.05, vec3(.002), slit);
  e += TEAL * pow(max(1. - r, 0.), 2.) * .10; 
  // In each eye stands the small tower.
  vec2 g = q - vec2(-.24, .16); e += GOLD * exp(-length(g * vec2(1., 1.)) * 17.) * 3.2 + vec3(1.,.95,.8) * smoothstep(.06, .03, length(g)) * 2.4; vec2 t = g + vec2(0., .20); e += TEAL * smoothstep(.02, .0, abs(t.x) - .035 - max(-t.y, 0.) * .3) * smoothstep(.17, .13, abs(t.y)) * .9;
  vec3 lid = vec3(.42,.17,.055) * roomLight(at, normalize(n)) * .9; float line_ = smoothstep(.12, .0, abs(p.y - cutUp)); lid *= 1. - .8 * line_ ; vec3 x = mix(lid, e * on, in_); x *= mix(1., smoothstep(-.02, .22, cutUp - p.y), in_ * .75);
  gl_FragColor = vec4(x, 1.); }`}));return g.position.set(m*3.75,.75,4.95),g.rotation.set(-.12,m*.3,0),g}),p=new gn().add(t,...s,d,...u,...f,...c),v=new gn().add(p,o,h,...l);v.position.copy(x1),At.add(v),Qt={whole:v,skull:p,head:t,ears:s,body:o,tail:h,eyes:f,shut:c,twitch:0,next:3},v.visible=!1}us.visible=!1;At.add(us);var En={own:Mr,show(i,e){v1(),us.visible=Qt.whole.visible=i;for(let t of f1)for(let n of t.parts)n.visible=t.shape===e},backup(i,e){let[t,n,s]=e?[9.5,15.5,-.9]:[21.5,1.5,-.16];co.visible=i>0,co.position.set($e(60,t,i),Gt,$e(22,n,i)),co.rotation.y=s-(1-i)*.7},hold(i,e,{u:t,v:n,part:s}){let r=2*Math.tan(e.fov*Math.PI/360),o=20.8/(s*r*e.aspect);am.set((t-.5)*r*e.aspect*o,(.5-n)*r*o,-o).applyQuaternion(e.quaternion).add(e.position),Bs.position.lerpVectors(om.at,am,i),Bs.quaternion.slerpQuaternions(om.turn,d1.copy(e.quaternion).multiply(u1),i)},step(i,e){if(!Qt?.whole.visible)return;let t=Math.sin(e*1.15);Qt.body.breath.value=t*.011,Qt.skull.position.y=t*.09,Qt.skull.rotation.set(.1+(1-Mr.eyes.value)*.05,-.12,.05),(Qt.next-=i)<0&&(Qt.twitch=1,Qt.next=3+Math.random()*4,Qt.which=Math.random()<.5?0:1),Qt.twitch=Math.max(0,Qt.twitch-i*2.4),Qt.ears.forEach((s,r)=>s.rotation.z=-(r?1:-1)*.2+(r===Qt.which?Math.sin(Qt.twitch*16)*.2*Qt.twitch:0));let n=Mr.eyes.value;Qt.eyes.forEach(s=>s.position.z=4.95-2.6*(1-tt(n*3))),Qt.shut.forEach(s=>s.visible=n<.2),Qt.tail.rotation.y=Math.sin(e*.8)*.05+Math.max(0,Math.sin(e*.37))**6*.28}};var rd={en:{photos:5.59,tide:7.69,yours:3.13,idea:3.24,stepOne:9.11,stepTwo:6.19,stepThree:4.67,honest:5.06,take:3.32,next:7.48},de:{photos:5.13,tide:6.94,yours:2.94,idea:2.66,stepOne:7.91,stepTwo:4.39,stepThree:4.17,honest:4.85,take:1.95,next:6.22}};var y1={low:{wide:{eye:[1.2,1.5,3.4],at:[-1.2,.75,-6],fov:44},tall:{eye:[.4,1.7,4.6],at:[-.7,1,-6],fov:60}},play:{wide:{eye:[0,6.3,7.3],at:[0,0,-1.5],fov:46},tall:{eye:[0,7.6,7.2],at:[0,0,-.9],fov:62}},tower:{wide:{eye:[-.2,2.6,14.4],at:[.1,3.5,-2],fov:44},tall:{eye:[0,3.2,18],at:[0,2.2,-2],fov:58}},post:{wide:{eye:[.5,8,17],at:[.5,2.5,-.5],fov:40},tall:{eye:[0,9.4,20.5],at:[0,.2,-.5],fov:54}},flood:{wide:{eye:[.4,5.6,15.4],at:[.6,2.6,-2],fov:44},tall:{eye:[0,7.6,18.5],at:[0,1.2,-2],fov:56}},coast:{wide:{eye:[0,11.5,27],at:[0,5.6,-30],fov:48},tall:{eye:[0,11,27],at:[0,2.2,-30],fov:64}},room:{wide:{eye:[-7,18,63],at:[6,1.6,-8],fov:40},tall:{eye:[-3,24,84],at:[3.5,-4,-8],fov:50}},care:{wide:{eye:[1,19,56],at:[.5,-2.5,0],fov:40},tall:{eye:[1,28,92],at:[.5,-10,0],fov:44}},calm:{wide:{eye:[-4,12,50],at:[4,.6,-8],fov:38},tall:{eye:[-3,18,68],at:[2.5,-5,-8],fov:48}}},Ft={eye:new I,at:new I,fov:46,name:"low"},Xn=()=>ne.H<500&&!ne.isTall,eh=i=>{let e=y1[i][ne.isTall?"tall":"wide"];return{eye:new I(...e.eye),at:new I(...e.at).setY(e.at[1]+(Xn()&&["flood","post"].includes(i)?1.1:0)),fov:ne.W/ne.H>1.9&&!["tower","flood","post"].includes(i)?e.fov*.86:e.fov*(Xn()?1.18:ne.W/ne.H>1.9?1.06:1)}},Pn;function ld(i){Object.assign(Ft,eh(i),{name:i}),Pn=void 0}function ks(i,e,t=ns){Pn={from:{eye:Ft.eye.clone(),at:Ft.at.clone(),fov:Ft.fov},name:i,seconds:bt?.01:e,t:0,ease:t},Ft.name=i,bt&&ne.during(.8,n=>sa.dark.value=Math.max(0,1-n))}var qt={isDown:!1,x:0,z:0,speed:0},rt={lines:[],long:0,idle:0,isGone:!1,under:0,byHand:!1},ho={canWrite:!1},Je={wish:0,now:0,front:0},dm=new Fo;function th(i,e){je.updateProjectionMatrix(),je.updateMatrixWorld(),dm.setFromCamera(new ue(i/ne.W*2-1,1-e/ne.H*2),je);let{origin:t,direction:n}=dm.ray,[s,r]=[t.x,-30],o=.2;if(n.y<-.01)for(let a=0;a<4;a++){let l=(o-t.y)/n.y;[s,r]=[t.x+n.x*l,t.z+n.z*l],o=Math.max(Rn(s,r),Je.front)}return{x:s,z:r}}function vn(i,e,t){let n=new I(i,e,t).project(je);return{x:(n.x*.5+.5)*ne.W,y:(.5-n.y*.5)*ne.H}}var M1=.052,ad=i=>Hu(0)+i/M1,zs=!0,od=0,Kc=9;function cd(i,e){let t=i-Rt.x,n=e-Rt.z,s=Math.hypot(t,n);if(zs){[Rt.x,Rt.z]=[i,e],rt.lines.push([[i,e]]),oi(i,e,i+.001,e,{radius:.075,depth:.055,rim:.03}),fn.dip(),zs=!1;return}s<.012||(oi(Rt.x,Rt.z,i,e,{radius:.07+Math.min(.012,s*.03),depth:.058,rim:.062}),Rt.vx+=t*6,Rt.vz+=n*6,[Rt.x,Rt.z]=[i,e],rt.lines.at(-1).push([i,e]),rt.long+=s,rt.idle=0,qt.speed=Math.max(qt.speed,s*28),od+=s,od>.46&&(od=0,Kc=et(Kc+(Math.abs(n)>Math.abs(t)*.6?n<0?1:-1:t>0&&Math.random()<.6?1:-1),6,17),Ie.note("grain",Pu[Kc],{loud:.17,pan:i*.14,wet:.7}),Math.random()<.35&&Ie.note("glass",Pu[Kc]+12,{loud:.035,pan:i*.14,late:.07,wet:.9})))}var an={lines:[],wait:0,isOn:!1};function uo(i,e){let t=i.reduce((n,s)=>n+s.reduce((r,[o,a],l)=>r+(l?Math.hypot(o-s[l-1][0],a-s[l-1][1]):0),0),0);Object.assign(an,{lines:i.map(n=>[...n]),wait:.25,isOn:!0,pen:Math.min(.2,e*.3/i.length),speed:t/(e*.7)}),zs=!0}function S1(i){if(!an.isOn)return;if((an.wait-=i)>0){let t=an.lines[0]?.[0];t&&zs&&(Rt.down=-.16,Rt.x=jt(Rt.x,t[0],i,16),Rt.z=jt(Rt.z,t[1],i,16));return}Rt.down=.05;let e=i*an.speed;for(;e>0&&an.lines.length;){let[t]=an.lines,n=t.shift();if(!n){an.lines.shift(),zs=!0,an.wait=an.pen;break}e-=zs?0:Math.hypot(n[0]-Rt.x,n[1]-Rt.z),cd(n[0],n[1])}an.lines.length||(an.isOn=!1)}zi.addEventListener("pointerdown",i=>{if(qt.isDown||!ho.canWrite)return;zi.setPointerCapture(i.pointerId);let e=th(i.clientX,i.clientY);Object.assign(qt,{isDown:!0,id:i.pointerId,x:e.x,z:e.z}),rt.byHand||(rt.lines=[],rt.long=0),an.isOn=!1,rt.byHand=!0,Rt.down=.05,zs=!0,cd(e.x,e.z)});zi.addEventListener("pointermove",i=>{if(!qt.isDown||i.pointerId!==qt.id)return;let e=i.getCoalescedEvents?.()??[];for(let t of e.length?e:[i]){let n=th(t.clientX,t.clientY);[qt.x,qt.z]=[n.x,n.z],ho.canWrite&&cd(n.x,n.z)}});for(let i of["pointerup","pointercancel"])zi.addEventListener(i,e=>{e.pointerId===qt.id&&(qt.isDown=!1,zs=!0)});var Me={name:"open",hour:0,beat:0},ne=_p({step(i,e){Pe.time.value=e,qt.speed=jt(qt.speed,0,i,9),rt.idle+=i,S1(i),b1(i),(Pe.boxed.value<1||++Me.beat%4===0)&&Vp(i,fm());let t=Je.front+.02;ls.step(i,e,t);let n=0;for(let s of cs){let[r,o]=s.home;!s.isAway&&(t>Rn(r,o)+.16||qt.isDown&&Math.hypot(qt.x-r,qt.z-o)<.8)&&s.scare()&&fn.gull(r*.12),s.isAway&&s.t>7&&t<Rn(r,o)+.02&&!Me.keepsGulls&&(s.isAway=!1),s.step(i,e,t),n+=s.flight}if(w1(i,e),Rt.step(i,e),un.step(i,e),fn.step(i,{speed:qt.speed,x:Rt.x,level:Je.front,rush:Je.rush,night:Pe.night.value,flying:n}),Me.step?.(i,e),En.step(i,e),Pn){Pn.t+=i;let s=Pn.ease(et(Pn.t/Pn.seconds)),r=eh(Pn.name);Ft.eye.lerpVectors(Pn.from.eye,r.eye,s),Ft.at.lerpVectors(Pn.from.at,r.at,s),Ft.fov=$e(Pn.from.fov,r.fov,s),Pn.t>=Pn.seconds&&(Pn=void 0)}},draw(i){if(ne.isBlind)return;let e=bt?0:ne.time;je.position.copy(Ft.eye).add({x:Math.sin(e*.21)*.05,y:Math.sin(e*.27)*.035,z:0}),je.fov=Ft.fov,je.up.set(0,1,0),je.lookAt(Ft.at),Ip(Me.hour),Xp(Ft.eye.z>40?4:rn.tower.value.w>0?2:Ft.eye.z>7||fm()?4:2),ia.y=Math.max(Je.front,0)+.02,sa.warm.value=0;let[t,,n]=ls.all.position.toArray();gr.under.value[0].set(t,n+.05,.85,.55*(1-ls.float)),gr.under.value[1].set(oe.x,oe.z,.24,oe.isHeld?0:.65),cs.forEach((s,r)=>gr.under.value[2+r].set(s.home[0],s.home[1],.22,.6*(1-Math.min(1,s.flight*3)))),gr.under.value[6].set(Rt.x,Rt.z,.1,.4),hs.own.px.value=ne.H*ne.ratio/Math.tan(Ft.fov*Math.PI/360)/2,Wn.strip.follow&&Wn.strip.follow(),Me.draw?.(i),Me.shake&&!bt&&je.position.add({x:(Math.random()-.5)*Me.shake,y:(Math.random()-.5)*Me.shake,z:0}),Dp(i,Me.atScene),tm(ne)},resize(i){Lp(i),Xn()?je.setViewOffset(i.W,i.H,0,i.H*.1,i.W,i.H):je.clearViewOffset(),gr.screen.value.set(1/(i.W*i.ratio),1/(i.H*i.ratio)),Pn||ld(Ft.name),(!Qc||Qc!==(ne.isTall?"tall":"wide"))&&T1()}});function b1(i){let e=Je.now;Je.now=jt(Je.now,Je.wish,i,Je.pace??1.5);let t=Je.front;if(Je.front=jt(Je.front,Je.now,i,Je.now>Je.front?1.7:1.5),Je.rush=jt(Je.rush??0,(Math.abs(Je.front-t)+Math.abs(Je.now-e)*.3)/Math.max(i,.001),i,5),rn.level.value=Je.now,rn.soaked.value=Math.max(Je.front-.02,rn.soaked.value-i*.004,0),rn.front.value=Je.now>.04?ad(Je.now)-.5:-20,rt.lines.length){let n=Math.max(...rt.lines.flat().map(([,s])=>s));rt.under=ad(Je.front)>n-.1?rt.under+i:0,rt.under>1.1&&(rt.isGone=!0,rt.lines=[],rt.long=0,rt.under=0)}}var fm=()=>ne.ratio<Math.min(devicePixelRatio||1,2)*.8,pm=0;function ga(i,e){let{x:t,z:n}=Me.line,s=Math.sign(oe.x)||1;return e<=n&&oe.z<=n?[i,e]:Math.abs(oe.x)>=t?Math.abs(i)>=t&&i*s>0?[i,e]:oe.z>n?[oe.x,n-.2]:[s*(t+.4),e]:[s*(t+.4),Math.min(oe.z,n)]}function gm(){let[i,e,t,n]=[1/0,-1/0,1/0,-1/0];for(let s of[rt.lines,an.lines])for(let r of s)for(let[o,a]of r)i=Math.min(i,o-.5),e=Math.max(e,o+.5),t=Math.min(t,a-.35),n=Math.max(n,a+.4);return n>t?{left:i,right:e,top:t,low:n}:void 0}function jc(i,e){let t=gm();if(!t)return ga(i,e);if(xm(t)){let n=[[oe.x,t.low+.05],[t.right+.05,oe.z],[t.left-.05,oe.z],[oe.x,t.top-.05]],s=([r,o])=>Math.hypot(r-oe.x,o-oe.z)+(Math.abs(r)>Me.wide+.6||o>Me.line.z?9:0);return n.sort((r,o)=>s(r)-s(o))[0]}return oe.z>=t.low?ga(i,Math.max(e,t.low)):oe.x>=t.right?ga(Math.max(i,t.right),e):oe.x<=t.left?ga(Math.min(i,t.left),e):e<=t.top?ga(i,e):[oe.x>(t.left+t.right)/2?t.right+.05:t.left-.05,Math.min(oe.z,t.top)]}var xm=i=>oe.x>i.left&&oe.x<i.right&&oe.z>i.top&&oe.z<i.low;function w1(i,e){if(!oe.isHeld){let t=qt.isDown?qt:an.isOn?Rt:void 0,n=ad(Je.front)+.5;Me.wide??=3;let s=gm();if(s&&xm(s))oe.go=jc(),oe.haste=3;else if(t&&Math.hypot(t.x-oe.x,t.z-oe.z)<1&&!oe.isBusy){let r=Math.sign(oe.x-t.x)||1,o=oe.x+r*2.1;Math.abs(o)>Me.wide&&(o=oe.x-r*3),oe.go=jc(et(o,-Me.wide,Me.wide),et(oe.z+(Math.random()-.5)*1.6,-1.5,Me.line.z)),oe.haste=3,oe.isBusy=1,fn.scuttle(oe.x*.14)}else n>oe.z&&oe.z<5?(oe.go=jc(oe.x+.4*Math.sign(oe.x),Math.min(5.6,n+1)),oe.haste=2.6):!oe.go&&(oe.rest-=i)<0&&(oe.rest=3+Math.random()*4,oe.haste=.55,oe.go=jc(et(oe.x+(Math.random()-.5)*3,-Me.wide,Me.wide),et(oe.z+(Math.random()-.5)*.9,-1.6,Me.line.z)));if(oe.isBusy=Math.max(0,(oe.isBusy??0)-i*1.6),oe.walked-pm>.13){pm=oe.walked;for(let r of[-.17,.17])oi(oe.x+r,oe.z-.05,oe.x+r+.02,oe.z+.05,{radius:.022,depth:.014,rim:.002})}}oe.wave=jt(oe.wave,oe.waves?1:0,i,6),oe.step(i,e)}var Qc;function T1(){let i=!Qc;Qc=ne.isTall?"tall":"wide";let e={eye:Ft.eye.clone(),at:Ft.at.clone(),fov:Ft.fov};Object.assign(Ft,eh("play")),je.position.copy(Ft.eye),je.fov=Ft.fov,je.aspect=ne.W/ne.H,je.lookAt(Ft.at);let t=(d,u)=>th(ne.W*d,ne.H*u),n=ne.isTall;Me.wide=Math.abs(t(n?.88:.8,.6).x),Me.line={x:Math.abs(t(n?.97:.71,.86).x),z:t(.5,.79).z};let s=n?t(.8,.4):t(.845,.435);if(ls.at=[s.x,s.z],ls.turn=n?-.55:-.7,(n?[[.16,.335],[.3,.325],[.43,.345],[.56,.33]]:[[.24,.33],[.33,.315],[.375,.345],[.62,.32]]).forEach(([d,u],f)=>{let{x:p,z:v}=t(d,u);cs[f].home=[p,v],cs[f].turn=[.6,-.4,2.2,-1.1][f]}),!i){Object.assign(Ft,e);return}let r=t(n?.5:.7,n?.74:.66);Object.assign(oe,{x:r.x,z:r.z});let o=t(n?.3:.4,.55);Object.assign(Rt,{x:o.x,z:o.z});let a={radius:.05,depth:.036,rim:.034},l=(d,u)=>{for(let f of d)for(let p=1;p<f.length;p++)oi(...f[p-1],...f[p],u)};{let d=n?t(.27,.455):t(.165,.5),u=n?.19:.25;Me.other={x:d.x,z:d.z,size:u,how:a};let f=n?t(.13,.415):t(.12,.425);l(ao.heart(f.x,f.z,n?.26:.34),a);let p=n?t(.27,.79):t(.16,.85);l(ao.dino(p.x,p.z,n?.34:.52),{...a,radius:.045});let v=n?t(.8,.775):t(.86,.81);l(ao.game(v.x,v.z,n?.34:.52),{...a,radius:.04})}let c=(d,u,f,p,v)=>{let[m,g]=[u.x-d.x,u.z-d.z],y=Math.hypot(m,g),[M,_]=[m/y,g/y];for(let T=0,S=0;T<y;T+=f,S++){let x=S%2?1:-1,E=Math.sin(T*.7+p)*.25,[P,R]=[d.x+M*T-_*(x*.12+E),d.z+_*T+M*(x*.12+E)];oi(P-M*.075,R-_*.075,P-M*.06,R-_*.06,{radius:.043,depth:.028,rim:.008,rough:.4}),oi(P+M*.03,R+_*.03,P+M*.055+_*x*.012,R+_*.055-M*x*.012,{radius:.05,depth:v?.036:.026,rim:.01,rough:.4});for(let N=0;N<5;N++){let F=(N-1.6)*.021*x,D=.128-Math.abs(N-1)*.008;oi(P+M*D-_*F,R+_*D+M*F,P+M*(D+.004)-_*F,R+_*(D+.004)+M*F,{radius:N===0?.016:.0115,depth:.02,rim:0,rough:0})}}};c(t(n?.62:.3,1.02),t(n?.72:.44,.24),.46,1,!1),c(t(n?.66:.52,.25),t(n?.95:.7,1.04),.68,2.4,!0);for(let d=0;d<26;d++){let{x:u,z:f}=t(.12+d*.022+Math.sin(d)*.012,.36+Math.sin(d*.9)*.018);for(let p of[-.55,0,.55])oi(u,f,u+Math.sin(p+1.2)*.075,f-Math.cos(p+1.2)*.075,{radius:.012,depth:.012,rim:.002,rough:0})}let h=t(.5,.62);em((d,u)=>Math.hypot((d-h.x)/(n?1.8:3.4),(u-h.z)/1.7)>1&&Math.hypot(d-s.x,u-s.z)>.9),Me.middle=h,Object.assign(Ft,e)}var Ot=$p(ne,Ie,rm),Gi=Yp(ne,Ie,Ot,rd),Hs=i=>rd[Ot.language][i];function fo(i){let{x:e,z:t}=Me.middle,n=Math.abs(mm(.5,.62).x-mm(ne.isTall?.95:.8,.62).x)*2;return Xc(i,e,t,Math.min(.62,n/(ua(i)+.6)),{deep:ne.isTall?1.3:1.45})}var vm=()=>ne.isTall?[0,-1.4]:[-2.6,-.5],xa=()=>ne.isTall?{x:0,z:3.2,wide:6,high:2.6,deep:2.1}:{x:2.9,z:Xn()?.5:.9,wide:5,high:2.4,deep:2.2};function _m(i){let e=xa(),t=i.flat(),[n,s,r,o]=[Math.min(...t.map(([c])=>c)),Math.max(...t.map(([c])=>c)),Math.min(...t.map(([,c])=>c)),Math.max(...t.map(([,c])=>c))],a=e.deep/1.45,l=Math.min(e.wide/Math.max(.5,s-n),e.high/Math.max(.5,(o-r)*a),1.6);return i.map(c=>c.map(([h,d])=>[e.x+(h-(n+s)/2)*l,e.z+(d-(r+o)/2)*l*a]))}function mm(i,e){let t=[je.position.clone(),je.quaternion.clone(),je.fov],n=eh("play");je.position.copy(n.eye),je.fov=n.fov,je.lookAt(n.at);let s=th(ne.W*i,ne.H*e);return je.position.copy(t[0]),je.quaternion.copy(t[1]),je.fov=t[2],s}var{wait:lt}=ne,{tell:Vi}=Gi,hd=["s1","s2","s3"],Yn=i=>()=>Ot.of(i);function Sm(i,e){lt(i).then(e)}function E1(){let{x:i,z:e,size:t,how:n}=Me.other,s=Ot.of("bread_");for(let r of Xc(s,i,e+t*.4,Math.min(t,2.6/ua(s)),{deep:1.35,tilt:-.05}))for(let o=1;o<r.length;o++)oi(...r[o-1],...r[o],n)}var Xt=new I,Si;function A1(i){Si!==void 0&&(un.size=Math.max(.001,Si),un.at.set(Xt.x,Xt.y+Vc*Si,Xt.z),dn.head.value.copy(un.at),dn.foot.value.copy(Xt),dn.wide.value.set(Os[0]*Si,Os[1]*Si),rn.tower.value.set(Xt.x,Xt.z,Os[0]*Si,Si),Pe.pool.value.set(Xt.x,Xt.z,dn.wide.value.x,Si*.55)),Pe.lampAt.value.copy(un.lampAt),oe.isUp&&Object.assign(oe,C1()),Mi.all.visible&&(Mi.all.position.copy(un.lampAt),Mi.all.rotation.y=Mi.turn.value,Pe.beams.value.set(Mi.turn.value+Math.PI/2,Mi.power.value)),dn.scroll.value-=i*(Me.climb??0)}var R1=new I;function C1(){let{x:i,y:e,z:t}=R1.set(Math.sin(.62)*1.42,.66,Math.cos(.62)*1.42).applyEuler(new ei(un.all.rotation.x,0,un.all.rotation.z)).multiplyScalar(un.size).add(un.at);return{x:i,y:e,z:t}}async function I1(i){let{x:e,z:t}=oe;oe.isHeld=!0,oe.go=void 0,fn.scuttle(0),await ne.during(i,n=>{let s=tt(n);oe.x=$e(e,Xt.x,s),oe.z=$e(t,Xt.z+.25,s),oe.y=Rn(oe.x,oe.z),oe.speed=1,oe.walked+=.03}),oe.speed=0,oe.isUp=oe.waves=!0,Sm(4.4,()=>oe.waves=!1)}var bm=(i=3.4)=>()=>{let e=vn(Xt.x+2.1,Xt.y+i,Xt.z);return{x:e.x+Math.min(Xn()?90:130,ne.W*.2),y:e.y}};async function wm(i,e){Je.wish=.02,fn.quiet=.12,ks(i,e);let t=Me.hour;await ne.during(1.3,n=>{Pe.boxed.value=tt(n),Me.hour=$e(t,1,tt(n))}),Wn.show(!1);for(let n of cs)n.all.visible=!1;Yu.visible=so.visible=!1,En.show(!0,ne.isTall?"tall":"wide"),ne.during(2,n=>En.own.on.value=tt(n))}async function Tm(i,e,t){ks(i,e),await ne.during(e*.5,n=>En.own.on.value=1-tt(n)),En.show(!1),Yu.visible=so.visible=!0;for(let n of cs)n.all.visible=!0;fn.quiet=.8,await ne.during(e*.5,n=>{Pe.boxed.value=1-tt(n),Me.hour=$e(1,t,tt(n))})}var Gs=document.querySelector("#write");Gs.onclick=()=>{!ho.canWrite||rt.byHand||(rt.byHand=!0,uo(fo(Ot.of("first_")),3.2))};function P1(){if(Gs.hidden)return;let{x:i,y:e}=vn(Me.middle.x,0,Me.middle.z-(Xn()?.8:0));Gs.style.transform=`translate(${i}px, ${e}px) translate(-50%, -100%) translateY(-14px)`}async function L1(){Me.name="open",ld("low"),Me.hour=.12,Gi.ready("photos","tide","yours"),await Tp(ne,{to:()=>{let e=vn(-3.6,0,-5.4);return{x:et(e.x,30,ne.W-30),y:e.y,size:60}},bend:.3,hold:.8,seconds:1.4}),Ie.mood("open",{loud:.28,open:620}),ne.during(6,e=>Me.hour=$e(.12,0,tt(e))),ks("play",3.4);let i=Vi("photos",{rest:.3});await lt(2),Me.name="write",ho.canWrite=!0,zi.classList.add("writes"),Gs.hidden=!1,requestAnimationFrame(()=>Gs.classList.add("shown")),await ne.until(()=>rt.byHand,5),rt.byHand||uo(fo(Ot.of("first_")),3.2),Gs.classList.remove("shown"),Sm(.6,()=>Gs.hidden=!0),await ne.until(()=>!an.isOn&&!qt.isDown&&rt.idle>(rt.byHand?2:.3),rt.byHand?16:8),rt.long<.6&&(uo(fo(Ot.of("first_")),3.2),await ne.until(()=>!an.isOn,6)),ho.canWrite=qt.isDown=!1,zi.classList.remove("writes"),await i}var va;async function D1(){Me.name="tide",va=_m(rt.byHand?rt.lines.filter(n=>n.length>0):fo(Ot.of("again_")));let i=Math.min(Me.middle.z-(ne.isTall?1.5:1.9),Math.min(...rt.lines.flat().map(([,n])=>n))-(ne.isTall?.9:Xn()?1.15:.75)),e=qn(()=>vn(Me.middle.x,0,i),Yn("old"));Ie.mood("warm",{loud:.3,open:700});let t=Vi("tide",{rest:.2});await lt(Hs("tide")*.36),Je.pace=.95,Je.wish=.54,fn.wave(.4),await ne.until(()=>rt.isGone,6),qc(e,Yn("gone"),"gone"),await lt(.9),Je.pace=1.6,Je.wish=0,fn.wave(.25),await t,Hi(e)}async function N1(){Me.name="yours",Ie.mood("alone",{loud:.2,open:420,seconds:.8}),await lt(.4);let i=qn(()=>vn(Me.middle.x,0,Me.middle.z-.2),Yn("somebody"));await Vi("yours",{rest:1.6}),Hi(i)}function U1(i){let e=t=>[Xt.x+Math.sin(t/36*Math.PI*2)*i,Xt.z+Math.cos(t/36*Math.PI*2)*i];for(let t=0;t<36;t++)oi(...e(t),...e(t+1),{radius:.13,depth:.05,rim:.05})}async function F1(){Me.name="tower",Gi.ready("idea","stepOne","stepTwo");let[i,e]=vm();Xt.set(i,Rn(i,e)-.02,e),fn.quiet=.5,ks("tower",3.2),ne.during(7.4,r=>Me.hour=$e(0,.62,tt(r))),cs.forEach(r=>r.scare()),Me.keepsGulls=!0,I1(1),await lt(.6);let t=Vi("idea",{rest:.2});ne.during(.8,r=>ls.up=tt(r)),await lt(.4),Si=0,un.own.warm.value=0,un.own.belly.value=1,dn.solid.value=dn.light.value=1,un.all.visible=!0,dn.show(!0),fn.rise(2.4),Ie.thump({note:33,loud:.5,seconds:1.6}),Ie.mood("hope",{loud:.35,open:900});let n=0;await ne.during(2.5,r=>{Si=tt(r),Me.shake=Math.sin(r*Math.PI)*.014,Si*5>n+1&&U1(Os[0]*++n/5+.16)}),Me.shake=0,await lt(.3),Ie.thump({note:38,loud:.8,seconds:2.4}),Ie.mood("home",{loud:.6,open:1500,seconds:.25}),[62,69,74,78,81,86].forEach((r,o)=>Ie.note("bell",r,{loud:.15,late:o*.045,pan:(o%2?1:-1)*.3})),Mi.all.visible=!0,ne.during(bt?1.6:.6,r=>{un.own.warm.value=Ac(r),Pe.lamp.value=Ac(r),Mi.power.value=vp(r,1.2),dn.flare.value=Math.sin(r*Math.PI)}),ne.during(1/0,(r,o)=>Mi.turn.value=bt?0:Math.sin(o*.32)*.3),ne.during(1,r=>ls.up=1-tt(r));let s=qn(bm(),Yn("own"),"own");await t,await lt(2.4),Hi(s)}async function O1(){Me.name="home",await wm("room",4.4),Ie.mood("warm",{loud:.5,open:800,seconds:2}),En.own.eyes.value=.74;let i=0,e=()=>En.hold(tt(i),je,ne.isTall?{u:.5,v:.4,part:.92}:Xn()?{u:.76,v:.5,part:.38}:{u:.755,v:.4,part:.38});Me.draw=e,await lt(.4),Gi.steps(hd,1),ne.during(.9,a=>(i=a,En.own.screen.value=tt(a*1.4))),Ie.note("glass",93,{loud:.07,pan:.5,wet:.8});let t=Vi("stepOne",{rest:.6});ne.during(5,a=>En.own.eyes.value=.74*(1-tt(a*1.6-.6))),fn.purr(.13,6),await lt(.7);let n=ne.isTall?qn(()=>({x:ne.W/2,y:ne.H*.69}),Yn("beacon")):void 0;await lt(Hs("stepOne")*.24),ne.isTall&&(Hi(n),ne.during(.9,a=>(i=1-a,En.own.screen.value=1-a)),await lt(.5));let s=qn(()=>{let{x:a,y:l}=vn(Xt.x-2,5,Xt.z);return{x:a-Math.min(110,ne.W*.2),y:l}},Yn("own"),"own");await lt(Hs("stepOne")*.17);let r=qn(()=>vn(0,-4.3,8),()=>Ot.of("computer").slice(0,Xn()?1:2));await t,Hi(s,r);let o=i;await ne.during(.5,a=>(i=o*(1-a),En.own.screen.value=(1-a)*o)),e(),Me.draw=void 0}function B1(){let i=t=>ai("li","",Ot.of(t)),e=ai("li","press",ai("span","address"),ai("small","",Ot.of("mine")));return ed("app",ai("h2","",Ot.of("app")),ai("p","",Ot.of("keeps")),ai("ul","",i("club"),i("company"),e))}var ym="wss://beacon.home.example";async function z1(i){let e=i.querySelector(".address");e.classList.add("typing"),await ne.during(1.5,t=>{let n=ym.slice(0,Math.round(t*ym.length));n.length%3===1&&n!==e.textContent&&Ie.note("wood",86+n.length%4,{loud:.05,wet:.1}),e.textContent=n}),e.classList.remove("typing")}function k1(i){let e=Object.assign(ai("canvas",""),{width:580,height:184}),t=e.getContext("2d"),n=i.flat(),[s,r,o,a]=[Math.min(...n.map(([h])=>h)),Math.max(...n.map(([h])=>h)),Math.min(...n.map(([,h])=>h)),Math.max(...n.map(([,h])=>h))],l=xa().deep,c=Math.min(490/Math.max(.5,r-s),120*l/Math.max(.5,a-o));t.fillStyle="#0b2f33",t.fillRect(0,0,580,184),Object.assign(t,{strokeStyle:"#ffe2a3",lineWidth:9,lineCap:"round",lineJoin:"round"}),t.beginPath();for(let h of i)h.forEach(([d,u],f)=>{let[p,v]=[290+(d-(s+r)/2)*c,92+(u-(o+a)/2)*c/l];f?t.lineTo(p,v):(t.moveTo(p,v),t.lineTo(p+.1,v))});return t.stroke(),ed("kept",ai("h2","",Ot.of("kept")),e,ai("div","do press",Ot.of("send")))}var nh=(i,e=0)=>()=>{let{x:t,z:n,high:s}=xa(),r=vn(t,0,n+i*s);return{x:r.x,y:r.y+e}};async function H1(){Me.name="add";let i=Tm("post",2.2,.34);Gi.ready("stepThree","honest"),Gi.steps(hd,2),Ie.mood("open",{loud:.4,open:800}),await lt(1.2);let e=B1();await lt(.5);let t=z1(e);await i;let n=Vi("stepTwo",{rest:0});await t,await td(ne,e),e.querySelector(".press").classList.add("added"),Ie.note("bell",74,{loud:.2}),ne.during(1,o=>dn.flare.value=Math.sin(o*Math.PI)),await lt(1),nd(e);let s=qn(bm(ne.isTall?4:5.2),Yn("own"),"own");Me.name="post",rt.isGone=!1,rt.lines=[],uo(va,2.6),await lt(.7);let r=qn(ne.isTall?nh(.78):Xn()?nh(-.5,-24):nh(.95),()=>Ot.of("post").slice(0,Xn()?1:2));return await ne.until(()=>!an.isOn,5),Me.name="copy",Fs.copy(va),hs.fill(va),dn.wound.value=dn.scroll.value=0,hs.points.visible=!0,ne.during(3.9,(o,a)=>hs.own.t.value=a*1.6).then(()=>hs.points.visible=!1),ne.during(3.2,o=>dn.wound.value=o*1.05).then(()=>Me.climb=.12),[62,66,69,74,78].forEach((o,a)=>Ie.note("glass",o+12,{loud:.06,late:.3+a*.4,wet:.9})),rn.crest.value=.03,ne.during(6.2,o=>rn.bore.value.set($e(-80,-3,o),2.1*tt(o*2.4)*(1-tt((o-.96)/.04)),.55)),await lt(1.1),qc(s,Yn("copy")),await n,await lt(1.9),{own:s,outside:r}}async function G1({own:i,outside:e}){Me.name="storm",Gi.steps(hd,3),Ie.hush(.5);let t=Vi("stepThree",{rest:0});await lt(.9),fn.quiet=1,fn.crash(),Je.pace=5,Je.wish=.95,rn.crest.value=.16,rn.wild.value=1,ks("flood",3),ne.during(3,s=>Me.hour=$e(.34,.86,tt(s))),await lt(.5),Ie.thump({note:33,loud:.8}),Ie.mood("dark",{loud:.4,open:500,seconds:.3}),Wc.points.visible=!0,ne.during(3.6,(s,r)=>Wc.own.t.value=r).then(()=>Wc.points.visible=!1),ne.during(1.1,s=>Me.shake=(1-s)*.06),e.put=nh(0),qc(e,Yn("gone"),"gone"),await lt(1.2),Hi(e),Je.wish=.5,ne.during(3,s=>rn.wild.value=1-s),Ie.mood("home",{loud:.4,open:1e3,seconds:1}),ne.during(1.6,s=>dn.flare.value=Math.sin(s*Math.PI)*.8),await lt(Math.max(.4,Hs("stepThree")*.62-2.6)),Me.name="send",Je.pace=.8,Je.wish=.3,Hi(i);let n=k1(va);await lt(.9),await td(ne,n),Ie.note("bell",81,{loud:.2}),nd(n),await V1(),await t,Gi.noSteps()}async function V1(){Me.name="coast",Wn.lay(un.lampAt.clone()),Wn.show(!0),Wn.strip.t.value=Wn.strip.bright.value=0,ks("coast",4.2),Ie.mood("lift",{loud:.5,open:1200}),Ie.theme("whistle",{beat:.5,loud:.26,late:1}),ne.during(3,n=>{Wn.own.called.value=16*n,Me.hour=$e(.86,1,n)});let i=-1;ne.during(12,(n,s)=>{if(Me.name!=="coast")return;let r=Math.max(0,s-1.1),o=Math.min(16,r*1.2+Math.max(0,r-2.4)**1.6*.9);for(Wn.strip.t.value=o,Wn.strip.bright.value=tt(r),Wn.own.sent.value=o-1;i<Math.min(12,Math.floor(o-1));){i++;let a=[62,69,71,66,67,69,64,62][i%8]+(i<8?12:24);for(let l of[-1,1])Ie.note(i<8?"bell":"glass",a,{loud:.13/(1+i*.13),pan:l*Math.min(.9,.3+i*.05),late:l>0?.06:0,wet:.9})}}),await lt(3.4);let e=qn(()=>{let{x:n,y:s}=vn(Xt.x+2.3,Xt.y+1.6,Xt.z);return{x:n+96,y:s}},Yn("own"),"own"),t=qn(()=>({x:ne.W/2,y:Math.max(76,vn(0,24,-90).y)}),Yn("others"));await lt(5.8),Hi(e,t),await lt(.3)}async function W1(){Me.name="care",await wm("care",3.2),Ie.mood("warm",{loud:.5,open:800,seconds:2}),En.own.eyes.value=0,await lt(.5);let i=Vi("honest",{rest:1.3});await lt(Hs("honest")*.52);let e=qn(()=>{let{x:n,y:s}=vn(Jc[ne.isTall?"tall":"wide"][0],1.6,Jc[ne.isTall?"tall":"wide"][1]);return{x:n+Math.min(80,ne.W*.06),y:s-12}},Yn("power"));Ie.note("wood",57,{loud:.2}),await lt(Hs("honest")*.12),ne.during(1.1,n=>En.backup(Ac(n),ne.isTall)),Ie.air({from:900,to:400,seconds:.6,loud:.05}),await lt(1),Ie.note("wood",50,{loud:.25});let t=qn(()=>{if(Xn())return vn(23,.4,0);let{x:n,y:s}=ne.isTall?vn(10.5,-7,22):vn(21.5,-7,9);return{x:n,y:s+24}},Yn("backup"));await i,Hi(e,t)}async function q1(){Me.name="take",Gi.ready("next"),Ie.mood("home",{loud:.6,open:1e3,seconds:2}),ks("calm",5),fn.purr(.12,6),await lt(.5),await Vi("take",{rest:2.4})}async function X1(){Me.name="next",Ie.mood("open",{loud:.4,open:700,seconds:2});let i=(async()=>{await lt(.5),await Vi("next",{rest:1.8})})();rn.crest.value=.06,Je.wish=0,await Tm("post",2.4,.3),await lt(Math.max(0,Hs("next")*.5-2));let{x:e,z:t,deep:n}=xa();rt.lines=[],uo(ao.loaf(e,t,ne.isTall?1.5:1.7,n),3.2),await i,await Ot.end({from:()=>({...vn(...un.lampAt.toArray()),size:34})}),Me.name="over"}var Mm;Me.step=i=>{A1(i),P1(),Mm!==Ot.language&&(Mm=Ot.language,zi.setAttribute("aria-label",Ot.of("title")),Gs.querySelector("span").textContent=Ot.of("write"),nm())};ne.start(yt);globalThis.film=Object.assign(ne,{act:Me,tide:Je,written:rt,words:Ot,room:En,pointAt:vn,laid:fo,async to(i,e=60){let t=yt.getContext();ne.isBlind=!0;let n=!1;for(let s=0;s<e*20&&!(n=!!i());s++)await ne.run(.05,.05),!(s%10)&&(yt.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),await new Promise(r=>setTimeout(r)));return ne.isBlind=!1,n}});E1();rn.crest.value=.09;await L1();await D1();await N1();await F1();await O1();var Y1=await H1();await G1(Y1);await W1();await q1();await X1();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
